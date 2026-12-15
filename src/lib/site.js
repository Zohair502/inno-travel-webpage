// Business facts used across the site and in search data. Only confirmed facts go here.
/** Production domain: canonical URLs, sitemap and search data use it, whatever host serves the build. */
export const DOMAIN = 'https://inno.travel';
export const WA = '971558268417';
export const PHONE = '+971 55 826 8417';
export const EMAIL = 'ops@inno.travel';
export const ADDRESS = 'Office B-27, Al Muteena, Deira, Dubai';
export const LEGAL = 'I N N O TRAVELS L.L.C';
// Staffed hours are not confirmed yet, so only the true claim is made: WhatsApp takes messages at any time.
export const HOURS = 'Send us a WhatsApp message at any time. We reply with a written quote.';
// Facebook left out until the page's own profile URL is provided (only a share link so far).
export const SOCIAL = [['Instagram', 'https://www.instagram.com/inno.travels/']];
export const LICENCE = '1509369, Dubai Department of Economy and Tourism';

const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
/** Site URL for a path like "holidays/" (keeps the GitHub Pages base path). */
export const url = (p = '') => `${base}/${p}`;
export const aed = (n) => 'AED ' + n.toLocaleString('en-US');
/** Canonical production URL for a site path like "holidays/". */
export const canon = (p = '') => `${DOMAIN}/${p}`;
/** Today's date (YYYY-MM-DD) in UAE time, where the team works. */
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' });
/** A package has ended once its last travel date ("until") has passed. Checked at build; the site is rebuilt daily. */
export const ended = (h) => !!h.until && h.until < today();
/** An open-dated package whose review date has arrived is pulled from listings until someone updates it. */
export const stale = (h) => !!h.review && h.review <= today();
/** First UAE date on which the package is offline (day after "until", or "review"); '' if open. Lets the browser drop it between rebuilds. */
export const offFrom = (h) => [h.until && new Date(Date.parse(h.until + 'T00:00Z') + 864e5).toISOString().slice(0, 10), h.review].filter(Boolean).sort()[0] || '';
/** Offer status set by the owner: draft, scheduled (goes live on "from"), published, paused, soldout, expired. */
const isOn = (h) => h.status === 'published' || (h.status === 'scheduled' && !!h.from && h.from <= today());
/** Not shown as a current offer: not on, ended or under review. Works for packages and flight deals. */
export const offline = (h) => !isOn(h) || ended(h) || stale(h);
/** Drafts and not-yet-live scheduled offers get no page at all; the others keep one that states their status. */
export const hasPage = (h) => h.status !== 'draft' && (h.status !== 'scheduled' || isOn(h));
/** Customer-facing status for an offer that is not current. */
export const statusLine = (h) =>
  ended(h) ? `This offer ended on ${longDate(h.until)}.` : h.status === 'expired' ? 'This offer has ended.' : h.status === 'soldout' ? 'This offer is sold out.'
  : h.status === 'paused' ? 'This offer is paused for now.' : 'We are updating the dates for this offer.';
export const longDate = (d) => new Date(d + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
/** schema.org data for the agency: confirmed facts only (no hours, ratings or reviews). */
export const AGENCY = {
  '@type': 'TravelAgency', '@id': `${DOMAIN}/#agency`, name: 'InnoTravel', legalName: LEGAL,
  url: `${DOMAIN}/`, logo: `${DOMAIN}/img/logo.svg`, image: `${DOMAIN}/og.jpg`,
  email: EMAIL, telephone: '+' + WA, sameAs: SOCIAL.map(([, u]) => u),
  address: { '@type': 'PostalAddress', streetAddress: 'Office B-27, Al Muteena, Deira', addressLocality: 'Dubai', addressCountry: 'AE' },
};
// flight deals (src/data/flight-deals.json): fare in the deal's own currency, never converted
export const fare = (d) => `${d.currency} ${d.fare.toLocaleString('en-US')}`;
export const dealAsk = (d) => `https://wa.me/${WA}?text=` + encodeURIComponent(`Hello InnoTravel, I'm interested in the flight deal ${d.fromCity} to ${d.toCity} (${d.out}${d.back ? ` to ${d.back}` : ''}) at ${fare(d)}.`);
