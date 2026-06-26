// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // Pages stay static (prerendered); API routes opt out with `export const prerender = false`.
  adapter: node({ mode: 'standalone' }),
});
