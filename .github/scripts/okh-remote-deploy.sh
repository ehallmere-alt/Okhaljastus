# appended after okh-common.sh. Needs $OKH_W/incoming/new.tgz + manifest.tsv (op<TAB>path<TAB>old-sha|-).
IN="$OKH_W/incoming"; MAN="$IN/manifest.tsv"; NEW="$IN/new.tgz"
[[ -s "$MAN" ]] || { echo 'ERROR: manifest missing' >&2; exit 1; }
cd "$OKH_D"
bad=0
while IFS=$'\t' read -r op p old; do
  [[ "$op" == P || "$op" == D ]] || { echo "ERROR: bad op $op" >&2; exit 1; }
  okh_path_ok "$p" || { echo "ERROR: forbidden path $p" >&2; exit 1; }
  if [[ -f "$p" ]]; then cur="$(sha256sum -- "$p" | cut -c1-64)"; elif [[ -e "$p" ]]; then cur=notafile; else cur=-; fi
  if [[ "$cur" != "$old" ]]; then echo "КОНФЛИКТ: $p изменён на сервере после последней синхронизации"; bad=1; fi
done < "$MAN"
if [[ $bad != 0 ]]; then echo 'ОТМЕНА: ничего не изменено. Нужна синхронизация (pull) и правка заново.'; exit 3; fi

STAMP="$(date +%Y%m%d-%H%M%S)"; BK="$OKH_W/backups/$STAMP"
umask 077; mkdir -p "$BK"; cp "$MAN" "$BK/manifest.tsv"
: > "$BK/existed.txt"; : > "$BK/created.txt"
while IFS=$'\t' read -r op p old; do
  if [[ "$old" == - ]]; then printf '%s\n' "$p" >> "$BK/created.txt"; else printf '%s\n' "$p" >> "$BK/existed.txt"; fi
done < "$MAN"
if [[ -s "$BK/existed.txt" ]]; then tar -czf "$BK/files.tgz" -C "$OKH_D" -T "$BK/existed.txt"; else tar -czf "$BK/files.tgz" -T /dev/null; fi

TMP="$(mktemp -d "$IN/unpack.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
if [[ -s "$NEW" ]]; then tar -xzf "$NEW" -C "$TMP"; fi
if command -v php >/dev/null; then
  while IFS=$'\t' read -r op p old; do
    if [[ "$op" == P && "$p" == *.php ]]; then php -l "$TMP/$p" >/dev/null || { echo "ОТМЕНА: ошибка PHP в $p, ничего не изменено"; exit 4; }; fi
  done < "$MAN"
fi

restore() {
  echo 'ОТКАТ: возвращаю прежние файлы'
  tar -xzf "$BK/files.tgz" -C "$OKH_D" || true
  while IFS= read -r p; do rm -f -- "$OKH_D/$p"; done < "$BK/created.txt"
}
trap 'restore; rm -rf "$TMP"' ERR
umask 022
while IFS=$'\t' read -r op p old; do
  if [[ "$op" == P ]]; then
    [[ -f "$TMP/$p" ]] || { echo "ERROR: $p missing in upload" >&2; false; }
    mkdir -p -- "$(dirname -- "$OKH_D/$p")"
    cp -- "$TMP/$p" "$OKH_D/$p.okhnew"; chmod 644 -- "$OKH_D/$p.okhnew"; mv -f -- "$OKH_D/$p.okhnew" "$OKH_D/$p"
    echo "  + $p"
  else
    rm -f -- "$OKH_D/$p"; echo "  - $p"
  fi
done < "$MAN"
trap - ERR
rm -f "$NEW" "$MAN"
echo "$STAMP" > "$OKH_W/last-backup"
ls -1d "$OKH_W"/backups/*/ 2>/dev/null | sort | head -n -40 | xargs -r rm -rf
echo "ГОТОВО: файлов $(wc -l < "$BK/manifest.tsv"), бэкап $STAMP"
