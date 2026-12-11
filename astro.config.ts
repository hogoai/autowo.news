import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/site.config';

// Redirect pages for moved sub-categories (site.config → directory.moved) stay out of the sitemap
const MOVED = (site.directory.moved ?? []).map((m) => `/${site.directory.slug}/${m.from.category}/${m.from.sub}/`);

export default defineConfig({
  site: `https://${site.domain}`,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({ filter: (page) => !page.includes('/search/') && !page.includes('/admin/') && !MOVED.some((m) => page.endsWith(m)) }),
  ],
});
