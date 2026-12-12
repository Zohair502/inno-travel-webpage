import { defineConfig } from 'astro/config';
import { DOMAIN } from './src/lib/site.js';

// BASE_PATH is "/inno-travel-webpage" for the GitHub Pages preview, "/" on the real domain.
// SITE_URL is the host serving this build (preview only); canonical URLs always use DOMAIN.
export default defineConfig({
  site: process.env.SITE_URL || DOMAIN,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
