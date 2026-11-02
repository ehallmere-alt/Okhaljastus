/* O.K Haljastus — анимации сайта: плавное появление блоков при прокрутке, полоса прокрутки, листья в шапке, счётчики. */
(function () {
  var d = document, root = d.documentElement;
  var calm = false;   // владелец хочет видеть анимации всегда, даже при «Уменьшить движение» на iPhone
  root.classList.add('fx-on');

  /* 0. Дизайн сайта из панели («Дизайн»): фон страниц и цвет акцентов */
  function dsSet(c) { if (!c || !c.site) return; root.dataset.sbg = c.site.bg || 'pattern'; root.dataset.sacc = c.site.accent || 'gold'; if (c.site.custom) root.style.setProperty('--scustom', 'url(' + c.site.custom + ')'); }
  try { dsSet(JSON.parse(localStorage.getItem('ok_sdesign') || 'null')); } catch (e) {}
  fetch('/api/design.php').then(function (r) { return r.ok ? r.json() : null; }).then(function (c) { if (!c) return; dsSet(c); try { localStorage.setItem('ok_sdesign', JSON.stringify(c)); } catch (e) {} }).catch(function () {});

  /* 1. Полоса прогресса прокрутки */
  var bar = d.createElement('div'); bar.className = 'fx-bar'; bar.setAttribute('aria-hidden', 'true');
  d.body.appendChild(bar);
  var tick = false;
  function prog() {
    tick = false;
    var h = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true });
  prog();

  /* 1б. Живой логотип: листья «вырастают», покачиваются на ветру, по ним пробегает блик */
  d.querySelectorAll('img.logo').forEach(function (img, n) {
    var pic = img.parentElement.tagName === 'PICTURE' ? img.parentElement : img;
    if (pic.parentElement.classList.contains('lgx')) return;
    var w = d.createElement('span'); w.className = 'lgx' + (n ? '' : ' lgx-top');
    pic.parentNode.insertBefore(w, pic); w.appendChild(pic);
    var cs = getComputedStyle(img); if (parseFloat(cs.marginBottom) || parseFloat(cs.marginTop)) { w.style.margin = cs.margin; img.style.margin = '0'; }
    var L = d.createElement('span'); L.className = 'lgx-l'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<img class="lgx-t" src="/assets/images/logo-text.webp?v=2" alt=""><img class="lgx-f" src="/assets/images/logo-leaf.webp?v=2" alt=""><i class="lgx-s"></i>';
    w.appendChild(L);
    var ok = 0; L.querySelectorAll('img').forEach(function (x) { x.onload = function () { if (++ok === 2) w.classList.add('lgx-on'); }; });
    w.addEventListener('mouseenter', function () { w.classList.remove('lgx-wave'); void w.offsetWidth; w.classList.add('lgx-wave'); });
    w.addEventListener('touchstart', function () { w.classList.remove('lgx-wave'); void w.offsetWidth; w.classList.add('lgx-wave'); }, { passive: true });
  });

  if (!('IntersectionObserver' in window)) return;

  /* 2. Плавное появление при прокрутке */
  var SEL = [
    '.sectiontitle', '.eyebrow', '.service-card', '.svc-grid > a', '.steps-grid > *', '.gallery > a',
    '.faq-item', '.req-grid > *', '.bigcta > *', '.offer-card', '.price-card', '.sp-sec', '.rd-card',
    '.sp-chips a', '.sp-steps > *', '.sp-cta', '.footgrid > *', '.okpr', 'main h2', '.cta-banner',
    '.art-card', '.article h2', '.article figure', '.calc-card', '.area-card'
  ].join(',');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('fx-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  function scan() {
    var list = d.querySelectorAll(SEL), groups = new Map();
    list.forEach(function (el) {
      if (el.classList.contains('fx') || el.closest('header,.hero-copy,.navlinks,.fx-skip')) return;
      if (el.parentElement && el.parentElement.closest('.fx')) return;   // родитель уже анимируется
      var r = el.getBoundingClientRect();
      if (!r.height || r.top < innerHeight * 0.92) return;   // скрыт, уже на экране или выше — не трогаем
      var p = el.parentElement, n = groups.get(p) || 0; groups.set(p, n + 1);
      el.style.setProperty('--fx-d', Math.min(n, 6) * 160 + 'ms');
      el.classList.add('fx');
      if (el.matches('.gallery > a, .service-card, .rd-card')) el.classList.add('fx-zoom');
      io.observe(el);
    });
  }
  scan();
  addEventListener('load', scan);
  [600, 1600, 3500].forEach(function (t) { setTimeout(scan, t); });   // фото и акция подгружаются позже

  /* 3. Сезонные эффекты: листопад осенью, снег зимой (включается/выключается в панели → «Инструменты») */
  function rnd(a, b) { return a + Math.random() * (b - a); }
  var LEAVES = 8;   // фотореалистичные листья: /assets/images/fx/leaf1…8.webp (клён, дуб, берёза)
  function particles(kind, where) {
    var host, fixed = where === 'all';
    if (fixed) host = d.body;
    else { host = d.querySelector('.hero .hero-photo-wrap'); if (!host) return; }
    var box = d.createElement('div'); box.className = 'fx-sky ' + (fixed ? 'fx-fixed' : '') + ' fx-' + kind; box.setAttribute('aria-hidden', 'true');
    host.appendChild(box);
    var mob = innerWidth < 700, H = fixed ? innerHeight + 140 : Math.min(host.offsetHeight + 140, 1060);
    var N = kind === 'snow' ? (fixed ? (mob ? 34 : 60) : (mob ? 42 : 85)) : (fixed ? (mob ? 7 : 11) : (mob ? 10 : 16));
    var BOKEH = kind === 'snow' ? (mob ? 3 : 5) : (mob ? 1 : 2);     // крупные размытые у «камеры», как в кино
    for (var i = 0; i < N + BOKEH; i++) {
      var near = i >= N, el = d.createElement('span'), steps = [], K = 40;
      var depth = near ? 1 : Math.random();                     // 0 — далеко, 1 — близко
      el.style.left = rnd(-6, 98) + '%';
      var A = rnd(18, 55), cyc = rnd(1.1, 2.4), drift = rnd(-80, 80), ph = rnd(0, 6.28), p2 = rnd(0, 6.28);
      var op = 1, dur, size, blur = 0;
      if (kind === 'snow') {
        size = near ? rnd(14, 26) : 2 + depth * depth * 7; dur = near ? rnd(5500, 7500) : (17000 - depth * 8000) * rnd(.85, 1.15);
        A = near ? rnd(20, 50) : rnd(6, 26); op = near ? .55 : 0.4 + depth * 0.55; blur = near ? 4 : (depth < .3 ? .6 : 0);
        el.style.width = el.style.height = size.toFixed(1) + 'px';
      } else {
        size = near ? rnd(90, 130) : 16 + depth * depth * 30; dur = (near ? rnd(4800, 6200) : (13000 - depth * 5000) * rnd(.85, 1.15)) * 1.8;
        blur = near ? 5 : (depth < .3 ? 1.4 : 0); op = near ? .85 : 1;
        el.style.width = el.style.height = size.toFixed(0) + 'px';
        var im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = '/assets/images/fx/leaf' + (1 + (Math.random() * LEAVES | 0)) + '.webp';
        if (Math.random() < .5) im.style.transform = 'scaleX(-1)';
        el.appendChild(im);
      }
      var r0 = rnd(0, 360), spin = rnd(-1, 1) * (near ? 120 : 220), dim = depth < .3 ? .8 : 1;
      for (var k = 0; k <= K; k++) {
        var t = k / K, f = ph + t * cyc * 6.283;
        var x = drift * t + A * Math.sin(f);
        var y = t * H - H * 0.035 * Math.cos(2 * f);             // в крайних точках качания лист «зависает»
        var o = k === 0 || k === K ? 0 : (k === 1 || k === K - 1 ? op * .6 : op);
        var st = { transform: 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)', opacity: o, offset: t };
        if (kind !== 'snow') {
          var rx = 70 * Math.sin(2 * f + p2), ry = 40 * Math.cos(f);
          st.transform += ' rotate(' + (r0 + spin * t + 32 * Math.cos(f)).toFixed(1) + 'deg) rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg)';
          var light = dim * (0.62 + 0.5 * Math.abs(Math.cos(rx * Math.PI / 180)) * (0.8 + 0.2 * Math.cos(f)));   // на ребре — темнее, плашмя к солнцу — ярче
          st.filter = (blur ? 'blur(' + blur + 'px) ' : '') + 'brightness(' + light.toFixed(2) + ')';
        } else if (blur) st.filter = 'blur(' + blur + 'px)';
        steps.push(st);
      }
      box.appendChild(el);
      if (el.animate) {
        var an = el.animate(steps, { duration: dur, iterations: Infinity, easing: 'linear', delay: near ? rnd(0, 6000) : 0 });
        if (!near) an.currentTime = Math.random() * dur;   // сразу разбросаны по высоте
      }
    }
  }

  /* 4. Машина на главном фото: «моргает» фарами и поворотниками, по кузову пробегает солнечный блик */
  function van() {
    var wrap = d.querySelector('.hero .hero-photo-wrap'), img = wrap && wrap.querySelector('img');
    if (!img) return;
    var tg = /hero-mobile/.test(img.currentSrc || img.src) ? 'm' : 'd', HV = '?v=20261017a';   // версия картинок слоёв (сброс кэша телефона)
    var IW = tg === 'm' ? 1000 : 1365, IH = tg === 'm' ? 804 : 768;
    // точки — в пикселях большого фото (1365×768); мобильное фото = то же ×0.7305 и +245 px неба сверху
    function D(x, y) { return tg === 'm' ? [x * 0.7305, y * 0.7305 + 245] : [x, y]; }
    var K = tg === 'm' ? 0.7305 : 1;
    var PL = {"t4": {"d": [951, 233, 102, 284, 51.0, 94.0], "m": [695, 416, 74, 206, 50.9, 94.3]}, "t1": {"d": [1012, 187, 155, 313, 49.0, 95.2], "m": [739, 382, 113, 228, 49.4, 95.3]}, "t2": {"d": [1094, 169, 172, 321, 50.0, 95.3], "m": [799, 369, 125, 234, 50.4, 95.3]}, "t3": {"d": [1219, 148, 146, 392, 55.5, 96.2], "m": [890, 352, 110, 287, 54.2, 96.3]}, "h1": {"d": [831, 358, 393, 296, 45.5, 95.3], "m": [606, 506, 288, 216, 45.8, 95.6]}, "h2": {"d": [1200, 380, 165, 234, 54.5, 94.0], "m": [876, 522, 124, 171, 53.5, 94.3]}, "b1": {"d": [767, 457, 156, 152, 50.0, 90.8], "m": [560, 578, 114, 112, 50.2, 90.8]}, "b2": {"d": [1117, 539, 248, 222, 50.8, 93.7], "m": [815, 638, 185, 163, 50.3, 93.7]}};   // [x, y, ширина, высота (в пикселях своего фото), точка опоры x%, y%]
    var HL = [153, 331, 110], IND = [[337, 268, 30], [196, 322, 34]], LG = [500, 166, 106, 110], LAMPS = [[752, 538, 588], [1058, 573, 665]];

    // верхний слой: фары, поворотники, блик по кузову, фонари
    var lay = d.createElement('div'); lay.className = 'fx-van'; lay.setAttribute('aria-hidden', 'true');
    lay.innerHTML = '<i class="fx-glint" style="-webkit-mask-image:url(/assets/images/hz/vanmask-' + tg + '.png' + HV + ');mask-image:url(/assets/images/hz/vanmask-' + tg + '.png' + HV + ')"><b></b></i>' +
      '<i class="fx-hl"><b></b></i><i class="fx-ind"></i><i class="fx-ind fx-fi"></i>' +
      LAMPS.map(function () { return '<i class="fx-pool"></i><i class="fx-lamp"><b></b><s></s><s></s><s></s></i>'; }).join('') + '<i class="fx-sun"><i></i></i>';
    // нижний слой (под затемнением фото, чтобы вставки не были светлее картинки): лого на борту, бордюр, туи и даники
    var low = d.createElement('div'); low.className = 'fx-van2'; low.setAttribute('aria-hidden', 'true');
    low.innerHTML = '<i class="fx-curb"><b></b></i>' +
      '<i class="fx-vlb" style="background-image:url(/assets/images/hz/vb-' + tg + '.png' + HV + ')"></i>' +
      '<i class="fx-vll" style="background-image:url(/assets/images/hz/vl-' + tg + '.png' + HV + ')"><b style="-webkit-mask-image:url(/assets/images/hz/vl-' + tg + '.png' + HV + ');mask-image:url(/assets/images/hz/vl-' + tg + '.png' + HV + ')"></b></i>';
    var pic = img.closest('picture') || img; pic.parentNode.insertBefore(low, pic.nextSibling);
    wrap.appendChild(lay);
    var q = function (s, r) { return (r || lay).querySelectorAll(s); };
    var gl = q('.fx-glint')[0], hl = q('.fx-hl')[0], inds = q('.fx-ind'), lamps = q('.fx-lamp'), pools = q('.fx-pool');
    var cb = q('.fx-curb', low)[0], vlb = q('.fx-vlb', low)[0], vll = q('.fx-vll', low)[0];
    var plants = [], balls = [], peb = null, grown = false, grass = null, GR = tg === 'm' ? [0, 661, 788, 143] : [0, 571, 1085, 197];
    function addPlants() {   // туи и даники подгружаем после загрузки страницы, чтобы не тормозить первое фото
      Object.keys(PL).forEach(function (k, n) {
        var u = d.createElement('i'), p = d.createElement('i');
        u.className = 'fx-pu'; p.className = 'fx-pp ' + (k[0] === 't' ? 'fx-thuja' : k[0] === 'h' ? 'fx-bush' : 'fx-ball');
        u.style.backgroundImage = 'url(/assets/images/hz/u-' + k + '-' + tg + '.webp' + HV + ')';
        p.style.backgroundImage = 'url(/assets/images/hz/p-' + k + '-' + tg + '.webp' + HV + ')';
        p.style.transformOrigin = PL[k][tg][4] + '% ' + PL[k][tg][5] + '%';
        var cx = (PL[k][tg][0] + PL[k][tg][2] / 2) / IW; p.style.animationDelay = (cx * 1.6).toFixed(2) + 's';
        low.appendChild(u); low.appendChild(p); plants.push([k, u, p]);
        if (k[0] === 'b' && u.animate) { u.style.opacity = 0; p.style.opacity = 0; balls.push([u, p, cx]); }   // даники «вырастут» из маленьких
        // ветер — через Web Animations (как листья): работает и в Safari на iPhone
        p.style.animation = 'none';
        var T = k[0] === 't' ? [['rotate(-.6deg)'], ['rotate(.8deg)', .25], ['rotate(3deg) skewX(-1deg)', .5], ['rotate(1deg)', .7], ['rotate(-.7deg)', .86], ['rotate(-.6deg)', 1]]
              : k[0] === 'h' ? [['skewX(1deg)'], ['skewX(-1.2deg)', .25], ['skewX(-6deg) translateX(-1%)', .5], ['skewX(-2deg)', .68], ['skewX(1.5deg)', .84], ['skewX(1deg)', 1]]
              : [['skewX(.4deg) scale(1)'], ['skewX(-3deg) scale(1.03,1.04)', .5], ['skewX(-.6deg) scale(1.05,1.07)', .75], ['skewX(.4deg) scale(1)', 1]];
        if (p.animate) p.animate(T.map(function (f) { var o = { transform: f[0] }; if (f[1] != null) o.offset = f[1]; return o; }),
          { duration: k[0] === 'b' ? 12000 : 10000, iterations: Infinity, easing: 'ease-in-out', delay: -(10000 - cx * 1600) });
      });
      grass = d.createElement('i'); grass.className = 'fx-grass';
      // картинку газона рисуем в canvas, а не фоном: так Google не считает её «главной картинкой» страницы (LCP) и не ждёт её
      grass.innerHTML = '<canvas class="fx-gimg"></canvas><b style="-webkit-mask-image:url(/assets/images/hz/grass-' + tg + '.webp' + HV + ');mask-image:url(/assets/images/hz/grass-' + tg + '.webp' + HV + ')"></b>';
      low.insertBefore(grass, low.firstChild);
      growGrass();
      place();
      setTimeout(function () { startGrow(performance.now()); }, 2500);   // если картинка газона не загрузилась
    }
    // сцена «приехали и посадили»: земля мягко проступает, даники из маленьких вырастают в большие, потом камушки
    function startGrow(t0) {
      if (grown) return; grown = true;
      balls.forEach(function (b, i) {
        var dl = 150 + b[2] * 500;
        b[0].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: dl, easing: 'ease-in-out', fill: 'forwards' });
        b[1].animate([{ opacity: 0, scale: '.22' }, { opacity: 1, scale: '.22', offset: .2 }, { opacity: 1, scale: '1.04', offset: .85 }, { opacity: 1, scale: '1' }],
          { duration: 4600, delay: dl, easing: 'cubic-bezier(.33,0,.25,1)', fill: 'forwards' });
      });
      pebbles(t0);
    }
    // декоративные камушки вдоль бордюра на мульче (рисуются в canvas, появляются по одному)
    var PB = [690, 500, 680, 280];   // область в координатах большого фото
    function pebbles(t0) {
      peb = d.createElement('canvas'); peb.className = 'fx-peb';
      low.insertBefore(peb, grass ? grass.nextSibling : low.firstChild); place();
      var R = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(peb.offsetWidth * R) || PB[2], ch = Math.round(peb.offsetHeight * R) || PB[3];
      peb.width = cw; peb.height = ch; var c = peb.getContext('2d'), s = cw / PB[2];
      var rnd = (function (a) { return function () { a = (a * 16807) % 2147483647; return (a - 1) / 2147483646; }; })(7);
      var P = [], cols = [[192, 188, 179], [170, 166, 158], [208, 203, 193], [150, 143, 134], [184, 175, 160], [135, 131, 126]];
      for (var n = 0; n < 340; n++) {
        var t = .1 + rnd() * 1.1, dd = 7 + rnd() * 24;                              // ровная полоса камушков вдоль бордюра
        var x = 700 + 430 * t + 0.4 * dd, y = 580 + 188 * t - 0.916 * dd;
        if (x < PB[0] || y > PB[1] + PB[3] - 4 || x > PB[0] + PB[2]) continue;
        var r = (2.6 + rnd() * 3.4) * (0.75 + t * 0.45);
        P.push({ x: (x - PB[0]) * s, y: (y - PB[1]) * s, rx: r * s, ry: r * (0.55 + rnd() * 0.2) * s, a: (rnd() - .5) * 1.2, c: cols[rnd() * cols.length | 0], d: t * 1400 + dd * 12 + rnd() * 220 });   // волна вдоль бордюра
      }
      P.sort(function (a, b) { return a.y - b.y; });
      function one(p, k) {
        var e = k < 1 ? 1 + 2.4 * Math.pow(k - 1, 3) + 1.4 * Math.pow(k - 1, 2) : 1;   // лёгкий «пружинящий» выход
        c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.scale(e, e); c.globalAlpha = Math.min(1, k * 2.5);
        c.fillStyle = 'rgba(25,15,8,.45)'; c.beginPath(); c.ellipse(p.rx * .12, p.ry * .45, p.rx * 1.02, p.ry * .8, 0, 0, 6.283); c.fill();
        var g = c.createRadialGradient(-p.rx * .35, -p.ry * .45, p.rx * .1, 0, 0, p.rx * 1.1), q = p.c;
        g.addColorStop(0, 'rgb(' + Math.min(255, q[0] + 30) + ',' + Math.min(255, q[1] + 30) + ',' + Math.min(255, q[2] + 30) + ')');
        g.addColorStop(.65, 'rgb(' + q[0] + ',' + q[1] + ',' + q[2] + ')'); g.addColorStop(1, 'rgb(' + (q[0] * .62 | 0) + ',' + (q[1] * .6 | 0) + ',' + (q[2] * .58 | 0) + ')');
        c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, p.rx, p.ry, 0, 0, 6.283); c.fill(); c.restore();
      }
      var start = t0 + 1800;
      (function fr(now) {
        var t = now - start, done = true; c.clearRect(0, 0, cw, ch);
        for (var i = 0; i < P.length; i++) { var k = (t - P[i].d) / 520; if (k <= 0) { done = false; continue; } if (k < 1) done = false; one(P[i], Math.min(1, k)); }
        if (!done) requestAnimationFrame(fr);
      })(performance.now());
    }
    // газон «вырастает» при открытии: на голой земле поднимаются травинки, потом шевелятся на ветру вместе с клумбой
    var gcv = null;
    function growGrass() {
      var src = new Image(); src.src = '/assets/images/hz/grass-' + tg + '.webp' + HV;
      src.onload = function () {
        var W = src.naturalWidth, H = src.naturalHeight, oc = d.createElement('canvas'); oc.width = W; oc.height = H;
        var ox = oc.getContext('2d'); ox.drawImage(src, 0, 0); var px = ox.getImageData(0, 0, W, H).data;
        var gi = grass.querySelector('.fx-gimg'); if (gi) { gi.width = W; gi.height = H; gi.getContext('2d').drawImage(src, 0, 0); }
        gcv = d.createElement('canvas'); gcv.className = 'fx-gcv'; grass.parentNode.insertBefore(gcv, grass.nextSibling); place();
        var R = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(gcv.offsetWidth * R) || W, ch = Math.round(gcv.offsetHeight * R) || H;
        gcv.width = cw; gcv.height = ch; var c = gcv.getContext('2d'), sx = cw / W, sy = ch / H;
        // земля под травой (маска газона, залитая цветом грунта)
        var soil = d.createElement('canvas'); soil.width = cw; soil.height = ch; var sc2 = soil.getContext('2d');
        sc2.drawImage(src, 0, 0, cw, ch); sc2.globalCompositeOperation = 'source-atop';
        var gr = sc2.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#4a3523'); gr.addColorStop(1, '#6b4a2e'); sc2.fillStyle = gr; sc2.fillRect(0, 0, cw, ch);
        for (var q = 0; q < 900; q++) { sc2.fillStyle = 'rgba(' + (Math.random() < .5 ? '35,24,14' : '120,90,60') + ',.35)'; sc2.fillRect(Math.random() * cw, Math.random() * ch, 2 * R, 2 * R); }
        var B = [], N = innerWidth < 700 ? 1600 : 2600, tries = 0;
        while (B.length < N && tries++ < N * 8) {
          var x = Math.random() * W | 0, y = Math.random() * H | 0, i = (y * W + x) * 4;
          if (px[i + 3] < 200) continue;
          var depth = y / H;                                         // 0 — дальний край газона, 1 — ближний
          B.push({ x: x * sx, y: y * sy, h: (9 + 44 * depth * depth) * K * sy * (0.6 + Math.random() * 0.8), w: (0.35 + 0.85 * depth) * R * (0.7 + Math.random() * 0.6),
            c: 'rgb(' + Math.min(255, px[i] + 18) + ',' + Math.min(255, px[i + 1] + 22) + ',' + px[i + 2] + ')',
            lean: (Math.random() - .5) * 0.5, ph: Math.random() * 6.28, del: 500 + x / W * 900 + (1 - depth) * 500 + Math.random() * 450, xr: x / W });   // волна роста слева направо, от ближнего края
        }
        B.sort(function (a, b) { return a.y - b.y; });
        var t0 = performance.now(), vis = true, raf = 0; startGrow(t0);
        var sm = function (x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
        if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(draw); }).observe(gcv);
        function gust(t, xr) {   // тот же ритм, что у клумбы: порыв каждые 9 с, идёт слева направо
          var p = (((t / 1000 - xr * 1.6) % 10) + 10) % 10 / 10, g = 0;
          g = Math.pow(Math.sin(p * Math.PI), 2);
          return g;
        }
        var last = 0;
        function draw(now) {
          raf = 0; if (!vis || d.hidden) { setTimeout(function () { if (!raf) raf = requestAnimationFrame(draw); }, 400); return; }
          if (now - last < (now - t0 > 8000 ? 48 : 32)) { raf = requestAnimationFrame(draw); return; }   // ~30 кадров/с, потом ~20 — телефон не греется
          last = now;
          var t = now - t0; c.clearRect(0, 0, cw, ch);
          var so = sm(t / 700) * (1 - sm((t - 1500) / 2300));    // земля мягко проступает, потом уходит под выросшей травой
          if (so > 0) { c.globalAlpha = so; c.drawImage(soil, 0, 0); }
          var ba = 1 - .55 * sm((t - 4800) / 3000); c.globalAlpha = ba; c.lineCap = 'round';
          for (var k = 0; k < B.length; k++) {
            var b = B[k], g = Math.min(1, Math.max(0, (t - b.del) / 2000)); if (g <= 0) continue;
            g = 1 - Math.pow(1 - g, 3);
            var wind = gust(t, b.xr) * 0.55 + Math.sin(t / 900 + b.ph) * 0.06, h = b.h * g;
            var tx = b.x + (b.lean + wind) * h, ty = b.y - h * (1 - Math.abs(wind) * 0.25);
            var mx = b.x + b.lean * h * .3, my = b.y - h * .6;   // травинка: широкая у земли, острая на конце
            c.fillStyle = b.c; c.beginPath(); c.moveTo(b.x - b.w, b.y); c.quadraticCurveTo(mx - b.w * .5, my, tx, ty); c.quadraticCurveTo(mx + b.w * .5, my, b.x + b.w, b.y); c.closePath(); c.fill();
          }
          raf = requestAnimationFrame(draw);
        }
        raf = requestAnimationFrame(draw);
      };
    }
    function place() {
      var bw = img.offsetWidth, bh = img.offsetHeight; if (!bw || !bh) return;
      var cs = getComputedStyle(img), sc = Math.max(bw / IW, bh / IH);
      var pos = (cs.objectPosition || '50% 50%').split(' ');
      var ox = img.offsetLeft + (bw - IW * sc) * (parseFloat(pos[0]) / 100), oy = img.offsetTop + (bh - IH * sc) * (parseFloat(pos[1] || '50%') / 100);
      function box(e, x, y, w, h) { e.style.left = (ox + x * sc) + 'px'; e.style.top = (oy + y * sc) + 'px'; e.style.width = w * sc + 'px'; e.style.height = h * sc + 'px'; }
      function at(e, dx, dy, size) { var p = D(dx, dy); box(e, p[0], p[1], size * K, size * K); }
      at(hl, HL[0], HL[1], HL[2]);
      var su = q('.fx-sun')[0]; if (su) { var SN = tg === 'm' ? [400, 165, 560] : [70, 45, 560]; box(su, SN[0] - SN[2] / 2, SN[1] - SN[2] / 2, SN[2], SN[2]); }
      IND.forEach(function (v, i) { at(inds[i], v[0], v[1], v[2]); });
      LAMPS.forEach(function (v, i) { at(lamps[i], v[0], v[1], 70); lamps[i].style.setProperty('--fd', (i ? 1.37 : 1.13) + 's'); var g = D(v[0], v[2]); box(pools[i], g[0], g[1], 120 * K, 34 * K); });
      var l = D(LG[0], LG[1]); [vlb, vll].forEach(function (e) { box(e, l[0], l[1], LG[2] * K, LG[3] * K); });
      var c = D(0, 0); box(cb, c[0], c[1], 1365 * K, 768 * K);
      box(gl, 0, 0, IW, IH);
      if (grass) box(grass, GR[0], GR[1], GR[2], GR[3]);
      if (gcv) box(gcv, GR[0], GR[1], GR[2], GR[3]);
      if (peb) { var pp = D(PB[0], PB[1]); box(peb, pp[0], pp[1], PB[2] * K, PB[3] * K); }
      plants.forEach(function (r) { var m = PL[r[0]][tg]; box(r[1], m[0], m[1], m[2], m[3]); box(r[2], m[0], m[1], m[2], m[3]); });
    }
    function blink() {   // фары моргают, потом три раза поворотники
      if (d.hidden) return;
      place();
      lay.classList.remove('go'); void lay.offsetWidth; lay.classList.add('go');
    }
    img.complete ? place() : img.addEventListener('load', place);
    addEventListener('resize', place);
    // клумба и газон — после загрузки и когда телефон освободится: первое фото и текст показываются без задержки
    var later = function () { setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 1) })(addPlants, { timeout: 2500 }); }, 1200); };
    if (d.readyState === 'complete') later(); else addEventListener('load', later);
    window.okVanBlink = blink;
    setTimeout(blink, 2600);
    setInterval(blink, 18000);
    wrap.addEventListener('click', function (e) { if (!e.target.closest('a,button')) blink(); });   // нажали на фото — машина «отзывается»
  }
  van();

  var FXK = 'okfx1', cfg = null;
  try { cfg = JSON.parse(sessionStorage.getItem(FXK) || 'null'); } catch (e) {}
  function runFx(c) { if (c && (c.fx === 'leaves' || c.fx === 'snow')) particles(c.fx, c.where); }
  if (cfg && cfg.t > Date.now() - 60000) runFx(cfg);
  else fetch('/api/fx.php').then(function (r) { return r.ok ? r.json() : null; }).then(function (c) {
    if (!c) return; c.t = Date.now(); try { sessionStorage.setItem(FXK, JSON.stringify(c)); } catch (e) {}
    runFx(c);
  }).catch(function () {});

  /* 4б. Номер телефона в финальном блоке: цифры постоянно идут волной слева направо, по номеру бегает блик */
  d.querySelectorAll('.bigcta-phone').forEach(function (a) {
    var txt = a.textContent; a.textContent = ''; var n = 0;
    txt.split('').forEach(function (ch) {
      var sp = d.createElement('span'); sp.className = 'pd'; sp.textContent = ch === ' ' ? '\u00a0' : ch;
      if (/[0-9+]/.test(ch)) { sp.style.animationDelay = (n * 0.16) + 's,0s'; n++; }
      else sp.style.animation = 'phShine 8s linear infinite';
      a.appendChild(sp);
    });
  });

  /* 5. Счётчики: <b data-count="250">250</b> → бегут от нуля */
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suf') || '', t0 = 0;
      (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1400); k = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(to * k).toLocaleString('ru') .replace(/ /g, ' ') + suf; if (k < 1) requestAnimationFrame(step); })(performance.now());
    });
  }, { threshold: 0.5 });
  d.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });
})();
