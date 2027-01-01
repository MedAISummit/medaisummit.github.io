import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { editions } from './editions'

const DIR = join(process.cwd(), 'public', 'og')

/** Width and height straight out of a JPEG's SOF marker. */
function jpegSize(path: string): { width: number; height: number } | null {
  const b = readFileSync(path)
  if (b[0] !== 0xff || b[1] !== 0xd8) return null
  let i = 2
  while (i < b.length - 9) {
    if (b[i] !== 0xff) { i++; continue }
    const marker = b[i + 1]
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) }
    }
    i += 2 + b.readUInt16BE(i + 2)
  }
  return null
}

describe('link preview cards', () => {
  const cards = readdirSync(DIR).filter((f) => f.endsWith('.jpg'))

  it('are JPEG, because SVG previews as nothing', () => {
    // The card was an SVG until January 2027. No preview crawler reads SVG as an
    // image, and its text was set in Georgia and Segoe UI, which the Linux boxes
    // that render previews do not have, so every shared link was a blank panel.
    expect(cards.length).toBeGreaterThan(0)
    expect(readdirSync(DIR).filter((f) => f.endsWith('.svg'))).toEqual([])
  })

  it('are all exactly 1200 by 630', () => {
    // The head declares these numbers rather than measuring them, so a card of a
    // different size would have a width and height that lie about it.
    const wrong = cards
      .map((f) => ({ f, size: jpegSize(join(DIR, f)) }))
      .filter(({ size }) => size?.width !== 1200 || size?.height !== 630)
      .map(({ f, size }) => `${f} is ${size?.width}x${size?.height}`)
    expect(wrong).toEqual([])
  })

  it('every edition has a card of its own', () => {
    const missing = editions
      .filter((e) => !existsSync(join(DIR, `og-${e.slug}.jpg`)))
      .map((e) => e.slug)
    expect(missing).toEqual([])
  })

  it('no card is left behind that nothing points at', () => {
    const pointed = new Set(['og.jpg', 'og-about.jpg', 'og-news.jpg', ...editions.map((e) => `og-${e.slug}.jpg`)])
    expect(cards.filter((f) => !pointed.has(f))).toEqual([])
  })
})
