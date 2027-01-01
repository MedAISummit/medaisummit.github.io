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
