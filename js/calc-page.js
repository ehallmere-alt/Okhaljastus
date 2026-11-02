/* O.K Haljastus — отправка заявки на странице калькулятора (на наш сервер, как на главной). */
(function () {
  var f = document.getElementById('reqform'); if (!f) return;
  var L = (document.documentElement.lang || 'et'), D = (window.SITE_TEXT || {})[L] || {};
  var note = document.getElementById('fm_note'), btn = document.getElementById('fm_submit_btn');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = f.f_name.value.trim(), p = f.f_phone.value.trim(), em = f.f_email.value.trim();
    if (!n || !p) { note.textContent = D.fm_err; return; }
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { note.textContent = D.fm_bad_email; return; }
    var sp = window.OKSpam ? OKSpam.check(f) : 'ok';
    if (sp === 'bot') { note.textContent = D.fm_success; f.reset(); return; }
    if (sp === 'links') { note.textContent = D.fm_links; return; }
    if (sp === 'phone') { note.textContent = D.fm_bad_phone; return; }
    if (sp === 'wait') { note.textContent = D.fm_wait; return; }
    note.textContent = D.fm_sending; btn.disabled = true;
    OKSend(f)
      .then(function (j) {
        btn.disabled = false;
        if (j.success) { if (window.OKSpam) OKSpam.sent(); if (window.OKTrack) OKTrack('form'); note.textContent = D.fm_success; f.reset(); }
        else note.textContent = D.fm_fail + ' info@okhaljastus.ee';
      })
      .catch(function () { btn.disabled = false; note.textContent = D.fm_fail + ' info@okhaljastus.ee'; });
  });
})();
