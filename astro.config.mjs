import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maxprodigy.space',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
