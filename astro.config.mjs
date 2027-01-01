import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// This is an organisation page repo (medaisummit.github.io), so the site is served
// from the root path. No `base` is needed. The `site` value is used for canonical
// URLs, Open Graph tags and the generated sitemap.
export default defineConfig({
  site: 'https://medaisummit.github.io',
  trailingSlash: 'ignore',
  // /fa is the folder the Persian certificate page lives in, and a reader who trims the address
  // to it got a 404. There is only one Persian page, so the folder simply means that page.
  redirects: { '/fa': '/fa/verify' },
  integrations: [sitemap()],
})
