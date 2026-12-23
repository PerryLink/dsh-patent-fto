import test from 'node:test'
import assert from 'node:assert/strict'
import {
  EPO_OPS_WEEKLY_CAP_BYTES,
  buildSanitizedCqlQuery,
  createEpoOpsAdapter,
} from '../lib/epo-ops.mjs'
import { buildPreliminaryFtoMatrix } from '../lib/core.mjs'

test('buildSanitizedCqlQuery sanitizes keywords and validates IPC codes', () => {
  const cql = buildSanitizedCqlQuery({
    keywords: ['solid state battery', 'thermal management'],
    ipcCodes: ['H01M10/613', 'invalid-code'],
    applicants: ['Synthetic Corp'],
  })
  assert.ok(cql.includes('ta all "solid state battery thermal management"'))
  assert.ok(cql.includes('ic="H01M10/613"'))
  assert.equal(cql.includes('invalid-code'), false)
  assert.ok(cql.includes('pa="Synthetic Corp"'))
})

test('EPO OPS adapter hard-blocks unfiled CN invention without Art. 19 clearance before calling transport', async () => {
  let called = false
  const adapter = createEpoOpsAdapter({
    transport: async () => {
      called = true
      return { bytes: 100, payload: { results: [] } }
    },
  })

  const res = await adapter.search({
    isUnfiledCnInvention: true,
    confidentialityReviewCleared: false,
    keywords: ['thermal'],
  })
  assert.equal(res.ok, false)
  assert.equal(res.code, 'ART19_CONFIDENTIALITY_BLOCK')
  assert.equal(called, false)
})

test('EPO OPS adapter enforces 3.5 GB/week safety cap and normalizes results into FTO matrix', async () => {
  const capped = createEpoOpsAdapter({
    weeklyBytesUsed: EPO_OPS_WEEKLY_CAP_BYTES,
    transport: async () => ({ bytes: 10, payload: { results: [] } }),
  })
  const capRes = await capped.search({
    isUnfiledCnInvention: false,
    keywords: ['battery'],
  })
  assert.equal(capRes.ok, false)
  assert.equal(capRes.code, 'EPO_OPS_WEEKLY_QUOTA_CAP')

  const okAdapter = createEpoOpsAdapter({
    transport: async () => ({
      bytes: 2048,
      payload: {
        results: [
          {
            pubNo: 'EP99990001A1',
            title: 'Synthetic Thermal Plate',
            assignee: 'Synthetic Labs',
            legalStatus: 'PENDING',
            filingDate: '2025-01-01',
            independentClaim: 'A battery module comprising a phase-change thermal plate and liquid cooling base.',
            examinerCitations: ['X: EP99980001A1'],
          },
        ],
      },
    }),
  })
  const searchRes = await okAdapter.search({
    isUnfiledCnInvention: false,
    keywords: ['phase-change thermal plate'],
    ipcCodes: ['H01M10/613'],
  })
  assert.equal(searchRes.ok, true)
  assert.equal(searchRes.records.length, 1)
  const matrix = buildPreliminaryFtoMatrix(['phase-change thermal plate', 'liquid cooling base'], searchRes.records)
  assert.equal(matrix.highRiskCount, 1)
  assert.equal(matrix.citationSnowball.length, 1)
})
