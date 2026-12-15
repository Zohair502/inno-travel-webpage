# InnoTravel website

Static site built with [Astro](https://astro.build). Holidays, flights and enquiries are sent to the team on WhatsApp; nothing is stored on a server yet.

- `npm run dev`: local preview at http://localhost:4321
- `npm run check`: checks `src/data/holidays.json` (selling prices only, images present)
- `npm run build`: builds the site into `dist/`. Set `BASE_PATH=/inno-travel-webpage` for the GitHub Pages preview.

Holidays live in `src/data/holidays.json`. `until` (YYYY-MM-DD) is the last travel date when the offer states one; after it the page says the offer has ended, gets noindex and leaves the listings and sitemap (the site rebuilds daily). `review` (YYYY-MM-DD) is an internal date to recheck an open-dated offer; once it arrives the package leaves the listings and sitemap and its page says the dates are being updated, until someone updates it (`npm run check` also warns). Prices there are selling prices in AED per person; never put supplier prices or names in this public repository.

Photos: Unsplash (credits kept with the project files). Globe: NASA Blue Marble. Airports: OurAirports (public domain).

SEO: the production domain is `DOMAIN` in `src/lib/site.js` (canonical URLs, `sitemap.xml`, `robots.txt`, search data). Preview builds on github.io are marked noindex.

## Offers: status and flight deals
- Each holiday has `status`: `draft` (no page), `scheduled` (live from `from`, YYYY-MM-DD), `published`, `paused`, `soldout`, `expired`. Only published (or scheduled and due) offers are listed, featured or in the sitemap; paused, sold-out and expired ones keep a page that says so, marked noindex. `npm run check` refuses to take an offer out of draft without inclusions, exclusions and conditions, or while its `confirm` list (facts the owner still has to confirm) is not empty. Drafts may have gaps (`price: null`).
- `featured: true` is a manual pick for the home carousel.
- Flight deals live in `src/data/flight-deals.json` (empty until the owner confirms one). A deal: `id, status, from, to` (IATA), `fromCity, toCity, out, back` (or null for one way), `fare` (whole number), `currency, basis` (e.g. "per adult, economy, return"), `until` (book-by date), `conditions`. Same statuses as holidays. Each published deal gets its own page at `flights/deals/<id>/`.

See [docs/launch-checklist.md](docs/launch-checklist.md) for what still blocks the launch.

## Builds
- Preview: `.github/workflows/pages.yml` builds only `claude/astro-site` under `/inno-travel-webpage/` (noindex) to the `gh-pages` branch.
- Production: `.github/workflows/production.yml` builds `main` for https://inno.travel (root path, indexable) and checks it. It has no deploy step until a host for inno.travel is chosen; GitHub Pages already serves the preview and allows one site per repository.
