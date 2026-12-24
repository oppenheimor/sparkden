import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const cdnBase = (process.env.SPARKDEN_CDN_BASE || '').replace(/\/+$/, '');
if (!cdnBase) {
  console.log('[rewrite-cdn] SPARKDEN_CDN_BASE not set, skipping CDN rewrite.');
  process.exit(0);
}

const distDir = path.resolve(process.cwd(), 'dist');
const hashCache = new Map();

function getAssetHash(assetPath) {
  if (hashCache.has(assetPath)) return hashCache.get(assetPath);
  let decoded = assetPath;
  try {
    decoded = decodeURIComponent(assetPath);
  } catch {
    // keep original
  }
  const fullPath = path.join(distDir, decoded.replace(/^\/+/, ''));
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    hashCache.set(assetPath, null);
    return null;
  }
  const buf = fs.readFileSync(fullPath);
  const hash = crypto.createHash('md5').update(buf).digest('hex').slice(0, 8);
  hashCache.set(assetPath, hash);
  return hash;
}

const STATIC_EXT = '(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm|cur)';
const ASSET_PATH = `(\\/(?:images|fonts|cursors|posts|tools|weekly)\\/[^"'?)#\\s]+?\\.${STATIC_EXT}|\\/favicon-cat\\.png)`;
const HTML_ATTR_RE = new RegExp(`\\b(src|href|data-cover-preview|poster)=(["'])${ASSET_PATH}(?:\\?[^"']*)?\\2`, 'gi');
const CSS_URL_RE = new RegExp(`url\\(\\s*(['"]?)${ASSET_PATH}(?:\\?[^)'"]*)?\\1\\s*\\)`, 'gi');

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(html|css)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

let filesChanged = 0;
let replacements = 0;

for (const file of walk(distDir)) {
  const original = fs.readFileSync(file, 'utf8');
  let updated = original;

  if (file.endsWith('.html')) {
    updated = updated.replace(HTML_ATTR_RE, (match, attr, quote, assetPath) => {
      const hash = getAssetHash(assetPath);
      if (!hash) return match;
      replacements += 1;
      return `${attr}=${quote}${cdnBase}${assetPath}?v=${hash}${quote}`;
    });
  }

  updated = updated.replace(CSS_URL_RE, (match, quote, assetPath) => {
    const hash = getAssetHash(assetPath);
    if (!hash) return match;
    replacements += 1;
    const q = quote || "'";
    return `url(${q}${cdnBase}${assetPath}?v=${hash}${q})`;
  });

  if (updated !== original) {
    fs.writeFileSync(file, updated, 'utf8');
    filesChanged += 1;
  }
}

console.log(`[rewrite-cdn] Rewrote ${replacements} static URLs across ${filesChanged} files -> ${cdnBase}`);
