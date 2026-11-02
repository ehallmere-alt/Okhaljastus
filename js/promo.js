/* O.K Haljastus — блок «Супер акция». Включается в панели (раздел «Супер акция»), данные берутся из /api/promo.php.
   Показывается на главной (перед услугами) и, если выбрано, на страницах услуг, статей и районов (под первым экраном).
   window.OKPromo.render(data, lang) — та же отрисовка для предпросмотра в панели. */
(function () {
  var ACC = { gold: ['#f5a623', '#1f1300', '245,166,35'], green: ['#5fd08a', '#06210f', '95,208,138'], red: ['#ff6b4a', '#2a0700', '255,107,74'], pink: ['#ff7eb6', '#2b0716', '255,126,182'] };
  var IMG = '/assets/images/card2.jpg';
  var T = {
    et: { ask: 'Küsige hinda — vastame kiiresti', until: 'Pakkumine kehtib kuni', left1: 'Viimane päev!', left: 'Veel {n} päeva', left2: 'Veel 1 päev', cta: { form: 'Küsi hinda', call: 'Helista', calc: 'Arvuta kogus', msg: 'Kirjuta Messengeris' } },
    ru: { ask: 'Узнайте цену — ответим быстро', until: 'Акция действует до', left1: 'Последний день!', left: 'Осталось {n} дн.', left2: 'Остался 1 день', cta: { form: 'Узнать цену', call: 'Позвонить', calc: 'Рассчитать количество', msg: 'Написать в Messenger' } }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('okpr-css')) return;
    var s = document.createElement('style'); s.id = 'okpr-css';
    s.textContent =
      '.okpr{--a:#f5a623;--ai:#1f1300;--ar:245,166,35;position:relative;margin:34px auto;max-width:1180px;padding:0 20px}' +
      '.okpr-in{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);border-radius:28px;overflow:hidden;background:linear-gradient(135deg,#0f2a1c 0%,#0a1d13 55%,#132f20 100%);border:1px solid rgba(var(--ar),.45);box-shadow:0 30px 70px -30px rgba(0,0,0,.85),0 0 0 6px rgba(var(--ar),.06)}' +
      '.okpr-in:before{content:"";position:absolute;inset:-40% auto auto -20%;width:70%;height:140%;background:radial-gradient(closest-side,rgba(var(--ar),.18),transparent);pointer-events:none}' +
      '.okpr-ph{position:relative;min-height:320px;overflow:hidden;isolation:isolate}' +
      '.okpr-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%;opacity:0;transition:opacity 1s ease;transform:scale(1.03)}' +
      '.okpr-ph img.on{opacity:1;transform:scale(1);transition:opacity 1s ease,transform 6s ease}' +
      '.okpr-dots{position:absolute;left:18px;bottom:16px;z-index:2;display:flex;gap:7px}' +
      '.okpr-dots button{width:9px;height:9px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.55);cursor:pointer;transition:.3s}' +
      '.okpr-dots button.on{width:24px;border-radius:6px;background:var(--a)}' +
      '.okpr-ask{display:inline-flex;align-items:center;gap:9px;align-self:flex-start;margin:2px 0;padding:10px 14px;border-radius:12px;background:rgba(var(--ar),.12);border:1px solid rgba(var(--ar),.45);color:#fff;font:700 15px "Golos Text",sans-serif}' +
      '.okpr-ask svg{width:18px;height:18px;flex:none;stroke:var(--a)}' +
      '.okpr-ph:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 55%,#0b1f15 100%)}' +
      '.okpr-tag{position:absolute;left:18px;top:18px;z-index:2;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:var(--a);color:var(--ai);font:800 12.5px/1 Unbounded,sans-serif;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 10px 24px -8px rgba(var(--ar),.8)}' +
      '.okpr-tag i{width:8px;height:8px;border-radius:50%;background:var(--ai);animation:okprp 1.4s ease-in-out infinite}' +
      '@keyframes okprp{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}' +
      '.okpr-tx{position:relative;z-index:1;padding:38px 40px 36px;display:flex;flex-direction:column;gap:14px;justify-content:center}' +
      '.okpr-h{font:700 clamp(26px,3.4vw,42px)/1.08 Unbounded,sans-serif;color:#fff;margin:0;letter-spacing:-.01em}' +
      '.okpr-p{margin:0;color:#cfe1d5;font-size:16.5px;line-height:1.6}' +
      '.okpr-pr{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 14px;margin:4px 0 2px}' +
      '.okpr-now{font:800 clamp(38px,5vw,58px)/1 Unbounded,sans-serif;color:var(--a);text-shadow:0 6px 30px rgba(var(--ar),.35)}' +
      '.okpr-un{font:600 16px "Golos Text",sans-serif;color:#cfe1d5}' +
      '.okpr-old{font:600 20px "Golos Text",sans-serif;color:#8fa99a;text-decoration:line-through;text-decoration-color:rgba(var(--ar),.9);text-decoration-thickness:2px}' +
      '.okpr-off{font:800 13px/1 Unbounded,sans-serif;color:var(--ai);background:var(--a);padding:6px 9px;border-radius:8px;transform:rotate(-4deg)}' +
      '.okpr-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:6px}' +
      '.okpr-btn{display:inline-flex;align-items:center;gap:10px;padding:16px 26px;border-radius:999px;background:var(--a);color:var(--ai);font:800 15px/1 "Golos Text",sans-serif;text-decoration:none;box-shadow:0 14px 30px -12px rgba(var(--ar),.9);transition:transform .15s}' +
      '.okpr-btn:hover{transform:translateY(-2px)}' +
      '.okpr-btn svg{width:18px;height:18px}' +
      '.okpr-dl{display:inline-block;line-height:1.45;font-size:14px;color:#dfeee5;padding:9px 13px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}' +
      '.okpr-dl b{color:var(--a)}' +
      '@media(max-width:820px){.okpr{margin:24px auto;padding:0 16px}.okpr-in{grid-template-columns:1fr;border-radius:22px}.okpr-ph{min-height:0;aspect-ratio:4/3}.okpr-ph:after{background:linear-gradient(180deg,transparent 55%,#0b1f15 100%)}.okpr-tx{padding:22px 20px 24px;gap:14px;text-align:center}.okpr-h{font-size:28px}.okpr-ask{align-self:stretch;justify-content:center;text-align:left}.okpr-row{flex-direction:column;align-items:stretch;gap:12px;margin-top:2px}.okpr-btn{width:100%;justify-content:center}.okpr-dl{text-align:center}.okpr-dots{left:50%;transform:translateX(-50%)}}' +
      '@media(prefers-reduced-motion:reduce){.okpr-ph img,.okpr-ph img.on{transition:opacity .3s ease;transform:none}}';
    document.head.appendChild(s);
  }
  function fmt(d) { var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }
  function daysLeft(until, today) {
    var a = new Date((today || new Date().toISOString().slice(0, 10)) + 'T00:00:00'), b = new Date(until + 'T00:00:00');
    return Math.round((b - a) / 864e5);
  }
  function href(btn, lang) {
    var ru = lang === 'ru';
    if (btn === 'call') return 'tel:+3725651074';
    if (btn === 'msg') return 'https://m.me/okhaljastus';
    if (btn === 'calc') return ru ? '/ru/prodazha-tuj/#elupuu-kalkulaator' : '/elupuude-muuk/#elupuu-kalkulaator';
    var home = ru ? '/ru/' : '/';
    return (location.pathname === home ? '' : home) + '#paring';
  }
  var ICO = { call: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
  function render(d, lang) {
    css();
    var c = d[lang] || {}, o = d[lang === 'ru' ? 'et' : 'ru'] || {}, t = T[lang] || T.et, a = ACC[d.style] || ACC.gold;
    var title = c.title || o.title; if (!title) return null;
    var badge = c.badge || (lang === 'ru' ? 'Суперакция' : 'Superpakkumine');
    var imgs = (d.imgs && d.imgs.length ? d.imgs : [d.img || IMG]).slice(0, 6);
    var dl = '';
    if (d.until) {
      var n = daysLeft(d.until, d.today);
      dl = '<span class="okpr-dl">⏳ ' + esc(t.until) + ' <b>' + fmt(d.until) + '</b>' + (n <= 7 ? ' · ' + (n <= 0 ? esc(t.left1) : n === 1 ? esc(t.left2) : esc(t.left.replace('{n}', n))) : '') + '</span>';
    }
    var cta = c.cta || t.cta[d.btn] || t.cta.form;
    var el = document.createElement('section'); el.className = 'okpr'; el.setAttribute('aria-label', badge);
    el.style.cssText = '--a:' + a[0] + ';--ai:' + a[1] + ';--ar:' + a[2];
    el.innerHTML = '<div class="okpr-in"><div class="okpr-ph"><span class="okpr-tag"><i></i>' + esc(badge) + '</span>' + imgs.map(function (u, i) { return '<img src="' + esc(u) + '" alt="' + (i ? '' : esc(title)) + '"' + (i ? ' loading="lazy"' : '') + ' decoding="async"' + (i ? '' : ' class="on"') + '>'; }).join('') +
      (imgs.length > 1 ? '<div class="okpr-dots">' + imgs.map(function (u, i) { return '<button type="button" aria-label="' + (i + 1) + '"' + (i ? '' : ' class="on"') + '></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="okpr-tx"><h2 class="okpr-h">' + esc(title) + '</h2>' + (c.text ? '<p class="okpr-p">' + esc(c.text) + '</p>' : '') +
      '<span class="okpr-ask"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l2-5.2a8.4 8.4 0 1 1 16-4.3z"/></svg>' + esc(t.ask) + '</span>' +
      '<div class="okpr-row"><a class="okpr-btn" href="' + href(d.btn, lang) + '"' + (d.btn === 'msg' ? ' target="_blank" rel="noopener"' : '') + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (d.btn === 'call' ? ICO.call : ICO.go) + '</svg>' + esc(cta) + '</a>' + dl + '</div></div></div>';
    el.querySelector('.okpr-btn').addEventListener('click', function () { if (window.OKTrack) OKTrack('promo'); });
    // смена фото: каждые 4,5 секунды, точки внизу — выбрать вручную
    if (imgs.length > 1) {
      var pics = el.querySelectorAll('.okpr-ph img'), dots = el.querySelectorAll('.okpr-dots button'), cur = 0, tm;
      var go = function (k) { pics[cur].classList.remove('on'); dots[cur].classList.remove('on'); cur = (k + pics.length) % pics.length; pics[cur].classList.add('on'); dots[cur].classList.add('on'); };
      var start = function () { clearInterval(tm); tm = setInterval(function () { if (!el.isConnected) return clearInterval(tm); if (!document.hidden) go(cur + 1); }, 4500); };
      dots.forEach(function (b, i) { b.addEventListener('click', function () { go(i); start(); }); });
      start();   // всегда листаем; при «уменьшить движение» — без плавного увеличения
    }
    return el;
  }
  window.OKPromo = { render: render };
  if (location.protocol === 'file:' || /\/admin\//.test(location.pathname)) return;
  fetch('/api/promo.php').then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) {
    if (!d || !d.on) return;
    var lang = (document.documentElement.lang || 'et').slice(0, 2) === 'ru' ? 'ru' : 'et';
    var isHome = /^\/(ru\/)?(index\.html)?$/.test(location.pathname);
    var spot = isHome ? document.getElementById('teenused') : (d.place === 'all' ? document.querySelector('.sp-hero') : null);
    if (!spot) return;
    var el = render(d, lang); if (!el) return;
    if (isHome) { el.style.margin = '70px auto 0'; spot.parentNode.insertBefore(el, spot); }   // сразу под главным фото, перед «Услугами» (как было изначально)
    else { el.style.padding = '0'; el.style.margin = '0 0 46px'; spot.parentNode.insertBefore(el, spot.nextSibling); }
  }).catch(function () {});
})();
