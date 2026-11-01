// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  redirects: {
    '/': '/de/',
  },
  i18n: {
    locales: ['de', 'hr', 'vi'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: true,
    },
  },
});