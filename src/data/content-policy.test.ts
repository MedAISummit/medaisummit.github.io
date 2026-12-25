import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import { editions } from './editions'
import { site } from './site'
import { news } from './news'

// Typographic marks that should never appear in the source. Built from code points
// so this file holds none of them itself.
const FORBIDDEN_CHARS: Record<string, string> = {
  [String.fromCharCode(0x2014)]: 'em dash',
  [String.fromCharCode(0x2013)]: 'en dash',
  [String.fromCharCode(0x00b7)]: 'middot',
  [String.fromCharCode(0x2026)]: 'ellipsis',
}

// Files holding other people's words rather than the site's own copy. The house style on
// dashes and tell-words governs what we write; a speaker's own biography or talk title,
// recovered verbatim from the summit's database, is quoted material and is not ours to
// repunctuate. This is the same reasoning that keeps quoted speaker fields out of the
// banned-word check below.
const QUOTED_SOURCES = [
  join('src', 'data', 'bios-2026.ts'),
  join('src', 'data', 'programme-2026.ts'),
]

// editions.ts holds both: our own prose (tagline, summary, stats) and each speaker's name and
// talk title. Only the quoted lines of that one file are exempt, so a stray em dash in copy we
// wrote still fails. A speaker entry is a single line beginning with `{ name:`.
const QUOTED_LINES_IN = join('src', 'data', 'editions.ts')
const quotedLine = (line: string) => /^\s*\{ name: '/.test(line)

function sourceFiles(): string[] {
  const out: string[] = ['README.md']
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name)
      if (entry.isDirectory()) walk(p)
      else if (/\.(astro|ts|css|md)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) && !QUOTED_SOURCES.includes(p))
        out.push(p)
    }
  }
  walk('src')
  return out
}

// English-authored data strings (Persian fields are left alone).
//
// Speaker names, affiliations and talk titles are deliberately NOT included. They are quoted from
// the event, not written here, and one real 2026 talk title contains a word on the list below.
// Editing a speaker's title to satisfy a house style rule would misquote them, so the rule covers
// the copy this site authors and stops there.
const dataStrings: string[] = []
for (const e of editions) {
  dataStrings.push(e.title, e.dates, e.tagline, e.summary, e.recordingsNote ?? '')
  e.stats.forEach((s) => dataStrings.push(s.label))
  e.disciplines.forEach((d) => dataStrings.push(d.name))
  e.countries.forEach((c) => dataStrings.push(c))
}
dataStrings.push(site.name, site.tagline, site.description)
site.socials.forEach((s) => dataStrings.push(s.label))
for (const n of news) {
  dataStrings.push(n.title, n.excerpt, n.category)
  n.body?.forEach((p) => dataStrings.push(p))
}

const BANNED = [
  /\bcomprehensive\b/i,
  /\bseamless(ly)?\b/i,
  /\bleverages?\b/i,
  /\bleverag(ed|ing)\b/i,
  /\butiliz(e|es|ed|ing)\b/i,
  /\brobust\b/i,
  /\bdelves?\b/i,
  /\btapestry\b/i,
  /\bempowering\b/i,
  /\bintricate\b/i,
  /\bnuanced\b/i,
  /\bcutting-edge\b/i,
  /\bworld-class\b/i,
]

describe('site copy stays clean', () => {
  it('has no em dash, en dash, middot or ellipsis in any source file', () => {
    const hits: string[] = []
    for (const file of sourceFiles()) {
      // Quoted speaker lines are skipped only in the one file that mixes them with our own
      // copy. Everywhere else the whole file is ours and the house style applies to all of it.
      const raw = readFileSync(file, 'utf8')
      const text =
        file === QUOTED_LINES_IN
          ? raw.split('\n').filter((line) => !quotedLine(line)).join('\n')
          : raw
      for (const [ch, name] of Object.entries(FORBIDDEN_CHARS)) {
        if (text.includes(ch)) hits.push(`${name} in ${file}`)
      }
    }
    expect(hits, hits.join(' | ')).toEqual([])
  })

  it('uses none of the banned words in the data copy', () => {
    const hits = dataStrings.filter((s) => BANNED.some((re) => re.test(s)))
    expect(hits, hits.join(' | ')).toEqual([])
  })
})
