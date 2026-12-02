/**
 * robots.txt, generated at build time from the indexing switch
 * (src/data/indexing.ts). Replaces the old static public/robots.txt.
 */
import type { APIRoute } from 'astro';
import { siteIndexable } from '../data/indexing';
import { site } from '../data/site';

const indexableRobots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap-index.xml
`;

const blockedRobots = `User-agent: *
Disallow: /
`;

export const GET: APIRoute = () =>
  new Response(siteIndexable ? indexableRobots : blockedRobots, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
