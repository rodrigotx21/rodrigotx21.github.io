import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // When your domain is back: put it here and add a public/CNAME file with the domain in it.
  site: 'https://rodrigotx21.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
