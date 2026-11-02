/* O.K Haljastus — калькулятор туй: сорт → высота → длина изгороди → сколько растений → доп. услуги → заявка.
   Цены не показываем (их называем после заявки). Заявка уходит так же, как с главной: на наш сервер (OKSend). */
(function () {
  var box = document.getElementById('tcalc'); if (!box) return;
  var L = (document.documentElement.lang || 'et').slice(0, 2) === 'ru' ? 'ru' : 'et';
  var T = {
    et: {
      s1: 'Vali sort', s2: 'Kõrgus', s3: 'Kui palju?', s4: 'Lisateenused', s5: 'Teie andmed',
      sorts: { Smaragd: 'Kitsas koonus, talvel roheline. Korrapärane hekk.', Brabant: 'Kasvab kiiremini ja laiemaks. Kiire privaatsus.', Danica: 'Väike ja kerakujuline. Ääristusteks ja peenardesse.' },
      mHedge: 'Hekk (pikkus)', mPcs: 'Tükikaupa', len: 'Heki pikkus', m: 'm', pcs: 'tk', dens: 'Tihedus', perm: 'tk/m',
      densHint: { Smaragd: 'Tavaliselt 2–3 tk/m', Brabant: 'Tavaliselt 2 tk/m', Danica: 'Tavaliselt 3 tk/m' },
      need: 'Vaja umbes', plants: ['taim', 'taime', 'taime'], dec: 'Vähenda', inc: 'Suurenda',
      extras: ['Istutamine', 'Multšimine', 'Tilkniisutus', 'Bordüür', 'Kohaletoimetamine', 'Aiaprügi äravedu'],
      when: 'Millal soovite?', whens: ['Esimesel võimalusel', 'Kevadel', 'Sügisel', 'Pole veel kindel'],
      addr: 'Aadress või piirkond', name: 'Teie nimi', phone: 'Telefon', email: 'E-post (soovi korral)', note: 'Lisainfo (soovi korral)',
      send: 'SAADA PÄRING', sumH: 'Teie valik', free: 'Ülevaatus ja hinnapakkumine on tasuta.',
      err: 'Palun sisestage nimi ja telefon.', badPhone: 'Kontrollige telefoninumbrit.', badEmail: 'Kontrollige e-posti aadressi.', links: 'Palun ärge lisage linke.',
      wait: 'Päring on juba saadetud — uue saate saata minuti pärast.', sending: 'Saadame päringut…',
      ok: 'Täname! Päring on saadetud. Võtame teiega peagi ühendust!', fail: 'Saatmine ebaõnnestus. Helistage +372 565 1074 või kirjutage info@okhaljastus.ee',
      subj: 'Uus päring (elupuude kalkulaator) — O.K Haljastus', hello: 'Tere! Soovin hinnapakkumist (elupuude kalkulaator).',
      lSort: 'Sort', lH: 'Kõrgus', lQty: 'Kogus', lLen: 'heki pikkus', lEx: 'Lisateenused', lWhen: 'Aeg', lAddr: 'Aadress', lNote: 'Lisainfo', none: '—', cm: 'cm'
    },
    ru: {
      s1: 'Выберите сорт', s2: 'Высота', s3: 'Сколько нужно?', s4: 'Дополнительные услуги', s5: 'Ваши данные',
      sorts: { Smaragd: 'Узкий конус, зимой зелёный. Ровная изгородь.', Brabant: 'Растёт быстрее и шире. Быстрое укрытие от взглядов.', Danica: 'Небольшой шар. Бордюры и клумбы.' },
      mHedge: 'По длине изгороди', mPcs: 'Поштучно', len: 'Длина изгороди', m: 'м', pcs: 'шт', dens: 'Густота', perm: 'шт/м',
      densHint: { Smaragd: 'Обычно 2–3 шт/м', Brabant: 'Обычно 2 шт/м', Danica: 'Обычно 3 шт/м' },
      need: 'Нужно примерно', plants: ['растение', 'растения', 'растений'], dec: 'Уменьшить', inc: 'Увеличить',
      extras: ['Посадка', 'Мульчирование', 'Капельный полив', 'Бордюр', 'Доставка', 'Вывоз садового мусора'],
      when: 'Желаемые сроки', whens: ['Как можно скорее', 'Весной', 'Осенью', 'Пока не знаю'],
      addr: 'Адрес или район', name: 'Ваше имя', phone: 'Телефон', email: 'E-mail (по желанию)', note: 'Комментарий (по желанию)',
      send: 'ОТПРАВИТЬ ЗАЯВКУ', sumH: 'Ваш выбор', free: 'Осмотр и предложение — бесплатно.',
      err: 'Пожалуйста, укажите имя и телефон.', badPhone: 'Проверьте номер телефона.', badEmail: 'Проверьте адрес e-mail.', links: 'Пожалуйста, не добавляйте ссылки.',
      wait: 'Заявка уже отправлена — новую можно отправить через минуту.', sending: 'Отправляем заявку…',
      ok: 'Спасибо! Заявка отправлена. Мы скоро свяжемся с вами!', fail: 'Не удалось отправить. Позвоните +372 565 1074 или напишите на info@okhaljastus.ee',
      subj: 'Новая заявка (калькулятор туй) — O.K Haljastus', hello: 'Здравствуйте! Хочу получить предложение (калькулятор туй).',
      lSort: 'Сорт', lH: 'Высота', lQty: 'Количество', lLen: 'длина изгороди', lEx: 'Доп. услуги', lWhen: 'Когда', lAddr: 'Адрес', lNote: 'Комментарий', none: '—', cm: 'см'
    }
  }[L];
  var H = { Smaragd: ['100–120', '120–140', '140–160', '160–180', '180–200', '200–220', '220–260', '260–280'], Brabant: ['100–120', '120–140', '140–160', '160–180', '180–200', '200–220', '220–260', '260–280'], Danica: ['10–30', '30–50', '50–80'] };
  var DENS = { Smaragd: [2, 2.5, 3], Brabant: [1.5, 2, 2.5], Danica: [2, 3, 4] }, DDEF = { Smaragd: 2.5, Brabant: 2, Danica: 3 };
  var st = { sort: 'Smaragd', h: '140–160', mode: 'hedge', len: 10, pcs: 10, d: 2.5, ex: [box.dataset.plant === '1' ? 0 : -1].filter(function (x) { return x >= 0; }), when: 0 };
  var touched = false;

  var css = document.createElement('style');
  css.textContent =
    '.tc{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:22px;align-items:start}' +
    '.tc-card{background:linear-gradient(160deg,rgba(28,92,58,.45),rgba(14,40,27,.75));border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:24px}' +
    '.tc h3{font:600 15px/1.2 Unbounded,sans-serif;color:#fff;margin:0 0 12px;display:flex;align-items:center;gap:10px}' +
    '.tc h3 b{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#f5a623;color:#1f1300;font-size:13px}' +
    '.tc-step{margin-bottom:22px}.tc-step:last-child{margin-bottom:0}' +
    '.tc-sorts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}' +
    '.tc-opt{font:inherit;text-align:left;cursor:pointer;border-radius:14px;padding:12px;border:1.5px solid rgba(255,255,255,.14);background:rgba(7,21,13,.45);color:#cfe1d5;transition:.15s}' +
    '.tc-opt strong{display:block;color:#fff;font-size:15px;margin-bottom:4px}.tc-opt span{font-size:12.5px;line-height:1.35;display:block}' +
    '.tc-opt.on{border-color:#f5a623;background:rgba(245,166,35,.12);box-shadow:0 0 0 3px rgba(245,166,35,.15)}' +
    '.tc-pills{display:flex;flex-wrap:wrap;gap:8px}' +
    '.tc-pill{font:600 14px/1 "Golos Text",sans-serif;cursor:pointer;padding:10px 14px;border-radius:999px;border:1.5px solid rgba(255,255,255,.16);background:rgba(7,21,13,.45);color:#cfe1d5}' +
    '.tc-pill.on{background:#f5a623;border-color:#f5a623;color:#1f1300}' +
    '.tc-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px}' +
    '.tc-num{display:flex;align-items:center;border-radius:14px;border:1.5px solid rgba(255,255,255,.16);overflow:hidden;background:rgba(7,21,13,.55)}' +
    '.tc-num button{font:700 20px/1 sans-serif;width:44px;height:46px;border:0;background:transparent;color:#fff;cursor:pointer}' +
    '.tc-num input{width:70px;height:46px;border:0;background:transparent;color:#fff;font:700 18px "Golos Text",sans-serif;text-align:center;-moz-appearance:textfield}' +
    '.tc-num input::-webkit-inner-spin-button{-webkit-appearance:none}' +
    '.tc-hint{font-size:13px;color:#8fb09c}' +
    '.tc-need{margin-top:14px;padding:12px 16px;border-radius:14px;background:rgba(95,208,138,.1);border:1px solid rgba(95,208,138,.28);color:#dff3e6;font-size:15px}' +
    '.tc-need b{font:700 22px Unbounded,sans-serif;color:#5fd08a;margin:0 4px}' +
    '.tc-checks{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}' +
    '.tc-check{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:12px;border:1.5px solid rgba(255,255,255,.12);background:rgba(7,21,13,.4);color:#dfeee5;cursor:pointer;font-size:14.5px}' +
    '.tc-check input{width:18px;height:18px;accent-color:#f5a623;margin:0}' +
    '.tc-check.on{border-color:rgba(245,166,35,.7)}' +
    '.tc form{display:flex;flex-direction:column;gap:10px}' +
    '.tc form input,.tc form textarea{font:inherit;padding:13px 15px;border-radius:12px;border:1.5px solid rgba(255,255,255,.16);background:rgba(7,21,13,.55);color:#fff}' +
    '.tc form input::placeholder,.tc form textarea::placeholder{color:#8fa99a}' +
    '.tc form .btn{justify-content:center;border:0;margin-top:4px}' +
    '.tc-side{position:sticky;top:96px}' +
    '.tc-sum{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}' +
    '.tc-sum li{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;color:#cfe1d5;border-bottom:1px dashed rgba(255,255,255,.12);padding-bottom:8px}' +
    '.tc-sum li b{color:#fff;text-align:right}' +
    '.tc-free{font-size:13.5px;color:#8fb09c;margin:0 0 14px}' +
    '.tc-msg{min-height:20px;margin:6px 0 0;font-size:14px;color:#f5d48a;text-align:center}' +
    '@media(max-width:860px){.tc{grid-template-columns:1fr}.tc-side{position:static}}' +
    '@media(max-width:520px){.tc-sum li{flex-direction:column;gap:2px}.tc-sum li b{text-align:left}.tc-row>.tc-hint:first-child{flex-basis:100%}.tc-card{padding:18px}.tc-sorts{grid-template-columns:1fr}.tc-opt{display:flex;gap:10px;align-items:baseline}.tc-opt strong{min-width:84px;margin:0}.tc-checks{grid-template-columns:1fr}}';
  document.head.appendChild(css);

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plural(n, f) { if (L !== 'ru') return n === 1 ? f[0] : f[2]; var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f[0] : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]); }
  function need() { return st.mode === 'hedge' ? Math.ceil(st.len * st.d) : st.pcs; }
  function track() { if (!touched) { touched = true; if (window.OKTrack) OKTrack('calc'); } }

  var left = el('div', 'tc-card'), right = el('div', 'tc-card tc-side');
  box.className = 'tc'; box.append(left, right);

  function step(n, title) { var s = el('div', 'tc-step'); s.appendChild(el('h3', '', '<b>' + n + '</b>' + esc(title))); left.appendChild(s); return s; }
  var s1 = step(1, T.s1), s2 = step(2, T.s2), s3 = step(3, T.s3), s4 = step(4, T.s4);

  function render() {
    // 1. сорт
    s1.querySelector('.tc-sorts') && s1.removeChild(s1.querySelector('.tc-sorts'));
    var g = el('div', 'tc-sorts');
    Object.keys(T.sorts).forEach(function (k) {
      var b = el('button', 'tc-opt' + (st.sort === k ? ' on' : ''), '<strong>' + k + '</strong><span>' + esc(T.sorts[k]) + '</span>');
      b.type = 'button'; b.setAttribute('aria-pressed', st.sort === k);
      b.onclick = function () { track(); if (st.sort !== k) { st.sort = k; st.h = H[k][Math.min(2, H[k].length - 1)]; st.d = DDEF[k]; } render(); };
      g.appendChild(b);
    });
    s1.appendChild(g);
    // 2. высота
    s2.querySelector('.tc-pills') && s2.removeChild(s2.querySelector('.tc-pills'));
    var p = el('div', 'tc-pills');
    H[st.sort].forEach(function (h) {
      var b = el('button', 'tc-pill' + (st.h === h ? ' on' : ''), h + ' ' + T.cm); b.type = 'button';
      b.onclick = function () { track(); st.h = h; render(); }; p.appendChild(b);
    });
    s2.appendChild(p);
    // 3. количество
    while (s3.children.length > 1) s3.removeChild(s3.lastChild);
    var mp = el('div', 'tc-pills');
    [['hedge', T.mHedge], ['pcs', T.mPcs]].forEach(function (m) {
      var b = el('button', 'tc-pill' + (st.mode === m[0] ? ' on' : ''), esc(m[1])); b.type = 'button';
      b.onclick = function () { track(); st.mode = m[0]; render(); }; mp.appendChild(b);
    });
    s3.appendChild(mp);
    var row = el('div', 'tc-row'), key = st.mode === 'hedge' ? 'len' : 'pcs';
    row.appendChild(el('span', 'tc-hint', esc(st.mode === 'hedge' ? T.len : T.lQty)));
    var num = el('div', 'tc-num'), minus = el('button', '', '−'), plus = el('button', '', '+'), inp = el('input');
    minus.type = plus.type = 'button'; minus.setAttribute('aria-label', T.dec); plus.setAttribute('aria-label', T.inc);
    inp.type = 'number'; inp.inputMode = 'numeric'; inp.min = 1; inp.max = 2000; inp.value = st[key];
    function setv(v) { v = Math.max(1, Math.min(2000, Math.round(+v || 1))); st[key] = v; inp.value = v; upd(); }
    minus.onclick = function () { track(); setv(st[key] - 1); }; plus.onclick = function () { track(); setv(st[key] + 1); };
    inp.oninput = function () { track(); if (inp.value !== '') { st[key] = Math.max(1, Math.min(2000, Math.round(+inp.value || 1))); upd(); } };
    inp.onblur = function () { setv(inp.value); };
    num.append(minus, inp, plus); row.appendChild(num); row.appendChild(el('span', 'tc-hint', st.mode === 'hedge' ? T.m : T.pcs));
    s3.appendChild(row);
    if (st.mode === 'hedge') {
      var dr = el('div', 'tc-row'); dr.appendChild(el('span', 'tc-hint', esc(T.dens)));
      var dp = el('div', 'tc-pills');
      DENS[st.sort].forEach(function (d) {
        var b = el('button', 'tc-pill' + (st.d === d ? ' on' : ''), String(d).replace('.', L === 'ru' ? ',' : ',') + ' ' + T.perm); b.type = 'button';
        b.onclick = function () { track(); st.d = d; render(); }; dp.appendChild(b);
      });
      dr.appendChild(dp); dr.appendChild(el('span', 'tc-hint', esc(T.densHint[st.sort]))); s3.appendChild(dr);
    }
    var nd = el('div', 'tc-need'); nd.id = 'tc-need'; s3.appendChild(nd);
    // 4. доп. услуги + когда
    while (s4.children.length > 1) s4.removeChild(s4.lastChild);
    var ch = el('div', 'tc-checks');
    T.extras.forEach(function (x, i) {
      var on = st.ex.indexOf(i) >= 0, lb = el('label', 'tc-check' + (on ? ' on' : '')), c = el('input');
      c.type = 'checkbox'; c.checked = on;
      c.onchange = function () { track(); if (c.checked) st.ex.push(i); else st.ex = st.ex.filter(function (y) { return y !== i; }); lb.classList.toggle('on', c.checked); upd(); };
      lb.append(c, document.createTextNode(x)); ch.appendChild(lb);
    });
    s4.appendChild(ch);
    var wr = el('div', 'tc-row'); wr.appendChild(el('span', 'tc-hint', esc(T.when)));
    var wp = el('div', 'tc-pills');
    T.whens.forEach(function (w, i) { var b = el('button', 'tc-pill' + (st.when === i ? ' on' : ''), esc(w)); b.type = 'button'; b.onclick = function () { track(); st.when = i; render(); }; wp.appendChild(b); });
    wr.appendChild(wp); s4.appendChild(wr);
    upd();
  }

  // правая колонка: итог + форма
  right.appendChild(el('h3', '', '<b>5</b>' + esc(T.sumH)));
  var sum = el('ul', 'tc-sum'); right.appendChild(sum);
  right.appendChild(el('p', 'tc-free', esc(T.free)));
  var form = el('form', '', '' +
    '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">' +
    '<input name="address" maxlength="120" placeholder="' + esc(T.addr) + '" autocomplete="street-address">' +
    '<input name="name" maxlength="80" placeholder="' + esc(T.name) + '" autocomplete="name" required>' +
    '<input name="phone" maxlength="30" type="tel" placeholder="' + esc(T.phone) + '" autocomplete="tel" required>' +
    '<input name="email" maxlength="120" type="email" inputmode="email" placeholder="' + esc(T.email) + '" autocomplete="email">' +
    '<textarea name="note" maxlength="1500" rows="3" placeholder="' + esc(T.note) + '"></textarea>' +
    '<input type="hidden" name="message">' +
    '<button type="submit" class="btn btn-gold"><span>' + esc(T.send) + '</span></button><p class="tc-msg" role="status"></p>');
  form.noValidate = true; right.appendChild(form);
  var msg = form.querySelector('.tc-msg'), btn = form.querySelector('button[type=submit]');
  form.addEventListener('focusin', track);

  function lines() {
    var q = need() + ' ' + T.pcs + (st.mode === 'hedge' ? ' (' + T.lLen + ' ' + st.len + ' ' + T.m + ', ' + String(st.d).replace('.', ',') + ' ' + T.perm + ')' : '');
    return [[T.lSort, st.sort], [T.lH, st.h + ' ' + T.cm], [T.lQty, q], [T.lEx, st.ex.length ? st.ex.slice().sort().map(function (i) { return T.extras[i]; }).join(', ') : T.none], [T.lWhen, T.whens[st.when]]];
  }
  function upd() {
    var nd = document.getElementById('tc-need');
    if (nd) nd.innerHTML = esc(T.need) + ' <b>' + need() + '</b> ' + esc(plural(need(), T.plants)) + ' · ' + esc(st.sort) + ' ' + esc(st.h) + ' ' + T.cm;
    sum.innerHTML = lines().map(function (l) { return '<li><span>' + esc(l[0]) + '</span><b>' + esc(l[1]) + '</b></li>'; }).join('');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = form.name.value.trim(), p = form.phone.value.trim(), em = form.email.value.trim();
    if (!n || !p) { msg.textContent = T.err; return; }
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { msg.textContent = T.badEmail; return; }
    var addr = form.address.value.trim(), note = form.note.value.trim();
    var text = T.hello + '\n\n' + lines().map(function (l) { return l[0] + ': ' + l[1]; }).join('\n') +
      (addr ? '\n' + T.lAddr + ': ' + addr : '') + (note ? '\n' + T.lNote + ': ' + note : '') + '\n\n' + location.pathname;
    form.message.value = text;
    var sp = window.OKSpam ? OKSpam.check(form) : 'ok';
    if (sp === 'bot') { msg.textContent = T.ok; return; }
    if (sp === 'links') { msg.textContent = T.links; return; }
    if (sp === 'phone') { msg.textContent = T.badPhone; return; }
    if (sp === 'wait') { msg.textContent = T.wait; return; }
    msg.textContent = T.sending; btn.disabled = true;
    OKSend(form)
      .then(function (j) {
        btn.disabled = false;
        if (j.success) { if (window.OKSpam) OKSpam.sent(); if (window.OKTrack) OKTrack('form'); msg.textContent = T.ok; form.name.value = form.phone.value = form.email.value = form.note.value = ''; }
        else msg.textContent = T.fail;
      })
      .catch(function () { btn.disabled = false; msg.textContent = T.fail; });
  });

  render();
})();
