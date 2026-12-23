// lib/epo-ops.mjs — 可选的 EPO OPS v3.2 适配器（显式 opt-in，绝不被核心默认路径加载）。
// 强制执行：《专利法》第19/78条前置保密审查门禁 + 3.5 GB/周流量安全上限（低于 EPO 4 GB/周免费上限）。

import { checkPreflightConfidentialityGate } from './core.mjs'

export const EPO_OPS_WEEKLY_CAP_BYTES = Math.floor(3.5 * 1024 * 1024 * 1024)

/**
 * 构造脱敏后的 CQL 检索式：仅保留 IPC/CPC 分类号与公开短关键词，剔除长段涉密方案描述。
 * @param {{ keywords?: string[], ipcCodes?: string[], applicants?: string[] }} query
 */
export function buildSanitizedCqlQuery(query = {}) {
  const parts = []
  const kws = (query.keywords ?? [])
    .map((k) => String(k).trim().replace(/["\r\n]+/gu, ' '))
    .filter((k) => k.length > 0 && k.length <= 40)
    .slice(0, 8)
  if (kws.length > 0) {
    parts.push(`ta all "${kws.join(' ')}"`)
  }
  const ipcs = (query.ipcCodes ?? [])
    .map((c) => String(c).trim().toUpperCase())
    .filter((c) => /^[A-H]\d{2}[A-Z](?:\d+\/\d+)?$/u.test(c))
    .slice(0, 6)
  if (ipcs.length > 0) {
    parts.push(`(${ipcs.map((c) => `ic="${c}"`).join(' or ')})`)
  }
  const apps = (query.applicants ?? [])
    .map((a) => String(a).trim().replace(/["\r\n]+/gu, ' '))
    .filter((a) => a.length > 0 && a.length <= 60)
    .slice(0, 4)
  if (apps.length > 0) {
    parts.push(`(${apps.map((a) => `pa="${a}"`).join(' or ')})`)
  }
  if (parts.length === 0) {
    throw new Error('EPO_OPS_EMPTY_QUERY: provide at least one short public keyword, IPC code, or applicant')
  }
  return parts.join(' and ')
}

/**
 * 将 EPO OPS 检索结果 JSON 标准化为 dsh-patent-fto 统一 PatentRecord 数组。
 * @param {any} payload
 */
export function normalizeEpoOpsPayload(payload) {
  const docs = payload?.results ?? payload?.documents ?? []
  if (!Array.isArray(docs)) return []
  return docs.map((doc, idx) => ({
    pubNo: String(doc.pubNo ?? doc.publicationNumber ?? `EP_ROW_${idx + 1}`),
    title: String(doc.title ?? ''),
    assignee: String(doc.assignee ?? doc.applicant ?? ''),
    legalStatus: String(doc.legalStatus ?? 'UNKNOWN'),
    filingDate: String(doc.filingDate ?? ''),
    independentClaim: String(doc.independentClaim ?? doc.abstract ?? ''),
    examinerCitations: Array.isArray(doc.examinerCitations) ? doc.examinerCitations.map(String) : [],
  }))
}

/**
 * 创建带前置保密审查门禁与 3.5 GB/周配额保护的 EPO OPS 适配器。
 * @param {{
 *   transport: (req: { cql: string, maxResults: number }) => Promise<{ bytes: number, payload: any }>,
 *   weeklyBytesUsed?: number,
 *   weeklyCapBytes?: number,
 * }} options
 */
export function createEpoOpsAdapter(options) {
  if (!options || typeof options.transport !== 'function') {
    throw new TypeError('createEpoOpsAdapter requires an explicit transport function')
  }
  let weeklyBytesUsed = options.weeklyBytesUsed ?? 0
  const weeklyCapBytes = options.weeklyCapBytes ?? EPO_OPS_WEEKLY_CAP_BYTES

  return {
    getQuotaState() {
      return {
        weeklyBytesUsed,
        weeklyCapBytes,
        remainingBytes: Math.max(0, weeklyCapBytes - weeklyBytesUsed),
      }
    },

    /**
     * @param {{
     *   isUnfiledCnInvention: boolean,
     *   confidentialityReviewCleared?: boolean,
     *   keywords?: string[],
     *   ipcCodes?: string[],
     *   applicants?: string[],
     *   maxResults?: number,
     * }} params
     */
    async search(params) {
      const gate = checkPreflightConfidentialityGate({
        isUnfiledCnInvention: params.isUnfiledCnInvention,
        confidentialityReviewCleared: params.confidentialityReviewCleared,
        requestedMode: 'external-ops',
      })
      if (!gate.allowed) {
        return {
          ok: false,
          code: gate.code,
          message: gate.message,
          records: [],
        }
      }
      if (weeklyBytesUsed >= weeklyCapBytes) {
        return {
          ok: false,
          code: 'EPO_OPS_WEEKLY_QUOTA_CAP',
          message: `Weekly EPO OPS cap reached (${weeklyBytesUsed} >= ${weeklyCapBytes} bytes); switch to offline BYOD mode.`,
          records: [],
        }
      }

      const cql = buildSanitizedCqlQuery(params)
      const maxResults = Math.min(Math.max(1, params.maxResults ?? 25), 100)
      const response = await options.transport({ cql, maxResults })
      const bytes = Number(response?.bytes ?? 0)
      weeklyBytesUsed += Math.max(0, bytes)
      if (weeklyBytesUsed > weeklyCapBytes) {
        return {
          ok: false,
          code: 'EPO_OPS_WEEKLY_QUOTA_EXCEEDED',
          message: `Response pushed usage past 3.5 GB/week safety cap (${weeklyBytesUsed} bytes).`,
          records: [],
        }
      }
      return {
        ok: true,
        code: 'OK',
        cql,
        quota: this.getQuotaState(),
        records: normalizeEpoOpsPayload(response?.payload),
      }
    },
  }
}
