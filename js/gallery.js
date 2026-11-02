/* O.K Haljastus — логика страницы «Все наши работы»: переключатель ET/RU, мобильное меню,
   лайтбокс и подгрузка новых фото из Cloudinary. Текст редактируется в content.js. */
  const I18N = window.SITE_TEXT;
  const toggle = document.querySelector('.navtoggle');
  const links = document.querySelector('.navlinks');
  const grid = document.querySelector('.gallery');
  let LANG = 'et';

  const lb = document.getElementById('lb');
  let cur = 0;
  const pics = () => [...grid.querySelectorAll('a')];
  function show(i){ const p = pics(); if (!p.length) return; cur = (i + p.length) % p.length; OKMedia.show(lb, p[cur]); }
  const closeLb = () => OKMedia.close(lb);
  grid.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); show(pics().indexOf(a)); });
  lb.querySelector('.x').onclick = closeLb;
  lb.querySelector('.p').onclick = () => show(cur - 1);
  lb.querySelector('.n').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

  // Фото и видео из Cloudinary (загружаются через upload.html), самые свежие первыми
  OKMedia.load(grid).then(n => { if (!n) document.getElementById('gal_empty').hidden = false; });

  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
  function setLang(l){
    const d = I18N[l] || I18N.et;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(e => { const v = d[e.dataset.i18n]; if (v != null) e.textContent = v; });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    LANG = l;
    document.title = l === 'ru' ? 'Наши работы: изгороди из туй и озеленение | O.K Haljastus' : 'Tehtud tööd: elupuuhekid ja haljastus | O.K Haljastus';
    // ссылки шапки и подменю ведут на страницы выбранного языка
    const home = l === 'ru' ? 'ru/' : './';
    document.querySelectorAll('a.brand, a[data-i18n-home]').forEach(a => a.setAttribute('href', home));
    document.querySelectorAll('.navlinks > li > a').forEach(a => { const h = a.getAttribute('href'); const i = h.indexOf('#'); if (i !== -1) a.setAttribute('href', home + h.slice(i)); });
    const SUB = { et: [['elupuude-istutamine','Elupuude istutamine'],['elupuude-muuk','Elupuude müük'],['hekkide-loikamine','Hekkide lõikamine'],['kannufrees','Kännufrees'],['muru-rajamine-ja-aeratsioon','Muru rajamine ja aeratsioon'],['haljastus','Haljastus']],
                  ru: [['posadka-tuj','Посадка туй'],['prodazha-tuj','Продажа туй'],['strizhka-izgorodi','Стрижка изгородей'],['udalenie-pnej','Удаление пней'],['gazon-i-aeratsiya','Газон и аэрация'],['ozelenenie','Озеленение']] };
    document.querySelectorAll('.navlinks .sub a').forEach((a, i) => { const s = (SUB[l] || SUB.et)[i]; if (s) { a.setAttribute('href', (l === 'ru' ? 'ru/' : '') + s[0] + '/'); a.textContent = s[1]; } });
    try { localStorage.setItem('lang', l); } catch(e) {}
  }
  // у каждой галереи свой адрес: /gallery.html (EE) и /ru/galereya/ (RU), кнопка языка ведёт на вторую
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.href) { try { localStorage.setItem('lang', b.dataset.lang); } catch(e) {} location.href = b.dataset.href; return; }
    setLang(b.dataset.lang);
  }));
  const pageLang = document.documentElement.getAttribute('data-page-lang');
  let start = 'et';
  try { start = localStorage.getItem('lang') || 'et'; } catch(e) {}
  if (!pageLang) setLang(start);
