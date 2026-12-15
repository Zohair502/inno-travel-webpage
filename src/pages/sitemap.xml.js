import holidays from '../data/holidays.json';
import deals from '../data/flight-deals.json';
import { canon, offline } from '../lib/site.js';

// Public, canonical pages only: no enquiry form, no 404, no ended packages or packages under review.
export function GET() {
  const paths = ['', 'holidays/', 'flights/', 'uae-experiences/', 'business/', 'about/', 'privacy/', ...holidays.filter((h) => !offline(h)).map((h) => `holidays/${h.slug}/`), ...deals.filter((d) => !offline(d)).map((d) => `flights/deals/${d.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${canon(p)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
