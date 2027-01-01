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

describe('combining marks', () => {
  // A mark is neither a letter nor a digit, so the rule that turns everything else into a word
  // break used to cut a vowelled name into its separate letters: mohammad written with its
  // harakat folded to "h d m m", which opens nothing. No registry name carries a mark, so this
  // moves no stored record; it only stops a real certificate being called unconfirmed.
  it('reads a vowelled Persian name as the same name', () => {
    expect(normalizeRecipientName('\u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F')).toBe('\u0645\u062D\u0645\u062F')
    expect(normalizeRecipientName('\u0639\u064E\u0644\u0650\u06CC')).toBe('\u0639\u0644\u06CC')
  })

  it('does not cut a vowelled name into single letters', () => {
    const folded = normalizeRecipientName('\u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F')
    expect(folded.includes(' ')).toBe(false)
  })

  it('leaves a precomposed Latin letter alone', () => {
    // NFKC composes these, so they are letters and not marks. A Polish family name has to
    // survive intact or its holder's certificate stops opening.
    expect(normalizeRecipientName('Ingrid R\u00F3\u017Cy\u0142o-Kalinowska')).toBe('ingrid kalinowska r\u00F3\u017Cy\u0142o')
  })

  it('keeps the madda alef, which is the letter the paper prints', () => {
    // Folding it to a plain alef would re-address 28 live records to accept a mistyping.
    // Measured and declined; see the note at the top of certificate-name.ts.
    expect(normalizeRecipientName('\u0622\u0630\u0631')).toBe('\u0622\u0630\u0631')
    expect(normalizeRecipientName('\u0622\u0630\u0631')).not.toBe(normalizeRecipientName('\u0627\u0630\u0631'))
  })
})
