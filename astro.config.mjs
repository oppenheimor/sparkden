import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.sparkden.cn',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
