/* O.K Haljastus — мини-скрипт страниц услуг: мобильное меню и переключатель ET/RU. */
(function () {
  var t = document.querySelector('.navtoggle'), l = document.querySelector('.navlinks');
  if (t && l) t.addEventListener('click', function () { l.classList.toggle('open'); });
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!b.dataset.href) return;
      try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
      location.href = b.dataset.href;
    });
  });
})();
