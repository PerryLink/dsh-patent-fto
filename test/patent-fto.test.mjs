import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  FTO_MATRIX_TITLE,
  buildPreliminaryFtoMatrix,
  checkPreflightConfidentialityGate,
  classifyCnPatentType,
  parseByodPatentCsv,
} from '../lib/core.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('Art. 19 preflight gate blocks external mode for unfiled CN invention without review', () => {
  const blocked = checkPreflightConfidentialityGate({
    isUnfiledCnInvention: true,
    confidentialityReviewCleared: false,
    requestedMode: 'external-ops',
  })
  assert.equal(blocked.allowed, false)
  assert.equal(blocked.code, 'ART19_CONFIDENTIALITY_BLOCK')

  const allowed = checkPreflightConfidentialityGate({
    isUnfiledCnInvention: true,
    requestedMode: 'offline-byod',
  })
  assert.equal(allowed.allowed, true)
})

test('CN 3-type patent routing differentiates Invention (20y), Utility Model (10y + eval report), Design (15y visual-only)', () => {
  assert.equal(classifyCnPatentType('CN99990001A').statutoryTermYears, 20)
  const um = classifyCnPatentType('CN99990002U')
  assert.equal(um.patentType, 'UTILITY_MODEL')
  assert.equal(um.statutoryTermYears, 10)
  assert.equal(um.requiresEvaluationReport, true)
  const ds = classifyCnPatentType('CN99990003S')
  assert.equal(ds.patentType, 'DESIGN')
  assert.equal(ds.visualOnly, true)
})

test('buildPreliminaryFtoMatrix produces non-legal-opinion matrix, X/Y snowballing, and handles CSV', () => {
  const patents = JSON.parse(fs.readFileSync(path.join(ROOT, 'fixtures', 'synthetic-byod-patents.json'), 'utf8'))
  const report = buildPreliminaryFtoMatrix(
    ['相变均热板', '微通道液冷底座', '双冗余温度传感器阵列'],
    patents,
    { productLaunchDate: '2027-06-01' },
  )

  assert.equal(report.title, FTO_MATRIX_TITLE)
  assert.equal(report.highRiskCount, 1)
  assert.equal(report.citationSnowball.length, 2)
  assert.equal(report.items[2].riskLevel, 'VISUAL_REVIEW_ONLY')
  assert.ok(report.markdown.includes(FTO_MATRIX_TITLE))

  const csvRecords = parseByodPatentCsv(
    '公开(公告)号,标题,申请人,法律状态,申请日,主权项,审查员引证\nCN99990009A,样例标题,测试公司,有效,2024-01-01,包含相变均热板,X:CN99980001A',
  )
  assert.equal(csvRecords.length, 1)
  assert.equal(csvRecords[0].pubNo, 'CN99990009A')
})
