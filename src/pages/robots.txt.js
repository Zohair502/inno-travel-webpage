import { canon } from '../lib/site.js';

// Everything public may be crawled; pages that must stay out of search carry a noindex tag instead.
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${canon('sitemap.xml')}\n`, { headers: { 'Content-Type': 'text/plain' } });
