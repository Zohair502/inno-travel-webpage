// Checked 12 Dec 2026 on official sources: georgia.travel (Georgian National Tourism Administration), mfa.gov.az, invest.gov.kg,
// imi.gov.my, mofa.gov.ae, EU home-affairs (ETIAS not in operation). Where a source did not confirm a pair, it stays 'h' (we check).
// Destinations: GE Georgia, AZ Azerbaijan, KG Kyrgyzstan, MY Malaysia, ES Spain/Schengen, AE UAE. Recheck before each season.
const VISA = {
  AE: { GE: 'n', AZ: 'n', KG: 'n', ES: 'n', AE: 'n' },
  PK: { GE: 'v', AZ: 'v', KG: 'v', MY: 'v', ES: 'v', AE: 'v' },
  IN: { GE: 'v', AZ: 'v', KG: 'v', ES: 'v' }, // Malaysia: visa-free only until 31 Dec 2026, so we check
  GB: { GE: 'n', AZ: 'v', KG: 'n', MY: 'n', ES: 'n' },
  FI: { GE: 'n', AZ: 'v', KG: 'n', MY: 'n', ES: 'n' },
  PH: { GE: 'v', AZ: 'v', KG: 'v', MY: 'n', ES: 'v', AE: 'v' },
};
const TXT = { n: 'No visa needed', a: 'Visa on arrival', e: 'eVisa before you travel', v: 'Visa needed. We can help you apply', h: 'We check your visa and help you apply' };
/** Visa line for a passport (ISO code, or "XX" for another nationality) and a destination country code. */
export const visa = (pp, cc) => { const s = pp && ((VISA[pp] || {})[cc] || 'h'); return s ? { s, text: TXT[s] } : null; };
export const PASSPORTS = [['AE', 'United Arab Emirates'], ['PK', 'Pakistan'], ['IN', 'India'], ['GB', 'United Kingdom'], ['FI', 'Finland'], ['PH', 'Philippines'], ['XX', 'Another nationality']];
