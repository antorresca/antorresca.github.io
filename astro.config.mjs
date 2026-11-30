// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio de usuario de GitHub Pages: se sirve en la raíz, sin `base`.
export default defineConfig({
  site: 'https://antorresca.github.io',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['fr', 'en', 'es'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-US', es: 'es' },
      },
    }),
  ],
});
