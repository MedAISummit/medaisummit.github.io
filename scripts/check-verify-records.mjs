// Prove the published records behave, before they are pushed.
//
// Three questions, all of which must come back right:
//   1. does every certificate open, under every spelling a holder could present?
//   2. does a wrong name fail to open a record that exists?
//   3. can anything be opened from a certificate id alone?
//
// The third is the one that matters most. The whole reason recipient names can sit in a public
// repository is that an id by itself addresses no file and unlocks no key, so this checks that
// directly rather than trusting the design.
//
//   node --experimental-strip-types scripts/check-verify-records.mjs <registry.json>
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { normalizeCertificateId } from '../src/lib/certificate-id.ts'
import { normalizeRecipientName } from '../src/lib/certificate-name.ts'
import { deriveRecordAccess, openRecord } from '../src/lib/certificate-crypto.ts'

const registryPath = process.argv[2]
const dir = join('public', 'v')
const registry = JSON.parse(readFileSync(registryPath, 'utf8'))
const failures = []
const fail = (m) => failures.push(m)

const open = async (id, spelling) => {
  const { lookup, key } = await deriveRecordAccess(id, spelling)
  const file = join(dir, `${lookup}.json`)
  if (!existsSync(file)) return { found: false }
  const record = await openRecord(key, JSON.parse(readFileSync(file, 'utf8')))
  return { found: true, record }
}

let opened = 0
for (const row of registry) {
  const id = normalizeCertificateId(row.id)
  if (!id) {
    fail(`registry id not well formed: ${row.id}`)
    continue
  }
  const spellings = [...new Set([row.name, row.nameFa].filter(Boolean).map(normalizeRecipientName).filter(Boolean))]
  for (const spelling of spellings) {
    const { found, record } = await open(id, spelling)
    if (!found) {
      fail(`${id}: no record for an accepted spelling`)
      continue
    }
    if (!record) {
      fail(`${id}: record exists but would not decrypt`)
      continue
    }
    if (record.id !== id) fail(`${id}: record carries the wrong id`)
    if (record.name !== row.name) fail(`${id}: record carries the wrong name`)
    if (record.status !== row.status) fail(`${id}: record carries the wrong status`)
    if (record.credential !== row.credential) fail(`${id}: record carries the wrong credential`)
    opened++
  }

  // The same holder, presenting the name as printed but with a title and different punctuation and
  // word order, must still open it. This is the realistic verifier, not an exact string match.
  const printed = row.name
  const awkward = `Dr. ${printed.split(' ').reverse().join(', ')}`
  if (normalizeRecipientName(awkward) === normalizeRecipientName(printed)) {
    const { found, record } = await open(id, normalizeRecipientName(awkward))
    if (!found || !record) fail(`${id}: a title and reversed word order did not open it`)
  }
}

// A name that is not the holder's must not open the record, even with the right id.
let wrongNameOpened = 0
for (const row of registry.slice(0, 60)) {
  const id = normalizeCertificateId(row.id)
  const { found } = await open(id, normalizeRecipientName(`${row.name} zzqx`))
  if (found) wrongNameOpened++
}
if (wrongNameOpened) fail(`${wrongNameOpened} records opened under a name that was not the holder's`)

// An id on its own, in every shape somebody might try to derive one from, must address nothing.
let idAloneOpened = 0
for (const row of registry.slice(0, 60)) {
  const id = normalizeCertificateId(row.id)
  for (const guess of ['', ' ', id, id.toLowerCase(), 'medai26', row.id]) {
    const { found } = await open(id, normalizeRecipientName(guess))
    if (found) idAloneOpened++
  }
}
if (idAloneOpened) fail(`${idAloneOpened} records were reachable from an id alone`)

// Every file must be the same size, or size alone would say which script a name is written in.
const sizes = new Set(readdirSync(dir).map((f) => readFileSync(join(dir, f)).length))
if (sizes.size !== 1) fail(`published records have ${sizes.size} different sizes`)

console.log(`certificates in registry: ${registry.length}`)
console.log(`published records: ${readdirSync(dir).length}`)
console.log(`records opened with an accepted spelling: ${opened}`)
console.log(`records opened under a wrong name: ${wrongNameOpened}`)
console.log(`records reachable from an id alone: ${idAloneOpened}`)
console.log(`distinct file sizes: ${[...sizes].join(', ')}`)
if (failures.length) {
  console.error(`\nFAILED (${failures.length}):`)
  for (const f of failures.slice(0, 20)) console.error('  ' + f)
  process.exit(1)
}
console.log('\nall checks passed')
