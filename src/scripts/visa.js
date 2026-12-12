// Visa lines come only from src/data/visa.json: one row per passport and destination, each with its official source and check date.
// A row with "until" stops applying after that date (UAE time, checked in the visitor's browser), so the line falls back to "we check".
import ROWS from '../data/visa.json';
const CHECK = 'We check your visa and help you apply';
/** Visa line for a passport (ISO code, or "XX" for another nationality) and a destination country code. */
export const visa = (pp, cc) => {
  if (!pp) return null;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' }); // UAE time
  const r = ROWS.find((r) => r.passport === pp && r.destination === cc && !(r.until && today > r.until));
  return r ? { s: r.status, text: r.wording } : { s: 'h', text: CHECK };
};
/** Residence visas (e.g. a UAE residence permit) can change entry rules, and the picker only asks for the passport. */
export const RESIDENCE = 'Living in the UAE or another country? Your residence visa may change this. Ask us to check.';
export const PASSPORTS = [['AE', 'United Arab Emirates'], ['PK', 'Pakistan'], ['IN', 'India'], ['GB', 'United Kingdom'], ['FI', 'Finland'], ['PH', 'Philippines'], ['XX', 'Another nationality']];
