// Generate the encrypted certificate records the verification page reads.
//
// RUN THIS BY HAND, NOT IN CI. Its input is the certificate registry, which holds every
// recipient's name, so the input never enters this repository and CI could not run this even if
// it wanted to. What gets committed is the output: one encrypted file per accepted spelling,
// which cannot be opened without a certificate id and the name printed beside it.
//
//   node --experimental-strip-types scripts/build-verify-records.mjs <registry.json> [--write]
//
// The registry is the merged certificates table from both site databases, as an array of
// { id, name, nameFa, credential, status, roleTitle, roleDetail }. Without --write it reports what
// it would do and changes nothing.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { normalizeCertificateId } from '../src/lib/certificate-id.ts'
import { normalizeRecipientName } from '../src/lib/certificate-name.ts'
import { deriveRecordAccess, sealRecord } from '../src/lib/certificate-crypto.ts'

const [registryPath, ...flags] = process.argv.slice(2)
if (!registryPath) {
  console.error('usage: build-verify-records.mjs <registry.json> [--write]')
  process.exit(2)
}
const write = flags.includes('--write')
const outDir = join('public', 'v')

const registry = JSON.parse(readFileSync(registryPath, 'utf8'))
console.log(`registry: ${registry.length} certificates`)

// Every spelling a holder could reasonably present. Both scripts of a name are accepted, because
// the Tehran book prints Persian and the international and speaker books print Latin, and a
// verifier may be reading either off a CV.
const planned = new Map()
const problems = []
for (const row of registry) {
  const id = normalizeCertificateId(row.id)
  if (!id) {
    problems.push(`id not well formed: ${row.id}`)
    continue
  }
  const record = {
    id,
    name: row.name,
    nameFa: row.nameFa || null,
    credential: row.credential,
    status: row.status,
    roleTitle: row.roleTitle || null,
    roleDetail: row.roleDetail || null,
  }
  const spellings = [row.name, row.nameFa].filter(Boolean).map(normalizeRecipientName).filter(Boolean)
  if (!spellings.length) {
    problems.push(`no usable name for ${id}`)
    continue
  }
  for (const spelling of new Set(spellings)) {
    const { lookup, key } = await deriveRecordAccess(id, spelling)
    if (planned.has(lookup)) problems.push(`two certificates derive the same file name: ${id}`)
    planned.set(lookup, { record, key })
  }
}

console.log(`records to write: ${planned.size}`)
console.log(`certificates covered: ${new Set([...planned.values()].map((p) => p.record.id)).size}`)
if (problems.length) {
  console.error(`problems (${problems.length}):`)
  for (const p of problems.slice(0, 20)) console.error('  ' + p)
  process.exit(1)
}

if (!write) {
  console.log('dry run: nothing written. Pass --write to publish.')
  process.exit(0)
}

// Rebuilt from scratch, so a certificate removed from the registry stops resolving here too.
if (existsSync(outDir)) {
  for (const f of readdirSync(outDir)) if (f.endsWith('.json')) rmSync(join(outDir, f))
}
mkdirSync(outDir, { recursive: true })
for (const [lookup, { record, key }] of planned) {
  writeFileSync(join(outDir, `${lookup}.json`), JSON.stringify(await sealRecord(key, record)), 'utf8')
}
console.log(`written ${planned.size} records to ${outDir}`)
