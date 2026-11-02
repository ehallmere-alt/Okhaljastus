/* O.K Haljastus — логика сайта: переключатель ET/RU, мобильное меню, слайдер, галерея, форма заявки.
   Текст редактируется не здесь, а в content.js. */
  const I18N = window.SITE_TEXT;
  const toggle = document.querySelector('.navtoggle');
  const links = document.querySelector('.navlinks');
    let LANG = 'et';
  document.querySelectorAll('.navlinks a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  const grid = document.querySelector('.gallery');
  const lb = document.getElementById('lb');
  let cur = 0;
  const pics = () => [...grid.querySelectorAll('a')];
  function show(i){ const p = pics(); if (!p.length) return; cur = (i + p.length) % p.length; OKMedia.show(lb, p[cur]); }
  const closeLb = () => OKMedia.close(lb);
  grid.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); show(pics().indexOf(a)); });

  // «Viimased tööd»: 12 случайных фото и видео из Cloudinary (каждый заход — новый набор, одна плитка меняется каждые 4 с) (загружаются через upload.html).
  // Пока ничего не загружено, блок и пункт меню скрыты.
  const MAX = 12;
  OKMedia.load(grid, { max: MAX, big: [0, 7], random: true, rotate: 4000 }).then(n => {
    if (n) document.querySelectorAll('[data-needs-photos]').forEach(el => el.hidden = false);
    // пришли по ссылке …/#tood с другой страницы — прокрутить к работам, когда они появились
    if (n && location.hash === '#tood') { const t = document.getElementById('tood'); if (t) t.scrollIntoView(); }
  });
  lb.querySelector('.x').onclick = closeLb;
  lb.querySelector('.p').onclick = () => show(cur - 1);
  lb.querySelector('.n').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  let lastReqText = '';
  const reqform = document.getElementById('reqform');
  const fm_submit_btn = document.getElementById('fm_submit_btn');
  reqform.addEventListener('submit', e => {
    e.preventDefault();
    const d = I18N[LANG], n = f_name.value.trim(), p = f_phone.value.trim();
    f_name.classList.toggle('bad', !n); f_phone.classList.toggle('bad', !p);
    if (!n || !p) { fm_note.textContent = d.fm_err; fm_fallback.hidden = true; return; }
    const em = (document.getElementById('f_email') || {value:''}).value.trim();
    const emOk = !em || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
    if (document.getElementById('f_email')) document.getElementById('f_email').classList.toggle('bad', !emOk);
    if (!emOk) { fm_note.textContent = d.fm_bad_email; fm_fallback.hidden = true; return; }
    // Защита от спама (js/antispam.js)
    const sp = window.OKSpam ? OKSpam.check(reqform) : 'ok';
    if (sp === 'bot') { fm_note.textContent = d.fm_success; fm_fallback.hidden = true; reqform.reset(); return; }
    if (sp === 'links') { fm_note.textContent = d.fm_links; fm_fallback.hidden = true; return; }
    if (sp === 'phone') { f_phone.classList.add('bad'); fm_note.textContent = d.fm_bad_phone; fm_fallback.hidden = true; return; }
    if (sp === 'wait') { fm_note.textContent = d.fm_wait; fm_fallback.hidden = true; return; }
    const txt = d.fm_hello + '\n' + d.fm_lbl_n + ': ' + n + '\n' + d.fm_lbl_p + ': ' + p + (em ? '\n' + d.fm_lbl_e + ': ' + em : '') + (f_msg.value.trim() ? '\n' + f_msg.value.trim() : '');
    lastReqText = txt;
    fm_link1.href = 'mailto:info@okhaljastus.ee?subject=' + encodeURIComponent('O.K Haljastus') + '&body=' + encodeURIComponent(txt);
    fm_link2.href = 'mailto:info@okhaljastus.ee?subject=' + encodeURIComponent('O.K Haljastus') + '&body=' + encodeURIComponent(txt);

    // Отправка на наш сервер (api/lead.php): журнал в панели + письмо на info@okhaljastus.ee + уведомление
    fm_note.textContent = d.fm_sending;
    fm_fallback.hidden = true;
    fm_submit_btn.disabled = true;
    (window.OKSend ? OKSend(reqform) : Promise.reject(new Error('OKSend'))).then(json => {
      fm_submit_btn.disabled = false;
      if (json.success) {
        if (window.OKSpam) OKSpam.sent();
        if (window.OKTrack) OKTrack('form');
        fm_note.textContent = d.fm_success;
        fm_fallback.hidden = true;
        reqform.reset();
      } else {
        fm_note.textContent = d.fm_fail + ' [' + (json.message || ('HTTP ' + json._status)) + ']';
        fm_fallback.hidden = false;
        console.warn('lead:', json);
      }
    }).catch(err => {
      fm_submit_btn.disabled = false;
      fm_note.textContent = d.fm_fail + ' [' + (err && err.message || 'network') + ']';
      fm_fallback.hidden = false;
      console.warn('lead network error:', err);
    });
  });
  fm_copy.addEventListener('click', () => {
    const d = I18N[LANG];
    const go = () => { fm_copy.classList.add('copied'); fm_copy.querySelector('span').textContent = d.fm_copied; setTimeout(() => { fm_copy.classList.remove('copied'); fm_copy.querySelector('span').textContent = d.fm_copy; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(lastReqText).then(go).catch(go); else go();
  });
  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
  function setLang(l){
    const d = I18N[l] || I18N.et;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(e => { const v = d[e.dataset.i18n]; if (v != null) e.textContent = v; });
    document.querySelectorAll('[data-i18n-html]').forEach(e => { const v = d[e.dataset.i18nHtml]; if (v != null) e.innerHTML = v; });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    LANG = l;
    document.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = d[e.dataset.i18nPh]);
    try { localStorage.setItem('lang', l); } catch(e) {}
  }
  // ET/RU: на главной у каждого языка своя страница (/ и /ru/) — кнопка ведёт на неё
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.href) { try { localStorage.setItem('lang', b.dataset.lang); } catch(e) {} location.href = b.dataset.href; return; }
    setLang(b.dataset.lang);
  }));
  const pageLang = document.documentElement.getAttribute('data-page-lang');
  let start = pageLang || 'et';
  if (!pageLang) { try { start = localStorage.getItem('lang') || 'et'; } catch(e) {} }
  setLang(start);

/* Прозрачная шапка поверх главного фото: становится тёмной при прокрутке */
(function () {
  if (!document.body.classList.contains('has-hero')) return;
  var h = document.querySelector('header');
  function upd() { h.classList.toggle('scrolled', window.scrollY > 40); }
  upd(); window.addEventListener('scroll', upd, { passive: true });
})();
