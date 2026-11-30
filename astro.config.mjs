import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia esta URL por el dominio definitivo antes de publicar.
export default defineConfig({
  site: 'https://www.nadiacruz.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/gracias/'),
      i18n: { defaultLocale: 'es', locales: { es: 'es-MX' } },
    }),
  ],
});
