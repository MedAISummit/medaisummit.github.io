import { readdirSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import { allPhotos, editionPhotos, aboutPhotos, type Photo } from './photos'
import { editions } from './editions'
import { committee2026 } from './committee-2026'

const PUBLIC_PHOTOS = join('public', 'photos')

// A lossy WebP carries its size in the VP8 frame header: the three byte start code 9d 01 2a,
// then width and height as little endian 14 bit values. Read here rather than through an image
// library so the test stays a plain file read.
function webpSize(path: string): { width: number; height: number } | null {
  const b = readFileSync(path)
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null
  if (b.toString('ascii', 12, 16) !== 'VP8 ') return null
  if (b[23] !== 0x9d || b[24] !== 0x01 || b[25] !== 0x2a) return null
  return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff }
}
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

  it('declare a ratio that is the file\'s own', () => {
    // A declared ratio exists so the frame does not crop that picture. If it drifts from the
    // file it stops doing that job and starts cropping again, silently.
    for (const p of allPhotos.filter((x) => x.ratio)) {
      const size = webpSize(join('public', p.src.slice(1)))
      expect(size, p.src).not.toBeNull()
      const real = size!.width / size!.height
      expect(Math.abs(real - p.ratio!) / real, `${p.src} declares ${p.ratio}, file is ${real}`).toBeLessThan(0.01)
    }
  })

  it('crop nobody out of a photograph of a group', () => {
    // Two group photographs lost a person at the frame edge. Anything wider than the frame it
    // sits in by more than a tenth has to carry its own ratio instead.
    const FRAME = { wide: 16 / 9, tall: 4 / 5, square: 1 }
    const cropped: string[] = []
    for (const p of allPhotos) {
      if (p.ratio) continue
      const size = webpSize(join('public', p.src.slice(1)))
      if (!size) continue
      const frame = FRAME[p.shape ?? 'wide']
      const real = size.width / size.height
      const lost = real > frame ? 1 - frame / real : 1 - real / frame
      if (lost > 0.2) cropped.push(`${p.src} loses ${Math.round(lost * 100)}%`)
    }
    expect(cropped, cropped.join('; ')).toEqual([])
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
      // Each edition page opens on one named picture beside its summary, rather than on
      // whichever happens to be first in the list.
      expect(group.filter((p: Photo) => p.lead), `${slug} leads with`).toHaveLength(1)
    }
  })

  it('keep the about pair off every other page', () => {
    const elsewhere = new Set(Object.values(editionPhotos).flat().map((p) => p.src))
    for (const p of aboutPhotos) expect(elsewhere.has(p.src), p.src).toBe(false)
  })
})
