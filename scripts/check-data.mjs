// Data self-check: run with `npm run check` before publishing changes to holidays.json.
import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const H = JSON.parse(readFileSync('src/data/holidays.json', 'utf8'));
const slugs = new Set();
for (const h of H) {
  assert.ok(!slugs.has(h.slug), `duplicate slug ${h.slug}`); slugs.add(h.slug);
  assert.ok(Number.isInteger(h.price) && h.price > 0 && h.price % 5 === 0, `${h.slug}: selling price must be whole AED, rounded to 5`);
  assert.ok(existsSync(`public/img/${h.img}.jpg`), `${h.slug}: missing image ${h.img}`);
  assert.ok(Array.isArray(h.days) && Array.isArray(h.months), `${h.slug}: days and months must be lists`);
  assert.ok(!h.review || /^\d{4}-\d{2}-\d{2}$/.test(h.review), `${h.slug}: review must be YYYY-MM-DD`);
  assert.ok(!h.until || /^\d{4}-\d{2}-\d{2}$/.test(h.until), `${h.slug}: until must be YYYY-MM-DD`);
  assert.ok(h.days.length <= h.nights + 1, `${h.slug}: more days than nights + 1`);
  // the repo is public: supplier prices, currencies and names must never be in it
  assert.ok(!/eur|usd|supplier|b2b|net/i.test(Object.keys(h).join(' ')), `${h.slug}: supplier field in data`);
}
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' }); // same UAE date as the site
for (const h of H) if (h.review && h.review <= today) console.warn(`review due: ${h.slug} (review date ${h.review}). Update its dates or remove it.`);
// visa matrix: every row names its official source, check date and the exact customer wording
const V = JSON.parse(readFileSync('src/data/visa.json', 'utf8'));
for (const r of V) for (const k of ['passport', 'destination', 'status', 'wording', 'source', 'checked', 'purpose', 'stay', 'passportValidity'])
  assert.ok(r[k], `visa ${r.passport}-${r.destination}: missing ${k}`);
assert.equal(new Set(V.map((r) => r.passport + r.destination)).size, V.length, 'duplicate visa row');
// offer status: only complete, confirmed offers may leave draft
const STATUS = ['draft', 'scheduled', 'published', 'paused', 'soldout', 'expired'];
for (const h of H) {
  assert.ok(STATUS.includes(h.status), `${h.slug}: status must be one of ${STATUS}`);
  assert.ok(h.status !== 'scheduled' || /^\d{4}-\d{2}-\d{2}$/.test(h.from ?? ''), `${h.slug}: scheduled needs "from" (YYYY-MM-DD)`);
  if (h.status !== 'draft') assert.ok(h.inc?.length && h.exc?.length && h.note, `${h.slug}: inclusions, exclusions and conditions must be confirmed before it leaves draft`);
}
const D = JSON.parse(readFileSync('src/data/flight-deals.json', 'utf8'));
const date = /^\d{4}-\d{2}-\d{2}$/;
for (const d of D) {
  assert.ok(STATUS.includes(d.status), `deal ${d.id}: bad status`);
  if (d.status === 'draft') continue;
  for (const k of ['id', 'from', 'to', 'fromCity', 'toCity', 'currency', 'basis', 'conditions']) assert.ok(d[k], `deal ${d.id}: missing ${k}`);
  assert.ok(date.test(d.out) && (!d.back || date.test(d.back)) && date.test(d.until), `deal ${d.id}: out, back and until must be YYYY-MM-DD`);
  assert.ok(Number.isInteger(d.fare) && d.fare > 0, `deal ${d.id}: fare must be a whole number`);
}
console.log(`ok: ${H.length} holidays (${H.filter((h) => h.status === 'published').length} published), ${V.length} visa rows, ${D.length} flight deals`);
