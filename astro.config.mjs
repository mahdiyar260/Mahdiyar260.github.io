import { defineConfig } from 'astro/config';

// Served from the cPanel host at mahdiyar260.ir (deployed by FTP, see .github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://mahdiyar260.ir',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
