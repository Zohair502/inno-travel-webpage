export const WA = '971558268417';
export const PHONE = '+971 55 826 8417';
export const EMAIL = 'ops@inno.travel';
export const ADDRESS = 'Office B-27, Al Muteena, Deira, Dubai';
export const LEGAL = 'I N N O TRAVELS L.L.C';
export const LICENCE = '1509369, Dubai Department of Economy and Tourism';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Site URL for a path like "holidays/" (keeps the GitHub Pages base path). */
export const url = (p = '') => `${base}/${p}`;
export const aed = (n) => 'AED ' + n.toLocaleString('en-US');
