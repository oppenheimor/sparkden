#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REMOTE_HOST="${SPARKDEN_SSH_HOST:-volc-shanghai}"
REMOTE_DIR="${SPARKDEN_REMOTE_DIR:-/srv/www/sparkden}"

cd "$ROOT_DIR"

echo "[1/3] 构建 Sparkden 静态站点..."
npm run build

echo "[2/3] 同步产物到 ${REMOTE_HOST}:${REMOTE_DIR}..."
rsync -az --delete --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r dist/ "${REMOTE_HOST}:${REMOTE_DIR}/"

echo "[3/3] 校验线上可访问性..."
for url in \
  "https://www.sparkden.cn/" \
  "https://www.sparkden.cn/posts/" \
  "https://www.sparkden.cn/posts/taxue/" \
  "https://www.sparkden.cn/tools/"
do
  code="$(curl -fsS -o /dev/null -w '%{http_code}' "$url")"
  echo "  ${code}  ${url}"
done

echo "Sparkden 部署完成！"
