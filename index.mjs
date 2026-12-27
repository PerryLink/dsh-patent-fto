// index.mjs — dsh-patent-fto Cordis 插件入口（默认 network:none，纯离线 BYOD）。

import { defineTool } from '@deepseek-ai/dsh-tools'
import {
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

function mergeSignals(fiberSignal, execSignal) {
  const signals = [fiberSignal, execSignal].filter(Boolean)
  if (signals.length === 0) return undefined
  if (signals.length === 1) return signals[0]
  return typeof AbortSignal.any === 'function' ? AbortSignal.any(signals) : signals[0]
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
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      const signal = mergeSignals(fiberSignal, exec?.signal)
      if (signal?.aborted) return { ok: false, error: 'patent_fto_preflight_check aborted' }
      return checkPreflightConfidentialityGate(args ?? {})
    },
  })
}

export function makePatentFtoAnalyzeByodTool(fiberSignal) {
  return defineTool({
    name: 'patent_fto_analyze_byod',
    description:
      'Analyze an offline BYOD patent batch (JSON records or PatSnap/IncoPat/Espacenet CSV) against product technical features and output a Preliminary Technical Feature Comparison Matrix (non-legal-opinion) with CN 3-type routing, literal vs DOE risk, estoppel/prior-user checklists, and X/Y citation snowballing.',
    isConcurrencySafe: () => true,
    parameters: {
      technicalFeatures: { type: 'json', required: true, description: 'Array of core technical feature strings from the user design.' },
      patents: { type: 'json', description: 'Array of BYOD patent records.' },
      csvText: { type: 'string', description: 'Optional raw CSV exported from PatSnap/IncoPat/Espacenet.' },
      productLaunchDate: { type: 'string', description: 'Optional planned product launch date (YYYY-MM-DD).' },
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value ?? null) }],
    },
    async execute(args, exec) {
      const signal = mergeSignals(fiberSignal, exec?.signal)
      if (signal?.aborted) return { ok: false, error: 'patent_fto_analyze_byod aborted' }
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
  if (fiberSignal?.aborted) return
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
