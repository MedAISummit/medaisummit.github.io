import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { verifyCopy } from './verify-copy'

const keys = (o: object): string[] => Object.keys(o).sort()

describe('verify copy', () => {
  it('says the same things in both languages', () => {
    expect(keys(verifyCopy.fa)).toEqual(keys(verifyCopy.en))
    expect(keys(verifyCopy.fa.result)).toEqual(keys(verifyCopy.en.result))
    expect(keys(verifyCopy.fa.fields)).toEqual(keys(verifyCopy.en.fields))
  })

  it('leaves nothing blank', () => {
    const walk = (o: Record<string, unknown>, path: string) => {
      for (const [k, v] of Object.entries(o)) {
        if (typeof v === 'string') expect(v.trim(), `${path}.${k}`).not.toBe('')
        else if (v && typeof v === 'object') walk(v as Record<string, unknown>, `${path}.${k}`)
      }
    }
    walk(verifyCopy.en as unknown as Record<string, unknown>, 'en')
    walk(verifyCopy.fa as unknown as Record<string, unknown>, 'fa')
  })

  it('isolates the Latin prefix inside Persian sentences', () => {
    // A trailing hyphen is a neutral character, so in a right to left paragraph it is
    // laid out at the left edge of the Latin run and MEDAI26- reads as -MEDAI26. It was
    // doing exactly that on the live page, which told Persian readers the wrong prefix.
    for (const [field, text] of Object.entries(verifyCopy.fa) as [string, unknown][]) {
      if (typeof text === 'string' && text.includes('MEDAI26-'))
        expect(text, field).toContain('\u2066MEDAI26-\u2069')
    }
    for (const [field, text] of Object.entries(verifyCopy.fa.result)) {
      if (text.includes('MEDAI26-')) expect(text, field).toContain('\u2066MEDAI26-\u2069')
    }
    // The English copy sits in a left to right paragraph and needs no isolate.
    expect(verifyCopy.en.idHint).not.toContain('\u2066')
  })

  it('answers an empty name field and a dropped connection separately', () => {
    for (const locale of ['en', 'fa'] as const) {
      const r = verifyCopy[locale].result
      const distinct = new Set([r.needNameTitle, r.offlineTitle, r.unconfirmedTitle, r.brokenTitle])
      expect(distinct.size, locale).toBe(4)
    }
  })
})

describe('layout helpers', () => {
  it('defines the reading width globally', () => {
    // An Astro style block scopes its selectors to one component. Three pages each held a
    // private copy of .narrow, so class="container narrow" did nothing anywhere else and
    // the certificate form ran the full page width.
    const css = readFileSync('src/styles/global.css', 'utf8')
    expect(css).toMatch(/\.container\.narrow\s*\{[^}]*max-width:\s*760px/)
  })
})

describe('the hint matches what the records can do', () => {
  it('does not promise a spelling a certificate may not carry', () => {
    // 73 of the 490 certificates have a Latin name and no Persian one, so the earlier wording,
    // "either the Latin or the Persian spelling works", was a promise the records cannot keep:
    // a holder of one of those typing Persian gets nothing back and is told it is unconfirmed.
    expect(verifyCopy.en.nameHint).not.toMatch(/either the latin or the persian/i)
    expect(verifyCopy.en.nameHint).toContain('73 of the 490')
  })

  it('explains why the address differs from the printed certificate', () => {
    // The paper names the summit's own two sites, which have closed, so a holder following the
    // printed QR code lands somewhere the certificate does not mention.
    for (const locale of ['en', 'fa'] as const) {
      expect(verifyCopy[locale].provenance.length, locale).toBeGreaterThan(60)
    }
  })
})
