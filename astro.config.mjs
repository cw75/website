// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [
    sanity({
      projectId: 'b3uvbvvc',
      dataset: 'production',
      useCdn: false,
      studioBasePath: '/studio'
    }),
    react(),
  ],
});
