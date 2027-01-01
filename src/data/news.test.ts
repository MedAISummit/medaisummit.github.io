import { describe, it, expect } from 'vitest'
import { news, sortedNews, featuredNews, restNews } from './news'
import { allPhotos } from './photos'
import { editions, allTalks } from './editions'

describe('news', () => {
  it('every photograph on a story is one the archive describes', () => {
    const unknown = news
      .filter((n) => n.image && !allPhotos.some((p) => p.src === n.image))
      .map((n) => `${n.slug} -> ${n.image}`)
    expect(unknown).toEqual([])
  })

  it('a story never illustrates itself with the other edition', () => {
    // A 2026 photograph sat on a story dated November 2025 for exactly one
    // commit. The picture and the story have to be from the same year, or the
    // page shows a reader one edition while telling them about the other.
    const wrong = news
      .filter((n) => n.image)
      .map((n) => ({ n, photo: allPhotos.find((p) => p.src === n.image)! }))
      .filter(({ n, photo }) => photo.year !== Number(n.date.slice(0, 4)) && !n.body?.some((p) => p.includes(String(photo.year))))
      .map(({ n, photo }) => `${n.slug} (${n.date}) uses a ${photo.year} photograph`)
    expect(wrong).toEqual([])
  })

  it('is sorted newest first by a comparator that is consistent on a tie', () => {
    for (let i = 1; i < sortedNews.length; i++) {
      expect(sortedNews[i - 1].date >= sortedNews[i].date).toBe(true)
    }
    // A comparator returning -1 in both directions for equal dates is not a
    // comparator, and two of these stories share a date.
    const dates = news.map((n) => n.date)
    expect(new Set(dates).size).toBeLessThan(dates.length)
  })

  it('the lead story is the newest edition, and appears once', () => {
    expect(featuredNews.slug).toBe('second-edition-on-the-record')
    expect(restNews).not.toContain(featuredNews)
    expect(restNews.length).toBe(news.length - 1)
  })

  it('no story offers something the summit can no longer give', () => {
    // Offers, not facts. "449 people registered" is a fact about a finished
    // edition; "register now" would be an offer nobody can honour.
    const retired = [/call for talks/i, /next edition/i, /tell the team/i, /sign ?up/i, /register (now|here|today)/i, /follow to hear/i]
    const text = news.flatMap((n) => [n.title, n.excerpt, ...(n.body ?? [])]).join(' ')
    expect(retired.filter((r) => r.test(text))).toEqual([])
  })

  it('every internal link a story makes resolves to a page that exists', () => {
    // Built from the same list the talk pages are generated from, so this test
    // fails if a story links to a page that getStaticPaths would not create.
    const talkSlugs = new Set(allTalks.map((t) => `/editions/${t.edition.slug}/${t.slug}`))
    const internal = news.filter((n) => n.href?.startsWith('/'))
    expect(internal.length).toBeGreaterThan(0)
    const broken = internal
      .filter((n) => !talkSlugs.has(n.href!) && !editions.some((e) => n.href === `/editions/${e.slug}`))
      .map((n) => `${n.slug} -> ${n.href}`)
    expect(broken).toEqual([])
  })
})
