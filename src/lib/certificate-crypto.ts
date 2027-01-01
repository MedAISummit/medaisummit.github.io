// How a certificate record is addressed and unlocked.
//
// THE PROBLEM THIS SOLVES. The live sites answered a verification from a database, behind rate
// limiting. A static site has neither. A certificate id is only six characters, so the entire id
// space is about 17.8 million values, which a graphics card can walk through in minutes whatever
// key stretching is applied to it. Publishing records that an id alone can open would therefore
// publish the list of everyone who attended, permanently, in a public repository.
//
// So an id alone opens nothing here. Both the file name a record lives at and the key that
// decrypts it are derived from the id AND the recipient name together. Whoever holds the
// certificate has both, printed on it. Somebody who has only guessed an id has no file to ask for
// and no key to try, and somebody who has only a name has no id.
//
// WHAT THIS STILL DOES NOT STOP, stated plainly: a person who already knows one specific name can
// confirm whether that person holds a certificate, by sweeping the id space against that name. It
// costs hours of dedicated computation per name and reveals nothing beyond a yes or a no.
//
// And for some holders the name is not a secret to begin with, because this archive prints it.
// Measured against the registry rather than guessed at: the archive publishes 97 distinct names
// across its speaker and committee pages, and 31 of the 490 certificates belong to somebody it
// names, every one of them a speaker's certificate of appreciation. For those 31 the name half of
// the key is public and the id sweep is the whole of the protection. For the other 459, almost all
// of them attendees, the archive names nobody, so an attacker needs a name from somewhere else
// first. That asymmetry is the real shape of this: strong for the attendee roster, which is the
// list worth protecting, and weak for the people already on the programme.
//
// Deliberately absent from every record: email addresses, phone numbers, usernames, account ids,
// file paths and checksums. The live page never showed those either.

/** Fixed, public, and only here to keep these derivations separate from anything else. */
const SALT = 'medai-summit-certificate-verification-v1'

/** OWASP's figure for PBKDF2 with SHA-256. One derivation per lookup, so the page stays responsive. */
const ITERATIONS = 310_000

/** Every record is padded to this many bytes before encryption, so no file's size says anything. */
export const RECORD_PAD = 384

export interface CertificateRecord {
  id: string
  name: string
  nameFa: string | null
  credential: 'participation' | 'appreciation' | 'contribution' | 'collaboration'
  status: 'valid' | 'revoked'
  roleTitle: string | null
  roleDetail: string | null
}

const encoder = new TextEncoder()

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * The file name a record lives at, and the key that opens it, from the two things printed on the
 * certificate. One stretching pass yields both: the halves are taken from opposite ends of the
 * derived block so neither can be computed from the other.
 */
export async function deriveRecordAccess(
  canonicalId: string,
  normalizedName: string,
): Promise<{ lookup: string; key: CryptoKey }> {
  const material = await crypto.subtle.importKey(
    'raw',
    encoder.encode(`${canonicalId}\u0000${normalizedName}`),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = new Uint8Array(
    await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: encoder.encode(SALT), iterations: ITERATIONS, hash: 'SHA-256' },
      material,
      512,
    ),
  )
  const lookup = toHex(bits.slice(0, 16))
  const key = await crypto.subtle.importKey('raw', bits.slice(32, 64), 'AES-GCM', false, [
    'encrypt',
    'decrypt',
  ])
  return { lookup, key }
}

/** The stored shape of one record. */
export interface StoredRecord {
  v: 1
  iv: string
  ct: string
}

const toBase64 = (bytes: Uint8Array): string => {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s)
}

// Built by hand rather than with Uint8Array.from, which is typed over ArrayBufferLike and so is
// not accepted where Web Crypto asks for a BufferSource backed by a plain ArrayBuffer.
const fromBase64 = (s: string): Uint8Array<ArrayBuffer> => {
  const binary = atob(s)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i)
  return out
}

/** Encrypt one record. Used by the generator only. */
export async function sealRecord(key: CryptoKey, record: CertificateRecord): Promise<StoredRecord> {
  const json = encoder.encode(JSON.stringify(record))
  if (json.length > RECORD_PAD) {
    throw new Error(`record ${record.id} is longer than the padding allows`)
  }
  // Padded to a fixed BYTE length, not a character count: a Persian name costs two bytes per
  // letter, so padding by characters would still leave every file a different size, and file size
  // would quietly say which script a recipient's name is written in.
  const padded = new Uint8Array(RECORD_PAD).fill(0x20)
  padded.set(json, 0)
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, padded))
  return { v: 1, iv: toBase64(iv), ct: toBase64(ct) }
}

/**
 * Decrypt one record, or null when the key does not fit it.
 *
 * A wrong name and a certificate that does not exist both arrive here as nothing to show, and the
 * page says the same thing for each: it cannot confirm, rather than asserting a forgery.
 */
export async function openRecord(
  key: CryptoKey,
  stored: StoredRecord,
): Promise<CertificateRecord | null> {
  try {
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromBase64(stored.iv) },
      key,
      fromBase64(stored.ct),
    )
    return JSON.parse(new TextDecoder().decode(plain)) as CertificateRecord
  } catch {
    return null
  }
}
