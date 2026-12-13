// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Your domain is set in ONE place: `site.url` in src/data/profile.ts.
import { site, isRealLink } from './src/data/profile.ts';

// https://astro.build/config
export default defineConfig({
  // Astro needs the full site address to build absolute URLs
  // (social-share previews, sitemap). Until you add a real domain
  // it's left unset, so the build still works.
  site: isRealLink(site.url) ? site.url : undefined,

  vite: {
    plugins: [tailwindcss()],
  },
});
