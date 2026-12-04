import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the verified production domain.
export default defineConfig({
  site: 'https://www.veyamera.com',
  integrations: [sitemap()],
});
