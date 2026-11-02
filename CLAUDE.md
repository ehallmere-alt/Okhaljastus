# O.K Haljastus

Landing page for O.K Haljastus, a landscaping company (thuja planting, garden work) in Tiskre, Estonia.
Phone `+372 565 1074`, address `Oja tee 10, Tiskre küla`. Site language: **Estonian** (`lang="et"`).

## Talking to the owner

- Reply in **Russian**, plainly and honestly. The owner is not a developer: explain changes in simple words.
- Commit and push to the session branch when the work is done. No PRs unless asked.

## Current state (2026-11-02)

The **live site** (okhaljastus.ee) is a static HTML site: `index.html`, service pages in folders
(`elupuude-istutamine/`, `elupuude-muuk/`, `haljastus/`, …), area pages `piirkonnad/<area>/` and `ru/rajony/<area>/`,
articles `artiklid/` and `ru/stati/`, `gallery.html` (photos from Cloudinary via `js/gallery.js`), `sitemap.xml` (hand-edited).
Text for the home page lives in `js/content.js`. The owner's README.txt on the server is NOT committed (it names the Cloudinary upload preset).

This repo holds **only the public pages** (synced from the server on 2026-11-02). Private parts on the server are
gitignored and must never be committed, the repo is public: `kabinet/` (home/inverter dashboard, has passwords and tokens),
`admin/`, `api/`, `Crestudio/`, `hapsalu*.html`, `panel-*.txt`, `upload.html`.

Known issues reported to the owner (not fixed, owner's call): Facebook access tokens (`EAA…`) inside publicly served
`hapsalu.html`, `Crestudio/hapsalu.html`, `kabinet/`; a plaintext password in `kabinet/config.php` (403 from the web).
www → non-www returns 302 from the hosting panel (Elkdata); `.htaccess` already has the 301 rule.

Deploy: same as crestudio.ee: SSH app (separate account), web root `~/htdocs`, 📎 upload + `unzip -o`. Check the live
site first. Area pages were generated from the Viimsi page (`piirkonnad/viimsi/`) and must stay in that markup.

## Commands

No build step, no dependencies. Static HTML/CSS/JS (the old send.php/data setup below is from the removed old site).

```bash
# Local preview (PHP needed for the form)
php -S 127.0.0.1:8098              # then open http://127.0.0.1:8098/

# Checks
php -l send.php
for f in / style.css script.js; do curl -s -o /dev/null -w "%{http_code} $f\n" "127.0.0.1:8098/$f"; done
curl -s -d "name=Test&phone=55555555" 127.0.0.1:8098/send.php   # {"ok":true}
rm -f data/*.json                  # remove test leads afterwards
```

No test suite. "Tested" = page and assets return 200 and it looks right on mobile and desktop
(Chromium + Playwright are preinstalled for screenshots).

## Code style

- Plain, semantic HTML5; no frameworks, no build tools unless the owner asks.
- Mobile first: most visitors come from phones. The phone number should be a `tel:` link.
- Images: real `alt` text in Estonian, `width`/`height`, `loading="lazy"`, WebP where possible.
- Basic SEO on every page: `<title>`, meta description, OG tags, LocalBusiness JSON-LD with phone and address.
- Two-space indentation in HTML/CSS/JS (matches `index.html`).
- Commit messages: short English summary line, optional bullet list.
