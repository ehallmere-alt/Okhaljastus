/* O.K Haljastus — мобильное меню: разделы раскрываются по нажатию, внизу кнопка звонка. */
(function () {
  var nav = document.querySelector('.navlinks'); if (!nav) return;
  var mob = window.matchMedia('(max-width: 940px)');
  var ru = document.documentElement.lang === 'ru';
  // кнопка «Позвонить» внизу меню (видна только на телефоне)
  if (!nav.querySelector('.navcall')) {
    var li = document.createElement('li'); li.className = 'navcall';
    li.innerHTML = '<a href="tel:+3725651074"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg><span>' + (ru ? 'Позвонить' : 'Helista') + ' +372 565 1074</span></a>';
    nav.appendChild(li);
  }

  // иконки у пунктов меню
  var P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.2-6.1 2.4-.5 4.6-1.6 5.8-3.9"/>',
    img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    tree: '<path d="M12 3l4.5 6.5h-2.7l3.7 5.5h-4V21h-3v-6h-4l3.7-5.5H7.5z"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2.8 12.8V3.8a1 1 0 0 1 1-1h9l7.8 7.8a2 2 0 0 1 0 2.8z"/><circle cx="7.6" cy="7.6" r="1.6"/>',
    cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    stump: '<ellipse cx="12" cy="8" rx="8" ry="3.5"/><path d="M4 8v8c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V8"/><path d="M12 8h.01"/><ellipse cx="12" cy="8" rx="3.5" ry="1.4"/>',
    grass: '<path d="M2 21h20"/><path d="M5 21c0-4 1-7 3-9M9 21c0-5 1-9 3-12M13 21c0-4 1.5-7 4-9M17 21c.5-3 2-5 4-6"/>',
    garden: '<path d="M7 14h10l-1.5 7h-7z"/><path d="M12 14V8"/><path d="M12 8c0-3 2-5 5-5 0 3-2 5-5 5zM12 10c0-2.5-1.8-4-4.5-4 0 2.5 1.8 4 4.5 4z"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 2a3.5 3.5 0 0 1 0 7 3.5 3.5 0 0 1 0-7zM12 15a3.5 3.5 0 0 1 0 7 3.5 3.5 0 0 1 0-7zM2 12a3.5 3.5 0 0 1 7 0 3.5 3.5 0 0 1-7 0zM15 12a3.5 3.5 0 0 1 7 0 3.5 3.5 0 0 1-7 0z"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
  };
  var M = [[/#teenused/, 'leaf'], [/#tood/, 'img'], [/#kontakt/, 'chat'], [/artiklid|stati/, 'book'], [/elupuude-istutamine|posadka-tuj/, 'tree'], [/elupuude-muuk|prodazha-tuj/, 'tag'],
    [/hekkide|strizhka/, 'cut'], [/kannufrees|udalenie-pnej/, 'stump'], [/muru-|gazon/, 'grass'], [/haljastus\/|ozelenenie/, 'garden'], [/hortensiad|gortenzii/, 'flower'],
    [/piirkonnad|rajony/, 'pin'], [/gallery/, 'img']];
  var ico = function (k) { return '<i class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg></i>'; };
  nav.querySelectorAll('a').forEach(function (a) {
    if (a.querySelector('.mi') || a.closest('.navcall')) return;
    var h = a.getAttribute('href') || '', li = a.parentNode, k = null;
    if (li.getAttribute('data-nav') === 'home') k = 'home';
    else for (var i = 0; i < M.length; i++) if (M[i][0].test(h)) { k = M[i][1]; break; }
    if (k) a.insertAdjacentHTML('afterbegin', ico(k));
  });
  // раздел с текущей страницей сразу открыт
  var here = location.pathname.replace(/index\.html$/, '');
  nav.querySelectorAll('.has-sub').forEach(function (s) {
    s.querySelectorAll('.sub a').forEach(function (a) {
      try { if (new URL(a.href, location.href).pathname === here) { s.classList.add('exp'); a.setAttribute('aria-current', 'page'); } } catch (e) {}
    });
  });
  // на телефоне нажатие на «Услуги» / «Полезное» раскрывает список, а не уходит со страницы
  document.addEventListener('click', function (e) {
    if (!mob.matches) return;
    var a = e.target.closest && e.target.closest('.navlinks .has-sub > a'); if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var s = a.parentNode, open = !s.classList.contains('exp');
    nav.querySelectorAll('.has-sub.exp').forEach(function (x) { if (x !== s) x.classList.remove('exp'); });
    s.classList.toggle('exp', open); a.setAttribute('aria-expanded', open ? 'true' : 'false');
  }, true);
})();
