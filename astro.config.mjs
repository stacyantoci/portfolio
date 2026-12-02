// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at stacyantoci.github.io/portfolio, `base` must match the repo name.
// When a custom domain is connected: set `site` to it and remove `base`.
// BASE_PATH lets the deploy workflow build the work-in-progress branch next to the live site
// (at /portfolio/preview/).
export default defineConfig({
  site: 'https://stacyantoci.github.io',
  base: process.env.BASE_PATH ?? '/portfolio/',
  i18n: {
    locales: ['en', 'uk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
