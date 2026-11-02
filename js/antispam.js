/* O.K Haljastus — защита формы заявки от спам-роботов (без капчи).
   1) скрытое поле-ловушка (botcheck): человек его не видит, робот заполняет;
   2) «билет» от сервера и минимум 4 секунды на странице — проверяет сервер (api/lead.php), живой человек просто ждёт;
   3) ссылки в сообщении — типичный спам, просим убрать;
   4) телефон должен содержать хотя бы 6 цифр;
   5) не чаще одной заявки в минуту с одного устройства.
   Роботу показываем «успех», но ничего не отправляем — так он не пытается снова. */
(function () {
  var T0 = Date.now();
  // ссылка на место на карте из калькулятора разрешена
  function urls(s) { s = s.replace(/https:\/\/www\.google\.com\/maps\?q=[-\d.,]+/g, ''); return (s.match(/(https?:\/\/|www\.|\b[\w-]+\.(?:com|ru|net|org|info|xyz|top|biz)\b)/gi) || []).length; }
  window.OKSpam = {
    // Возвращает: 'ok' | 'bot' | 'links' | 'phone' | 'wait'
    check: function (form) {
      var hp = form.querySelector('[name="botcheck"]');
      if (hp && (hp.checked || hp.value && hp.value !== 'on' && hp.value !== '')) return 'bot';
      var msg = (form.querySelector('[name="message"]') || {}).value || '';
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      if (urls(msg) > 0 || urls(name) > 0) return 'links';
      var ph = ((form.querySelector('[name="phone"]') || {}).value || '').replace(/\D/g, '');
      if (ph.length < 6) return 'phone';
      try { var last = +localStorage.getItem('ok_sent') || 0; if (Date.now() - last < 60000) return 'wait'; } catch (e) {}
      return 'ok';
    },
    sent: function () { try { localStorage.setItem('ok_sent', String(Date.now())); } catch (e) {} }
  };
  // «Билет» от нашего сервера: без него заявка не принимается (роботы, которые шлют напрямую, отсеиваются).
  var TOK = null, TT = 0;
  function getTok() { return TOK || (TT = Date.now(), TOK = fetch('/api/lead.php?tok=1', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { return j.tok || ''; }).catch(function () { TOK = null; return ''; })); }
  if (location.protocol !== 'file:') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', getTok); else getTok(); }
  // Отправка заявки на наш сервер (api/lead.php): журнал в панели + письмо на info@ + уведомление на телефон.
  window.OKSend = function (form, extra) {
    var src = new FormData(form), fd = new FormData();
    ['name', 'phone', 'email', 'message', 'botcheck'].forEach(function (k) { var v = src.get(k); if (v) fd.append(k, v); });
    if (extra) Object.keys(extra).forEach(function (k) { fd.set(k, extra[k]); });
    fd.append('page', location.pathname); fd.append('lang', (document.documentElement.lang || 'et').slice(0, 2));
    return getTok().then(function (t) {
      fd.append('tok', t);
      var wait = Math.max(0, 5000 - (Date.now() - TT));   // сервер принимает «билет» не раньше 4 секунд
      return new Promise(function (ok) { setTimeout(ok, wait); });
    }).then(function () { return fetch('/api/lead.php', { method: 'POST', body: fd }); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; }); })
      .then(function (j) { TOK = null; getTok(); return { success: !!j.ok, message: j.error || ('HTTP ' + j._status) }; });
  };
})();
