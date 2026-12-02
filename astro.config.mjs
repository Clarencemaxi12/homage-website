// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output only (no SSR adapter) – see CLAUDE.md.
export default defineConfig({
  site: 'https://homageinclusiveservices.co.uk',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
