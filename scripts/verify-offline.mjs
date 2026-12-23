#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const FORBIDDEN = [
  /from\s+['"]node:(?:http|http2|https|net|tls|dgram|dns)['"]/u,
  /\bfetch\s*\(/u,
  /\bnew\s+WebSocket\s*\(/u,
]

for (const f of [path.join(REPO, 'index.mjs'), path.join(REPO, 'lib', 'core.mjs')]) {
  const src = fs.readFileSync(f, 'utf8')
  for (const re of FORBIDDEN) {
    if (re.test(src)) {
      console.error(`OFFLINE_STATIC_GATE_FAIL: ${path.relative(REPO, f)} matched ${re}`)
      process.exit(1)
    }
  }
}

const blackholeUrl = pathToFileURL(path.join(REPO, 'scripts', 'net-blackhole.mjs')).href
const res = spawnSync(
  process.execPath,
  ['--import', blackholeUrl, '--test', path.join(REPO, 'test', 'patent-fto.test.mjs')],
  { stdio: 'inherit', cwd: REPO },
)
if (res.status !== 0) process.exit(res.status ?? 1)
console.log('OK dsh-patent-fto verify:offline passed')
