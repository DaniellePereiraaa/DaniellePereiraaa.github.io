import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://daniellepereiraaa.github.io',
  base: '/',
  integrations: [],
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
    assets: 'assets'
  }
});