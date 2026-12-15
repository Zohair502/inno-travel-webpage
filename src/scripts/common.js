// Shared on every page: header pill, nav underline, phone menu and scroll reveals.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WA } from '../lib/site.js';

gsap.registerPlugin(ScrollTrigger);
// Listings carry data-off (first offline date, UAE time) so a dated offer disappears on time even before the next rebuild.
const todayUAE = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' });
document.querySelectorAll('[data-off]').forEach((e) => { if (e.dataset.off && todayUAE >= e.dataset.off) e.remove(); });
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) document.documentElement.classList.add('no-pin');

/* nav underline follows the hovered link, rests on the current page */
export function moveInd(container, el) {
  const ind = container.querySelector('.ind'); if (!ind) return;
  if (!el) { ind.style.opacity = 0; return; }
  const main = container.classList.contains('main') ? 14 : 0, c = container.getBoundingClientRect(), r = el.getBoundingClientRect();
  ind.style.opacity = 1; ind.style.left = (r.left - c.left + container.scrollLeft + main) + 'px'; ind.style.width = (r.width - main * 2) + 'px';
}
const nav = document.querySelector('nav.main'), cur = () => nav.querySelector('[aria-current="page"]');
nav.addEventListener('mouseover', (e) => { const a = e.target.closest('a'); if (a) moveInd(nav, a); });
nav.addEventListener('mouseleave', () => moveInd(nav, cur()));

/* header: full bar at the top, floating pill once scrolled */
const hdr = document.getElementById('hdr'); let pill = false;
function onScroll() {
  const y = scrollY, p = y > (pill ? 40 : 90); hdr.classList.toggle('scrolled', y > 40);
  if (p !== pill) { pill = p; hdr.classList.toggle('pill', p); }
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
hdr.querySelector('.wrap').addEventListener('transitionend', (e) => { if (e.propertyName === 'max-width') moveInd(nav, cur()); });
requestAnimationFrame(() => moveInd(nav, cur()));

/* phone menu: bubble grows from the menu button */
const sheet = document.getElementById('sheet'), mb = document.getElementById('menuBtn');
function setSheet(o) {
  const r = mb.getBoundingClientRect();
  sheet.style.setProperty('--mx', r.left + r.width / 2 + 'px'); sheet.style.setProperty('--my', r.top + r.height / 2 + 'px');
  sheet.classList.toggle('open', o); sheet.toggleAttribute('inert', !o);
  document.querySelectorAll('.skip, header.site, main, footer.site').forEach((el) => (el.inert = o)); document.body.classList.toggle('locked', o);
  mb.setAttribute('aria-expanded', o);
  if (o) setTimeout(() => document.getElementById('sheetClose').focus(), reduce ? 0 : 300); else mb.focus({ preventScroll: true });
}
mb.addEventListener('click', () => setSheet(true));
document.getElementById('sheetClose').addEventListener('click', () => setSheet(false));
sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setSheet(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('open')) setSheet(false); });
matchMedia('(min-width: 921px)').addEventListener('change', (e) => { if (e.matches && sheet.classList.contains('open')) setSheet(false); });

/* scroll reveals */
if (!reduce) {
  document.querySelectorAll('.split').forEach((h) => gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }));
  document.querySelectorAll('.reveal').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  document.querySelectorAll('img[data-par]').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
}

/* reference numbers for enquiries sent on WhatsApp */
// shortcut: made in the browser (date + random), not saved anywhere; saving enquiries on a server (with a server-issued reference) is a launch blocker, see docs/launch-checklist.md
export function newRef(prefix = 'IT') {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  return `${prefix}-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${String(Math.floor(Math.random() * 1e4)).padStart(4, '0')}`;
}
// local date (not UTC) as yyyy-mm-dd, for date inputs
const _d = new Date();
export const today = `${_d.getFullYear()}-${String(_d.getMonth() + 1).padStart(2, '0')}-${String(_d.getDate()).padStart(2, '0')}`;
export const badPhone = (s) => (s.match(/\d/g) || []).length < 7;
export const badEmail = (el) => !!el.value.trim() && !el.checkValidity();
export const waLink = (text) => `https://wa.me/${WA}?text=` + encodeURIComponent(text);
export { gsap, ScrollTrigger };
