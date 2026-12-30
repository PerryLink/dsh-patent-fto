// index.mjs — dsh-patent-fto Cordis 插件入口（默认 network:none，纯离线 BYOD）。

import { defineTool } from '@deepseek-ai/dsh-tools'
import {
import { isFiberLive } from '@perrylink/dsh-core/runtime/lifecycle'
  ART19_CONFIDENTIALITY_WARNING,
  FTO_DISCLAIMER,
  FTO_MATRIX_TITLE,
  buildPreliminaryFtoMatrix,
  checkPreflightConfidentialityGate,
  classifyCnPatentType,
  parseByodPatentCsv,
  renderFtoMatrixMarkdown,
  snowballExaminerCitations,
} from './lib/core.mjs'

export const name = 'patent-fto'
export const inject = ['tools']

function isAborted(fiberSignal, execSignal) {
  return Boolean(fiberSignal?.aborted || execSignal?.aborted)
}

export function makePatentFtoPreflightTool(fiberSignal) {
  return defineTool({
    name: 'patent_fto_preflight_check',
    description:
      'Run a pre-flight PRC Patent Law Art. 19 / Art. 78 confidentiality review gate before choosing between offline BYOD mode and any external patent lookup.',
    isConcurrencySafe: () => true,
    parameters: {
      isUnfiledCnInvention: { type: 'boolean', required: true, description: 'Whether the invention was made in China and has not yet been filed with CNIPA.' },
      confidentialityReviewCleared: { type: 'boolean', description: 'Whether CNIPA confidentiality review has already been cleared.' },
      requestedMode: { type: 'string', description: 'offline-byod (default) or external-ops.' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          ok: { type: 'boolean' },
          error: { type: 'string' },
          allowed: { type: 'boolean' },
          recommendedMode: { type: 'string' },
          code: { type: 'string' },
          message: { type: 'string' },
        },
      },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      if (isAborted(fiberSignal, exec?.signal)) return { ok: false, error: 'patent_fto_preflight_check aborted' }
      return checkPreflightConfidentialityGate(args ?? {})
    },
  })
}

export function makePatentFtoAnalyzeByodTool(fiberSignal) {
  return defineTool({
    name: 'patent_fto_analyze_byod',
    description:
      'Analyze an offline BYOD patent batch (JSON records or PatSnap/IncoPat/Espacenet CSV) against product technical features and output a Preliminary Technical Feature Comparison Matrix…',
    isConcurrencySafe: () => true,
    parameters: {
      technicalFeatures: { type: 'json', required: true, description: 'Array of core technical feature strings from the user design.' },
      patents: { type: 'json', description: 'Array of BYOD patent records.' },
      csvText: { type: 'string', description: 'Optional raw CSV exported from PatSnap/IncoPat/Espacenet.' },
      productLaunchDate: { type: 'string', description: 'Optional planned product launch date (YYYY-MM-DD).' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          ok: { type: 'boolean' },
          error: { type: 'string' },
          result: {
            type: 'object',
            additionalProperties: false,
            properties: {
              title: { type: 'string' },
              disclaimer: { type: 'string' },
              mode: { type: 'string' },
              evaluatedPatentCount: { type: 'number' },
              highRiskCount: { type: 'number' },
              citationSnowball: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    sourcePubNo: { type: 'string' },
                    category: { type: 'string' },
                    citedDoc: { type: 'string' },
                  },
                },
              },
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  properties: {
                    pubNo: { type: 'string' },
                    title: { type: 'string' },
                    assignee: { type: 'string' },
                    legalStatus: { type: 'string' },
                    filingDate: { type: 'string' },
                    patentType: { type: 'string' },
                    statutoryTermYears: { type: 'number' },
                    requiresEvaluationReport: { type: 'boolean' },
                    visualOnly: { type: 'boolean' },
                    note: { type: 'string' },
                    riskLevel: { type: 'string' },
                    featureComparisons: {
                      type: 'array',
                      items: {
                        type: 'object',
                        additionalProperties: false,
                        properties: {
                          featureId: { type: 'string' },
                          featureText: { type: 'string' },
                          literalMatch: { type: 'string' },
                          overlapRatio: { type: 'number' },
                          doeRisk: { type: 'string' },
                        },
                      },
                    },
                    estoppelChecklist: { type: 'array', items: { type: 'string' } },
                    priorUserDefenseChecklist: { type: 'array', items: { type: 'string' } },
                  },
                },
              },
              markdown: { type: 'string' },
            },
          },
        },
      },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      if (isAborted(fiberSignal, exec?.signal)) return { ok: false, error: 'patent_fto_analyze_byod aborted' }
      const req = args ?? {}
      const records = Array.isArray(req.patents)
        ? req.patents
        : typeof req.csvText === 'string'
          ? parseByodPatentCsv(req.csvText)
          : []
      if (!Array.isArray(req.technicalFeatures) || req.technicalFeatures.length === 0 || records.length === 0) {
        return { ok: false, error: 'technicalFeatures[] and patents[] (or csvText) are required' }
      }
      const result = buildPreliminaryFtoMatrix(req.technicalFeatures, records, {
        productLaunchDate: req.productLaunchDate,
      })
      return { ok: true, result }
    },
  })
}

export function apply(ctx) {
  const fiberSignal = ctx?.fiber?.signal
  if (!isFiberLive(ctx)) return
  ctx.effect(() => ctx.tools.register(makePatentFtoPreflightTool(fiberSignal)), 'patent-fto: preflight')
  ctx.effect(() => ctx.tools.register(makePatentFtoAnalyzeByodTool(fiberSignal)), 'patent-fto: analyze_byod')
}

export {
  FTO_MATRIX_TITLE,
  FTO_DISCLAIMER,
  ART19_CONFIDENTIALITY_WARNING,
  checkPreflightConfidentialityGate,
  classifyCnPatentType,
  parseByodPatentCsv,
  snowballExaminerCitations,
  buildPreliminaryFtoMatrix,
  renderFtoMatrixMarkdown,
}
