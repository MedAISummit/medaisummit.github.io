// Folding a recipient name down to the one form both the generator and the browser agree on.
//
// WHY THE NAME MATTERS HERE. On this static site the printed name is not decoration, it is the
// second half of the key. A certificate record can only be opened by somebody holding the paper,
// because opening it needs the id AND the name together. That is the whole reason the archive can
// sit in a public repository: there is no file to download that lists who attended.
//
// It also sets the bar for this function. Too strict and a real verifier, holding a real
// certificate, is told it cannot be confirmed. Too loose and guessing gets easier. So this folds
// away everything about a name that two careful people could reasonably disagree on, and nothing
// else.

// WHAT IS DELIBERATELY NOT FOLDED, with the measurement behind it. The madda alef, the one in
// Azadeh and Azar, is not folded to a plain alef. It appears in 28 of the 490 certificates and in
// nothing else: no hamza alef, no alef wasla, no teh marbuta, no post-nominal such as MD or PhD
// appears in any registry name at all. Folding it would accept a plain alef where the paper
// prints a madda alef, which is a letter in its own right on every Persian keyboard and the one a
// verifier is copying. The gain is accepting a deliberate mistyping; the cost is re-addressing 28
// records that people already hold working links to. Measured and declined, not overlooked.

// Titles are dropped rather than matched. A speaker's certificate is printed with a title, a
// verifier copying the name off a CV usually leaves it off, and both must open the same record.
const TITLES = new Set([
  'dr',
  'doctor',
  'prof',
  'professor',
  'mr',
  'mrs',
  'ms',
  'miss',
  'eng',
  'engineer',
  '\u062f\u06a9\u062a\u0631', // doktor
  '\u0645\u0647\u0646\u062f\u0633', // mohandes
  '\u067e\u0631\u0648\u0641\u0633\u0648\u0631', // profesor
  '\u0633\u0631\u06a9\u0627\u0631', // sarkar
  '\u062c\u0646\u0627\u0628', // jenab
  '\u0622\u0642\u0627\u06cc', // aghaye
  '\u062e\u0627\u0646\u0645', // khanom
])

/**
 * The comparable form of a name, or an empty string when there is nothing left to compare.
 *
 * Folds, in order: compatibility forms, case, invisible marks, the Arabic letter shapes a keyboard
 * may produce where Persian expects its own, Persian and Arabic-Indic digits, and every character
 * that is neither a letter nor a digit. Then sorts the remaining words, so that a verifier who
 * types a family name first still opens the record.
 */
export function normalizeRecipientName(raw: string | null | undefined): string {
  if (!raw) return ''
  let s = String(raw).normalize('NFKC').toLowerCase()
  // Zero width joiners and direction marks are invisible, and six of the Persian names carry one.
  s = s.replace(/[\u200b-\u200f\u00ad\ufeff]/g, '')
  // Combining marks, which in Persian means the harakat a careful typist may add: the fatha,
  // kasra, damma, shadda and sukun. They are invisible to the rule below that turns anything
  // which is not a letter or a digit into a word break, because a mark is neither, so a name
  // typed with them did not merely fail to match, it came apart into single letters:
  // mohammad written with its vowels folded to "h d m m". No name in the registry carries one,
  // so this changes no stored record; it only stops a verifier who types them being told that a
  // real certificate cannot be confirmed. NFKC above has already composed anything composable,
  // so what is left here is a mark the base letter has no precomposed form for.
  s = s.replace(/\p{M}+/gu, '')
  // Arabic ye, alef maksura and kaf look identical to the Persian letters they stand in for.
  s = s.replace(/[\u064a\u0649]/g, '\u06cc').replace(/\u0643/g, '\u06a9')
  // Persian and Arabic-Indic digits fold to ASCII.
  s = s
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
  // Everything that is not a letter or a digit becomes a word break, so a verifier does not have
  // to reproduce the paper's punctuation: a full stop after a title, a hyphen inside a family
  // name, or a double space all land on the same form.
  s = s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  if (!s) return ''
  const words = s.split(' ')
  const kept = words.filter((w) => !TITLES.has(w))
  // A name that is nothing but titles keeps its words, rather than folding away to nothing.
  return (kept.length ? kept : words).sort().join(' ')
}
