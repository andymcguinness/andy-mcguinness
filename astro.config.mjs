// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://andymcguinness.com',

  integrations: [
      mdx(),
      // Blog is hidden from navigation until there are posts; keep it out of the sitemap too.
      sitemap({ filter: (page) => !page.includes('/blog') }),
	],

  vite: {
  plugins: [tailwindcss()],
},

  adapter: vercel({
    webAnalytics: {
      enabled: true,
    }
  }),
});