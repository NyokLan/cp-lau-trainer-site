import { defineConfig } from 'astro/config';

// Site address and base path.
// - Custom domain or Cloudflare Pages: SITE_URL = https://yourdomain.com, SITE_BASE unset.
// - GitHub Pages project site: set in .github/workflows/deploy.yml
//   (SITE_URL = https://<username>.github.io, SITE_BASE = /cp-lau-trainer-site).
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.example.com',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'ignore',
  // Bilingual-ready: English is the default language and has no URL prefix.
  // To add Mandarin later: add 'zh' to locales and create src/i18n/zh.json.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
});
