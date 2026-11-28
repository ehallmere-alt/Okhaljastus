# appended after okh-common.sh. $2 = backup stamp or "last".
S="${2:-last}"; [[ "$S" == last ]] && S="$(cat "$OKH_W/last-backup" 2>/dev/null || true)"
[[ "$S" =~ ^[0-9]{8}-[0-9]{6}$ && -d "$OKH_W/backups/$S" ]] || { echo "ERROR: backup not found: $S" >&2; exit 1; }
BK="$OKH_W/backups/$S"
tar -xzf "$BK/files.tgz" -C "$OKH_D"
while IFS= read -r p; do okh_path_ok "$p" && rm -f -- "$OKH_D/$p"; done < "$BK/created.txt"
mv "$BK" "$BK-undone"
prev="$(ls -1d "$OKH_W"/backups/*/ 2>/dev/null | grep -v undone | sort | tail -1 | xargs -r basename || true)"
echo "${prev}" > "$OKH_W/last-backup"
echo "ОТКАЧЕНО: деплой $S"
