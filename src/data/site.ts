// Site-wide settings. Kept in one place so links and identity are easy to update.
export const site = {
  name: 'MedAI Summit',
  tagline: 'AI in medicine, 2025 and 2026, kept on the record',
  // Shown whole in a search result, so it stays inside about 160 characters and
  // leads with what people arrive looking for.
  description:
    'The MedAI Summit archive: every speaker and every talk of both editions, the 2026 programme, the 2025 recordings, and the certificate check.',
  url: 'https://medaisummit.github.io',
  // The community channel is the reliable place to reach the team and find recordings.
  channel: 'https://t.me/MedAISummit',
  contact: 'https://t.me/medaisummit_admin',
  // The address the summit published as its public contact, carried over from its own site.
  email: 'medaisummit@gmail.com',
  // The first edition's sixteen talks are on the YouTube channel. The second
  // edition's were sold as private recordings and were never published.
  youtube: 'https://www.youtube.com/@medaisummit',
  socials: [
    { label: 'Telegram', url: 'https://t.me/MedAISummit' },
    { label: 'YouTube', url: 'https://www.youtube.com/@medaisummit' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/2nd-medai-summit/' },
    { label: 'X', url: 'https://x.com/MedAISummit' },
    { label: 'Instagram', url: 'https://www.instagram.com/medaisummit' },
  ],
} as const

export type Social = (typeof site.socials)[number]

// GitHub Pages serves a page at /path/ and answers /path with a 301 to it. So /path is not the
// page's address; it is a redirect to the page's address. Every absolute URL in the markup has
// to agree on one form, and the form has to be the one the server actually serves, or the page
// contradicts itself: a canonical at /verify/ beside an hreflang at /verify sends a crawler to
// a redirect, and two pages each claiming to be the other's alternate through a redirect is a
// cluster that resolves to nothing. This archive has had one sitewide hreflang contradiction
// before, and it cost indexing on both of the domains it then ran on.
export const pageUrl = (path: string): string => {
  const at = path.startsWith('http') ? new URL(path).pathname : path
  return new URL(at === '/' ? '/' : `${at.replace(/\/+$/, '')}/`, site.url).href
}

// A file is served at exactly its own path and never gains a slash.
export const fileUrl = (path: string): string => new URL(path, site.url).href
