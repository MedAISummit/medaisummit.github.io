import { describe, it, expect } from 'vitest'
import { normalizeCertificateId, CERTIFICATE_ID_RE } from './certificate-id'

describe('certificate id normalising', () => {
  it('accepts both printed forms', () => {
    expect(normalizeCertificateId('MEDAI26-8F4A9C')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('MEDAI26-S4F8A1')).toBe('MEDAI26-S4F8A1')
  })

  it('accepts a bare id, in either form', () => {
    expect(normalizeCertificateId('8F4A9C')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('S4F8A1')).toBe('MEDAI26-S4F8A1')
  })

  it('accepts the whole scanned URL from a QR code, on either host', () => {
    expect(normalizeCertificateId('https://medaisummit.ir/verify?id=MEDAI26-8F4A9C')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('https://medaisummit.org/verify?id=MEDAI26-S4F8A1')).toBe('MEDAI26-S4F8A1')
    expect(normalizeCertificateId('https://medaisummit.github.io/fa/verify?id=medai26-8f4a9c')).toBe('MEDAI26-8F4A9C')
  })

  it('forgives case, spacing, a trailing stop and an odd dash', () => {
    expect(normalizeCertificateId('medai26-8f4a9c')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('  MEDAI26-8F4A9C  ')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('MEDAI26-8F4A9C.')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('MEDAI26\u20138F4A9C')).toBe('MEDAI26-8F4A9C')
    expect(normalizeCertificateId('MEDAI268F4A9C')).toBe('MEDAI26-8F4A9C')
  })

  it('folds Persian and Arabic-Indic digits', () => {
    expect(normalizeCertificateId('MEDAI26-\u06f88F4A9')).toBe('MEDAI26-884A9F'.replace('884A9F', '88F4A9'))
    expect(normalizeCertificateId('MEDAI26-\u0668\u0660F4A9')).toBe('MEDAI26-80F4A9')
  })

  it('refuses anything that is not exactly one well formed id', () => {
    for (const bad of ['', '   ', 'MEDAI26-', 'MEDAI26-GGGGGG', 'MEDAI26-8F4A9', 'MEDAI26-8F4A9CC', 'MEDAI25-8F4A9C', 'hello', 'MEDAI26-SSSSSS']) {
      expect(normalizeCertificateId(bad), bad).toBeNull()
    }
    expect(normalizeCertificateId(null)).toBeNull()
    expect(normalizeCertificateId(undefined)).toBeNull()
  })

  it('never returns something its own pattern rejects', () => {
    for (const input of ['MEDAI26-8F4A9C', '8f4a9c', 'S4F8A1', 'https://medaisummit.ir/verify?id=MEDAI26-ABCDEF']) {
      const out = normalizeCertificateId(input)
      expect(out && CERTIFICATE_ID_RE.test(out), input).toBe(true)
    }
  })
})
