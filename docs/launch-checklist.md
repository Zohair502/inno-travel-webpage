# Launch checklist

Nothing here is done unless it is ticked. Production (inno.travel) stays blocked until every item under "Blockers" is ticked.

## Blockers

- [ ] **Owner confirms at least one offer.** Every offer is `draft` today, so the site lists no packages. Each draft names its open facts in `confirm` in `src/data/holidays.json`. Remove an item only when the owner confirms it in writing.

  | Offer | Owner must confirm |
  |---|---|
  | Tbilisi, Kazbegi and Batumi | travel dates or validity; selling price for those dates; booking conditions |
  | Baku and Shahdag in winter | price and dates (valid until 25 Dec 2026); inclusions and exclusions; booking conditions |
  | Bishkek for New Year | price for 29 Dec 2026 to 2 Jan 2027 (Crown Hotel); inclusions and exclusions; booking conditions |
  | Kuala Lumpur for New Year | exact travel dates; price; inclusions and exclusions; booking conditions |
  | Madrid, Porto and Lisbon for Christmas | departure dates in Nov and Dec 2026; prices per hotel class; inclusions and exclusions; booking conditions |
  | New Year's Eve dinner cruise | price AED 1,035 and upper deck AED 1,295; inclusions; booking conditions |
  | Doha city break | nights and dates; price per person in AED, by group size; inclusions and exclusions; departure city; photo rights; booking conditions |
  | Kuala Lumpur and Langkawi | price per person in AED; nights and dates; inclusions and exclusions; departure city; photo rights; booking conditions |
  | Jakarta and Bali | year of 20 to 30 May and whether it is a fixed departure; price per person in AED; inclusions and exclusions; a photo; booking conditions |

  Booking conditions = deposit, payment dates, cancellation and changes.

  The 39 Spain and Portugal tours are drafts too. Each has its own `confirm` list in the data: price per person and which hotel classes and seasons to offer, departure dates, inclusions and exclusions, and booking conditions. `npm run check` fails if any draft has no `confirm` list.

- [ ] **Enquiries saved on a server, with a reference, before WhatsApp.** Required for the first release (agreed strategy; owner restated 13 Dec 2026). Not built. Today the forms only prepare a WhatsApp message: the `IT-…` reference is made in the visitor's browser, nothing is saved, and the enquiry reaches us only when the visitor presses send in WhatsApp. The site copy says exactly that. To build it, pick one:
  - Option A: Supabase table for enquiries + email notification to the agency, called from a small serverless function on the production host; the server issues the reference. Owner needs: a Supabase project owned by the business, and the notification email address.
  - Option B: the host's form handling (Netlify Forms, or Cloudflare Pages + a Worker) with an email notification. Owner needs: an account on that host.
  - Either way: update the privacy page (what is stored, for how long, who sees it) before it goes live.
- [ ] **Production host for inno.travel.** GitHub Pages already serves the preview (one site per repository), so production needs another host, e.g. Cloudflare Pages or Netlify. Owner needs: an account there, connected to this GitHub repository. Then add the deploy step to `.github/workflows/production.yml`.
- [ ] **DNS.** Point inno.travel at the chosen host (owner's domain registrar login). Do not change DNS before the host is ready.
- [ ] **Merge to main.** PR 1 merges the site into `main`; only then do the daily rebuilds run. Needs the owner's go-ahead.

## Before or soon after launch

- [x] **Audience copy.** UAE residents first (owner, 13 Dec 2026, replacing the 3 Dec "not UAE-centric" note).
- [ ] **Visa rows marked "we check".** See `docs/visa-sources.md`. Re-check each row against the official source before launch and on its review date.
- [ ] **Facebook page URL.** Only a share link exists, so Facebook is not linked. Add the profile URL to `SOCIAL` in `src/lib/site.js` when known.
- [ ] **Google Search Console.** After DNS: add the domain property (DNS TXT record), submit `https://inno.travel/sitemap.xml`, check coverage after a few days.
- [ ] **Google Business Profile.** Owner creates or claims it with the office address; use the same name, address and phone as the site.
- [ ] **Redirects from the old site.** See `docs/redirects.md`; only add the ones confirmed.

## Done

- [x] Every page `noindex` on the preview; production build indexable with canonical URLs on inno.travel (checked on every pull request).
- [x] Drafts never get a page, a listing, a sitemap entry or an enquiry option.
- [x] Each published flight deal gets its own page at `flights/deals/<id>/` (none published yet).
