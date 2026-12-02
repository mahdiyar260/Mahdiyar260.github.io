import { defineConfig } from 'astro/config';

// When a custom domain is connected, change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://mahdiyar260.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
