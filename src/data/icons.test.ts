import { readFileSync, existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// The first chunk of a PNG is always IHDR, whose width and height are the two big-endian
// 32-bit integers at offset 16. Read rather than trusted, because these are generated files
// and a build that silently wrote the wrong size would still look like a picture.
const pngSize = (path: string): [number, number] => {
  const b = readFileSync(path)
  expect(b.subarray(0, 8).toString('hex'), path).toBe('89504e470d0a1a0a')
  return [b.readUInt32BE(16), b.readUInt32BE(20)]
}

describe('site icons', () => {
  // An SVG covers a modern browser tab. It does not cover the Organization logo in schema.org,
  // which search engines will not read as an SVG, nor an iOS home screen bookmark, which falls
  // back to a screenshot of the page without a touch icon.
  const expected: Record<string, number> = {
    'public/icon-512.png': 512,
    'public/icon-192.png': 192,
    'public/favicon-32.png': 32,
    'public/apple-touch-icon.png': 180,
  }

  it('ships every raster icon the markup and the graph name', () => {
    for (const [path, size] of Object.entries(expected)) {
      expect(existsSync(path), path).toBe(true)
      expect(pngSize(path), path).toEqual([size, size])
    }
  })

  it('keeps the brand mark as the single source', () => {
    const svg = readFileSync('public/favicon.svg', 'utf8')
    expect(svg).toContain('#0f6b5e')
  })
})

describe('the certificate pages name each other', () => {
  it('lists both languages on both pages, each including itself', () => {
    // A page that names only the other language is a page no search engine can pair up: the
    // cluster has to be the same on every member, self reference included.
    for (const path of ['src/pages/verify.astro', 'src/pages/fa/verify.astro']) {
      const src = readFileSync(path, 'utf8')
      expect(src, path).toContain("{ lang: 'en', path: '/verify' }")
      expect(src, path).toContain("{ lang: 'fa', path: '/fa/verify' }")
      expect(src, path).toContain('alternates={alternates}')
    }
  })
})
