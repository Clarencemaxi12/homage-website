// @ts-check
import { writeFile } from 'node:fs/promises';
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Indexing switch – see "Indexing switch" in CLAUDE.md.
 * Search engines may index the site ONLY when SITE_INDEXABLE is exactly "true"
 * at build time. Unset or anything else = not indexable (safe default).
 */
const indexable = process.env.SITE_INDEXABLE === 'true';

/**
 * When the site is NOT indexable, also send an X-Robots-Tag header on every
 * response (covers non-HTML files too) by writing Netlify's dist/_headers file.
 * Netlify merges it with the headers in netlify.toml.
 */
function noindexHeader() {
  return {
    name: 'noindex-header',
    hooks: {
      /** @param {{ dir: URL }} options */
      'astro:build:done': async ({ dir }) => {
        if (indexable) return;
        await writeFile(new URL('_headers', dir), '/*\n  X-Robots-Tag: noindex, nofollow\n', 'utf8');
      },
    },
  };
}

// Static output only (no SSR adapter) – see CLAUDE.md.
export default defineConfig({
  site: 'https://homageinclusiveservices.co.uk',
  output: 'static',
  trailingSlash: 'ignore',
  env: {
    schema: {
      SITE_INDEXABLE: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  integrations: [
    sitemap({
      // The enquiry confirmation page is noindex and only reached after a form submission.
      filter: (page) => !page.includes('/enquiries/thank-you'),
    }),
    noindexHeader(),
  ],
});
