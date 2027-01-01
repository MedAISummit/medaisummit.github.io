import { describe, it, expect } from 'vitest'
import { editions, talkSlug, allTalks, profileLabel } from './editions'
import { programme2026 } from './programme-2026'
import { committee2026 } from './committee-2026'
import { bios2026 } from './bios-2026'
import { archiveQuestions } from './faq-2026'
import { objectives2026Fa } from './objectives-2026'

const edition2026 = editions.find((e) => e.slug === '2026')!

// Both databases had a few rows with a person typed into the title box. Comparing the raw
// strings misses them, because the title drops the honorific the speaker field carries, so
// both sides are reduced to bare words first. A title that OPENS with an honorific is a name
// on its own evidence: a real talk title does not begin "Dr." or the Persian for it.
const HONORIFICS = new Set([
  'dr', 'prof', 'professor', 'eng', 'mr', 'ms', 'mrs',
  '\u062f\u06a9\u062a\u0631', '\u067e\u0631\u0648\u0641\u0633\u0648\u0631', '\u0645\u0647\u0646\u062f\u0633', '\u0627\u0633\u062a\u0627\u062f', '\u0622\u0642\u0627\u06cc', '\u062e\u0627\u0646\u0645',
])
const bare = (name = '') => {
  const words = name.replace(/\u200c/g, ' ').split(/\s+/).filter(Boolean)
  while (words.length && HONORIFICS.has(words[0].replace(/\./g, '').toLowerCase())) words.shift()
  return words.map((w) => w.replace(/[.,:;!?]/g, '').toLowerCase()).join(' ')
}
const opensWithHonorific = (text = '') => {
  const first = text.replace(/\u200c/g, ' ').split(/\s+/).filter(Boolean)[0]
  return Boolean(first) && HONORIFICS.has(first.replace(/\./g, '').toLowerCase())
}
const looksLikeName = (text: string | undefined, speaker: string | undefined) => {
  if (!text?.trim()) return false
  if (opensWithHonorific(text)) return true
  const stripped = bare(text)
  return Boolean(stripped) && Boolean(speaker) && stripped === bare(speaker)
}
const ARABIC_SCRIPT = /[\u0600-\u06FF]/

describe('the 2026 programme', () => {
  it('is attached to the 2026 edition and to no other', () => {
    expect(edition2026.programme).toBe(programme2026)
    expect(editions.filter((e) => e.programme).map((e) => e.slug)).toEqual(['2026'])
  })

  it('covers the three days the summit ran', () => {
    expect(programme2026.map((d) => d.date)).toEqual(['2026-10-28', '2026-10-29', '2026-10-30'])
  })

  it('holds every session, each with a real title in at least one language', () => {
    const all = programme2026.flatMap((d) => d.sessions)
    expect(all).toHaveLength(52)
    for (const s of all) {
      expect(Boolean(s.title?.trim() || s.titleFa?.trim()), `${s.start} has no title`).toBe(true)
    }
  })

  it('pins how many titles are missing, so a regeneration cannot quietly lose more', () => {
    // Three rows in the live databases had a speaker's name where a title belongs. A name is
    // not a title, so it is dropped rather than printed, which leaves that language blank. The
    // other language carries the real title in all three cases. These counts are pinned: if a
    // future regeneration drops a fourth, this fails rather than shipping a thinner programme.
    const all = programme2026.flatMap((d) => d.sessions)
    expect(all.filter((s) => !s.title?.trim())).toHaveLength(1)
    expect(all.filter((s) => !s.titleFa?.trim())).toHaveLength(2)
  })

  it('shows a real title in each language, not a slug, a repeat, a name, or the wrong script', () => {
    // Each of these shapes was a real defect in the live data: a bare slug left where a title
    // was never entered, the Persian line printed twice, the speaker's name standing in for a
    // title, and Persian text sitting in the English field.
    const slugShaped = /^[a-z0-9]+(-[a-z0-9]+)*$/
    const problems: string[] = []
    for (const s of programme2026.flatMap((d) => d.sessions)) {
      const at = `${s.start} ${s.speaker ?? s.kind}`
      if (s.title) {
        if (slugShaped.test(s.title)) problems.push(`slug as title at ${at}: ${s.title}`)
        if (ARABIC_SCRIPT.test(s.title)) problems.push(`Persian text in the English title at ${at}`)
        if (looksLikeName(s.title, s.speaker)) problems.push(`name as title at ${at}: ${s.title}`)
      }
      if (s.titleFa) {
        if (slugShaped.test(s.titleFa)) problems.push(`slug as Persian title at ${at}`)
        if (!ARABIC_SCRIPT.test(s.titleFa)) problems.push(`no Persian in the Persian title at ${at}`)
        if (opensWithHonorific(s.titleFa)) problems.push(`name as Persian title at ${at}: ${s.titleFa}`)
      }
      if (s.title && s.titleFa && s.title.trim() === s.titleFa.trim()) {
        problems.push(`the two titles are the same at ${at}`)
      }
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
    const known = new Set(allTalks.filter((t) => t.edition.slug === '2026').map((t) => t.slug))
    for (const s of programme2026.flatMap((d) => d.sessions)) {
      if (s.speakerSlug) expect(known.has(s.speakerSlug), s.speakerSlug).toBe(true)
    }
  })

  it('links every talk whose speaker has a page, and names a speaker on every talk', () => {
    // A talk page exists only where an English talk title survived. Wherever one does, the
    // programme row must link it, or the schedule silently hides a page the site already
    // builds. This caught seven rows whose titles were backfilled from the English database.
    const pages = new Map(
      allTalks.filter((t) => t.edition.slug === '2026').map((t) => [bare(t.speaker.name), t.slug]),
    )
    const problems: string[] = []
    for (const s of programme2026.flatMap((d) => d.sessions).filter((s) => s.kind === 'talk')) {
      if (!s.speaker?.trim()) {
        problems.push(`talk at ${s.start} names no speaker`)
        continue
      }
      const page = pages.get(bare(s.speaker))
      if (page && s.speakerSlug !== page) problems.push(`${s.speaker} has page ${page} but the row links ${s.speakerSlug ?? 'nothing'}`)
    }
    expect(problems, problems.join(' | ')).toEqual([])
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

  it('gives every member a name in Latin letters', () => {
    // Four members had no English locale row. Two were confirmed by the owner on 1 January 2027,
    // each backed by a contributor certificate naming them in a role matching their CMS committee
    // and by their own personal link. The owner then asked for the other two to be rendered from
    // the Persian; the spelling of each comes from the file the Tehran site stored that person's
    // portrait under, which is the only other place either name was written in Latin letters.
    const persianOnly = committee2026
      .flatMap((c) => c.members)
      .filter((m) => !/[A-Za-z]/.test(m.name))
    expect(persianOnly).toHaveLength(0)
  })

  it('keeps the Persian name beside each English one written here', () => {
    // A spelling supplied here replaces the heading, it does not erase what the database
    // recorded, so the Persian stays on the row and a later regeneration cannot drop it.
    const byName = new Map(committee2026.flatMap((c) => c.members).map((m) => [m.name, m]))
    for (const name of [
      'Elham Dehghani',
      'Mohammad Hossein Kazemi',
      'Leeza',
      'Mohammad Hossein Taha',
    ]) {
      expect(byName.get(name), name).toBeDefined()
      expect(byName.get(name)!.nameFa, name).toMatch(/[\u0600-\u06FF]/)
    }
  })

  it('claims no surname the roster itself never held', () => {
    // The portrait filename that gave the spelling 'Leeza' also carried a surname, Reyaz, which
    // the committees page never published. The archive shows the given name the page showed.
    expect(JSON.stringify(committee2026)).not.toMatch(/Reyaz/i)
  })

  it('carries no contact address, which the public page never showed', () => {
    expect(JSON.stringify(committee2026)).not.toMatch(/@/)
  })
})

describe('the 2026 biographies', () => {
  it('are keyed by a talk slug on the 2026 edition', () => {
    const known = new Set(edition2026.speakers.map((s) => talkSlug(s)))
    for (const slug of Object.keys(bios2026)) expect(known.has(slug), slug).toBe(true)
  })

  it('reach a page that exists, with one named exception', () => {
    // A biography is only ever shown on a talk page, so one keyed to a speaker with no page can
    // never appear. Exactly one is in that position: his talk title was recorded in neither
    // language, so there is no heading to put a page under. The biography is real and kept, and
    // it appears the moment a title does. The slug is named rather than counted, so a second
    // speaker falling into the same gap fails this instead of hiding behind the same number.
    const pages = new Set(allTalks.filter((t) => t.edition.slug === '2026').map((t) => t.slug))
    const unreachable = Object.keys(bios2026).filter((slug) => !pages.has(slug))
    expect(unreachable).toEqual(['moein-farghani'])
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
    const blob = JSON.stringify([programme2026, committee2026, bios2026, editions, archiveQuestions, objectives2026Fa])
    expect(blob).not.toMatch(/t\.me\/\+/)
    expect(blob).not.toMatch(/skyroom/i)
    expect(blob).not.toMatch(/chat\.whatsapp/i)
    // The Persian spelling of the meeting room, which the Latin pattern above cannot see.
    expect(blob).not.toMatch(/\u0627\u0633\u06a9\u0627\u06cc\u200c?\u0631\u0648\u0645/)
  })
})

describe('speaker roles and profile links', () => {
  const ed2026 = editions.find((e) => e.slug === '2026')!
  const ed2025 = editions.find((e) => e.slug === '2025')!

  // What the two databases actually held for the 2026 speakers. Pinned so that a regeneration
  // that silently drops a field is a failing test rather than a quieter page.
  it('carry what the databases recorded', () => {
    expect(ed2026.speakers.filter((s) => s.role).length).toBe(35)
    expect(ed2026.speakers.filter((s) => s.profile).length).toBe(33)
    expect(ed2026.speakers.filter((s) => s.affiliation).length).toBe(35)
  })

  // The 2025 edition's speaker records never held a role or a social link, only an affiliation.
  // This states what was migrated; it is not a rule against adding more if a source turns up.
  it('are a 2026 record, because 2025 held neither', () => {
    expect(ed2025.speakers.filter((s) => s.role || s.profile)).toHaveLength(0)
    expect(ed2025.speakers.filter((s) => s.affiliation).length).toBe(15)
  })

  it('state the role in English', () => {
    for (const s of ed2026.speakers) {
      if (s.role) expect(s.role, s.name).not.toMatch(/[\u0600-\u06FF]/)
    }
  })

  // One stored 'linkedin' row was the admin form a staff member had open at the time
  // (/admin/collections/speakers/create), and the two sites it would point at are both gone, so
  // a profile link may never lead back to either.
  it('lead somewhere that still answers', () => {
    for (const s of editions.flatMap((e) => e.speakers)) {
      if (!s.profile) continue
      expect(s.profile, s.name).toMatch(/^https:\/\//)
      expect(s.profile, s.name).not.toMatch(/medaisummit\.(ir|org)/i)
      expect(s.profile, s.name).not.toMatch(/\/admin\//)
    }
  })

  it('are labelled by where they actually go', () => {
    expect(profileLabel('https://www.linkedin.com/in/someone')).toBe('Profile on LinkedIn')
    expect(profileLabel('https://linkedin.com/in/someone')).toBe('Profile on LinkedIn')
    expect(profileLabel('https://thisiskazzi.github.io/')).toBe('Website')
    // A host that merely contains the string is not LinkedIn.
    expect(profileLabel('https://linkedin.com.example.org/x')).toBe('Website')
  })
})

describe('the questions kept from the summit FAQ', () => {
  it('are the five whose answers outlived the event', () => {
    expect(archiveQuestions).toHaveLength(5)
  })

  it('carry both languages in full', () => {
    for (const q of archiveQuestions) {
      expect(q.question.length, q.question).toBeGreaterThan(10)
      expect(q.answer.length, q.question).toBeGreaterThan(0)
      expect(q.answerFa.length, q.question).toBeGreaterThan(0)
      expect(q.questionFa, q.question).toMatch(/[\u0600-\u06FF]/)
      expect(q.answerFa.join(' '), q.question).toMatch(/[\u0600-\u06FF]/)
      // The first run of the generator wrote five empty Persian answers without complaining,
      // because it tested a list as though it were a string.
      for (const p of q.answerFa) expect(p.trim().length, q.question).toBeGreaterThan(0)
    }
  })

  // The sixteen that were dropped were dropped for naming one of these. If one comes back into
  // this file, the answer is describing something the archive cannot do.
  it('promise nothing this site no longer does', () => {
    const blob = JSON.stringify(archiveQuestions)
    for (const dead of [
      /pricing page/i,
      /your account/i,
      /confirmation/i,
      /attendee channel/i,
      /private channel/i,
      /\bregist(er|ration)\b/i,
      /contact (page|the team)/i,
      /medaisummit\.(org|ir)/i,
      /certificate/i,
    ]) {
      expect(blob, String(dead)).not.toMatch(dead)
    }
  })
})

describe('the objectives the summit set itself', () => {
  it('are the six that survived, in the one language they were written in', () => {
    expect(objectives2026Fa).toHaveLength(6)
    for (const o of objectives2026Fa) {
      expect(o, o.slice(0, 30)).toMatch(/[\u0600-\u06FF]/)
      expect(o.trim().length, o.slice(0, 30)).toBeGreaterThan(30)
    }
  })

  // Only one database held them and it held them in Persian. A row appearing in English would
  // mean a translation had been made somewhere, and it was not made here.
  it('are not quietly translated', () => {
    for (const o of objectives2026Fa) {
      const latin = (o.match(/[A-Za-z]/g) ?? []).length
      expect(latin, o.slice(0, 30)).toBeLessThan(10)
    }
  })
})
