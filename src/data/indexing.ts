/**
 * Indexing switch (read at build time). See "Indexing switch" in CLAUDE.md.
 * true ONLY when the SITE_INDEXABLE environment variable is exactly "true".
 * Otherwise every page gets <meta name="robots" content="noindex, nofollow">,
 * robots.txt disallows everything, and an X-Robots-Tag header is added.
 */
import { SITE_INDEXABLE } from 'astro:env/server';

export const siteIndexable = SITE_INDEXABLE === 'true';
