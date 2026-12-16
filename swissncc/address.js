/* ==========================================================================
   Swiss NCC — Autocomplete indirizzi (Photon / OpenStreetMap, senza chiavi)
   Attacca un menù a tendina cliccabile a ogni input con attributo data-addr.
   ========================================================================== */
(function () {
  'use strict';
  if (window._snccAddr) return; window._snccAddr = true;

  var GEO = 'https://photon.komoot.io/api/';
  var BIAS = { lat: 47.37, lon: 8.54 };   // priorità zona Zurigo/CH
  // Photon supporta solo de/en/fr: per le altre lingue (it, es, ru) si usa 'default'
  var OKLANG = { de: 1, en: 1, fr: 1 };

  /* Luoghi chiave (aeroporti/stazioni): match istantaneo anche su codici IATA,
     che OpenStreetMap non gestisce come Google Maps. Appaiono in cima. */
  var PLACES = [
    { k: 'zrh|zurigo aeroporto|aeroporto di zurigo|flughafen zurich|flughafen zürich|zurich airport|kloten', plane: 1, main: 'Aeroporto di Zurigo (ZRH)', sub: '8058 Zürich-Flughafen' },
    { k: 'gva|ginevra aeroporto|aeroporto di ginevra|geneva airport|geneve aeroport|genève aéroport|cointrin', plane: 1, main: 'Aeroporto di Ginevra (GVA)', sub: '1215 Genève' },
    { k: 'bsl|mlh|euroairport|basilea aeroporto|aeroporto di basilea|basel airport|basel mulhouse', plane: 1, main: 'EuroAirport Basilea (BSL)', sub: 'Basel-Mulhouse-Freiburg' },
    { k: 'mxp|malpensa|milano malpensa', plane: 1, main: 'Aeroporto di Milano Malpensa (MXP)', sub: '21010 Ferno (VA), Italia' },
    { k: 'lin|linate|milano linate', plane: 1, main: 'Aeroporto di Milano Linate (LIN)', sub: '20054 Segrate (MI), Italia' },
    { k: 'bgy|orio al serio|bergamo aeroporto|milano bergamo', plane: 1, main: 'Aeroporto di Milano Bergamo (BGY)', sub: '24050 Orio al Serio (BG), Italia' },
    { k: 'zurigo hb|zurich hb|zürich hb|hauptbahnhof|stazione centrale zurigo|zurich hauptbahnhof', plane: 0, main: 'Zürich HB (stazione centrale)', sub: '8001 Zürich' }
  ];
  function localMatches(q) {
    q = q.toLowerCase().trim();
    if (q.length < 2) return [];
    var out = [];
    PLACES.forEach(function (p) {
      var hit = p.k.split('|').some(function (a) { return a.indexOf(q) === 0 || (q.length >= 4 && a.indexOf(q) > -1); });
      if (hit) out.push({ main: p.main, sub: p.sub, plane: p.plane, val: p.main + ', ' + p.sub });
    });
    return out.slice(0, 3);
  }

  /* stile del dropdown (iniettato, così funziona su ogni pagina anche senza styles.css) */
  var st = document.createElement('style');
  st.textContent =
    '.addr-pop{position:fixed;z-index:99999;background:#fff;border:1px solid #e2ddd2;border-radius:12px;' +
    'box-shadow:0 12px 30px rgba(0,0,0,.16);overflow:hidden;font-family:inherit;display:none}' +
    '.addr-pop.open{display:block}' +
    '.addr-item{display:flex;align-items:flex-start;gap:10px;padding:11px 14px;cursor:pointer;font-size:.9rem;color:#141414;border-bottom:1px solid #f1eee7;line-height:1.3}' +
    '.addr-item:last-child{border-bottom:0}' +
    '.addr-item:hover,.addr-item.hi{background:#f6f4ef}' +
    '.addr-item .a-pin{flex:0 0 auto;margin-top:2px;color:#8a8a8a}' +
    '.addr-item .a-txt{min-width:0}' +
    '.addr-item .a-main{font-weight:600}' +
    '.addr-item .a-sub{color:#8a8a8a;font-size:.82rem}' +
    '.addr-foot{padding:6px 12px;font-size:.66rem;color:#b3ab99;text-align:right}';
  document.head.appendChild(st);

  var pop = document.createElement('div');
  pop.className = 'addr-pop';
  document.body.appendChild(pop);

  var activeInput = null, timer = null, items = [], hi = -1;

  function curLang() {
    var l = 'it';
    try { if (window.SwissI18n && window.SwissI18n.lang) l = window.SwissI18n.lang(); } catch (e) {}
    return OKLANG[l] ? l : 'default';
  }

  function fmt(p) {
    var main = p.name || p.street || '';
    if (p.street && p.housenumber && (main === p.street || !p.name)) main = p.street + ' ' + p.housenumber;
    var city = p.city || p.town || p.village || p.county || '';
    var sub = [p.postcode, city].filter(Boolean).join(' ');
    if (p.countrycode && p.countrycode !== 'CH' && p.country) sub += (sub ? ', ' : '') + p.country;
    return { main: main || sub, sub: main ? sub : '' };
  }

  function position() {
    if (!activeInput) return;
    var r = activeInput.getBoundingClientRect();
    pop.style.left = r.left + 'px';
    pop.style.top = (r.bottom + 4) + 'px';
    pop.style.width = Math.max(220, r.width) + 'px';
  }

  function close() { pop.classList.remove('open'); hi = -1; items = []; }

  function choose(i) {
    var p = items[i]; if (!p || !activeInput) return;
    activeInput.value = p.val;
    activeInput.dataset.acSkip = '1';
    activeInput.dispatchEvent(new Event('input', { bubbles: true }));
    activeInput.dispatchEvent(new Event('change', { bubbles: true }));
    close();
  }

  function photonToItem(ft) {
    var f = fmt(ft.properties);
    return { main: f.main, sub: f.sub, plane: 0, val: f.sub ? (f.main + ', ' + f.sub) : f.main };
  }

  function render() {
    if (!items.length) { close(); return; }
    var PIN = '<svg class="a-pin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';
    var PLANE = '<svg class="a-pin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 4.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>';
    pop.innerHTML = items.map(function (p, i) {
      return '<div class="addr-item" data-i="' + i + '">' + (p.plane ? PLANE : PIN) + '<span class="a-txt"><span class="a-main">' + esc(p.main) + '</span>' +
        (p.sub ? '<br><span class="a-sub">' + esc(p.sub) + '</span>' : '') + '</span></div>';
    }).join('') + '<div class="addr-foot">© OpenStreetMap</div>';
    position();
    pop.classList.add('open');
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function search(input) {
    var q = input.value.trim();
    var local = localMatches(q);
    if (q.length < 3) {
      items = local; hi = -1;
      if (local.length) render(); else close();
      return;
    }
    // i luoghi chiave appaiono subito, i risultati OSM si aggiungono sotto
    items = local; hi = -1;
    if (local.length) render();
    var url = GEO + '?q=' + encodeURIComponent(q) + '&limit=6&lang=' + curLang() +
      '&lat=' + BIAS.lat + '&lon=' + BIAS.lon + '&location_bias_scale=0.9&zoom=12';
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || activeInput !== input || input.value.trim() !== q) return;
      var seen = {};
      local.forEach(function (p) { seen[p.val.toLowerCase()] = 1; });
      var osm = (j.features || []).map(photonToItem).filter(function (p) {
        var k = p.val.toLowerCase();
        if (seen[k]) return false; seen[k] = 1; return true;
      });
      items = local.concat(osm).slice(0, 7);
      hi = -1; render();
    }).catch(function () { if (!local.length) close(); });
  }

  function onInput(e) {
    var i = e.target;
    if (i.dataset.acSkip) { delete i.dataset.acSkip; return; }   // valore impostato da noi: non riaprire
    activeInput = i;
    clearTimeout(timer);
    if (i.value.trim().length < 2) { close(); return; }
    timer = setTimeout(function () { search(i); }, 280);
  }

  function onKey(e) {
    if (!pop.classList.contains('open')) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(items.length - 1, hi + 1); paintHi(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); hi = Math.max(0, hi - 1); paintHi(); }
    else if (e.key === 'Enter') { if (hi >= 0) { e.preventDefault(); choose(hi); } }
    else if (e.key === 'Escape') { close(); }
  }
  function paintHi() {
    [].forEach.call(pop.querySelectorAll('.addr-item'), function (el) {
      el.classList.toggle('hi', +el.dataset.i === hi);
    });
  }

  /* selezione: mousedown per battere il blur */
  pop.addEventListener('mousedown', function (e) {
    var it = e.target.closest('.addr-item');
    if (it) { e.preventDefault(); choose(+it.dataset.i); }
  });

  function attach(input) {
    if (input._acDone) return; input._acDone = true;
    input.setAttribute('autocomplete', 'off');
    input.addEventListener('input', onInput);
    input.addEventListener('keydown', onKey);
    input.addEventListener('focus', function () { activeInput = input; });
    input.addEventListener('blur', function () { setTimeout(close, 150); });
  }

  function scan() { [].forEach.call(document.querySelectorAll('[data-addr]'), attach); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();

  document.addEventListener('click', function (e) { if (!e.target.closest('[data-addr]') && !e.target.closest('.addr-pop')) close(); });
  window.addEventListener('scroll', function () { if (pop.classList.contains('open')) position(); }, true);
  window.addEventListener('resize', function () { if (pop.classList.contains('open')) position(); });
})();
