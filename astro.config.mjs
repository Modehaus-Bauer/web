// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the deploy workflow (see .github/workflows/deploy.yml).
// Locally, the site runs at http://localhost:4321/.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.bauer-badrappenau.de',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
