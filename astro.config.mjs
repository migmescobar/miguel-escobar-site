// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import pruneAssets from './integrations/prune-assets.mjs';
import rehypeKeepCompounds from './integrations/rehype-keep-compounds.mjs';

// https://astro.build/config
export default defineConfig({
  // Served at the domain root (no `base`). Drives canonical URLs + sitemap.
  site: 'https://www.miguel-escobar.com',
  trailingSlash: 'ignore',
  build: {
    // /work/ -> work/index.html (clean directory URLs)
    format: 'directory',
  },
  // The 2027 redesign put the work on Home, one article per project, and let
  // the Thoughts list go (posts keep their addresses). Older addresses still
  // land somewhere useful.
  redirects: {
    '/about': '/',
    '/work': '/',
    '/editorial-work': '/',
    '/advertising-work': '/',
    '/thoughts': '/',
  },
  markdown: {
    rehypePlugins: [rehypeKeepCompounds],
  },
  integrations: [
    sitemap({
      // Exclude the 404, the generated OG image endpoints, and the redirects.
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/og/') &&
        !/\/(about|work|editorial-work|advertising-work|thoughts)\/?$/.test(page),
    }),
    pruneAssets(),
  ],
  image: {
    // Sharp is Astro's default image service; generates AVIF/WebP + fallbacks.
    responsiveStyles: true,
  },
  vite: {
    // Native / font libs used by the per-post OG endpoint — don't bundle them.
    ssr: { external: ['@resvg/resvg-js', 'fontkit'] },
  },
});
