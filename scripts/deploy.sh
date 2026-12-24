#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REMOTE_HOST="${SPARKDEN_SSH_HOST:-volc-shanghai}"
REMOTE_DIR="${SPARKDEN_REMOTE_DIR:-/srv/www/sparkden}"
STATIC_REMOTE_DIR="${SPARKDEN_STATIC_REMOTE_DIR:-/srv/www/sparkden-static/sparkden}"
export SPARKDEN_CDN_BASE="${SPARKDEN_CDN_BASE:-https://static.sparkden.cn/sparkden}"

cd "$ROOT_DIR"

echo "[1/4] 构建 Sparkden 静态站点 (CDN: ${SPARKDEN_CDN_BASE})..."
npm run build
node scripts/rewrite-cdn.mjs

echo "[2/4] 同步静态资源到 CDN 源站 ${REMOTE_HOST}:${STATIC_REMOTE_DIR}..."
rsync -az --delete --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r \
  --exclude='*.html' --include='/_astro/***' \
  --include='/images/***' \
  --include='/fonts/***' \
  --include='/cursors/***' \
  --include='/posts/***' \
  --include='/tools/***' \
  --include='/weekly/***' \
  --include='/favicon-cat.png' \
  --exclude='*.html' \
  --exclude='*' \
  dist/ "${REMOTE_HOST}:${STATIC_REMOTE_DIR}/"

echo "[3/4] 同步站点页面到 ${REMOTE_HOST}:${REMOTE_DIR}..."
rsync -az --delete --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r dist/ "${REMOTE_HOST}:${REMOTE_DIR}/"

echo "[4/4] 校验线上页面与 CDN 静态资源..."
for url in \
  "https://www.sparkden.cn/" \
  "https://www.sparkden.cn/posts/" \
  "https://www.sparkden.cn/posts/taxue/" \
  "https://www.sparkden.cn/tools/" \
  "${SPARKDEN_CDN_BASE}/images/bingpu-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/images/fretcraft-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/images/taxue-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/images/xinfa-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/images/moji-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/images/shimo-cover-detail.webp" \
  "${SPARKDEN_CDN_BASE}/fonts/YeZiGongChangXiaoShiTou.ttf" \
  "${SPARKDEN_CDN_BASE}/favicon-cat.png"
do
  code="$(curl -fsS -o /dev/null -w '%{http_code}' "$url")"
  echo "  ${code}  ${url}"
done

echo "Sparkden 部署完成！"
