// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives at stacyantoci.github.io/portfolio, `base` must match the repo name.
// When a custom domain is connected: set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://stacyantoci.github.io',
  // BASE_PATH lets the deploy workflow build the preview branch at /portfolio/preview/.
  base: process.env.BASE_PATH ?? '/portfolio/',
  i18n: {
    locales: ['en', 'uk'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
