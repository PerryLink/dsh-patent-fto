// lib/core.mjs — dsh-patent-fto 离线优先 BYOD 专利与 FTO 初步比对核心引擎（network:none）。

export const FTO_MATRIX_TITLE = '初步技术特征比对矩阵（非正式法律意见）'

export const FTO_DISCLAIMER =
  '本报告仅为基于用户自带离线专利批次（BYOD）生成的初步技术特征比对与风险线索清单，绝不构成正式 FTO（自由实施）法律意见或侵权鉴定结论；正式产品上市、融资尽调或诉讼抗辩前，必须委托具备资质的专利代理师与知识产权律师完成全量检索与法律状态核验。'

export const ART19_CONFIDENTIALITY_WARNING =
  '【《专利法》第19条/第78条保密审查预警】在中国境内完成的发明或实用新型尚未向国家知识产权局提交专利申请或未通过保密审查前，严禁将完整技术方案发送至任何境外检索接口或外部联网服务，以防违反保密审查义务并导致丧失新颖性或泄露商业秘密。请继续使用纯离线 BYOD 模式。'

/**
 * 前置保密审查门禁（防范《专利法》第19/78条违规及新颖性丧失）。
 * @param {{
 *   isUnfiledCnInvention?: boolean,
 *   confidentialityReviewCleared?: boolean,
 *   requestedMode?: 'offline-byod' | 'external-ops',
 * }} input
 */
export function checkPreflightConfidentialityGate(input = {}) {
  const mode = input.requestedMode ?? 'offline-byod'
  if (mode === 'external-ops' && input.isUnfiledCnInvention === true && input.confidentialityReviewCleared !== true) {
    return {
      allowed: false,
      recommendedMode: 'offline-byod',
      code: 'ART19_CONFIDENTIALITY_BLOCK',
      message: ART19_CONFIDENTIALITY_WARNING,
    }
  }
  return {
    allowed: true,
    recommendedMode: mode,
    code: 'OK',
    message:
      mode === 'offline-byod'
        ? '已启用纯离线 BYOD 模式（network:none），技术方案不会离开本地环境。'
        : '前置保密审查确认已通过；仍建议仅对外发送脱敏关键词/IPC分类号。',
  }
}

/**
 * 识别中国专利类型与法定保护期限及专项核查要求。
 * @param {string} pubNo
 * @param {string} [explicitType]
 */
export function classifyCnPatentType(pubNo, explicitType) {
  const raw = String(explicitType ?? '').trim().toUpperCase()
  const code = String(pubNo ?? '').trim().toUpperCase()
  if (raw === 'DESIGN' || /S\d*$/u.test(code)) {
    return {
      patentType: 'DESIGN',
      statutoryTermYears: 15,
      requiresEvaluationReport: true,
      visualOnly: true,
      note: '外观设计专利（15年）仅适用整体视觉效果比对，不适用文字权利要求拆解，且维权/评估须核查《专利权评价报告》（专利法第66条第2款）。',
    }
  }
  if (raw === 'UTILITY_MODEL' || /U\d*$/u.test(code)) {
    return {
      patentType: 'UTILITY_MODEL',
      statutoryTermYears: 10,
      requiresEvaluationReport: true,
      visualOnly: false,
      note: '实用新型专利（10年）未经实质审查，风险评估须重点核查《专利权评价报告》（专利法第66条第2款）及现有技术抗辩空间。',
    }
  }
  return {
    patentType: 'INVENTION',
    statutoryTermYears: 20,
    requiresEvaluationReport: false,
    visualOnly: false,
    note: '发明专利（20年）须同步核查审查档案历史（禁止反悔原则）及当前法律状态/年费维持状态。',
  }
}

/**
 * 解析离线 BYOD CSV（兼容智慧芽/IncoPat/合享/Espacenet 常见导出列）。
 * @param {string} csvText
 */
export function parseByodPatentCsv(csvText) {
  const lines = String(csvText ?? '').split(/\r?\n/u).filter((l) => l.trim().length > 0)
  if (lines.length < 2) return []
  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/gu, ''))
  const records = []
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/gu, ''))
    const row = {}
    headers.forEach((h, idx) => {
      row[h] = cols[idx] ?? ''
    })
    records.push({
      pubNo: row.pubNo || row['公开(公告)号'] || row['Publication Number'] || `ROW_${i}`,
      title: row.title || row['标题'] || row['Title'] || '',
      assignee: row.assignee || row['申请人'] || row['Applicant'] || '',
      legalStatus: row.legalStatus || row['法律状态'] || row['Legal Status'] || 'UNKNOWN',
      filingDate: row.filingDate || row['申请日'] || row['Filing Date'] || '',
      independentClaim: row.independentClaim || row['主权项'] || row['Independent Claim'] || '',
      examinerCitations: (row.examinerCitations || row['审查员引证'] || '')
        .split(/[;|]/u)
        .map((s) => s.trim())
        .filter(Boolean),
    })
  }
  return records
}

/**
 * 提取审查员 X/Y 类对比文件引文用于滚雪球回溯检索。
 * @param {Array<{ pubNo: string, examinerCitations?: string[] }>} records
 */
export function snowballExaminerCitations(records) {
  const seeds = []
  for (const r of records) {
    for (const cite of r.examinerCitations ?? []) {
      const m = cite.match(/^(X|Y)\s*[:：\s]\s*(.+)$/iu)
      if (m) {
        seeds.push({
          sourcePubNo: r.pubNo,
          category: m[1].toUpperCase(),
          citedDoc: m[2].trim(),
        })
      }
    }
  }
  return seeds
}

function tokenizeFeature(text) {
  return String(text ?? '')
    .toLowerCase()
    .split(/[\s,，。；;、()（）\[\]]+/u)
    .filter((t) => t.length >= 2)
}

/**
 * 生成《初步技术特征比对矩阵（非正式法律意见）》。
 * @param {string[]} technicalFeatures - 待评估技术方案拆解后的核心技术特征列表
 * @param {Array<{
 *   pubNo: string,
 *   title: string,
 *   assignee?: string,
 *   patentType?: string,
 *   legalStatus?: string,
 *   filingDate?: string,
 *   independentClaim?: string,
 *   examinerCitations?: string[],
 * }>} patentRecords
 * @param {{ productLaunchDate?: string }} [options]
 */
export function buildPreliminaryFtoMatrix(technicalFeatures, patentRecords, options = {}) {
  const features = (technicalFeatures ?? []).map((f) => String(f).trim()).filter(Boolean)
  const items = []

  for (const rec of patentRecords ?? []) {
    const typeInfo = classifyCnPatentType(rec.pubNo, rec.patentType)
    const claimText = String(rec.independentClaim ?? '').toLowerCase()

    if (typeInfo.visualOnly) {
      items.push({
        pubNo: rec.pubNo,
        title: rec.title,
        assignee: rec.assignee ?? '',
        legalStatus: rec.legalStatus ?? 'UNKNOWN',
        ...typeInfo,
        riskLevel: 'VISUAL_REVIEW_ONLY',
        featureComparisons: [],
        estoppelChecklist: ['核查外观设计简要说明中的设计要点与视图保护范围'],
        priorUserDefenseChecklist: ['如在申请日前已制造相同产品或做好必要准备，收集《专利法》第75条第2项先用权证据'],
      })
      continue
    }

    const featureComparisons = features.map((feat, idx) => {
      const tokens = tokenizeFeature(feat)
      const hitCount = tokens.filter((t) => claimText.includes(t)).length
      const ratio = tokens.length > 0 ? hitCount / tokens.length : 0
      const literalMatch = ratio >= 0.7 ? 'COVERED' : ratio >= 0.3 ? 'PARTIAL' : 'MISSING'
      const doeRisk =
        literalMatch === 'COVERED'
          ? '已字面落入，优先排查规避设计或无效证据'
          : literalMatch === 'PARTIAL'
            ? '存在等同侵权（基本相同手段/功能/效果）风险，须核查审查档案禁止反悔限制'
            : '字面未覆盖，仍需人工复核下位替代或功能性限定'
      return {
        featureId: `F${idx + 1}`,
        featureText: feat,
        literalMatch,
        overlapRatio: Number(ratio.toFixed(2)),
        doeRisk,
      }
    })

    const coveredCount = featureComparisons.filter((c) => c.literalMatch === 'COVERED').length
    const partialCount = featureComparisons.filter((c) => c.literalMatch === 'PARTIAL').length
    const allElementsRatio = features.length > 0 ? (coveredCount + partialCount * 0.5) / features.length : 0
    const riskLevel =
      allElementsRatio >= 0.75 ? 'HIGH' : allElementsRatio >= 0.4 ? 'MEDIUM' : 'LOW'

    items.push({
      pubNo: rec.pubNo,
      title: rec.title,
      assignee: rec.assignee ?? '',
      legalStatus: rec.legalStatus ?? 'UNKNOWN',
      filingDate: rec.filingDate ?? '',
      ...typeInfo,
      riskLevel,
      featureComparisons,
      estoppelChecklist: [
        '调取审查意见通知书（OA）与答复记录，核查申请人是否通过限缩修改放弃过等同范围（禁止反悔原则）',
        '核查是否存在“捐献原则”：说明书披露但未写入权利要求的技术方案不得再主张等同',
      ],
      priorUserDefenseChecklist: [
        `核查己方研发记录是否在申请日（${rec.filingDate || '待核查'}）之前已制造相同产品/使用相同方法或做好必要准备（《专利法》第75条第2项先用权）`,
        ...(options.productLaunchDate ? [`比对计划上市日期（${options.productLaunchDate}）与专利届满日`] : []),
      ],
    })
  }

  const citationSnowball = snowballExaminerCitations(patentRecords ?? [])
  const report = {
    title: FTO_MATRIX_TITLE,
    disclaimer: FTO_DISCLAIMER,
    mode: 'offline-byod',
    evaluatedPatentCount: items.length,
    highRiskCount: items.filter((i) => i.riskLevel === 'HIGH').length,
    citationSnowball,
    items,
  }

  return {
    ...report,
    markdown: renderFtoMatrixMarkdown(report),
  }
}

export function renderFtoMatrixMarkdown(report) {
  const lines = [
    `# ${report.title}`,
    '',
    `> ${report.disclaimer}`,
    '',
    '| 公开/公告号 | 专利类型 | 保护期 | 法律状态 | 初步风险 | 评价报告要求 |',
    '|---|---|---|---|---|---|',
  ]
  for (const item of report.items) {
    lines.push(
      `| ${item.pubNo} | ${item.patentType} | ${item.statutoryTermYears}年 | ${item.legalStatus} | ${item.riskLevel} | ${item.requiresEvaluationReport ? '需核查（专利法第66条第2款）' : '视情况'} |`,
    )
  }
  if (report.citationSnowball.length > 0) {
    lines.push('', '## 审查员 X/Y 类引文滚雪球线索', '')
    for (const s of report.citationSnowball) {
      lines.push(`- [${s.category}] 源自 ${s.sourcePubNo} → 建议追加检索对比文件：\`${s.citedDoc}\``)
    }
  }
  return lines.join('\n')
}
