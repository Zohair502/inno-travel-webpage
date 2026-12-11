// shortcut: EXAMPLE visa rules from the approved mockup, not checked. Replace with rules from an official source before launch.
const VISA = { AE: { GE: 'n', AZ: 'n', MY: 'n', ES: 'n' }, PK: { GE: 'e', AZ: 'e', MY: 'e', ES: 'v' }, IN: { GE: 'e', AZ: 'e', MY: 'n', ES: 'v' }, GB: { GE: 'n', AZ: 'e', MY: 'n', ES: 'n' }, FI: { GE: 'n', AZ: 'e', MY: 'n', ES: 'n' }, PH: { GE: 'e', AZ: 'e', MY: 'n', ES: 'v' } };
const TXT = { n: 'No visa needed', a: 'Visa on arrival', e: 'eVisa before you travel', v: 'Visa needed. We can help you apply', h: 'We check your visa and help you apply' };
/** Visa line for a passport (ISO code, or "XX" for another nationality) and a destination country code. */
export const visa = (pp, cc) => { const s = pp && ((VISA[pp] || {})[cc] || 'h'); return s ? { s, text: TXT[s] } : null; };
export const PASSPORTS = [['AE', 'United Arab Emirates'], ['PK', 'Pakistan'], ['IN', 'India'], ['GB', 'United Kingdom'], ['FI', 'Finland'], ['PH', 'Philippines'], ['XX', 'Another nationality']];
