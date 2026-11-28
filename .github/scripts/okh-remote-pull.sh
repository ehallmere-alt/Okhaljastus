# appended after okh-common.sh — read only. Writes a tar.gz of the live site to stdout.
cd "$OKH_D"
X="$(mktemp "$OKH_W/incoming/ex.XXXXXX")"
trap 'rm -f "$X"' EXIT
find . -type f -size +45M | sed 's|^\./||' > "$X"
if [[ -s "$X" ]]; then echo "Пропущены большие файлы (>45 МБ):" >&2; cat "$X" >&2; fi
sed -i 's|^|./|' "$X"
tar -czf - -X "$X" \
  --exclude='./api/data' --exclude='./api/okk-*' --exclude='*-bak' \
  --exclude='*.log' --exclude='error_log' --exclude='./.well-known/acme-challenge' \
  .
