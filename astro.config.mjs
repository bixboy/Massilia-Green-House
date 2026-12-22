// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO(client): domaine à acheter et à confirmer avant la mise en ligne.
const site = process.env.SITE_URL || 'https://www.massiliagreenhouse.fr';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({ filter: (page) => !/\/(mentions-legales|confidentialite)\/$/.test(page) }),
  ],
  env: {
    schema: {
      SITE_PREVIEW: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
});
