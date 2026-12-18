// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Update this after deploying (or when connecting a custom domain).
  site: 'https://shourya-portfolio.vercel.app',
  integrations: [sitemap()],
});
