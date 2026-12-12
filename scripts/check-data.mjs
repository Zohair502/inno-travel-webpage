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
  assert.ok(!h.until || /^\d{4}-\d{2}-\d{2}$/.test(h.until), `${h.slug}: until must be YYYY-MM-DD`);
  assert.ok(h.days.length <= h.nights + 1, `${h.slug}: more days than nights + 1`);
  // the repo is public: supplier prices, currencies and names must never be in it
  assert.ok(!/eur|usd|supplier|b2b|net/i.test(Object.keys(h).join(' ')), `${h.slug}: supplier field in data`);
}
console.log(`ok: ${H.length} holidays`);
