# Redirects for the move to https://inno.travel

The canonical domain is `DOMAIN` in `src/lib/site.js`. Every canonical tag, the sitemap, robots.txt and the search data use it.
Set these on the final host (GitHub Pages cannot send 301s; Cloudflare Pages, Netlify or the domain's DNS provider can).

## Host-level (always needed)

| From | To | Type |
|---|---|---|
| `http://inno.travel/*` | `https://inno.travel/:path` | 301 |
| `http://www.inno.travel/*` and `https://www.inno.travel/*` | `https://inno.travel/:path` | 301 |
| Any URL without a trailing slash, e.g. `/flights` | Same URL with the slash, e.g. `/flights/` | 301 (most static hosts do this already) |

## Old site pages (needs the owner's confirmation)

These two files are in the old site folder. Add the redirects only if they were ever live on inno.travel.

| Old URL | New URL | Type |
|---|---|---|
| `/index.html` | `/` | 301 |
| `/flights.html` | `/flights/` | 301 |

No other old URLs are known. Do not add guesses.

## GitHub Pages preview

`https://zohair502.github.io/inno-travel-webpage/` stays a preview: every page there is `noindex` and its canonical points to inno.travel. Once inno.travel is live, turn the preview off or keep it noindex. It needs no redirects.
