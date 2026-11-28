# Sourced on the server first in every remote operation. $1 = absolute htdocs path.
set -euo pipefail
[[ $# -ge 1 ]] || { echo 'ERROR: expected htdocs path' >&2; exit 1; }
OKH_D="${1%/}"
[[ "$OKH_D" == /* && "$OKH_D" == */htdocs ]] || { echo 'ERROR: path must be absolute and end with /htdocs' >&2; exit 1; }
[[ -d "$OKH_D" ]] || { echo 'ERROR: htdocs not found' >&2; exit 1; }
OKH_D="$(cd -P -- "$OKH_D" && pwd)"
[[ -f "$OKH_D/index.html" ]] && grep -qi 'haljastus' "$OKH_D/index.html" || { echo 'ERROR: this is not okhaljastus.ee htdocs' >&2; exit 1; }
command -v sha256sum >/dev/null || { echo 'ERROR: sha256sum missing' >&2; exit 1; }
OKH_W="$HOME/okh-deploy"
mkdir -p "$OKH_W/incoming" "$OKH_W/backups"
chmod 700 "$OKH_W"
# leftover one-time key pages from setup
find "$OKH_D/api" -maxdepth 1 -name 'okk-*.php' -mmin +30 -delete 2>/dev/null || true
okh_path_ok() { # relative path safety
  local p="$1"
  [[ -n "$p" && "$p" != /* && "$p" != *..* && "$p" != *$'\n'* ]] || return 1
  okh_excluded "$p" && return 1
  return 0
}
okh_excluded() { # server-only paths: never pulled to git, never deployed
  local p="$1"
  case "$p" in
    api/data|api/data/*|api/okk-*|*-bak|*-bak/*|*.log|error_log|*/error_log|.well-known/acme-challenge/*) return 0;;
  esac
  return 1
}
