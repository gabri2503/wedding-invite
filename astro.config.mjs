// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gabri2503.github.io',
  base: '/wedding-invite',
  i18n: {
    locales: ['de', 'hr', 'vi'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: true,
    },
  },
});