/* O.K Haljastus — калькулятор стоимости. Цены: js/calc-config.js, тексты: js/content.js (cc_*). */
(function () {
  const root = document.getElementById('calc'); if (!root) return;
  const CFG = window.CALC || {};
  const lang = () => (window.SITE_TEXT && window.SITE_TEXT[document.documentElement.lang]) ? document.documentElement.lang : 'et';
  const T = k => ((window.SITE_TEXT || {})[lang()] || {})[k] || '';
  // число + слово в нужной форме (по-русски: 1 туя, 2 туи, 5 туй)
  const pl = (tpl, n) => { const w = (T('cc_plants_w') || '').split('|'); let x = w[2] || ''; if (w.length === 3 && lang() !== 'ru') x = n === 1 ? w[0] : w[2]; else if (w.length === 3) { const a = n % 10, b = n % 100; x = a === 1 && b !== 11 ? w[0] : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? w[1] : w[2]); } return tpl.replace('%n', n).replace(' %w', x ? ' ' + x : ''); };
  const ICON = {
    hedge: '<path d="M12 3l5 7h-3l4 6h-5v5h-2v-5H6l4-6H7z"/>',
    lawn: '<path d="M4 20c0-6 2-10 4-14M10 20c0-5 1-9 3-13M16 20c0-4 0-7 1-10M2 20h20"/>',
    trim: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 9l11 9M8.5 15l11-9"/>',
    stump: '<ellipse cx="12" cy="8" rx="8" ry="3"/><path d="M4 8v8c0 1.7 3.6 3 8 3s8-1.3 8-3V8"/><path d="M9 8c0 1 1 1.5 3 1.5"/>'
  };
  const state = { svc: 'hedge', qty: { hedge: 20, lawn: 100, trim: 20, stump: 3 }, h: 2, d: 2, opts: { plant: true, deliv: false, soil: false }, lawnType: 'seed' };
  const SVCS = ['hedge', 'lawn', 'trim', 'stump'];
  const GEO = { hedge: 'line', trim: 'line', lawn: 'area', stump: 'pts' };
  state.geo = { line: [], area: [], pts: [] };
  const eur = n => Math.round(n / 10) * 10;

  function calc() {
    const q = state.qty[state.svc], c = CFG, out = { lines: [], price: null };
    let sum = 0, ok = true; const need = v => { if (v == null) ok = false; return v || 0; };
    if (state.svc === 'hedge') {
      const n = Math.ceil(q * 100 / (c.spacingCm || 70)) + 1; out.plants = n;
      out.lines.push(pl(T('cc_plants'), n));
      sum += n * need(c.hedge.plant[state.h]);
      if (state.opts.plant) sum += q * need(c.hedge.plantingPerM);
      if (state.opts.deliv) sum += need(c.hedge.deliveryFlat);
      if (state.opts.soil) sum += q * need(c.hedge.soilPerM);
    } else if (state.svc === 'lawn') {
      sum += q * need(state.lawnType === 'seed' ? c.lawn.seedPerM2 : c.lawn.turfPerM2);
    } else if (state.svc === 'trim') {
      sum += q * need(c.trim.perM[state.h]);
    } else {
      sum += q * need(c.stump.each[state.d]);
    }
    if (ok && c.showPrice && sum > 0) { const s = c.spread == null ? 0.15 : c.spread; out.price = [eur(sum * (1 - s)), eur(sum * (1 + s))]; }
    return out;
  }

  function summary() {
    const u = { hedge: T('cc_m'), lawn: T('cc_m2'), trim: T('cc_m'), stump: T('cc_pcs') }[state.svc];
    const parts = [T('cc_s_' + state.svc) + ': ' + state.qty[state.svc] + ' ' + u];
    if (state.svc === 'hedge') { parts.push(T('cc_height') + ': ' + T('cc_h' + state.h)); ['plant', 'deliv', 'soil'].forEach(k => { if (state.opts[k]) parts.push(T('cc_opt_' + k)); }); }
    if (state.svc === 'trim') parts.push(T('cc_height') + ': ' + T('cc_t' + state.h));
    if (state.svc === 'lawn') parts.push(T('cc_lawn_type') + ': ' + T('cc_' + state.lawnType));
    if (state.svc === 'stump') parts.push(T('cc_diam') + ': ' + T('cc_d' + state.d));
    const g = state.geo[GEO[state.svc]]; if (g.length) parts.push(T('cc_m_loc') + ': https://www.google.com/maps?q=' + g[0][0].toFixed(6) + ',' + g[0][1].toFixed(6));
    const r = calc(); if (r.plants) parts.push(pl(T('cc_plants'), r.plants));
    if (r.price) parts.push(T('cc_price').replace('%a', r.price[0]).replace('%b', r.price[1]));
    return T('cc_msg_head') + '\n' + parts.join('\n');
  }

  const seg = (name, vals, cur, lab) => '<div class="cc-seg" role="group">' + vals.map(v => '<button type="button" data-' + name + '="' + v + '" class="' + (cur === v ? 'on' : '') + '">' + lab(v) + '</button>').join('') + '</div>';

  function resultHTML() {
    const r = calc(); let h = '<div class="cc-res-h">' + T('cc_res_h') + '</div>';
    if (r.plants) h += '<div class="cc-big">' + r.plants + '<small>' + T('cc_plants_u') + '</small></div>';
    if (r.price) h += '<div class="cc-big cc-money">' + r.price[0] + '–' + r.price[1] + ' €</div><p class="cc-note">' + T('cc_note') + '</p>';
    else h += '<p class="cc-free">' + T('cc_noprice') + '</p>';
    return h + '<button type="button" class="btn btn-gold" id="cc_send"><span>' + T('cc_cta') + '</span></button>';
  }

  function render() {
    const s = state.svc, q = state.qty[s], r = calc();
    const unit = { hedge: T('cc_m'), lawn: T('cc_m2'), trim: T('cc_m'), stump: T('cc_pcs') }[s];
    const lab = { hedge: T('cc_len'), lawn: T('cc_area'), trim: T('cc_len'), stump: T('cc_cnt') }[s];
    const max = { hedge: 200, lawn: 1000, trim: 200, stump: 30 }[s];
    let h = '<div class="cc-tiles">' + SVCS.map(k => '<button type="button" data-svc="' + k + '" class="' + (k === s ? 'on' : '') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + '</svg><span>' + T('cc_s_' + k) + '</span></button>').join('') + '</div>';
    h += '<div class="cc-panel"><div class="cc-form">';
    h += '<label class="cc-field"><span class="cc-lab">' + lab + '</span><span class="cc-num"><input type="range" min="1" max="' + max + '" value="' + Math.min(q, max) + '" id="cc_range" aria-label="' + lab + '"><span class="cc-in"><input type="number" inputmode="numeric" min="1" max="9999" value="' + q + '" id="cc_num"><b>' + unit + '</b></span></span></label>';
    if (s === 'hedge') h += '<div class="cc-field"><span class="cc-lab">' + T('cc_height') + '</span>' + seg('h', [1, 2, 3], state.h, v => T('cc_h' + v)) + '</div>';
    if (s === 'trim') h += '<div class="cc-field"><span class="cc-lab">' + T('cc_height') + '</span>' + seg('h', [1, 2, 3], state.h, v => T('cc_t' + v)) + '</div>';
    if (s === 'stump') h += '<div class="cc-field"><span class="cc-lab">' + T('cc_diam') + '</span>' + seg('d', [1, 2, 3], state.d, v => T('cc_d' + v)) + '</div>';
    if (s === 'lawn') h += '<div class="cc-field"><span class="cc-lab">' + T('cc_lawn_type') + '</span>' + seg('lt', ['seed', 'turf'], state.lawnType, v => T('cc_' + v)) + '</div>';
    if (s === 'hedge') h += '<div class="cc-field"><span class="cc-lab">' + T('cc_extra') + '</span><div class="cc-checks">' + ['plant', 'deliv', 'soil'].map(k => '<label><input type="checkbox" data-opt="' + k + '"' + (state.opts[k] ? ' checked' : '') + '><span>' + T('cc_opt_' + k) + '</span></label>').join('') + '</div></div>';
    h += '</div><div class="cc-result" id="cc_result">' + resultHTML() + '</div></div>';
    root.innerHTML = h;
    mountMap();
  }


  /* ===================== КАРТА (Leaflet + ортофото Maa-amet) ===================== */
  const MAPCFG = Object.assign({
    tiles: 'https://tiles.maaamet.ee/tm/tms/1.0.0/foto@GMC/{z}/{x}/{y}.png',
    tms: true,
    attribution: '&copy; <a href="https://geoportaal.maaamet.ee/" target="_blank" rel="noopener">Maa-amet</a>',
    center: [59.437, 24.754], zoom: 11,
    leafletJs: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
    leafletCss: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'
  }, CFG.map || {});
  let map = null, layerGroup = null, mapState = 'idle'; // idle | loading | ready | fail
  const mapCard = document.createElement('div'); mapCard.className = 'cc-map';

  // Геометрия (метры): длина ломаной, площадь многоугольника (локальная проекция)
  function distM(a, b) {
    const R = 6371008.8, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function lengthM(p) { let s = 0; for (let i = 1; i < p.length; i++) s += distM(p[i - 1], p[i]); return s; }
  function areaM2(p) {
    if (p.length < 3) return 0;
    const R = 6371008.8, r = Math.PI / 180, la0 = p[0][0], lo0 = p[0][1];
    const xy = p.map(q => [(q[1] - lo0) * r * R * Math.cos(la0 * r), (q[0] - la0) * r * R]);
    let s = 0; for (let i = 0; i < xy.length; i++) { const j = (i + 1) % xy.length; s += xy[i][0] * xy[j][1] - xy[j][0] * xy[i][1]; }
    return Math.abs(s) / 2;
  }
  window.OKCalcGeo = { distM, lengthM, areaM2 };

  function mapHTML() {
    return '<div class="cc-map-bar"><form id="cc_geo" role="search"><input type="search" id="cc_addr" placeholder="' + T('cc_m_addr') + '" autocomplete="street-address" aria-label="' + T('cc_m_addr') + '"><button type="submit" class="btn btn-gold"><span>' + T('cc_m_go') + '</span></button></form></div>' +
      '<div class="cc-map-box"><div id="cc_leaflet"></div><div class="cc-map-badge" id="cc_badge" hidden></div><div class="cc-map-msg" id="cc_mapmsg"></div></div>' +
      '<div class="cc-map-foot"><span id="cc_hint"></span><span class="cc-map-btns"><button type="button" id="cc_undo">' + T('cc_m_undo') + '</button><button type="button" id="cc_clear">' + T('cc_m_clear') + '</button></span></div>';
  }

  function loadLeaflet() {
    if (mapState !== 'idle') return;
    mapState = 'loading';
    if (window.L) return initMap();
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = MAPCFG.leafletCss; document.head.appendChild(l);
    const s = document.createElement('script'); s.src = MAPCFG.leafletJs; s.async = true;
    s.onload = initMap; s.onerror = () => failMap();
    document.head.appendChild(s);
  }
  function failMap() { mapState = 'fail'; const m = document.getElementById('cc_mapmsg'); if (m) { m.textContent = T('cc_m_fail'); m.classList.add('show'); } }

  function initMap() {
    const el = document.getElementById('cc_leaflet'); if (!el || !window.L) return failMap();
    map = L.map(el, { zoomControl: true, attributionControl: true, tap: true }).setView(MAPCFG.center, MAPCFG.zoom);
    let errs = 0, okTiles = 0;
    const tl = L.tileLayer(MAPCFG.tiles, { tms: MAPCFG.tms, maxZoom: 21, maxNativeZoom: 19, minZoom: 7, attribution: MAPCFG.attribution });
    tl.on('tileload', () => { okTiles++; });
    tl.on('tileerror', () => { if (++errs > 6 && !okTiles) failMap(); });
    tl.addTo(map);
    layerGroup = L.layerGroup().addTo(map);
    map.on('click', e => { addPoint([e.latlng.lat, e.latlng.lng]); });
    mapState = 'ready'; drawGeo();
  }

  function addPoint(p) { const g = GEO[state.svc]; state.geo[g].push(p); drawGeo(); applyMeasure(true); }
  function measure() {
    const g = GEO[state.svc], pts = state.geo[g];
    if (g === 'line') return Math.round(lengthM(pts));
    if (g === 'area') return Math.round(areaM2(pts));
    return pts.length;
  }
  function applyMeasure(fromMap) {
    const v = measure(); updateBadge();
    if (v >= 1) { setQty(v); syncQty(); }
  }
  function updateBadge() {
    const b = document.getElementById('cc_badge'); if (!b) return;
    const v = measure(), g = GEO[state.svc];
    if (!v) { b.hidden = true; return; }
    b.hidden = false; b.textContent = '≈ ' + v + ' ' + (g === 'line' ? T('cc_m') : g === 'area' ? T('cc_m2') : T('cc_pcs'));
  }
  function drawGeo() {
    updateHint(); updateBadge();
    if (!map || !layerGroup) return;
    layerGroup.clearLayers();
    const g = GEO[state.svc], pts = state.geo[g], st = { color: '#f5a623', weight: 3, fillColor: '#f5a623', fillOpacity: .25 };
    if (g === 'line' && pts.length > 1) L.polyline(pts, st).addTo(layerGroup);
    if (g === 'area' && pts.length > 1) (pts.length > 2 ? L.polygon(pts, st) : L.polyline(pts, st)).addTo(layerGroup);
    pts.forEach(p => L.circleMarker(p, { radius: g === 'pts' ? 8 : 5, color: '#fff', weight: 2, fillColor: '#f5a623', fillOpacity: 1 }).addTo(layerGroup));
  }
  function updateHint() { const h = document.getElementById('cc_hint'); if (h) h.textContent = T('cc_m_hint_' + GEO[state.svc]); }

  function geocode(q) {
    const m = document.getElementById('cc_mapmsg'); m.classList.remove('show');
    if (!q.trim()) return;
    if (!map) { loadLeaflet(); return; }
    fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=ee&accept-language=' + lang() + '&q=' + encodeURIComponent(q))
      .then(r => r.json()).then(a => {
        if (!a || !a[0]) { m.textContent = T('cc_m_nf'); m.classList.add('show'); setTimeout(() => m.classList.remove('show'), 3500); return; }
        map.setView([+a[0].lat, +a[0].lon], 19);
      }).catch(() => { m.textContent = T('cc_m_nf'); m.classList.add('show'); setTimeout(() => m.classList.remove('show'), 3500); });
  }

  mapCard.addEventListener('submit', e => { if (e.target.id === 'cc_geo') { e.preventDefault(); geocode(document.getElementById('cc_addr').value); } });
  mapCard.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const g = GEO[state.svc];
    if (b.id === 'cc_undo') { state.geo[g].pop(); drawGeo(); const v = measure(); if (v >= 1) { setQty(v); syncQty(); } }
    if (b.id === 'cc_clear') { state.geo[g] = []; drawGeo(); }
  });
  function mountMap() {
    const tiles = root.querySelector('.cc-tiles'); if (!tiles) return;
    if (!mapCard.firstChild) mapCard.innerHTML = mapHTML();
    tiles.after(mapCard);
    if (map) setTimeout(() => { map.invalidateSize(); }, 50);
    updateHint(); updateBadge();
  }
  function relocalizeMap() {            // смена языка: перерисовать подписи, сохранив карту
    const keepAddr = (document.getElementById('cc_addr') || {}).value || '';
    const leaf = document.getElementById('cc_leaflet'), box = leaf && leaf.parentNode;
    if (!map) { mapCard.innerHTML = mapHTML(); document.getElementById('cc_addr').value = keepAddr; updateHint(); updateBadge(); if (mapState === 'fail') failMap(); return; }
    const bar = mapCard.querySelector('.cc-map-bar'), foot = mapCard.querySelector('.cc-map-foot');
    const tmp = document.createElement('div'); tmp.innerHTML = mapHTML();
    bar.replaceWith(tmp.querySelector('.cc-map-bar')); foot.replaceWith(tmp.querySelector('.cc-map-foot'));
    document.getElementById('cc_addr').value = keepAddr; updateHint(); updateBadge();
  }
  if ('IntersectionObserver' in window) { new IntersectionObserver((en, ob) => { if (en.some(x => x.isIntersecting)) { ob.disconnect(); loadLeaflet(); } }, { rootMargin: '500px' }).observe(root); }
  else window.addEventListener('load', loadLeaflet);

  function syncQty() {
    const n = document.getElementById('cc_num'), r = document.getElementById('cc_range');
    if (n) n.value = state.qty[state.svc]; if (r) r.value = Math.min(state.qty[state.svc], +r.max || 9999);
    const res = document.getElementById('cc_result'); if (res) res.innerHTML = resultHTML();
  }
  function setQty(v) { v = Math.max(1, Math.min(9999, Math.round(+v) || 1)); state.qty[state.svc] = v; }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.svc) { state.svc = b.dataset.svc; render(); drawGeo(); const v = measure(); if (v >= 1) { setQty(v); syncQty(); } }
    else if (b.dataset.h) { state.h = +b.dataset.h; render(); }
    else if (b.dataset.d) { state.d = +b.dataset.d; render(); }
    else if (b.dataset.lt) { state.lawnType = b.dataset.lt; render(); }
    else if (b.id === 'cc_send') {
      const msg = document.getElementById('f_msg'); if (msg) { msg.value = summary(); }
      const f = document.getElementById('paring'); if (f) f.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => { const n = document.getElementById('f_name'); if (n) n.focus({ preventScroll: true }); }, 700);
    }
  });
  root.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'cc_range' || t.id === 'cc_num') {
      setQty(t.value);
      const o = document.getElementById(t.id === 'cc_range' ? 'cc_num' : 'cc_range'); if (o) o.value = Math.min(state.qty[state.svc], +o.max || 9999);
      document.getElementById('cc_result').innerHTML = resultHTML();
    }
    else if (t.dataset.opt) { state.opts[t.dataset.opt] = t.checked; render(); }
  });
  new MutationObserver(() => { render(); relocalizeMap(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('load', render);
  render();
})();
