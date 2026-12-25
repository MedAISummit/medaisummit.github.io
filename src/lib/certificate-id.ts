// Turning whatever somebody typed or scanned into a canonical certificate id.
//
// Ported from the certificate service that ran on the two live sites, because the ids it accepts
// are already printed on paper in people's hands and cannot be reissued. Changing what counts as
// a well formed id would tell a genuine holder their certificate does not exist.

/**
 * Shape of a printed certificate id. There are TWO forms, and both are in circulation.
 *
 *   MEDAI26-8F4A9C   an attendee, a contributor or a collaborator: six uppercase hex digits.
 *   MEDAI26-S4F8A1   a speaker: a literal S marking the speaker book, then five hex digits.
 *
 * The S is a LETTER, not a hex digit, which is why it works as a marker and why a pattern of six
 * hex digits would refuse all 32 speaker certificates outright.
 */
export const CERTIFICATE_ID_RE = /^MEDAI26-(?:[0-9A-F]{6}|S[0-9A-F]{5})$/

/**
 * Canonical id, or null when the input is not exactly one well formed id.
 *
 * People paste the whole verification URL, type the id in lower case, copy it with a trailing full
 * stop, or use a Persian or Arabic keyboard for the digits. None of that is a reason to tell them
 * their certificate does not exist. What this deliberately does not do is guess.
 */
export function normalizeCertificateId(raw: string | null | undefined): string | null {
  if (!raw) return null
  let s = String(raw).trim()
  // A scanned QR encodes a whole URL: take the id parameter rather than the whole thing.
  const inUrl = s.match(/[?&]id=([^&#\s]+)/i)
  if (inUrl) {
    try {
      s = decodeURIComponent(inUrl[1])
    } catch {
      s = inUrl[1]
    }
  }
  // Persian and Arabic-Indic digits fold to ASCII.
  s = s
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
  // Upper case, and drop the spaces and direction marks a copy and paste can leave behind.
  s = s.toUpperCase().replace(/[\s\u200b-\u200f\u00ad\ufeff]+/g, '')
  // Trailing punctuation from a copy and paste, and a missing or oddly shaped dash.
  s = s.replace(/[.,;:)\]]+$/, '')
  s = s.replace(/^MEDAI26[-\u2010-\u2015_ ]?/, 'MEDAI26-')
  // A bare id: the holder typed only the distinctive part, in either printed form.
  if (/^(?:[0-9A-F]{6}|S[0-9A-F]{5})$/.test(s)) s = `MEDAI26-${s}`
  return CERTIFICATE_ID_RE.test(s) ? s : null
}
