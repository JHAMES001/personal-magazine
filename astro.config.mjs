// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

// The editor only runs locally (npm run dev). The live site is plain static files.
const isDev = process.argv.includes('dev');

export default defineConfig({
  integrations: [react(), markdoc(), ...(isDev ? [keystatic()] : [])],
});