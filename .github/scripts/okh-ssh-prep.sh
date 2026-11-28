#!/usr/bin/env bash
# Runner side: decode the single OKH_DEPLOY secret (made by setup/okh-key.sh on the server).
set -euo pipefail
[[ -n "${OKH_DEPLOY:-}" ]] || { echo '::error::Нет секрета OKH_DEPLOY (Settings → Secrets → Actions)'; exit 1; }
raw="$(printf '%s' "$OKH_DEPLOY" | tr -d ' \r\n\t')"
raw="${raw#OKHDEPLOY:}"
dec="$(printf '%s' "$raw" | base64 -d 2>/dev/null)" || { echo '::error::OKH_DEPLOY повреждён (скопирован не целиком?)'; exit 1; }
get() { printf '%s\n' "$dec" | sed -n "s/^$1=//p" | head -1; }
H="$(get H)"; U="$(get U)"; P="$(get P)"; D="$(get D)"; K="$(get K)"; N="$(get N)"
[[ "$H" =~ ^[A-Za-z0-9][A-Za-z0-9.-]*$ ]] || { echo '::error::bad host'; exit 1; }
[[ "$U" =~ ^[A-Za-z_][A-Za-z0-9_.-]*$ ]] || { echo '::error::bad user'; exit 1; }
[[ "$P" =~ ^[0-9]+$ ]] || P=22
[[ "$D" == /* && "$D" == */htdocs && "$D" != *[[:space:]\'\"\$\`]* ]] || { echo '::error::bad htdocs path'; exit 1; }
mkdir -p ~/.ssh && chmod 700 ~/.ssh && umask 077
printf '%s' "$K" | base64 -d > ~/.ssh/okh_key
printf '%s' "$N" | base64 -d > ~/.ssh/known_hosts
[[ -s ~/.ssh/known_hosts ]] || { echo '::error::empty known_hosts'; exit 1; }
ssh-keygen -y -P '' -f ~/.ssh/okh_key >/dev/null || { echo '::error::bad private key'; exit 1; }
cat > ~/.ssh/config <<CFG
Host okh
  HostName $H
  User $U
  Port $P
  IdentityFile ~/.ssh/okh_key
  IdentitiesOnly yes
  BatchMode yes
  StrictHostKeyChecking yes
  UserKnownHostsFile ~/.ssh/known_hosts
  ConnectTimeout 20
  ServerAliveInterval 15
CFG
echo "OKH_D=$D" >> "$GITHUB_ENV"
echo "SSH готов: $U@$H:$P → $D"
