import { defineConfig } from 'astro/config';

// Set `site` to the real domain before deployment (used for links and SEO).
export default defineConfig({
  site: 'https://www.example.com',
  trailingSlash: 'ignore',
  // Bilingual-ready: English is the default language and has no URL prefix.
  // To add Mandarin later: add 'zh' to locales and create src/i18n/zh.json.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
});
