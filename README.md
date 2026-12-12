# InnoTravel website

Static site built with [Astro](https://astro.build). Holidays, flights and enquiries are sent to the team on WhatsApp; nothing is stored on a server yet.

- `npm run dev`: local preview at http://localhost:4321
- `npm run check`: checks `src/data/holidays.json` (selling prices only, images present)
- `npm run build`: builds the site into `dist/`. Set `BASE_PATH=/inno-travel-webpage` for the GitHub Pages preview.

Holidays live in `src/data/holidays.json`. `until` (YYYY-MM-DD) is the last travel date when the offer states one; after it the page says the offer has ended, gets noindex and leaves the listings and sitemap (the site rebuilds daily). `review` (YYYY-MM-DD) is an internal date to recheck an open-dated offer; once it arrives the package leaves the listings and sitemap and its page says the dates are being updated, until someone updates it (`npm run check` also warns). Prices there are selling prices in AED per person; never put supplier prices or names in this public repository.

Photos: Unsplash (credits kept with the project files). Globe: NASA Blue Marble. Airports: OurAirports (public domain).

SEO: the production domain is `DOMAIN` in `src/lib/site.js` (canonical URLs, `sitemap.xml`, `robots.txt`, search data). Preview builds on github.io are marked noindex.
