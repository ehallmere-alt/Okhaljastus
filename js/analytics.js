/* O.K Haljastus — статистика посещений и баннер согласия на cookies.
   Microsoft Clarity и Google Analytics запускаются ТОЛЬКО после того, как посетитель
   нажал «Nõustun / Согласен» (так требует закон ЕС).

   НАСТРОЙКА: впишите свои номера ниже. Пока стоят заглушки, ничего не загружается
   и баннер не показывается. */
window.OK_ANALYTICS = {
  clarityId: 'yrurohdgm9',      // clarity.microsoft.com → проект → Settings → Setup → Project ID
  gaId: 'G-WVL6827SVB',           // Google Analytics → Measurement ID (можно оставить заглушку)
  // Google Ads: ads.google.com → Цели → Конверсии. ID вида AW-123456789, метки — у каждой конверсии.
  adsId: 'AW-18488081910',
  adsLabels: { form: '', call: '', msg: '', wa: '' },   // например form: 'AbCdEfGhIjk'
  // Meta Pixel: business.facebook.com → Events Manager → пиксель → ID (только цифры)
  pixelId: 'PIXEL_ID'
};

(function () {
  var C = window.OK_ANALYTICS || {};
  var hasClarity = C.clarityId && C.clarityId !== 'CLARITY_ID';
  var hasGA = C.gaId && C.gaId.indexOf('XXXX') === -1;
  var hasAds = C.adsId && C.adsId.indexOf('XXXX') === -1;
  var hasPixel = C.pixelId && /^\d+$/.test(C.pixelId);
  window.OK_ADS = { ads: hasAds ? C.adsId : '', labels: C.adsLabels || {}, pixel: hasPixel };
  if (!hasClarity && !hasGA && !hasAds && !hasPixel) return;

  var KEY = 'ok_consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadClarity() {
    if (!hasClarity || window.clarity) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', C.clarityId);
    window.clarity('consent');
  }
  function loadGA() {
    if ((!hasGA && !hasAds) || window.gtag) return;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (hasGA ? C.gaId : C.adsId); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    if (hasGA) gtag('config', C.gaId);
    if (hasAds) gtag('config', C.adsId);
  }
  function loadPixel() {
    if (!hasPixel || window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.pixelId); fbq('track', 'PageView');
  }
  function loadAll() { loadClarity(); loadGA(); loadPixel(); }

  var T = {
    et: { text: 'Kasutame küpsiseid, et mõista, kuidas veebilehte kasutatakse, ja seda paremaks muuta.', yes: 'Nõustun', no: 'Keeldun' },
    ru: { text: 'Мы используем файлы cookie, чтобы понимать, как посетители пользуются сайтом, и делать его удобнее.', yes: 'Принять', no: 'Отклонить' }
  };

  function showBanner() {
    var lang = (document.documentElement.lang || 'et').slice(0, 2);
    var t = T[lang] || T.et;
    var css = document.createElement('style');
    css.textContent = '#okc{position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:560px;margin:0 auto;background:#143826;color:#eef5f0;border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:16px 18px;box-shadow:0 18px 40px -12px rgba(0,0,0,.7);font:14px/1.45 "Golos Text",system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center}' +
      '#okc p{margin:0;flex:1 1 260px}#okc .b{display:flex;gap:8px;margin-left:auto}' +
      '#okc button{font:600 14px "Golos Text",system-ui,sans-serif;border-radius:10px;padding:10px 16px;cursor:pointer;border:1px solid rgba(255,255,255,.3);background:transparent;color:#eef5f0}' +
      '#okc button.y{background:#f5a623;border-color:#f5a623;color:#1f1300}' +
      '@media(max-width:520px){#okc{bottom:calc(12px + env(safe-area-inset-bottom,0px));right:84px}#okc .b{width:100%}#okc button{flex:1}}';
    document.head.appendChild(css);
    var box = document.createElement('div'); box.id = 'okc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-live', 'polite'); box.setAttribute('aria-label', (document.documentElement.lang || 'et').slice(0, 2) === 'ru' ? 'Файлы cookie' : 'Küpsised');
    box.innerHTML = '<p>' + t.text + '</p><div class="b"><button type="button" class="n">' + t.no + '</button><button type="button" class="y">' + t.yes + '</button></div>';
    document.body.appendChild(box);
    box.querySelector('.y').onclick = function () { set('yes'); box.remove(); loadAll(); };
    box.querySelector('.n').onclick = function () { set('no'); box.remove(); };
  }

  var c = get();
  if (c === 'yes') loadAll();
  else if (c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner); else showBanner();
  }
})();

/* Собственный счётчик (api/hit.php): без cookies и без хранения IP, поэтому работает и без согласия.
   Считает просмотры, откуда пришли, телефон/компьютер, язык и нажатия на кнопки связи.
   Свои визиты не считаются, если в панели включено «Не считать мои визиты». */
(function () {
  var off = false;
  try { off = localStorage.getItem('ok_notrack') === '1'; } catch (e) {}
  if (location.protocol === 'file:' || /\/admin\//.test(location.pathname)) off = true;
  var URL_HIT = '/api/hit.php';
  function send(fd) {
    if (off) return;
    if (navigator.sendBeacon) { try { if (navigator.sendBeacon(URL_HIT, fd)) return; } catch (e) {} }
    try { fetch(URL_HIT, { method: 'POST', body: fd, keepalive: true }).catch(function () {}); } catch (e) {}
  }
  // событие: call | wa | msg | email | form | fb | ig | tt | calc
  window.OKTrack = function (e) {
    if (window.gtag) { try { gtag('event', {form: 'generate_lead', call: 'click_call', wa: 'click_whatsapp', msg: 'click_messenger', email: 'click_email'}[e] || ('ok_' + e), {page_path: location.pathname}); } catch (x) {} }
    // конверсии для рекламы (только после согласия: gtag и fbq появляются после «Nõustun»)
    var A = window.OK_ADS || {};
    if (window.gtag && A.ads && A.labels && A.labels[e]) { try { gtag('event', 'conversion', { send_to: A.ads + '/' + A.labels[e] }); } catch (x) {} }
    if (window.fbq) { try { if (e === 'form') fbq('track', 'Lead'); else if (e === 'call' || e === 'msg' || e === 'wa' || e === 'email') fbq('track', 'Contact', { method: e }); } catch (x) {} }
    var fd = new FormData(); fd.append('e', e); fd.append('p', location.pathname); send(fd); };

  var ref = '', q = location.search;
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  var m = q.match(/[?&]utm_source=([^&]+)/);
  if (m) ref = decodeURIComponent(m[1]); else if (/[?&](gclid|gbraid|wbraid)=/.test(q)) ref = 'google-ads'; else if (/[?&]fbclid=/.test(q) && !ref) ref = 'facebook.com';
  var fd = new FormData(); fd.append('p', location.pathname); fd.append('r', ref);
  if (window.OK_404) { fd.append('nf', '1'); try { fd.append('from', document.referrer ? new URL(document.referrer).pathname : ''); } catch (e) {} }
  send(fd);

  // открыли форму заявки (первое касание поля)
  document.addEventListener('focusin', function f(ev) {
    if (ev.target.closest && ev.target.closest('#reqform') && /INPUT|TEXTAREA/.test(ev.target.tagName) && ev.target.type !== 'hidden') { OKTrack('fstart'); document.removeEventListener('focusin', f); }
  });

  // вовлечённость и скорость: время на странице, до куда долистали, LCP / CLS / INP (как в Google)
  var shown = 0, since = document.visibilityState === 'visible' ? Date.now() : 0, maxScroll = 0, lcp = 0, cls = 0, inp = 0, sent = false;
  function scrollPct() { var h = document.documentElement.scrollHeight - innerHeight; return h > 0 ? Math.min(100, Math.round(scrollY / h * 100)) : 100; }
  addEventListener('scroll', function () { var v = scrollPct(); if (v > maxScroll) maxScroll = v; }, { passive: true });
  try { new PerformanceObserver(function (l) { var e = l.getEntries(); if (e.length) lcp = Math.round(e[e.length - 1].startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cls += e.value; }); }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.interactionId && e.duration > inp) inp = Math.round(e.duration); }); }).observe({ type: 'event', buffered: true, durationThreshold: 40 }); } catch (e) {}
  function leave() {
    if (since) { shown += Date.now() - since; since = 0; }
    if (sent || shown < 1000) return; sent = true;
    var v = scrollPct(); if (v > maxScroll) maxScroll = v;
    var f = new FormData(); f.append('e', 'leave'); f.append('p', location.pathname);
    f.append('t', Math.min(1800, Math.round(shown / 1000))); f.append('s', maxScroll);
    if (lcp) f.append('lcp', lcp); f.append('cls', Math.round(cls * 1000)); if (inp) f.append('inp', inp);
    send(f);
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); else if (!sent) since = Date.now(); });
  addEventListener('pagehide', leave);

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '';
    var e = /^tel:/i.test(h) ? 'call' : /^mailto:/i.test(h) ? 'email' : /wa\.me|whatsapp/i.test(h) ? 'wa' : /m\.me\/|messenger\.com/i.test(h) ? 'msg'
          : /facebook\.com/i.test(h) ? 'fb' : /instagram\.com/i.test(h) ? 'ig' : /tiktok\.com/i.test(h) ? 'tt'
          : /kalkulaator|kalkulyator/.test(h) ? 'calc' : '';
    if (e) OKTrack(e);
  }, true);
})();

/* Заявки теперь сразу уходят на наш сервер (js/antispam.js → OKSend). Оставлено пустым для совместимости. */
window.OKLead = function () {};

/* Объявление вверху сайта (включается в панели: «Объявление на сайте»). */
(function () {
  if (location.protocol === 'file:' || /\/admin\//.test(location.pathname)) return;
  try { if (sessionStorage.getItem('ok_notice_x')) return; } catch (e) {}
  fetch('/api/notice.php').then(function (r) { return r.ok ? r.json() : {}; }).then(function (n) {
    if (!n || !n.on) return;
    var lang = (document.documentElement.lang || 'et').slice(0, 2), text = (lang === 'ru' ? n.ru : n.et) || n.et || n.ru;
    if (!text) return;
    var key = text.slice(0, 40);
    try { if (sessionStorage.getItem('ok_notice_x') === key) return; } catch (e) {}
    var C = { gold: ['#f5a623', '#1f1300'], green: ['#2f9e5b', '#fff'], red: ['#c8452f', '#fff'] }[n.style] || ['#f5a623', '#1f1300'];
    var css = document.createElement('style');
    css.textContent = '#oknb{position:fixed;left:0;right:0;top:0;z-index:120;display:flex;align-items:center;justify-content:center;gap:10px;padding:9px 44px 9px 16px;padding-top:calc(9px + env(safe-area-inset-top,0px));background:' + C[0] + ';color:' + C[1] + ';font:600 14px/1.35 "Golos Text",system-ui,sans-serif;text-align:center}' +
      '#oknb button{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:50%;background:rgba(0,0,0,.12);color:inherit;font-size:18px;line-height:1;cursor:pointer}' +
      'body.oknb{padding-top:var(--oknb,0px)} body.oknb.has-hero{padding-top:0} body.oknb header{top:var(--oknb,0px)!important}';
    document.head.appendChild(css);
    var bar = document.createElement('div'); bar.id = 'oknb'; bar.setAttribute('role', 'status');
    var sp = document.createElement('span'); sp.textContent = text;
    var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', lang === 'ru' ? 'Закрыть' : 'Sulge'); x.textContent = '×';
    bar.append(sp, x); document.body.prepend(bar); document.body.classList.add('oknb');
    function fit() { document.documentElement.style.setProperty('--oknb', bar.offsetHeight + 'px'); }
    fit(); window.addEventListener('resize', fit);
    x.onclick = function () { bar.remove(); document.body.classList.remove('oknb'); document.documentElement.style.removeProperty('--oknb'); try { sessionStorage.setItem('ok_notice_x', key); } catch (e) {} };
  }).catch(function () {});
})();
