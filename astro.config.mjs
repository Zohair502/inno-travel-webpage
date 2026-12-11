import { defineConfig } from 'astro/config';

// BASE_PATH is "/inno-travel-webpage" for the GitHub Pages preview, "/" on the real domain.
export default defineConfig({
  site: process.env.SITE_URL || 'https://zohair502.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
