// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import rehypeSlug from 'rehype-slug';

// https://astro.build/config
export default defineConfig({
  site: 'https://blogdev.work', // Change to your actual domain
  output: 'static',

  markdown: {
    rehypePlugins: [rehypeSlug],
  },

  integrations: [
    tailwind({
      applyBaseStyles: false, // We use our own global.css
    }),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }), 
    mdx()
  ],

  // SEO optimizations
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});