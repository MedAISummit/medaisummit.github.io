import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import { allPhotos, editionPhotos, aboutPhotos, type Photo } from './photos'
import { editions } from './editions'
import { committee2026 } from './committee-2026'

const PUBLIC_PHOTOS = join('public', 'photos')
const filesOnDisk = () => readdirSync(PUBLIC_PHOTOS).filter((f) => f.endsWith('.webp'))

describe('the photographs', () => {
  it('each point at a file that is actually there', () => {
    for (const p of allPhotos) {
      expect(p.src.startsWith('/photos/'), p.src).toBe(true)
      expect(existsSync(join('public', p.src.slice(1))), p.src).toBe(true)
    }
  })

  it('use every file that was prepared', () => {
    // Two pictures were built and then listed nowhere, so they shipped in the repository and
    // appeared on no page. A file with no record is either a page that was never finished or
    // weight nobody asked for, and both are worth failing over.
    const used = new Set(allPhotos.map((p) => p.src.replace('/photos/', '')))
    const unused = filesOnDisk().filter((f) => !used.has(f))
    expect(unused, `prepared but shown nowhere: ${unused.join(', ')}`).toEqual([])
  })

  it('are listed once each', () => {
    const srcs = allPhotos.map((p) => p.src)
    expect(new Set(srcs).size).toBe(srcs.length)
  })

  it('carry a description for a reader who cannot see them', () => {
    for (const p of allPhotos) {
      expect(p.alt.trim().length, p.src).toBeGreaterThan(20)
      expect(p.caption.trim().length, p.src).toBeGreaterThan(10)
      // The caption sits under the picture and the alt stands in for it. One repeated as the
      // other tells a screen reader nothing the caption has not already said.
      expect(p.alt.trim(), p.src).not.toBe(p.caption.trim())
    }
  })

  it('name nobody', () => {
    // The channel captioned these as group photographs and named no one in them. Putting a name
    // under a face the summit left unnamed is the archive making a claim of its own.
    const people = [
      ...editions.flatMap((e) => e.speakers.map((s) => s.name)),
      ...committee2026.flatMap((c) => c.members.map((m) => m.name)),
    ].map((n) => n.replace(/^(Dr\.?|Prof\.?)\s+/i, '').trim())
    const text = allPhotos.map((p) => `${p.alt} ${p.caption}`).join(' ')
    const named = people.filter((n) => n.includes(' ') && text.includes(n))
    expect(named, `named in a caption: ${named.join(', ')}`).toEqual([])
  })

  it('belong to an edition that happened', () => {
    const years = new Set(editions.map((e) => e.year))
    for (const p of allPhotos) expect(years.has(p.year), `${p.src} is dated ${p.year}`).toBe(true)
  })

  it('are grouped under real edition slugs', () => {
    const slugs = new Set(editions.map((e) => e.slug))
    for (const slug of Object.keys(editionPhotos)) expect(slugs.has(slug), slug).toBe(true)
    // An edition page opens on a tall plate beside its summary, so each group needs one.
    for (const [slug, group] of Object.entries(editionPhotos)) {
      expect(group.length, slug).toBeGreaterThan(0)
      expect(group.some((p: Photo) => p.shape === 'tall'), `${slug} has no upright picture`).toBe(true)
    }
  })

  it('keep the about pair off every other page', () => {
    const elsewhere = new Set(Object.values(editionPhotos).flat().map((p) => p.src))
    for (const p of aboutPhotos) expect(elsewhere.has(p.src), p.src).toBe(false)
  })
})
