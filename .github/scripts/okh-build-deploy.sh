#!/usr/bin/env bash
# Runner side: manifest + tar of site/ changes between tag "live" (= last synced server state) and HEAD.
set -euo pipefail
out="$1"; mkdir -p "$out"
git rev-parse -q --verify 'refs/tags/live^{commit}' >/dev/null || { echo '::error::Нет тега live — сначала операция pull'; exit 1; }
: > "$out/manifest.tsv"; : > "$out/files.txt"
excluded() { case "$1" in api/data|api/data/*|api/okk-*|*-bak|*-bak/*|*.log|error_log|*/error_log|.well-known/acme-challenge/*) return 0;; esac; return 1; }
oldsha() { if git cat-file -e "live:site/$1" 2>/dev/null; then git show "live:site/$1" | sha256sum | cut -c1-64; else echo -; fi; }
git diff --no-renames --name-status -z live HEAD -- site/ | while IFS= read -r -d '' st && IFS= read -r -d '' path; do
  rel="${path#site/}"
  [[ "$rel" != *$'\t'* && "$rel" != *$'\n'* && "$rel" != *..* ]] || { echo "::error::bad path $rel"; exit 1; }
  if excluded "$rel"; then echo "::error::$rel — серверный файл, деплоить нельзя"; exit 1; fi
  case "$st" in
    D) printf 'D\t%s\t%s\n' "$rel" "$(oldsha "$rel")" >> "$out/manifest.tsv" ;;
    A|M|T) [[ -L "$path" ]] && { echo "::error::symlink $rel"; exit 1; }
       printf 'P\t%s\t%s\n' "$rel" "$(oldsha "$rel")" >> "$out/manifest.tsv"; printf '%s\n' "$rel" >> "$out/files.txt" ;;
    *) echo "::error::unknown status $st $rel"; exit 1 ;;
  esac
done
n=$(wc -l < "$out/manifest.tsv")
if [[ -s "$out/files.txt" ]]; then tar -czf "$out/new.tgz" -C site -T "$out/files.txt"; else tar -czf "$out/new.tgz" -T /dev/null; fi
for f in $(grep '\.php$' "$out/files.txt" || true); do php -l "site/$f" >/dev/null || { echo "::error::PHP ошибка в $f"; exit 1; }; done
echo "Изменённых файлов: $n"; cat "$out/manifest.tsv" | cut -f1,2
echo "OKH_N=$n" >> "$GITHUB_ENV"
