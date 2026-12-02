// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output only (no SSR adapter) – see CLAUDE.md.
export default defineConfig({
  site: 'https://homageinclusiveservices.co.uk',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // The enquiry confirmation page is noindex and only reached after a form submission.
      filter: (page) => !page.includes('/enquiries/thank-you'),
    }),
  ],
});
