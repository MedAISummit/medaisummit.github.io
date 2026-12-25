import { describe, it, expect } from 'vitest'
import { editions, talkSlug } from './editions'
import { programme2026 } from './programme-2026'
import { committee2026 } from './committee-2026'
import { bios2026 } from './bios-2026'

const edition2026 = editions.find((e) => e.slug === '2026')!

describe('the 2026 programme', () => {
  it('is attached to the 2026 edition and to no other', () => {
    expect(edition2026.programme).toBe(programme2026)
    expect(editions.filter((e) => e.programme).map((e) => e.slug)).toEqual(['2026'])
  })

  it('covers the three days the summit ran', () => {
    expect(programme2026.map((d) => d.date)).toEqual(['2026-10-28', '2026-10-29', '2026-10-30'])
  })

  it('holds every session, each with a title in both languages', () => {
    const all = programme2026.flatMap((d) => d.sessions)
    expect(all).toHaveLength(52)
    for (const s of all) {
      expect(s.title.trim()).not.toBe('')
      expect(s.titleFa.trim()).not.toBe('')
    }
  })

  it('shows a real English title, not a slug, a repeat of the Persian, or a name', () => {
    // The Persian database left a speaker slug in the title field wherever the title was never
    // entered, and its English rows are patchy. English titles therefore come from the .org
    // database, which was the English site. Each of these three shapes was a real defect:
    // a bare slug, the Persian line printed twice, and the speaker's name standing in.
    const slugShaped = /^[a-z0-9]+(-[a-z0-9]+)*$/
    const problems: string[] = []
    for (const s of programme2026.flatMap((d) => d.sessions)) {
      if (!s.title?.trim()) problems.push(`empty title at ${s.start}`)
      else if (slugShaped.test(s.title)) problems.push(`slug as title: ${s.title}`)
      else if (s.title.trim() === s.titleFa.trim()) problems.push(`title repeats the Persian: ${s.title}`)
      else if (s.speaker && s.title.trim() === s.speaker.trim()) problems.push(`name as title: ${s.title}`)
    }
    expect(problems, problems.join(' | ')).toEqual([])
  })

  it('runs each session forwards and inside one Tehran day', () => {
    const minutes = (hhmm: string) => {
      const [h, m] = hhmm.split(':').map(Number)
      return h * 60 + m
    }
    for (const day of programme2026) {
      for (const s of day.sessions) {
        expect(/^\d\d:\d\d$/.test(s.start)).toBe(true)
        expect(/^\d\d:\d\d$/.test(s.end)).toBe(true)
        expect(minutes(s.end)).toBeGreaterThan(minutes(s.start))
        // Tehran is UTC+03:30; the page adds a flat offset, which is only honest while no
        // session crosses midnight there.
        expect(minutes(s.end) + 210).toBeLessThan(24 * 60)
      }
      const starts = day.sessions.map((s) => minutes(s.start))
      expect(starts).toEqual([...starts].sort((a, b) => a - b))
    }
  })

  it('only links a talk page that exists', () => {
    const known = new Set(edition2026.speakers.filter((s) => s.talk).map((s) => talkSlug(s)))
    for (const s of programme2026.flatMap((d) => d.sessions)) {
      if (s.speakerSlug) expect(known.has(s.speakerSlug)).toBe(true)
    }
  })
})

describe('the 2026 figures', () => {
  it('states a speaker count a visitor can verify by counting the list', () => {
    const stat = edition2026.stats.find((s) => s.label === 'Speakers')
    expect(stat).toBeDefined()
    expect(Number(stat!.value)).toBe(edition2026.speakers.length)
  })

  it('states a talk count matching the talk sessions in the programme', () => {
    // Not every talk has its own page: a talk whose title survived only in Persian is listed
    // in the programme and on the speaker card but has no English page to link to.
    const stat = edition2026.stats.find((s) => s.label === 'Talks')
    const sessions = programme2026.flatMap((d) => d.sessions).filter((s) => s.kind === 'talk')
    expect(Number(stat!.value)).toBe(sessions.length)
  })
})

describe('the 2026 team', () => {
  it('is attached to the 2026 edition', () => {
    expect(edition2026.committee).toBe(committee2026)
  })

  it('names every member of all three groups', () => {
    // The advisory board was live on the old page: the SHOW_ADVISORS flag was true.
    expect(committee2026.map((c) => c.key)).toEqual(['advisory', 'organizing', 'executive'])
    const members = committee2026.flatMap((c) => c.members)
    expect(members).toHaveLength(37)
    for (const m of members) expect(m.name.trim()).not.toBe('')
  })

  it('falls back to the Persian name for exactly the four who have no English one', () => {
    // Four organizing members have no English locale row. The contribution certificates carry
    // Latin names but no Persian ones, so there is nothing to join on, and transliterating a
    // person's name from Persian is how you credit the wrong person. The Persian name stands
    // until the owner supplies the spellings. This count is pinned so it cannot grow unnoticed.
    const persianOnly = committee2026
      .flatMap((c) => c.members)
      .filter((m) => !/[A-Za-z]/.test(m.name))
    expect(persianOnly).toHaveLength(4)
  })

  it('carries no contact address, which the public page never showed', () => {
    expect(JSON.stringify(committee2026)).not.toMatch(/@/)
  })
})

describe('the 2026 biographies', () => {
  it('are keyed by a talk slug on the 2026 edition', () => {
    const known = new Set(edition2026.speakers.map((s) => talkSlug(s)))
    for (const slug of Object.keys(bios2026)) expect(known.has(slug)).toBe(true)
  })

  it('hold at least one paragraph wherever they exist', () => {
    for (const [slug, p] of Object.entries(bios2026)) {
      expect(Boolean(p.bio?.length || p.bioFa?.length), slug).toBe(true)
    }
  })
})

describe('nothing gated reached the archive', () => {
  // These were behind payment or a sign-in on the live site: the paid recordings channel, the
  // in-person attendees channel and the live meeting room. The public Telegram channel is fine.
  it('publishes no private invite link or meeting room', () => {
    const blob = JSON.stringify([programme2026, committee2026, bios2026, editions])
    expect(blob).not.toMatch(/t\.me\/\+/)
    expect(blob).not.toMatch(/skyroom/i)
    expect(blob).not.toMatch(/chat\.whatsapp/i)
  })
})
