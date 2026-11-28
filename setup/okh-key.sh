#!/usr/bin/env bash
# Run ONCE on the server (SSH tab okhaljastus). Creates a deploy key for GitHub Actions and
# a one-time page (30 min) with the OKH_DEPLOY secret value to copy into GitHub.
# Undo: python-free —  sed -i /okh-github-actions/d ~/.ssh/authorized_keys
set -euo pipefail
D="$(cd ~/htdocs 2>/dev/null && pwd -P)" || { echo 'OSHIBKA: нет ~/htdocs'; exit 1; }
[ -f "$D/index.html" ] || { echo 'OSHIBKA: в ~/htdocs нет index.html'; exit 1; }
mkdir -p ~/.ssh && chmod 700 ~/.ssh
K=~/.ssh/okh_github
[ -f "$K" ] || ssh-keygen -q -t ed25519 -N '' -C okh-github-actions -f "$K"
touch ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys
grep -q 'okh-github-actions' ~/.ssh/authorized_keys || \
  echo "no-port-forwarding,no-agent-forwarding,no-X11-forwarding,no-pty $(cat "$K.pub")" >> ~/.ssh/authorized_keys
H=elkdata.okhaljastus.ee
P="${SSH_CONNECTION##* }"; [[ "$P" =~ ^[0-9]+$ ]] || P=22
U="$(id -un)"
N=""
if command -v ssh-keyscan >/dev/null; then N="$(ssh-keyscan -p "$P" -T 10 "$H" 2>/dev/null | grep -v '^#' || true)"; fi
if [ -z "$N" ]; then
  hp="$H"; [ "$P" = 22 ] || hp="[$H]:$P"
  N="$(for f in /etc/ssh/ssh_host_*_key.pub; do [ -r "$f" ] && echo "$hp $(cut -d' ' -f1,2 "$f")"; done)"
fi
[ -n "$N" ] || { echo 'OSHIBKA: не смог получить ключ хоста'; exit 1; }
B="$(printf 'H=%s\nU=%s\nP=%s\nD=%s\nK=%s\nN=%s\n' "$H" "$U" "$P" "$D" "$(base64 -w0 < "$K")" "$(printf '%s\n' "$N" | base64 -w0)" | base64 -w0)"
R="$(head -c 16 /dev/urandom | od -An -tx1 | tr -d ' \n')"
F="$D/api/okk-$R.php"
mkdir -p "$D/api"
cat > "$F" <<PHP
<?php
header('Cache-Control: no-store, private'); header('X-Robots-Tag: noindex'); header('Content-Type: text/html; charset=utf-8');
if (time() - filemtime(__FILE__) > 1800) { @unlink(__FILE__); http_response_code(404); exit; }
if (\$_SERVER['REQUEST_METHOD'] === 'POST') { @unlink(__FILE__); echo '<meta name=viewport content="width=device-width"><h2 style="font-family:sans-serif">Удалено. Возвращайся в чат.</h2>'; exit; }
?><!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>OKH_DEPLOY</title>
<body style="font-family:-apple-system,sans-serif;margin:16px;max-width:640px">
<h2>1. Скопируй</h2>
<textarea id=t readonly style="width:100%;height:120px;font-size:12px">OKHDEPLOY:$B</textarea>
<button onclick="navigator.clipboard.writeText(document.getElementById('t').value).then(()=>this.textContent='Скопировано ✓')" style="font-size:20px;padding:12px 20px;margin:8px 0">Скопировать</button>
<h2>2. Вставь в GitHub</h2>
<p><a style="font-size:18px" href="https://github.com/ehallmere-alt/Okhaljastus/settings/secrets/actions/new">Открыть GitHub → New secret</a><br>Name: <b>OKH_DEPLOY</b>, Secret: вставить, нажать <b>Add secret</b>.</p>
<h2>3. Удали эту страницу</h2>
<form method=post><button style="font-size:18px;padding:10px 16px">Готово, удалить</button></form>
<p style="color:#888">Страница сама исчезнет через 30 минут.</p>
PHP
chmod 644 "$F"
echo
echo "ГОТОВО. Открой в Safari:"
echo "https://okhaljastus.ee/api/okk-$R.php"
