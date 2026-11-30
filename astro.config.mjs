import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// The repo is makkargaurav/makkargaurav.github.io, so GitHub Pages serves it at the root of
// https://makkargaurav.github.io/. For a custom domain, change SITE; BASE stays '/'.
const SITE = process.env.SITE_URL ?? 'https://makkargaurav.github.io';
const BASE = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
