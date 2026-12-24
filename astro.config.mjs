import { defineConfig } from 'astro/config';

const cdnBase = (process.env.SPARKDEN_CDN_BASE || '').replace(/\/+$/, '');

export default defineConfig({
  site: 'https://www.sparkden.cn',
  ...(cdnBase ? { build: { assetsPrefix: cdnBase } } : {}),
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
