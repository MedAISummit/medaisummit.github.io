import { describe, it, expect } from 'vitest'
import { normalizeRecipientName } from './certificate-name'

const same = (a: string, b: string) => expect(normalizeRecipientName(a)).toBe(normalizeRecipientName(b))

describe('recipient name normalising', () => {
  it('ignores case and surrounding space', () => {
    same('Sina Moradi', '  sina   MORADI ')
  })

  it('ignores the order the names are given in', () => {
    same('Sina Moradi', 'Moradi Sina')
    same('Sina Moradi', 'Moradi, Sina')
  })

  it('ignores a title, in either language', () => {
    same('Dr. Shahriar Faghani', 'Shahriar Faghani')
    same('Professor Shahriar Faghani', 'Shahriar Faghani')
    same('\u062f\u06a9\u062a\u0631 \u0634\u0647\u0631\u06cc\u0627\u0631 \u0641\u063a\u0627\u0646\u06cc', '\u0634\u0647\u0631\u06cc\u0627\u0631 \u0641\u063a\u0627\u0646\u06cc')
  })

  it('ignores punctuation inside a name', () => {
    same('Al-Hassan Youssef', 'Al Hassan Youssef')
    same("O'Brien Sean", 'O Brien Sean')
  })

  it('ignores a zero width non joiner', () => {
    same('\u0645\u0634\u0627\u0631\u06a9\u062a\u200c\u06a9\u0646\u0646\u062f\u0647', '\u0645\u0634\u0627\u0631\u06a9\u062a\u06a9\u0646\u0646\u062f\u0647')
  })

  it('treats the Arabic and Persian shapes of ye and kaf as the same letter', () => {
    same('\u064a\u0643', '\u06cc\u06a9')
  })

  it('folds Persian digits', () => {
    same('\u06f1\u06f2', '12')
  })

  it('keeps different people apart', () => {
    expect(normalizeRecipientName('Sina Moradi')).not.toBe(normalizeRecipientName('Nima Moradi'))
    expect(normalizeRecipientName('Sina Moradi')).not.toBe(normalizeRecipientName('Sina Moradian'))
  })

  it('returns an empty string when there is nothing to compare', () => {
    expect(normalizeRecipientName('')).toBe('')
    expect(normalizeRecipientName('   ')).toBe('')
    expect(normalizeRecipientName(null)).toBe('')
    expect(normalizeRecipientName('...')).toBe('')
  })

  it('does not fold a name away to nothing when it is only a title', () => {
    expect(normalizeRecipientName('Dr.')).toBe('dr')
  })
})
