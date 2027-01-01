import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { editions } from './editions'

const DIR = join(process.cwd(), 'public', 'speakers')
const speakers = editions.flatMap((e) => e.speakers)
const withImage = speakers.filter((s) => s.image)

describe('speaker portraits', () => {
  it('every portrait a speaker points at is on disk', () => {
    const missing = withImage
      .filter((s) => !existsSync(join(process.cwd(), 'public', s.image!.replace(/^\//, ''))))
      .map((s) => `${s.name} -> ${s.image}`)
    expect(missing).toEqual([])
  })

  it('every portrait on disk belongs to a speaker', () => {
    // A file nobody points at is either dead weight or, as happened once, a
    // stale crop left by an earlier build run. That one was a screenshot of a
    // session chat panel, and it was wired up as a speaker's face.
    const used = new Set(withImage.map((s) => s.image!.split('/').pop()))
    const orphans = readdirSync(DIR).filter((f) => f.endsWith('.webp') && !used.has(f))
    expect(orphans).toEqual([])
  })

  it('no two speakers share a portrait', () => {
    const seen = new Map<string, string>()
    const clashes: string[] = []
    for (const s of withImage) {
      const prev = seen.get(s.image!)
      if (prev) clashes.push(`${prev} and ${s.name} both use ${s.image}`)
      else seen.set(s.image!, s.name)
    }
    expect(clashes).toEqual([])
  })

  it('the first edition is pictured, bar the one talk that has no card', () => {
    const ed = editions.find((e) => e.year === 2025)!
    const without = ed.speakers.filter((s) => !s.image).map((s) => s.name)
    // The summit made an announcement card for every 2025 speaker but one: the
    // file under his name is a screenshot of the session, showing a slide and
    // no face, so he is listed by initials rather than by somebody else.
    expect(without).toEqual(['Eng. Shayan Salehi'])
  })
})
