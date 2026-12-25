import { describe, it, expect } from 'vitest'
import { editions, pastEditions, getEdition, allAffiliations, allTalks, getTalk, talkSlug, hasTalkPage } from './editions'

describe('editions data', () => {
  it('has editions with the required shape', () => {
    expect(editions.length).toBeGreaterThan(0)
    for (const e of editions) {
      expect(e.slug).toMatch(/^[a-z0-9-]+$/)
      expect(e.title.length).toBeGreaterThan(0)
      expect(['Online', 'In person', 'Hybrid']).toContain(e.format)
      expect(e.stats.length).toBeGreaterThan(0)
      expect(e.speakers.length).toBeGreaterThan(0)
    }
  })

  it('uses a unique slug per edition', () => {
    const slugs = editions.map((e) => e.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('orders past editions newest first', () => {
    const years = pastEditions.map((e) => e.year)
    expect(years).toEqual([...years].sort((a, b) => b - a))
  })

  it('finds an edition by slug', () => {
    const first = pastEditions[0]
    expect(getEdition(first.slug)?.slug).toBe(first.slug)
    expect(getEdition('does-not-exist')).toBeUndefined()
  })

  it('lists distinct affiliations', () => {
    expect(allAffiliations.length).toBe(new Set(allAffiliations).size)
    expect(allAffiliations.length).toBeGreaterThan(0)
  })

  it('links every talk with an https url', () => {
    for (const e of editions) {
      for (const s of e.speakers) {
        if (s.url) expect(s.url).toMatch(/^https:\/\//)
      }
    }
  })

  it('gives every talk a non-empty slug, unique within its edition', () => {
    for (const e of editions) {
      // Only the speakers who get a page. A slug is derived from the name, which for twelve of
      // the 2026 speakers is written in Persian letters and derives to nothing, so those carry a
      // recorded slug instead and `talkSlug` is the function that knows the difference.
      const slugs = e.speakers.filter(hasTalkPage).map((s) => talkSlug(s))
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  it('gives a slug to every speaker whose name is not written in Latin letters', () => {
    // Without one the URL would be empty and two such speakers would collide.
    for (const e of editions) {
      for (const s of e.speakers) {
        if (!/^[\x20-\x7E]+$/.test(s.name)) expect(s.slug, s.name).toMatch(/^[a-z0-9-]+$/)
      }
    }
  })

  it('resolves every talk through getTalk', () => {
    // A talk page exists for each speaker with a title in either language, and for nobody else.
    expect(allTalks.length).toBe(editions.reduce((n, e) => n + e.speakers.filter(hasTalkPage).length, 0))
    for (const t of allTalks) {
      const found = getTalk(t.edition.slug, t.slug)
      expect(found?.speaker.name).toBe(t.speaker.name)
    }
    expect(getTalk('2025', 'nobody-here')).toBeUndefined()
  })
})
