/* O.K Haljastus — фото и видео работ из Cloudinary (загружаются через upload.html).
   Используется на главной (12 свежих) и на странице «Kõik meie tööd» (все).
   Видео показываются в галерее со значком ▶ и проигрываются в большом окне. */
(function () {
  const C = window.CLOUDINARY || {};
  const ready = C.cloudName && C.cloudName !== 'CLOUDINARY_CLOUD_NAME';
  const root = 'https://res.cloudinary.com/' + C.cloudName + '/';

  function list(type) {
    return fetch(root + type + '/list/' + C.tag + '.json?t=' + Date.now())
      .then(r => r.ok ? r.json() : { resources: [] })
      .then(d => (d.resources || []).map(r => Object.assign({ _type: type }, r)))
      .catch(() => []);
  }

  // Заполняет плитку a данными ресурса r (фото или видео)
  function fill(a, r, big) {
    const size = big ? (innerWidth < 700 ? 'c_fill,w_600,h_600' : 'c_fill,w_800,h_800') : (innerWidth < 700 ? 'c_fill,w_340,h_340' : 'c_fill,w_440,h_440');
    const v = 'v' + r.version + '/' + r.public_id;
    let img = a.querySelector('img');
    if (!img) { img = document.createElement('img'); img.alt = 'O.K Haljastus'; img.loading = 'lazy'; img.decoding = 'async'; a.appendChild(img); }
    a.dataset.id = r._type + ':' + r.public_id;
    if (r._type === 'video') {
      a.classList.add('is-video');
      a.dataset.video = root + 'video/upload/c_limit,w_1280,q_auto/' + v + '.mp4';
      a.dataset.poster = root + 'video/upload/c_limit,w_1280,so_0/' + v + '.jpg';
      delete a.dataset.full;
      img.src = root + 'video/upload/' + size + ',g_auto,so_0,q_auto:eco/' + v + '.jpg';
    } else {
      a.classList.remove('is-video');
      delete a.dataset.video; delete a.dataset.poster;
      a.dataset.full = root + 'image/upload/c_limit,w_1600,q_auto,f_auto/' + v + '.' + r.format;
      img.src = root + 'image/upload/' + size + ',g_auto,q_auto:eco,f_auto/' + v + '.' + r.format;
    }
  }
  function shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

  // Строит плитки в grid. opts.max — сколько показать, opts.big — номера крупных плиток (с 0),
  // opts.random — случайный набор при каждом заходе, opts.rotate — каждые N мс менять одну плитку.
  function load(grid, opts) {
    opts = opts || {};
    if (!ready) return Promise.resolve(0);
    return Promise.all([list('image'), list('video')]).then(([imgs, vids]) => {
      let all = imgs.concat(vids).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      const pool = all.slice();
      if (opts.random) all = shuffle(all.slice());
      if (opts.max) all = all.slice(0, opts.max);
      const bigs = opts.big || [];
      all.forEach((r, i) => { const a = document.createElement('a'); a.href = '#'; fill(a, r, bigs.indexOf(i) !== -1); grid.appendChild(a); });
      if (opts.rotate && pool.length > all.length) startRotate(grid, pool, bigs, opts.rotate);
      return all.length;
    });
  }

  // Плавная смена: одна случайная плитка заменяется фото, которого сейчас нет на экране
  function startRotate(grid, pool, bigs, ms) {
    let visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(grid);
    let last = -1;
    setInterval(() => {
      if (!visible || document.hidden || document.querySelector('#lb.open')) return;
      const tiles = [...grid.querySelectorAll('a')];
      const shown = new Set(tiles.map(t => t.dataset.id));
      const free = pool.filter(r => !shown.has(r._type + ':' + r.public_id));
      if (!free.length) return;
      let i; do { i = Math.floor(Math.random() * tiles.length); } while (tiles.length > 1 && i === last);
      last = i;
      const a = tiles[i], r = free[Math.floor(Math.random() * free.length)];
      const pre = new Image();
      const big = bigs.indexOf(i) !== -1;
      pre.onload = () => {
        a.classList.add('swap-out');
        setTimeout(() => { fill(a, r, big); a.classList.remove('swap-out'); }, 450);
      };
      const v = 'v' + r.version + '/' + r.public_id, size = big ? (innerWidth < 700 ? 'c_fill,w_600,h_600' : 'c_fill,w_800,h_800') : (innerWidth < 700 ? 'c_fill,w_340,h_340' : 'c_fill,w_440,h_440');
      pre.src = r._type === 'video' ? root + 'video/upload/' + size + ',g_auto,so_0,q_auto:eco/' + v + '.jpg' : root + 'image/upload/' + size + ',g_auto,q_auto:eco,f_auto/' + v + '.' + r.format;
    }, ms);
  }

  // Показывает плитку a в большом окне #lb (фото или видео)
  function show(lb, a) {
    let img = lb.querySelector('img');
    if (!img) { img = document.createElement('img'); img.alt = 'O.K Haljastus'; lb.querySelector('.n').before(img); }
    let vid = lb.querySelector('video');
    if (!vid) {
      vid = document.createElement('video');
      vid.controls = true; vid.playsInline = true; vid.setAttribute('playsinline', '');
      img.after(vid);
    }
    vid.pause();
    if (a.dataset.video) {
      img.hidden = true; vid.hidden = false;
      vid.poster = a.dataset.poster || ''; vid.src = a.dataset.video;
      vid.play().catch(() => {});
    } else {
      vid.removeAttribute('src'); vid.load(); vid.hidden = true; img.hidden = false;
      img.src = a.dataset.full || a.querySelector('img').src;
    }
    lb.classList.add('open');
  }

  function close(lb) {
    const vid = lb.querySelector('video');
    if (vid) vid.pause();
    lb.classList.remove('open');
  }

  window.OKMedia = { load, show, close };
})();
