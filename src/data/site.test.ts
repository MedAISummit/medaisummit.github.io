import { describe, expect, it } from 'vitest'
import { fileUrl, pageUrl, site } from './site'

describe('page addresses', () => {
  // GitHub Pages serves /verify/ and 301s /verify to it. The markup has to use the form the
  // server serves: a canonical at one form beside an hreflang at the other is a page arguing
  // with itself, which is how this archive lost indexing on its previous two domains.
  it('ends a page address in a slash', () => {
    expect(pageUrl('/verify')).toBe('https://medaisummit.github.io/verify/')
    expect(pageUrl('/verify/')).toBe('https://medaisummit.github.io/verify/')
    expect(pageUrl('/editions/2026')).toBe('https://medaisummit.github.io/editions/2026/')
  })

  it('leaves the root alone rather than doubling its slash', () => {
    expect(pageUrl('/')).toBe('https://medaisummit.github.io/')
  })

  it('accepts a full URL and returns the same one form', () => {
    expect(pageUrl('https://medaisummit.github.io/news/x')).toBe('https://medaisummit.github.io/news/x/')
  })

  it('never puts a slash after a file', () => {
    // A file is served at exactly its own path. /icon-512.png/ is a 404.
    expect(fileUrl('/icon-512.png')).toBe('https://medaisummit.github.io/icon-512.png')
    expect(fileUrl('/og/og-news.jpg')).toBe('https://medaisummit.github.io/og/og-news.jpg')
  })

  it('keeps the site root free of a trailing slash, so nothing doubles it', () => {
    expect(site.url.endsWith('/')).toBe(false)
  })
})
