// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE and BASE are set automatically by the GitHub Pages workflow
// (.github/workflows/deploy.yml). For a custom domain, set SITE to it,
// for example https://kurvex.com, and leave BASE empty.
const site = process.env.SITE || undefined;
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  prefetch: true,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ku: 'ckb', ar: 'ar' } },
      filter: (page) => !page.endsWith('/404/') && !/\/404\.html$/.test(page),
    }),
  ],
  build: { assets: 'assets' },
});
