import { describe, expect, it } from 'vitest'
import { pastEditions, speakerSlug, hasTalkPage } from './editions'
import { bios2026, isBioHeading } from './bios-2026'
import { dayLabel, minutesBetween, toTehran } from '../lib/programme-time'

const ed2026 = pastEditions.find((e) => e.slug === '2026')!
const rows = (ed2026.programme ?? []).flatMap((day) => day.sessions.map((session) => ({ day, session })))
const slugOf = (s: { slug?: string; name: string }) => s.slug || speakerSlug(s.name)

describe('the programme joins to the talk pages', () => {
  it('gives each 2026 talk page at most one session row', () => {
    for (const speaker of ed2026.speakers) {
      const hits = rows.filter((r) => r.session.speakerSlug === slugOf(speaker))
      expect(hits.length, slugOf(speaker)).toBeLessThanOrEqual(1)
    }
  })

  it('names only speakers the edition has', () => {
    // A row pointing at a slug with no speaker would silently show its time on no page at all.
    const known = new Set(ed2026.speakers.map(slugOf))
    const orphans = rows
      .map((r) => r.session.speakerSlug)
      .filter((s): s is string => typeof s === 'string')
      .filter((s) => !known.has(s))
    expect(orphans).toEqual([])
  })

  it('leaves exactly the two panels without a time', () => {
    // The database never gave the two discussion panels a slot of their own, so their pages
    // omit the line rather than invent one. If this list grows, a join has come apart.
    const without = ed2026.speakers
      .filter(hasTalkPage)
      .filter((s) => !rows.some((r) => r.session.speakerSlug === slugOf(s)))
      .map(slugOf)
      .sort()
    expect(without).toEqual(['ahmad-taherkhani', 'hamed-azizi'])
  })

  it('converts a stored instant to the Tehran clock the summit ran on', () => {
    expect(toTehran('04:30')).toBe('08:00')
    expect(toTehran('16:40')).toBe('20:10')
    expect(minutesBetween('09:50', '10:30')).toBe(40)
    expect(dayLabel('2026-10-28')).toBe('28 October 2026')
  })

  it('keeps every session inside the day it is filed under', () => {
    // toTehran adds a plain offset, which is only honest while no slot crosses midnight.
    for (const { session } of rows) {
      const [h, m] = session.start.split(':').map(Number)
      expect(h * 60 + m + 210, session.start).toBeLessThan(24 * 60)
      expect(minutesBetween(session.start, session.end), `${session.start} to ${session.end}`).toBeGreaterThan(0)
    }
  })
})

describe('biography headings', () => {
  const marked = Object.entries(bios2026).flatMap(([slug, b]) =>
    (['bio', 'bioFa'] as const).flatMap((k) => (b[k] ?? []).map((p, i) => ({ slug, k, p, i, head: isBioHeading(p, i) }))),
  )

  it('marks the section headings and nothing else', () => {
    const heads = marked.filter((m) => m.head)
    expect(heads.length).toBe(23)
    expect([...new Set(heads.map((h) => h.slug))].sort()).toEqual([
      'abolfazl-sajedi',
      'ahmad-taherkhani',
      'hamed-azizi',
      'sajjad-gharaghani',
    ])
  })

  it('never takes the opening line for a heading', () => {
    // The first paragraph is where a one line tagline sits, and a tagline is not a section.
    expect(marked.filter((m) => m.head && m.i === 0)).toEqual([])
  })

  it('leaves every heading free of sentence punctuation', () => {
    for (const h of marked.filter((m) => m.head)) expect(h.p.trim(), h.slug).not.toMatch(/[.!?]$/)
  })
})
