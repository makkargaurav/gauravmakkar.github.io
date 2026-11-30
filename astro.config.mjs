import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// The site is served from https://makkargaurav.github.io/gauravmakkar.github.io/ while the
// repository keeps its current name. If you rename the repo to makkargaurav.github.io or add a
// custom domain, set BASE_PATH to "/" (or change the default below) and update SITE.
const SITE = process.env.SITE_URL ?? 'https://makkargaurav.github.io';
const BASE = process.env.BASE_PATH ?? '/gauravmakkar.github.io';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [mdx()],
});
