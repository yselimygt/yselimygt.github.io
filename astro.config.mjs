import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages adresini iş akışı verir; kendi alan adına geçince SITE_URL satırını oradan sil.
  site: process.env.SITE_URL ?? 'https://yavuzselimyigit.com',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
