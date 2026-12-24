import { defineConfig } from 'astro/config';

const cdnBase = (process.env.SPARKDEN_CDN_BASE || '').replace(/\/+$/, '');

// Automatically add loading="lazy" and decoding="async" to Markdown images
const rehypeLazyImages = () => (tree) => {
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = node.properties || {};
      if (!node.properties.loading) node.properties.loading = 'lazy';
      if (!node.properties.decoding) node.properties.decoding = 'async';
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(visit);
    }
  };
  visit(tree);
};

export default defineConfig({
  site: 'https://www.sparkden.cn',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  ...(cdnBase ? { build: { assetsPrefix: cdnBase } } : {}),
  markdown: {
    rehypePlugins: [rehypeLazyImages],
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
