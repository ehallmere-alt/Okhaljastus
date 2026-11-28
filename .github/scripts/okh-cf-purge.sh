#!/usr/bin/env bash
set -euo pipefail
if [[ -z "${CF_TOKEN:-}" ]]; then echo '::warning::Нет OKH_CF_TOKEN — Cloudflare не очищен (Purge Everything вручную)'; echo 'Cloudflare: НЕ очищен (нет токена)' >> "$GITHUB_STEP_SUMMARY"; exit 0; fi
z=$(curl -fsS -H "Authorization: Bearer $CF_TOKEN" 'https://api.cloudflare.com/client/v4/zones?name=okhaljastus.ee' | jq -r '.result[0].id // empty')
[[ -n "$z" ]] || { echo '::warning::Cloudflare: зона не найдена'; exit 0; }
r=$(curl -fsS -X POST -H "Authorization: Bearer $CF_TOKEN" -H 'Content-Type: application/json' --data '{"purge_everything":true}' "https://api.cloudflare.com/client/v4/zones/$z/purge_cache" | jq -r .success)
[[ "$r" == true ]] && echo 'Cloudflare: кеш очищен' | tee -a "$GITHUB_STEP_SUMMARY" || echo '::warning::Cloudflare purge не прошёл'
