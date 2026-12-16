/* ==========================================================================
   Swiss NCC — script condiviso
   ========================================================================== */
(function () {
  'use strict';

  /* --- Menu mobile --- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('show');
      burger.classList.toggle('open');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('show');
        burger.classList.remove('open');
      });
    });
  }

  /* --- Reveal on scroll --- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* --- Count-up numeri (timeline + stats) --- */
  (function () {
    var nums = document.querySelectorAll('.tl .yr, .stat .n');
    if (!nums.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var re = /^(\d+)([+%kK'’′]?)$/;        // solo numeri "puri" con suffisso semplice
    var targets = [];
    nums.forEach(function (el) {
      var m = el.textContent.trim().match(re);
      if (!m) return;                                // salta parole e valori tipo "24/7"
      el.setAttribute('data-val', m[1]);
      el.setAttribute('data-suf', m[2] || '');
      targets.push(el);
      if (!reduce) el.textContent = '0' + (m[2] || '');
    });
    if (reduce || !targets.length) return;
    function run(el) {
      var end = +el.getAttribute('data-val'), suf = el.getAttribute('data-suf'), dur = 1400, t0 = null;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);              // easeOutCubic
        el.textContent = Math.round(e * end) + suf;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = end + suf;
      }
      requestAnimationFrame(frame);
    }
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io2.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    targets.forEach(function (el) { io2.observe(el); });
  })();

  /* --- FAQ accordion --- */
  document.querySelectorAll('.qa button').forEach(function (b) {
    b.addEventListener('click', function () {
      var qa = b.parentElement;
      var ans = qa.querySelector('.ans');
      var open = qa.classList.toggle('open');
      ans.style.maxHeight = open ? ans.scrollHeight + 'px' : 0;
    });
  });

  /* --- Durata "A ore": +1 ora alla volta con km inclusi (40 km/ora), menu custom --- */
  var HR_LBL = { it: ['ore', 'km inclusi'], de: ['Stunden', 'km inklusive'], en: ['hours', 'km included'], fr: ['heures', 'km inclus'], es: ['horas', 'km incluidos'], ru: ['ч', 'км включено'] };
  (function () {
    var fld = document.querySelector('.qb-hours-fld');
    if (!fld) return;
    var btn = document.getElementById('qb-hours-btn');
    var list = document.getElementById('qb-hours-list');
    var val = document.getElementById('qb-hours');
    var lbl = document.getElementById('qb-hours-val');
    function L() {
      var l = (window.SwissI18n && window.SwissI18n.lang) ? window.SwissI18n.lang() : 'it';
      return HR_LBL[l] || HR_LBL.it;
    }
    function labelFor(h) { var x = L(); return h + ' ' + x[0] + ' (' + (h * 40) + ' ' + x[1] + ')'; }
    function build() {
      var cur = parseInt(val.value, 10) || 2;
      list.innerHTML = '';
      for (var h = 2; h <= 24; h++) {
        var it = document.createElement('div');
        it.className = 'qh-it' + (h === cur ? ' sel' : '');
        it.dataset.h = h;
        var x = L();
        it.innerHTML = '<span>' + h + ' ' + x[0] + '</span><span class="qh-km">' + (h * 40) + ' ' + x[1] + '</span>';
        list.appendChild(it);
      }
      lbl.textContent = labelFor(cur);
    }
    build();
    btn.addEventListener('click', function () {
      fld.classList.toggle('open');
      var sel = list.querySelector('.qh-it.sel');
      if (fld.classList.contains('open') && sel) sel.scrollIntoView({ block: 'center' });
    });
    list.addEventListener('click', function (e) {
      var it = e.target.closest('.qh-it'); if (!it) return;
      val.value = it.dataset.h;
      build();
      fld.classList.remove('open');
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.qb-hours-fld')) fld.classList.remove('open');
    });
    document.addEventListener('swissncc:langchange', build);
  })();

  /* --- Orari a scatti di 15 minuti (modulo home + wizard) --- */
  ['qb-time', 'qb-rtime', 'f-time'].forEach(function (id) {
    var sel = document.getElementById(id);
    if (!sel || sel.tagName !== 'SELECT') return;
    for (var h = 0; h < 24; h++) {
      ['00', '15', '30', '45'].forEach(function (mm) {
        var v = (h < 10 ? '0' : '') + h + ':' + mm;
        var o = document.createElement('option');
        o.value = v; o.textContent = v;
        sel.appendChild(o);
      });
    }
  });

  /* --- Quick book (home) --- */
  var qbForm = document.getElementById('qbform');
  if (qbForm) {
    var qbMode = 'transfer';
    document.querySelectorAll('.qb-seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.type === 'giornaliera') { location.href = '/tours/'; return; }
        document.querySelectorAll('.qb-seg button').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        qbMode = b.dataset.type;
        document.querySelectorAll('#qbform .only-transfer').forEach(function (e) {
          e.style.display = qbMode === 'transfer' ? '' : 'none';
        });
        document.querySelectorAll('#qbform .only-ore').forEach(function (e) {
          e.style.display = qbMode === 'ore' ? '' : 'none';
        });
        updateRtFields();
      });
    });
    /* /?type=ore apre direttamente la scheda "By the hour" (link dalla pagina Hourly Hire) */
    if (new URLSearchParams(location.search).get('type') === 'ore') {
      var qbOre = document.querySelector('.qb-seg button[data-type="ore"]');
      if (qbOre) qbOre.click();
    }
    var qd = document.getElementById('qb-date');
    if (qd) qd.min = new Date().toISOString().split('T')[0];
    /* sezione ritorno: compare solo con "Andata e ritorno" spuntato */
    var qbrtEl = document.getElementById('qb-rt');
    var qrd = document.getElementById('qb-rdate');
    if (qrd) qrd.min = new Date().toISOString().split('T')[0];
    function updateRtFields() {
      var show = qbMode === 'transfer' && qbrtEl && qbrtEl.checked;
      document.querySelectorAll('#qbform .only-rt').forEach(function (e) { e.style.display = show ? '' : 'none'; });
    }
    if (qbrtEl) qbrtEl.addEventListener('change', updateRtFields);
    /* contatori adulti/bambini/bagagli: riga compatta che si apre (stile daytrip) */
    var QC = { ad: 2, ch: 0, bg: 0 };
    var qcRow = document.getElementById('qb-cnt-row');
    var qcBtn = document.getElementById('qb-pax-btn');
    if (qcBtn) qcBtn.addEventListener('click', function () { qcRow.classList.toggle('open'); });
    function qcSum() {
      var sp = document.getElementById('qc-sum-pax'), sb = document.getElementById('qc-sum-bg');
      if (sp) sp.textContent = QC.ad + QC.ch;
      /* 1 set di bagagli a testa incluso + set extra */
      if (sb) sb.textContent = QC.ad + QC.ch + QC.bg;
    }
    qbForm.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-qc]'); if (!b) return;
      var t = b.dataset.qc, d = +b.dataset.d;
      var min = t === 'ad' ? 1 : 0, max = t === 'ad' ? 16 : (t === 'ch' ? 8 : 20);
      QC[t] = Math.min(max, Math.max(min, QC[t] + d));
      document.getElementById('qc-' + t).textContent = QC[t];
      qcSum();
    });
    qbForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var p = new URLSearchParams();
      p.set('mode', qbMode);
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      if (samePlace(v('qb-from'), v('qb-to'))) { alert(wt('Partenza e destinazione non possono essere uguali.')); return; }
      if (v('qb-from')) p.set('from', v('qb-from'));
      if (v('qb-to')) p.set('to', v('qb-to'));
      if (v('qb-date')) p.set('date', v('qb-date'));
      if (v('qb-time')) p.set('time', v('qb-time'));
      p.set('pax', QC.ad + QC.ch);
      if (QC.ch) p.set('children', QC.ch);
      p.set('bags', QC.ad + QC.ch + QC.bg);
      if (qbMode === 'ore' && v('qb-hours')) p.set('hours', v('qb-hours'));
      var qbrt = document.getElementById('qb-rt');
      if (qbMode === 'transfer' && qbrt && qbrt.checked) {
        p.set('rt', '1');
        if (v('qb-rdate')) p.set('rdate', v('qb-rdate'));
        if (v('qb-rtime')) p.set('rtime', v('qb-rtime'));
      }
      location.href = '/prenota?' + p.toString();
    });
  }

  /* --- Day trip (pagina gite di un giorno) --- */
  var dtForm = document.getElementById('dtform');
  if (dtForm) {
    var dtRes = document.getElementById('dt-results');
    var dtFrom = document.getElementById('dt-from');
    var dtLang = function () { return (window.SwissI18n && window.SwissI18n.lang) ? window.SwissI18n.lang() : 'it'; };
    var DT_LOC = { de: 'de-CH', en: 'en-GB', fr: 'fr-CH', it: 'it-CH', es: 'es-ES', ru: 'ru-RU' };
    var loc = function () { return DT_LOC[dtLang()] || 'it-CH'; };

    /* stato */
    var dtToday = new Date(); dtToday.setHours(0, 0, 0, 0);
    var dtSel = null;                                                   // data selezionata
    var dtView = new Date(dtToday.getFullYear(), dtToday.getMonth(), 1); // mese visualizzato
    var dtCounts = { ad: 2, ch: 0, bg: 0 };

    var calPop = document.getElementById('dt-cal-pop');
    var paxPop = document.getElementById('dt-pax-pop');
    var timeSel = document.getElementById('dt-time');
    var retSel = document.getElementById('dt-ret');

    /* orari 06:00–22:00 ogni 30 min */
    function fillTimes(sel, def) {
      for (var h = 6; h <= 22; h++) {
        ['00', '30'].forEach(function (mm) {
          if (h === 22 && mm === '30') return;
          var v = (h < 10 ? '0' : '') + h + ':' + mm;
          var o = document.createElement('option');
          o.value = v; o.textContent = v;
          if (v === def) o.selected = true;
          sel.appendChild(o);
        });
      }
    }
    fillTimes(timeSel, '09:00');
    fillTimes(retSel, '18:00');

    function dtPad(n) { return (n < 10 ? '0' : '') + n; }
    function dtIso(d) { return d.getFullYear() + '-' + dtPad(d.getMonth() + 1) + '-' + dtPad(d.getDate()); }

    function dtFmt() {
      if (!dtSel) return; // lascia il placeholder "Data e ora" (tradotto da i18n)
      document.getElementById('dt-date-val').textContent =
        dtSel.toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + timeSel.value;
    }

    /* calendario */
    function renderCal() {
      document.getElementById('cal-title').textContent =
        dtView.toLocaleDateString(loc(), { month: 'long', year: 'numeric' });
      var dows = document.getElementById('cal-dows'); dows.innerHTML = '';
      for (var i = 0; i < 7; i++) {                       // 2026-06-01 è un lunedì
        var s = document.createElement('span');
        s.className = 'cal-dow';
        s.textContent = new Date(2026, 5, 1 + i).toLocaleDateString(loc(), { weekday: 'short' }).replace('.', '').slice(0, 2);
        dows.appendChild(s);
      }
      var days = document.getElementById('cal-days'); days.innerHTML = '';
      var startDow = (new Date(dtView.getFullYear(), dtView.getMonth(), 1).getDay() + 6) % 7;
      for (var b = 0; b < startDow; b++) days.appendChild(document.createElement('span'));
      var dim = new Date(dtView.getFullYear(), dtView.getMonth() + 1, 0).getDate();
      for (var dd = 1; dd <= dim; dd++) {
        var cur = new Date(dtView.getFullYear(), dtView.getMonth(), dd);
        var btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'cal-day'; btn.textContent = dd;
        if (cur < dtToday) btn.disabled = true;
        if (dtSel && cur.getTime() === dtSel.getTime()) btn.classList.add('sel');
        btn.addEventListener('click', (function (c) {
          return function () { dtSel = c; renderCal(); dtFmt(); dtUpdate(); };
        })(cur));
        days.appendChild(btn);
      }
    }
    document.getElementById('cal-prev').addEventListener('click', function () { dtView.setMonth(dtView.getMonth() - 1); renderCal(); });
    document.getElementById('cal-next').addEventListener('click', function () { dtView.setMonth(dtView.getMonth() + 1); renderCal(); });
    renderCal();

    /* apertura/chiusura popover */
    document.getElementById('dt-date-btn').addEventListener('click', function (e) {
      e.stopPropagation(); paxPop.classList.remove('open'); calPop.classList.toggle('open');
    });
    document.getElementById('dt-pax-btn').addEventListener('click', function (e) {
      e.stopPropagation(); calPop.classList.remove('open'); paxPop.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.dts-pop')) { calPop.classList.remove('open'); paxPop.classList.remove('open'); }
    });

    /* contatori passeggeri/bagagli */
    document.querySelectorAll('#dt-pax-pop .cnt button').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.dataset.t, d = +b.dataset.d;
        var min = t === 'ad' ? 1 : 0, max = t === 'ad' ? 16 : (t === 'ch' ? 8 : 6);
        dtCounts[t] = Math.min(max, Math.max(min, dtCounts[t] + d));
        document.getElementById('cnt-' + t).textContent = dtCounts[t];
        document.getElementById('dt-pax-val').textContent = dtCounts.ad + dtCounts.ch;
        dtUpdate();
      });
    });

    var dtUpdate = function () {
      var from = dtFrom.value.trim() || 'Zurigo';
      var dtPick = document.getElementById('dt-pickup');
      if (dtPick && dtPick.value.trim()) from += ' – ' + dtPick.value.trim();
      document.querySelectorAll('.dt-card').forEach(function (a) {
        var u = '/prenota?mode=giornaliera&from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(a.dataset.to);
        if (dtSel) u += '&date=' + dtIso(dtSel);
        u += '&time=' + encodeURIComponent(timeSel.value);
        u += '&pax=' + (dtCounts.ad + dtCounts.ch);
        if (retSel.value) u += '&ret=' + encodeURIComponent(retSel.value);
        if (dtCounts.ch) u += '&children=' + dtCounts.ch;
        if (dtCounts.bg) u += '&bags=' + dtCounts.bg;
        a.href = u;
      });
    };
    timeSel.addEventListener('change', function () { dtFmt(); dtUpdate(); });
    retSel.addEventListener('change', dtUpdate);

    dtFrom.addEventListener('input', function () {
      if (dtFrom.value.trim().length >= 2) { dtUpdate(); dtRes.classList.add('show'); }
    });
    var dtPickEl = document.getElementById('dt-pickup');
    if (dtPickEl) dtPickEl.addEventListener('input', dtUpdate);
    dtForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      dtUpdate();
      dtRes.classList.add('show');
      calPop.classList.remove('open'); paxPop.classList.remove('open');
      dtRes.scrollIntoView({ behavior: 'smooth' });
    });

    /* ri-localizza calendario e data quando cambia lingua */
    document.addEventListener('swissncc:langchange', function () { renderCal(); dtFmt(); });
  }

  /* --- Config sito (flotta + prezzi, gestita da admin.html) --- */
  (function () {
    var fleetGroups = document.querySelectorAll('.fleet-flex');
    var dtCards = document.querySelectorAll('.dt-card');
    var tourPrices = document.querySelectorAll('.tour-price');
    var hourRates = document.querySelectorAll('.hr-rate');
    if (!fleetGroups.length && !dtCards.length && !tourPrices.length && !hourRates.length) return;
    var cfg = null;
    function ct(s) { return (window.SwissI18n && window.SwissI18n.t) ? window.SwissI18n.t(s) : s; }
    function chf(n) { return 'CHF ' + Math.round(n); }
    function priceHtml(price, discount, cls) {
      if (!price) return '';
      var d = discount > 0 ? Math.round(price * (1 - discount / 100)) : 0;
      if (d) return '<div class="' + cls + '"><s>' + ct('da') + ' ' + chf(price) + '</s><b class="off">' + ct('da') + ' ' + chf(d) + '</b></div>';
      return '<div class="' + cls + '"><b>' + ct('da') + ' ' + chf(price) + '</b></div>';
    }
    var SVG_PAX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/></svg>';
    var SVG_BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2"/></svg>';
    /* traduce "N passeggeri/bagagli" anche per numeri senza chiave dedicata (veicoli custom) */
    function metaT(s) {
      var tr = ct(s);
      if (tr !== s) return tr;
      var m = s.match(/^(\d+)\s+(passeggeri|bagagli)$/);
      if (m) return m[1] + ' ' + ct(m[2]);
      return s;
    }
    function renderFleet() {
      if (!cfg || !cfg.fleet || !fleetGroups.length) return;
      var cats = document.querySelectorAll('.fleet-cat');
      var CAT_LBL = { standard: 'Standard', business: 'Business', first: 'First Class', van: 'Van' };
      /* gruppi visivi: il titolo "First Class" non esiste più — la Classe S sta sotto "Business" */
      [['standard'], ['business', 'first'], ['van']].forEach(function (gcats, i) {
        var grp = fleetGroups[i]; if (!grp) return;
        var vehs = cfg.fleet.filter(function (v) { return v.active && gcats.indexOf(v.cat) > -1; });
        if (cats[i]) cats[i].style.display = vehs.length ? '' : 'none';
        grp.style.display = vehs.length ? '' : 'none';
        grp.innerHTML = vehs.map(function (v) {
          return '<div class="veh reveal in"><div class="veh-img"><img src="' + (/^(\/|https?:)/.test(v.img) ? v.img : '/' + v.img) + '" alt="' + v.alt + '"></div>' +
            '<div class="veh-b"><span class="veh-cat' + (v.cat === 'first' ? ' first' : '') + '">' + ct(CAT_LBL[v.cat] || 'Standard') + '</span>' +
            '<h3 translate="no">' + ct(v.name) + '</h3><p class="veh-or" translate="no">' + (v.model ? v.model + ' ' : '') + '<span translate="yes">' + ct('o simili') + '</span></p>' +
            '<div class="veh-meta"><span>' + SVG_PAX + metaT(v.pax) + '</span><span>' + SVG_BAG + metaT(v.bags) + '</span></div>' +
            priceHtml(v.price, v.discount, 'veh-price') + '</div></div>';
        }).join('');
      });
    }
    /* tour: data-to = nome della gita in site-config (es. "Lucerna"), data-from = città di partenza */
    function findTrip(to, from) {
      var d = null;
      (cfg.daytrips || []).forEach(function (x) {
        if (x.to === to && (!x.from || !from || x.from === from)) d = x;
      });
      return d;
    }
    /* prezzi dei tour per categoria: "small" = 1–3 persone (price), "large" = 4–7 persone (price47) */
    function renderTourPrices() {
      if (!cfg || !tourPrices.length) return;
      tourPrices.forEach(function (el) {
        var d = findTrip(el.dataset.to, el.dataset.from);
        var base = d ? (el.dataset.cat === 'large' ? d.price47 : d.price) : null;
        var disc = d && d.discount > 0 ? d.discount : 0;
        var out = el.querySelector('.tp-val'), btn = el.querySelector('.tp-btn');
        if (!out) return;
        if (btn) btn.textContent = base ? 'Book & pay' : 'Request a quote';
        if (!base) { out.innerHTML = 'On request'; el.classList.add('tp-req'); return; }
        el.classList.remove('tp-req');
        var fin = disc ? Math.round(base * (1 - disc / 100)) : base;
        out.innerHTML = (disc ? '<s>' + chf(base) + '</s> ' : '') + chf(fin);
      });
    }
    /* tariffe orarie per veicolo (pagina Hourly Hire) */
    function renderHourRates() {
      var P = cfg && cfg.pricing;
      if (!P || !P.vehicles || !hourRates.length) return;
      hourRates.forEach(function (el) {
        var r = P.vehicles[el.dataset.veh];
        var out = el.querySelector('.hr-val');
        if (!out) return;
        out.textContent = (r && r.hour > 0) ? chf(r.hour) + ' / hour' : 'On request';
      });
    }
    function renderDtPrices() {
      if (!cfg || !cfg.daytrips || !dtCards.length) return;
      dtCards.forEach(function (a) {
        var d = findTrip(a.dataset.to, a.dataset.from);
        var old = a.querySelector('.dt-price'); if (old) old.remove();
        if (!d || !d.price) return;
        var info = a.querySelector('.dt-info'); if (!info) return;
        var tmp = document.createElement('div');
        tmp.innerHTML = priceHtml(d.price, d.discount, 'dt-price');
        if (tmp.firstChild) info.appendChild(tmp.firstChild);
      });
    }
    fetch('/site-config.json?t=' + Date.now())
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (!j) return; cfg = j; renderFleet(); renderDtPrices(); renderTourPrices(); renderHourRates(); })
      .catch(function () {});
    document.addEventListener('swissncc:langchange', function () { renderFleet(); renderDtPrices(); });
  })();

  /* --- Wizard (prenota) --- */
  var wiz = document.getElementById('wiz-main');
  if (!wiz) return;

  /* i18n dei testi generati via JS (chiave = testo italiano) */
  var WI18N = {
    'Passo %1 di %2': { de: 'Schritt %1 von %2', en: 'Step %1 of %2', fr: 'Étape %1 sur %2', es: 'Paso %1 de %2', ru: 'Шаг %1 из %2' },
    'Transfer': { de: 'Transfer', en: 'Transfer', fr: 'Transfert', es: 'Traslado', ru: 'Трансфер' },
    'Transfer · A/R': { de: 'Transfer · Hin/Rück', en: 'Transfer · Round trip', fr: 'Transfert · A/R', es: 'Traslado · Ida y vuelta', ru: 'Трансфер · Туда-обратно' },
    'A ore (%1h)': { de: 'Stundenweise (%1 Std.)', en: 'Hourly (%1h)', fr: "À l'heure (%1h)", es: 'Por horas (%1h)', ru: 'Почасово (%1 ч)' },
    'Gita di un giorno (%1 gg)': { de: 'Tagesausflug (%1 Tg.)', en: 'Day trip (%1 d)', fr: "Excursion d'un jour (%1 j)", es: 'Excursión de un día (%1 d)', ru: 'Однодневная поездка (%1 дн.)' },
    'giorni': { de: 'Tage', en: 'days', fr: 'jours', es: 'días', ru: 'дней' },
    'Da definire con Swiss NCC': { de: 'Mit Swiss NCC festzulegen', en: 'To be defined with Swiss NCC', fr: 'À définir avec Swiss NCC', es: 'A definir con Swiss NCC', ru: 'Уточнить со Swiss NCC' },
    'Inserisci il luogo di partenza.': { de: 'Bitte geben Sie den Abfahrtsort ein.', en: 'Please enter the pick-up location.', fr: 'Veuillez saisir le lieu de départ.', es: 'Introduce el lugar de salida.', ru: 'Укажите место отправления.' },
    'Inserisci la destinazione.': { de: 'Bitte geben Sie das Ziel ein.', en: 'Please enter the destination.', fr: 'Veuillez saisir la destination.', es: 'Introduce el destino.', ru: 'Укажите пункт назначения.' },
    'Partenza e destinazione non possono essere uguali.': { de: 'Abfahrtsort und Ziel dürfen nicht identisch sein.', en: 'Pick-up and destination cannot be the same.', fr: 'Le lieu de départ et la destination ne peuvent pas être identiques.', es: 'El lugar de salida y el destino no pueden ser iguales.', ru: 'Место отправления и пункт назначения не могут совпадать.' },
    'Inserisci data e ora.': { de: 'Bitte geben Sie Datum und Uhrzeit ein.', en: 'Please enter date and time.', fr: "Veuillez saisir la date et l'heure.", es: 'Introduce la fecha y la hora.', ru: 'Укажите дату и время.' },
    'Seleziona un veicolo.': { de: 'Bitte wählen Sie ein Fahrzeug.', en: 'Please select a vehicle.', fr: 'Veuillez choisir un véhicule.', es: 'Selecciona un vehículo.', ru: 'Выберите автомобиль.' },
    'Seleziona una modalità di pagamento.': { de: 'Bitte wählen Sie eine Zahlungsart.', en: 'Please select a payment method.', fr: 'Veuillez choisir un mode de paiement.', es: 'Selecciona un método de pago.', ru: 'Выберите способ оплаты.' },
    'Inserisci nome e telefono.': { de: 'Bitte geben Sie Name und Telefon ein.', en: 'Please enter name and phone.', fr: 'Veuillez saisir le nom et le téléphone.', es: 'Introduce nombre y teléfono.', ru: 'Укажите имя и телефон.' },
    'Ciao Swiss NCC, vorrei richiedere un preventivo.': { de: 'Hallo Swiss NCC, ich möchte ein Angebot anfragen.', en: 'Hello Swiss NCC, I would like to request a quote.', fr: 'Bonjour Swiss NCC, je souhaite demander un devis.', es: 'Hola Swiss NCC, quisiera solicitar un presupuesto.', ru: 'Здравствуйте, Swiss NCC, я хотел бы запросить расчёт стоимости.' },
    'Tipo': { de: 'Art', en: 'Type', fr: 'Type', es: 'Tipo', ru: 'Тип' },
    'Tratta': { de: 'Strecke', en: 'Route', fr: 'Trajet', es: 'Ruta', ru: 'Маршрут' },
    'Durata': { de: 'Dauer', en: 'Duration', fr: 'Durée', es: 'Duración', ru: 'Длительность' },
    'ore': { de: 'Stunden', en: 'hours', fr: 'heures', es: 'horas', ru: 'часов' },
    'Data e ora': { de: 'Datum und Uhrzeit', en: 'Date and time', fr: 'Date et heure', es: 'Fecha y hora', ru: 'Дата и время' },
    'Passeggeri': { de: 'Fahrgäste', en: 'Passengers', fr: 'Passagers', es: 'Pasajeros', ru: 'Пассажиры' },
    'bambini': { de: 'Kinder', en: 'children', fr: 'enfants', es: 'niños', ru: 'детей' },
    'Bagagli': { de: 'Gepäck', en: 'Luggage', fr: 'Bagages', es: 'Equipaje', ru: 'Багаж' },
    'Veicolo': { de: 'Fahrzeug', en: 'Vehicle', fr: 'Véhicule', es: 'Vehículo', ru: 'Автомобиль' },
    'Da definire': { de: 'Festzulegen', en: 'To be defined', fr: 'À définir', es: 'A definir', ru: 'Уточнить' },
    'Pagamento': { de: 'Zahlung', en: 'Payment', fr: 'Paiement', es: 'Pago', ru: 'Оплата' },
    'Da concordare': { de: 'Nach Vereinbarung', en: 'To be agreed', fr: 'À convenir', es: 'A convenir', ru: 'По договорённости' },
    'Nome': { de: 'Name', en: 'Name', fr: 'Nom', es: 'Nombre', ru: 'Имя' },
    'Telefono': { de: 'Telefon', en: 'Phone', fr: 'Téléphone', es: 'Teléfono', ru: 'Телефон' },
    'Email': { de: 'E-Mail', en: 'Email', fr: 'E-mail', es: 'Correo', ru: 'Эл. почта' },
    'Note': { de: 'Anmerkungen', en: 'Notes', fr: 'Remarques', es: 'Notas', ru: 'Примечания' },
    'Carta o PayPal': { de: 'Karte oder PayPal', en: 'Card or PayPal', fr: 'Carte ou PayPal', es: 'Tarjeta o PayPal', ru: 'Карта или PayPal' },
    'Totale corsa': { de: 'Gesamtpreis', en: 'Total price', fr: 'Prix total', es: 'Precio total', ru: 'Итоговая цена' },
    'Distanza': { de: 'Distanz', en: 'Distance', fr: 'Distance', es: 'Distancia', ru: 'Расстояние' },
    'Procedi al pagamento': { de: 'Weiter zur Zahlung', en: 'Proceed to payment', fr: 'Procéder au paiement', es: 'Continuar al pago', ru: 'Перейти к оплате' },
    'Invia richiesta': { de: 'Anfrage senden', en: 'Send request', fr: 'Envoyer la demande', es: 'Enviar solicitud', ru: 'Отправить запрос' },
    'prezzo fisso, tutto incluso': { de: 'Festpreis, alles inklusive', en: 'fixed price, all inclusive', fr: 'prix fixe, tout compris', es: 'precio fijo, todo incluido', ru: 'фиксированная цена, всё включено' },
    'Apriamo il pagamento sicuro…': { de: 'Sichere Zahlung wird geöffnet…', en: 'Opening secure payment…', fr: 'Ouverture du paiement sécurisé…', es: 'Abriendo el pago seguro…', ru: 'Открываем безопасную оплату…' },
    "Contanti all'autista": { de: 'Bar an den Fahrer', en: 'Cash to the driver', fr: 'Espèces au chauffeur', es: 'Efectivo al conductor', ru: 'Наличные водителю' },
    'Bonifico bancario': { de: 'Banküberweisung', en: 'Bank transfer', fr: 'Virement bancaire', es: 'Transferencia bancaria', ru: 'Банковский перевод' }
  };
  function curLang() { return (window.SwissI18n && window.SwissI18n.lang) ? window.SwissI18n.lang() : 'it'; }
  function wt(it) {
    var l = curLang();
    if (l === 'it') return it;
    var e = WI18N[it];
    return (e && e[l] != null) ? e[l] : it;
  }
  /* percorso in 4 passi come il vecchio sito: 1 modulo in home · 2 veicolo · 3 i tuoi dati · 4 pagamento Stripe.
     Lo step 1 del wizard è nascosto: i dati arrivano dal modulo in home via URL. */
  var FLOW_STEPS = 4;
  function stepLabel(n) { return wt('Passo %1 di %2').replace('%1', n).replace('%2', FLOW_STEPS); }

  var WA_NUM = '41767565725';
  var state = { mode: 'transfer', veh: '', pay: 'Carta o PayPal' };
  var step = 2, TOTAL = 3;
  var steps = wiz.querySelectorAll('.wiz-step');
  var prevB = document.getElementById('wiz-prev');
  var nextB = document.getElementById('wiz-next');
  var subB = document.getElementById('wiz-submit');
  var bar = document.getElementById('wiz-bar');
  var lbl = document.getElementById('wiz-lbl');
  function q(id) { return document.getElementById(id); }

  /* mode toggle */
  /* in modalità "A ore" sono prenotabili solo queste categorie */
  var HOURLY_VEH = { 'Business Sedan': 1, 'Business Van': 1, 'First Class': 1 };
  function applyModeVehicles() {
    var ore = state.mode === 'ore';
    document.querySelectorAll('.pick-card').forEach(function (c) {
      var name = (c.dataset.veh || '').split(' · ')[0];
      var hide = ore && !HOURLY_VEH[name];
      c.style.display = hide ? 'none' : '';
      if (hide && c.classList.contains('sel')) { c.classList.remove('sel'); state.veh = ''; }
    });
  }
  document.querySelectorAll('.wiz-seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.wiz-seg button').forEach(function (x) { x.classList.remove('sel'); });
      b.classList.add('sel');
      state.mode = b.dataset.type;
      /* la destinazione resta sempre visibile: cambia solo l'andata e ritorno */
      document.querySelectorAll('.only-transfer').forEach(function (e) { e.style.display = state.mode === 'transfer' ? '' : 'none'; });
      document.querySelectorAll('.only-ore').forEach(function (e) { e.style.display = state.mode === 'ore' ? '' : 'none'; });
      document.querySelectorAll('.only-giorni').forEach(function (e) { e.style.display = state.mode === 'giornaliera' ? '' : 'none'; });
      applyModeVehicles();
      sync();
    });
  });

  /* vehicle select */
  document.querySelectorAll('.pick-card').forEach(function (c) {
    c.addEventListener('click', function () {
      if (c.classList.contains('off')) return;
      document.querySelectorAll('.pick-card').forEach(function (x) { x.classList.remove('sel'); });
      c.classList.add('sel');
      state.veh = c.dataset.veh;
      sync();
    });
  });

  /* --- contatori adulti/bambini/bagagli: i veicoli troppo piccoli non sono selezionabili --- */
  var PC = { ad: 2, ch: 0, bg: 0 };
  function refreshVehAvail() {
    var need = PC.ad + PC.ch, bags = PC.bg;
    document.querySelectorAll('.pick-card').forEach(function (c) {
      if (!c.dataset.pax) return;                       // "Da definire": sempre selezionabile
      var ok = need <= +c.dataset.pax && bags <= +c.dataset.bags;
      c.classList.toggle('off', !ok);
      if (!ok && c.classList.contains('sel')) { c.classList.remove('sel'); state.veh = ''; }
    });
  }
  function pcSync() {
    ['ad', 'ch', 'bg'].forEach(function (t) { var el = document.getElementById('pc-' + t); if (el) el.textContent = PC[t]; });
    var fp = q('f-pax'); if (fp) fp.value = PC.ad + PC.ch;
    refreshVehAvail();
    sync();
  }
  /* passeggeri scritti a mano al passo 1: aggiornano i contatori (il prezzo dei tour dipende dal numero) */
  if (q('f-pax')) q('f-pax').addEventListener('change', function () {
    var n = Math.max(1, Math.min(16, parseInt(this.value, 10) || 1));
    PC.ch = Math.min(PC.ch, n - 1); PC.ad = n - PC.ch; pcSync();
  });
  var pcWrap = document.getElementById('pk-counters');
  if (pcWrap) {
    pcWrap.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      var t = b.dataset.c, d = +b.dataset.d;
      var min = t === 'ad' ? 1 : 0, max = t === 'ad' ? 16 : (t === 'ch' ? 8 : 20);
      PC[t] = Math.min(max, Math.max(min, PC[t] + d));
      pcSync();
    });
  }

  /* live sync */
  ['f-from', 'f-to', 'f-date', 'f-time', 'f-pax', 'f-hours', 'f-days'].forEach(function (id) {
    var el = q(id); if (el) el.addEventListener('input', sync);
  });
  var rt = q('f-rt'); if (rt) rt.addEventListener('change', sync);

  function sync() {
    q('s-type').textContent = state.mode === 'transfer'
      ? (q('f-rt').checked ? wt('Transfer · A/R') : wt('Transfer'))
      : state.mode === 'ore'
        ? wt('A ore (%1h)').replace('%1', (q('f-hours').value || '—'))
        : wt('Gita di un giorno (%1 gg)').replace('%1', (q('f-days').value || '—'));
    var from = q('f-from').value.trim(), to = q('f-to').value.trim();
    q('s-route').textContent = (from || '—') + (to ? ' → ' + to : '');
    var d = q('f-date').value, t = q('f-time').value;
    q('s-when').textContent = d ? (d.split('-').reverse().join('/') + (t ? ' · ' + t : '')) : '—';
    q('s-pax').textContent = q('f-pax').value || '—';
    q('s-veh').textContent = state.veh ? wt(state.veh) : '—';
    if (lbl) lbl.textContent = stepLabel(step);
    maybeUpdateCardPrices();
  }

  function show(n) {
    steps.forEach(function (s) { s.classList.toggle('act', +s.dataset.step === n); });
    bar.style.width = (n / FLOW_STEPS * 100) + '%';
    lbl.textContent = stepLabel(n);
    prevB.style.display = n > 2 ? '' : 'none';
    nextB.style.display = n < TOTAL ? '' : 'none';
    subB.style.display = n === TOTAL ? '' : 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* stessa localita in partenza e destinazione: il percorso e zero km e il prezzo non si calcola */
  function samePlace(a, b) {
    var n = function (x) { return String(x || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
    return n(a) !== '' && n(a) === n(b);
  }

  nextB.addEventListener('click', function () {
    if (step === 1) {
      if (!q('f-from').value.trim()) { alert(wt('Inserisci il luogo di partenza.')); return; }
      /* partenza e destinazione servono sempre: anche a ore e per le gite */
      if (!q('f-to').value.trim()) { alert(wt('Inserisci la destinazione.')); return; }
      if (samePlace(q('f-from').value, q('f-to').value)) { alert(wt('Partenza e destinazione non possono essere uguali.')); return; }
      if (!q('f-date').value || !q('f-time').value) { alert(wt('Inserisci data e ora.')); return; }
    }
    if (step === 2 && !state.veh) { alert(wt('Seleziona un veicolo.')); return; }
    if (step < TOTAL) { step++; show(step); }
    if (step === TOTAL) showPrice();
  });
  prevB.addEventListener('click', function () { if (step > 2) { step--; show(step); } });

  /* --- Prezzo fisso: tariffe da site-config.pricing + distanza reale (Photon + OSRM) --- */
  var CFG = null, kmCache = {}, curPrice = null, lastKm = null;
  var CFGP = fetch('/site-config.json?t=' + Date.now())
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { CFG = j; return j; })
    .catch(function () { return null; });

  function vehName() { return state.veh ? state.veh.split(' · ')[0] : ''; }
  /* Luoghi chiave: coordinate note (gli aeroporti/stazioni dell'autocomplete non servono geocoding) */
  var GEO_KNOWN = {
    'aeroporto di zurigo': [8.5555, 47.4523], 'zurich airport': [8.5555, 47.4523], 'flughafen zürich': [8.5555, 47.4523], 'zrh': [8.5555, 47.4523],
    'aeroporto di ginevra': [6.1092, 46.2381], 'geneva airport': [6.1092, 46.2381],
    'euroairport basilea': [7.5312, 47.5988], 'basel airport': [7.5312, 47.5988],
    'aeroporto di milano malpensa': [8.7106, 45.6306], 'malpensa': [8.7106, 45.6306],
    'aeroporto di milano linate': [9.2767, 45.4494], 'linate': [9.2767, 45.4494],
    'aeroporto di milano bergamo': [9.7006, 45.6739], 'orio al serio': [9.7006, 45.6739],
    'zürich hb': [8.5402, 47.3779], 'zurigo hb': [8.5402, 47.3779]
  };
  /* Esonimi italiani → nome locale (Photon altrimenti trova località sbagliate, es. "Zurigo" in Italia) */
  var GEO_ALIAS = {
    zurigo: 'Zürich', ginevra: 'Genève', basilea: 'Basel', lucerna: 'Luzern', berna: 'Bern',
    losanna: 'Lausanne', zugo: 'Zug', coira: 'Chur', sciaffusa: 'Schaffhausen', turgovia: 'Thurgau',
    'san gallo': 'St. Gallen', 'san moritz': 'St. Moritz', 'monaco di baviera': 'München', vienna: 'Wien', parigi: 'Paris'
  };
  function geocode(txt) {
    var t = txt.toLowerCase().trim();
    for (var k in GEO_KNOWN) { if (t.indexOf(k) === 0) return Promise.resolve(GEO_KNOWN[k]); }
    var qtxt = txt;
    for (var a in GEO_ALIAS) {
      var re = new RegExp('\\b' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      if (re.test(qtxt)) { qtxt = qtxt.replace(re, GEO_ALIAS[a]); break; }
    }
    return fetch('https://photon.komoot.io/api/?q=' + encodeURIComponent(qtxt) + '&limit=1&lat=47.37&lon=8.54&location_bias_scale=0.9')
      .then(function (r) { return r.json(); })
      .then(function (j) { var f = j.features && j.features[0]; return f ? f.geometry.coordinates : null; });
  }
  function routeKm(a, b) {
    return fetch('https://router.project-osrm.org/route/v1/driving/' + a[0] + ',' + a[1] + ';' + b[0] + ',' + b[1] + '?overview=false')
      .then(function (r) { return r.json(); })
      .then(function (j) { var rt = j.routes && j.routes[0]; return rt ? rt.distance / 1000 : null; });
  }
  function round5(n) { return Math.max(5, Math.round(n / 5) * 5); }

  /* Promise<int|null>: prezzo in CHF, null = non calcolabile (si resta sul preventivo WhatsApp) */
  /* nomi inglesi delle mete/città -> chiavi usate in site-config (gestite dal pannello admin) */
  var TRIP_ALIAS = {
    'Zurich': 'Zurigo', 'Lucerne': 'Lucerna', 'Mount Pilatus': 'Monte Pilatus', 'Mount Rigi': 'Monte Rigi',
    'Mount Titlis': 'Monte Titlis', 'Bern': 'Berna', 'Basel': 'Basilea', 'Rhine Falls': 'Cascate del Reno',
    'Interlaken & Grindelwald': 'Grindelwald', 'Vaduz (Liechtenstein)': 'Vaduz', 'Milan': 'Milano'
  };
  function tripKey(v) { v = (v || '').trim(); return TRIP_ALIAS[v] || v; }
  function computePrice() {
    return CFGP.then(computePriceNow);
  }
  function computePriceNow() {
    var P = CFG && CFG.pricing;
    var rates = P && P.enabled && P.vehicles && P.vehicles[vehName()];
    lastKm = null;
    if (!rates) return Promise.resolve(null);
    if (state.mode === 'ore') {
      if (!(rates.hour > 0)) return Promise.resolve(null); /* tariffa oraria vuota: su richiesta */
      var h = Math.max(2, parseInt(q('f-hours').value, 10) || 2);
      return Promise.resolve(round5(Math.max(rates.min || 0, h * rates.hour)));
    }
    if (state.mode === 'giornaliera') {
      var toV = tripKey(q('f-to').value), fromV = tripKey(q('f-from').value.split(' – ')[0]), dt = null;
      ((CFG && CFG.daytrips) || []).forEach(function (d) {
        if (d.to === toV && (!d.from || d.from === fromV)) dt = d;
      });
      /* due categorie: 1–3 persone = price, 4–7 persone = price47; oltre 7 o prezzo mancante: su richiesta */
      var people = PC.ad + PC.ch;
      var base = !dt ? null : (people > 7 ? null : (people >= 4 ? dt.price47 : dt.price));
      if (base) {
        var pz = dt.discount > 0 ? base * (1 - dt.discount / 100) : base;
        return Promise.resolve(round5(pz));
      }
      return Promise.resolve(null);
    }
    if (!(rates.km > 0)) return Promise.resolve(null); /* CHF/km vuoto: prezzo su richiesta */
    var from = q('f-from').value.trim(), to = q('f-to').value.trim();
    if (!from || !to) return Promise.resolve(null);
    var key = from + '|' + to;
    var kmP = kmCache[key]
      ? Promise.resolve(kmCache[key])
      : Promise.all([geocode(from), geocode(to)]).then(function (cc) {
          if (!cc[0] || !cc[1]) return null;
          return routeKm(cc[0], cc[1]).then(function (km) { if (km) kmCache[key] = km; return km; });
        });
    return kmP.then(function (km) {
      if (!km) return null;
      lastKm = km;
      if (q('f-rt') && q('f-rt').checked) km *= 2;
      return round5(Math.max(rates.min || 0, (P.base || 0) + km * rates.km));
    }).catch(function () { return null; });
  }

  /* --- prezzo per veicolo mostrato sulle card (step 2) --- */
  function updateCardPrices() {
    if (!CFG) { CFGP.then(updateCardPrices); return; }
    var P = CFG.pricing;
    if (!P || !P.enabled) return;
    var cards = document.querySelectorAll('.pick-card[data-pax]');
    function setP(fn) {
      cards.forEach(function (c) {
        var rates = P.vehicles[c.dataset.veh.split(' · ')[0]];
        var el = c.querySelector('.pk-price');
        if (!el) { el = document.createElement('span'); el.className = 'pk-price'; c.appendChild(el); }
        var v = (rates && fn) ? fn(rates) : null;
        el.textContent = v ? 'CHF ' + v : '';
        el.style.display = v ? '' : 'none';
      });
    }
    if (state.mode === 'ore') {
      var h = Math.max(2, parseInt(q('f-hours').value, 10) || 2);
      setP(function (r) { return r.hour > 0 ? round5(Math.max(r.min || 0, h * r.hour)) : null; });
      return;
    }
    if (state.mode === 'giornaliera') { setP(null); return; }
    var from = q('f-from').value.trim(), to = q('f-to').value.trim();
    if (!from || !to) { setP(null); return; }
    var key = from + '|' + to;
    var kmP = kmCache[key]
      ? Promise.resolve(kmCache[key])
      : Promise.all([geocode(from), geocode(to)]).then(function (cc) {
          if (!cc[0] || !cc[1]) return null;
          return routeKm(cc[0], cc[1]).then(function (km) { if (km) kmCache[key] = km; return km; });
        });
    kmP.then(function (km) {
      if (!km) { setP(null); return; }
      var k2 = (q('f-rt') && q('f-rt').checked) ? km * 2 : km;
      setP(function (r) { return r.km > 0 ? round5(Math.max(r.min || 0, (P.base || 0) + k2 * r.km)) : null; });
    }).catch(function () {});
  }
  var lastPriceSig = null;
  function maybeUpdateCardPrices() {
    var sig = [state.mode, q('f-from').value, q('f-to').value,
      (q('f-rt') && q('f-rt').checked) ? 1 : 0, q('f-hours') ? q('f-hours').value : ''].join('|');
    if (sig === lastPriceSig) return;
    lastPriceSig = sig;
    updateCardPrices();
  }

  var payTotal = document.getElementById('pay-total');
  function showPrice() {
    curPrice = null;
    if (!payTotal) return;
    payTotal.style.display = 'none';
    computePrice().then(function (chf) {
      if (step !== TOTAL) return;
      /* senza prezzo il pulsante non porta al pagamento ma alla richiesta su WhatsApp */
      subB.textContent = wt(chf ? 'Procedi al pagamento' : 'Invia richiesta');
      if (!chf) return;
      curPrice = chf;
      var dist = '';
      if (lastKm) {
        var kmTxt = (Math.round(lastKm * 10) / 10).toFixed(1);
        if (curLang() !== 'en') kmTxt = kmTxt.replace('.', ',');
        dist = '<span class="pt-sub">' + wt('Distanza') + ' ' + kmTxt + ' km' + ((q('f-rt') && q('f-rt').checked) ? ' × 2' : '') + '</span>';
      }
      payTotal.innerHTML = '<span class="pt-lbl">' + wt('Totale corsa') +
        '<span class="pt-sub">' + wt('prezzo fisso, tutto incluso') + '</span>' + dist + '</span>' +
        '<span class="pt-amt">CHF ' + chf + '</span>';
      payTotal.style.display = '';
    });
  }

  function buildMsg() {
    var L = [];
    L.push(wt('Ciao Swiss NCC, vorrei richiedere un preventivo.'));
    L.push('');
    L.push(wt('Tipo') + ': ' + q('s-type').textContent);
    L.push(wt('Tratta') + ': ' + q('s-route').textContent);
    if (state.mode === 'ore') L.push(wt('Durata') + ': ' + (q('f-hours').value || '—') + ' ' + wt('ore'));
    if (state.mode === 'giornaliera') L.push(wt('Durata') + ': ' + (q('f-days').value || '—') + ' ' + wt('giorni'));
    L.push(wt('Data e ora') + ': ' + q('s-when').textContent);
    L.push(wt('Passeggeri') + ': ' + (q('f-pax').value || '—') + (PC.ch ? ' (' + PC.ch + ' ' + wt('bambini') + ')' : ''));
    if (PC.bg) L.push(wt('Bagagli') + ': ' + PC.bg);
    L.push(wt('Veicolo') + ': ' + (state.veh ? wt(state.veh) : wt('Da definire')));
    L.push(wt('Pagamento') + ': ' + (state.pay ? wt(state.pay) : wt('Da concordare')));
    L.push('');
    L.push(wt('Nome') + ': ' + (q('f-name').value || '—'));
    L.push(wt('Telefono') + ': ' + (q('f-phone').value || '—'));
    L.push(wt('Email') + ': ' + (q('f-email').value || '—'));
    if (q('f-note').value.trim()) L.push(wt('Note') + ': ' + q('f-note').value.trim());
    return L.join('\n');
  }

  /* notifica email ad Andrei (fire-and-forget) */
  function sendBooking(price, payingOnline) {
    try {
      fetch('/.netlify/functions/booking', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: state.mode, rt: (q('f-rt') && q('f-rt').checked) ? 1 : 0,
          from: q('f-from').value, to: q('f-to').value,
          date: q('f-date').value, time: q('f-time').value,
          hours: q('f-hours') ? q('f-hours').value : '', days: q('f-days') ? q('f-days').value : '',
          pax: q('f-pax').value, children: PC.ch, bags: PC.bg, veh: state.veh, pay: state.pay,
          price: price || '', paying_online: payingOnline ? 1 : 0,
          name: q('f-name').value, phone: q('f-phone').value, email: q('f-email').value, note: q('f-note').value
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function finishWhatsApp() {
    var waUrl = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(buildMsg());
    document.getElementById('wiz-wrap').style.display = 'none';
    q('done').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.open(waUrl, '_blank');
  }

  subB.addEventListener('click', function () {
    if (!q('f-name').value.trim() || !q('f-phone').value.trim()) {
      alert(wt('Inserisci nome e telefono.')); step = 3; show(3); return;
    }
    /* ultimo controllo: col prefill da URL il passo 1 puo essere saltato */
    if (samePlace(q('f-from').value, q('f-to').value)) {
      alert(wt('Partenza e destinazione non possono essere uguali.')); step = 1; show(1); return;
    }
    /* unico metodo: carta, pagamento online immediato via Stripe */
    var payOnline = true;
    if (payOnline) {
      /* si paga subito su Stripe: se il prezzo sta ancora calcolando, lo aspettiamo */
      var lbl = subB.textContent;
      subB.disabled = true;
      subB.textContent = wt('Apriamo il pagamento sicuro…');
      (curPrice ? Promise.resolve(curPrice) : computePrice()).then(function (chf) {
        if (!chf) {
          /* prezzo non calcolabile: si torna al preventivo via WhatsApp */
          subB.disabled = false; subB.textContent = lbl;
          sendBooking(null, false);
          finishWhatsApp();
          return;
        }
        curPrice = chf;
        sendBooking(chf, true);
        var ref = (q('s-route').textContent + ' · ' + q('s-when').textContent + ' · ' + q('f-name').value.trim()).slice(0, 140);
        fetch('/.netlify/functions/checkout', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: chf * 100, reference: ref, method: 'card' })
        }).then(function (r) { return r.json().then(function (j) { return (r.ok && j.url) ? j.url : null; }); })
          .then(function (url) {
            if (url) { try { sessionStorage.setItem('sncc_amt', String(chf)); sessionStorage.setItem('sncc_tx', 'bk-' + Date.now()); } catch (e) {} location.href = url; return; }
            subB.disabled = false; subB.textContent = lbl;
            finishWhatsApp();
          })
          .catch(function () { subB.disabled = false; subB.textContent = lbl; finishWhatsApp(); });
      });
      return;
    }
    sendBooking(curPrice, false);
    finishWhatsApp();
  });

  /* default date = domani, min = oggi */
  (function () {
    var today = new Date().toISOString().split('T')[0];
    q('f-date').min = today;
  })();

  /* prefill da URL */
  (function () {
    var p = new URLSearchParams(location.search);
    if (p.get('mode') === 'ore') { var ob = document.querySelector('.wiz-seg button[data-type="ore"]'); if (ob) ob.click(); }
    if (p.get('mode') === 'giornaliera') { var gb = document.querySelector('.wiz-seg button[data-type="giornaliera"]'); if (gb) gb.click(); }
    if (p.get('from')) q('f-from').value = p.get('from');
    if (p.get('to')) q('f-to').value = p.get('to');
    if (p.get('date')) q('f-date').value = p.get('date');
    if (p.get('time')) q('f-time').value = p.get('time');
    if (p.get('pax')) {
      var _tot = parseInt(p.get('pax'), 10) || 2;
      var _ch = parseInt(p.get('children') || '0', 10) || 0;
      PC.ad = Math.max(1, _tot - _ch); PC.ch = _ch;
    }
    if (p.get('bags')) PC.bg = Math.max(0, parseInt(p.get('bags'), 10) || 0);
    if (p.get('hours') && q('f-hours')) { q('f-hours').value = p.get('hours'); sync(); }
    if (p.get('rt') === '1' && q('f-rt')) { q('f-rt').checked = true; sync(); }
    /* extra: rientro previsto (day trip) o data/ora ritorno (A/R) → note */
    var notes = [];
    if (p.get('ret')) notes.push('Rientro previsto: ' + p.get('ret'));
    if (p.get('rdate')) notes.push('Ritorno: ' + p.get('rdate').split('-').reverse().join('/') + (p.get('rtime') ? ' · ' + p.get('rtime') : ''));
    if (notes.length && q('f-note')) q('f-note').value = notes.join(' · ');
    pcSync();
  })();

  /* ri-traduci i testi dinamici quando cambia la lingua */
  document.addEventListener('swissncc:langchange', function () { sync(); if (step === TOTAL) showPrice(); });

  /* link senza data/ora (pagine tour, tratte, landing): si parte dal passo 1 per chiederle */
  if (!q('f-date').value || !q('f-time').value) step = 1;
  sync();
  show(step);
})();
