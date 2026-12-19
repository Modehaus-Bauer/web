// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow (see .github/workflows/deploy.yml).
// Locally, the site runs at http://localhost:4321/.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.bauer-badrappenau.de',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // German at the usual addresses, English under /en/. The language comes only from the address.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  devToolbar: { enabled: false },
  // Self-hosted fonts (no Google request). Astro adds preload links and size-matched
  // fallback fonts, so text doesn't jump or change weight while the fonts load.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Work Sans',
      cssVariable: '--font-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { weight: '100 900', style: 'normal', src: ['@fontsource-variable/work-sans/files/work-sans-latin-wght-normal.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Domine',
      cssVariable: '--font-serif',
      fallbacks: ['serif'],
      options: {
        variants: [
          { weight: '500', style: 'normal', src: ['@fontsource/domine/files/domine-latin-500-normal.woff2'] },
          { weight: '600', style: 'normal', src: ['@fontsource/domine/files/domine-latin-600-normal.woff2'] },
          { weight: '700', style: 'normal', src: ['@fontsource/domine/files/domine-latin-700-normal.woff2'] },
        ],
      },
    },
  ],
  // Instagram photos (via the Behold feed) are downloaded during the build and served from this site
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'behold.pictures' },
      { protocol: 'https', hostname: '**.behold.pictures' },
      { protocol: 'https', hostname: '**.cdninstagram.com' },
      { protocol: 'https', hostname: '**.fbcdn.net' },
    ],
  },
});
