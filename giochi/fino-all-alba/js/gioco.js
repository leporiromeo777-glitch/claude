// Interfaccia e ciclo di gioco.
(function (G) {
  const $ = id => document.getElementById(id), A = G.audio;
  const UN = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'De'];
  G.num = n => {
    if (n < 0) return '−' + G.num(-n); if (n < 10 && n % 1 > 0.05) return n.toFixed(1).replace('.', ',');
    if (n < 1e4) return Math.floor(n).toLocaleString('it-IT', { useGrouping: 'always' });
    let i = Math.min(UN.length - 1, Math.floor(Math.log10(n) / 3 + 1e-9)); const v = n / 1000 ** i; if (n >= 1e36) return n.toExponential(2).replace('.', ',').replace('e+', 'e');
    return (Math.floor(v * (v < 10 ? 100 : v < 100 ? 10 : 1)) / (v < 10 ? 100 : v < 100 ? 10 : 1)).toString().replace('.', ',') + ' ' + UN[i];
  };
  const num = G.num, tempo = t => { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h ? `${h} h ${m} min` : m ? `${m} min` : `${t} s`; };
  let s, vista = 'porto', N = null, inPausa = false, scena, scelta = 'l1', ultimoT = 0, resto = 0, chiusa = false;

  // ---- avvio e salvataggio ----
  function carica(d) { s = G.normalizza(d); if (s.sospesa > 0) { G.guadagna(s, Math.floor(s.sospesa)); } delete s.sospesa; s.mare = Math.min(Math.max(1, s.mare | 0), G.ultimoMare(s)); applicaOpzioni(); }
  function salva(forza) { if (!s) return; if (N && !chiusa) s.sospesa = N.luce; else delete s.sospesa; G.disco.scrivi(s, forza); delete s.sospesa; }
  function applicaOpzioni() { A.on = s.opz.suono; A.mus = s.opz.musica; A.regola(); if (scena) { scena.numeri = s.opz.numeri; scena.trema = s.opz.scossa && !matchMedia('(prefers-reduced-motion:reduce)').matches; } }
  function rientro() { // guadagni mentre il gioco era chiuso
    const sec = s.ultimo ? (Date.now() - s.ultimo) / 1000 : 0; if (sec < 60) return;
    const n = G.assenza(s, sec); s.ultimo = Date.now(); if (n < 1) return;
    if (sec < 600 || N || !$('velo').hidden) { avviso('Bentornato', `I pescatori hanno portato ${num(n)} luce.`); return; }
    apri(`<h2>Mentre dormivi</h2><p>Sei stato via ${tempo(sec)}. ${sec > G.oreMax(s) * 3600 ? `I pescatori lavorano al massimo ${G.oreMax(s)} ore, poi vanno a letto anche loro.` : 'I pescatori non hanno smesso un momento.'}</p><div class="grande"><i class="g-luce"></i>+${num(n)}</div>`, [['Grazie, pescatori', chiudi, 1]]);
  }

  // ---- finestre e avvisi ----
  let tornaA = null;
  function apri(html, azioni) {
    if ($('velo').hidden) tornaA = document.activeElement;
    $('foglio').innerHTML = html + '<div class="azioni"></div>'; const z = $('foglio').querySelector('.azioni');
    for (const [t, f, forte] of azioni) { const b = document.createElement('button'); b.textContent = t; b.className = forte ? 'forte' : 'piano'; b.onclick = f; z.append(b); }
    $('velo').hidden = false; $('foglio').scrollTop = 0; $('foglio').focus({ preventScroll: true });
  }
  function chiudi() { $('velo').hidden = true; if (tornaA && tornaA.isConnected) tornaA.focus({ preventScroll: true }); }
  function avviso(t, d) { const e = document.createElement('div'); e.innerHTML = '<b></b><span></span>'; e.firstChild.textContent = t; e.lastChild.textContent = d || ''; $('avvisi').append(e); while ($('avvisi').children.length > 2) $('avvisi').firstChild.remove(); setTimeout(() => e.remove(), 4200); }
  let tAnn; function annuncia(t, d, ms = 2800) { const a = $('annuncio'); a.innerHTML = ''; const b = document.createElement('b'); b.textContent = t; if (t) a.append(b); if (d) a.append(d); a.classList.add('su'); clearTimeout(tAnn); tAnn = setTimeout(() => a.classList.remove('su'), ms); }
  function traguardi() { for (const t of G.controllaTraguardi(s)) { avviso('Traguardo: ' + t.nome, t.testo + '. +2% luce.'); A.oro(); } }

  // ---- viste ----
  function vai(v) {
    vista = v; for (const x of ['porto', 'cielo', 'fondale', 'diario']) $('v-' + x).hidden = x !== v;
    for (const b of $('nav').children) b.toggleAttribute('aria-current', b.dataset.v === v);
    if (v === 'cielo') { s._cielo = 1; misuraCielo(); } dipingi();
  }
  function dipingi() { testata(); if (vista === 'porto') dPorto(); if (vista === 'cielo') dCielo(); if (vista === 'fondale') dFondale(); if (vista === 'diario') dDiario(); }
  const puoComprare = () => G.STELLE.some(t => (s.stelle[t.id] || 0) < t.max && G.visibile(s, t.id) && G.costoStella(s, t.id) <= s.luce);
  let vecchia = '';
  function testata() {
    $('h-luce').textContent = num(s.luce); const p = G.pesca(s); $('h-sec').textContent = p > 0 ? `+${num(p * 60)} al minuto` : '';
    $('h-perle-box').hidden = !s.perleTot; $('h-perle').textContent = num(s.perle);
    const nav = $('nav').children; nav[2].hidden = !s.perleTot;
    nav[1].classList.toggle('nuovo', vista !== 'cielo' && puoComprare()); nav[0].classList.toggle('nuovo', vista !== 'porto' && G.liberi(s) > 0);
    nav[2].classList.toggle('nuovo', vista !== 'fondale' && G.PERLE.some(q => (s.fondo[q.id] || 0) < q.max && G.costoPerla(s, q.id) <= s.perle));
  }
  const FRASI = ['Il sole non sorge da un anno. Tu hai un faro.', 'Il faro regge. Anche tu.', 'In paese qualcuno ha rimesso una sedia fuori dalla porta.', 'Il mare sembra meno profondo, stanotte.', 'Le pagine del vecchio guardiano parlano di questo tratto.', 'Al paese dicono che a est si vede qualcosa.', 'Lo specchio della lampada riflette un volto più vecchio.', 'Hanno appeso le lenzuola come fossero vele.', 'La nebbia si è alzata. Sotto non c’è fondo.', 'Resta una sola notte. È quella che tiene ferme tutte le altre.', 'È giorno. Ma oltre l’orizzonte c’è chi non lo sa ancora.'];
  function dPorto() {
    $('p-frase').textContent = FRASI[Math.min(10, s.vinti)];
    const m = G.mare(s.mare), ult = G.ultimoMare(s), vinto = s.mare <= s.vinti;
    $('mari').innerHTML = `<div class="scelta"><button id="m-giu" aria-label="Mare precedente" ${s.mare <= 1 ? 'disabled' : ''}>‹</button><h2>${m.nome}</h2><button id="m-su" aria-label="Mare successivo" ${s.mare >= ult ? 'disabled' : ''}>›</button></div>
      <p>${s.mare <= 10 ? `Mare ${s.mare} di 10. ` : ''}${vinto ? `Hai già sconfitto ${m.boss.replace(/^(La|Il) /, x => x.toLowerCase())}. Puoi tornarci per raccogliere luce.` : `Brucia ${Math.round(m.quota * G.statistiche(s).quota)} ombre in una notte per far emergere ${m.boss.replace(/^(La|Il) /, x => x.toLowerCase())}.`}</p>
      ${s.fondo.auto ? `<button id="ripeti" class="piano largo" aria-pressed="${s.opz.ripeti}">Riaccendi da solo: ${s.opz.ripeti ? 'sì' : 'no'}</button>` : ''}`;
    $('m-giu').onclick = () => { s.mare--; dPorto(); }; $('m-su').onclick = () => { s.mare++; dPorto(); };
    if ($('ripeti')) $('ripeti').onclick = () => { s.opz.ripeti = !s.opz.ripeti; dPorto(); };
    const v = $('villaggio'); v.hidden = !(s.st.navi > 0); if (v.hidden) return;
    const lib = G.liberi(s), c = G.costoCasa(s);
    v.innerHTML = `<div class="testa"><h2>Villaggio</h2><span>${s.naufraghi} su ${G.posti(s)} posti</span></div><p>${lib ? (lib === 1 ? 'Un naufrago aspetta un mestiere.' : `${lib} naufraghi aspettano un mestiere.`) : 'Le navi che salvi portano gente. Dalle un mestiere.'}</p>` +
      Object.entries(G.MESTIERI).map(([k, q]) => `<div class="mest"><div><b>${q.nome}</b><small>${q.testo}</small></div><button data-m="${k}" data-d="-1" aria-label="Togli da ${q.nome}" ${s.lavoro[k] ? '' : 'disabled'}>−</button><span>${s.lavoro[k]}</span><button data-m="${k}" data-d="1" aria-label="Aggiungi a ${q.nome}" ${lib ? '' : 'disabled'}>+</button></div>`).join('') +
      `<button id="casa" class="${s.luce >= c ? 'forte' : 'piano'} largo" ${s.luce >= c ? '' : 'disabled'}>Costruisci una casa: ${num(c)} luce</button><p style="font-size:15px;margin-top:6px">Ogni casa dà 4 posti. Tieni premuto + o − per spostarne tanti.</p>`;
  }
  $('villaggio').addEventListener('pointerdown', e => { const b = e.target.closest('[data-m]'); if (b && !b.disabled) ripeti(() => { const d = +b.dataset.d, n = Math.max(1, Math.ceil(Math.abs(d > 0 ? G.liberi(s) : s.lavoro[b.dataset.m]) / 25)); const q = G.assegna(s, b.dataset.m, d * n); if (q) { A.compra(1); testata(); dPorto(); } return !!q; }); });
  $('villaggio').addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (b && e.detail === 0) { G.assegna(s, b.dataset.m, +b.dataset.d); dPorto(); const q = $('villaggio').querySelector(`[data-m="${b.dataset.m}"][data-d="${b.dataset.d}"]`); if (q) q.focus(); }
    if (e.target.id === 'casa' && G.compraCasa(s)) { A.compra(6); traguardi(); dipingi(); salva(); }
  });
  // esegue f subito e poi di continuo finché si tiene premuto
  let tRip; function ripeti(f) { ferma(); if (!f()) return; let w = 380; const g = () => { if (f()) { w = Math.max(50, w * 0.7); tRip = setTimeout(g, w); } }; tRip = setTimeout(g, w); }
  function ferma() { clearTimeout(tRip); } addEventListener('pointerup', ferma); addEventListener('pointercancel', ferma); addEventListener('blur', ferma);

  // ---- mappa delle stelle ----
  const Z = 1.32, cam = { x: 0, y: 0, k: 0.8, pronto: false }; let gruppo, nodi = {}, fili = {};
  const SIMB = { Lente: 'M0-8 2.4-2.4 8 0 2.4 2.4 0 8-2.4 2.4-8 0-2.4-2.4Z', Timone: 'M-8 4 0-8 8 4 0 1Z', Ampolla: 'M0-8C4-2 6 0 6 3A6 6 0 0 1-6 3C-6 0-4-2 0-8Z', Rete: 'M-7-7H7L0 8Z', Nave: 'M-8 2H8L5 7H-5ZM-1-8V0H-7Z M1-8 7 0H1Z', Campana: 'M-7 5C-4 2-5-7 0-7S4 2 7 5ZM-2 6H2V8H-2Z', Boe: 'M-6 0A6 6 0 0 1 6 0ZM-8 2H8V5H-8Z', Razzi: 'M0-9 4-2V4L7 8H-7L-4 4V-2Z' };
  const righe = t => { if (t.length < 14) return [t]; const p = t.split(' '); let a = ''; while (p.length > 1 && (a + p[0]).length <= t.length / 2 + 1) a += p.shift() + ' '; return a ? [a.trim(), p.join(' ')] : [t]; };
  function creaCielo() {
    const m = $('mappa'); let h = '<g>'; for (const [n, x, y] of [['La Lente', 190, -480], ['Il Timone', 520, -245], ["L'Ampolla", -430, -300], ['La Rete', 130, 445], ['La Nave', 520, 60], ['La Campana', -440, 75], ['Le Boe', 400, 470], ['I Razzi', -440, 350]]) h += `<text class="arco" x="${x * Z}" y="${y * Z}">${n}</text>`;
    for (const t of G.STELLE) if (t.da) { const p = G.STELLA[t.da]; h += `<line class="filo" id="f-${t.id}" x1="${p.x * Z}" y1="${p.y * Z}" x2="${t.x * Z}" y2="${t.y * Z}"/>`; }
    for (const t of G.STELLE) { const r = righe(t.nome); h += `<g class="stella" id="s-${t.id}" data-id="${t.id}" tabindex="0" role="button" transform="translate(${t.x * Z} ${t.y * Z})"><circle class="tocco" r="38"/><circle class="puoi" r="25"/><circle class="d" r="17"/><path class="s" d="${SIMB[t.arco]}"/><circle class="giro" r="21" pathLength="100" stroke-dasharray="0 100"/>${r.map((q, i) => `<text y="${40 + i * 15}">${q}</text>`).join('')}<text class="c" y="${41 + r.length * 15}"></text></g>`; }
    m.innerHTML = h + '</g>'; gruppo = m.firstChild; for (const t of G.STELLE) { nodi[t.id] = $('s-' + t.id); fili[t.id] = $('f-' + t.id); }
    m.addEventListener('keydown', e => { const g = e.target.closest('.stella'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); scegli(g.dataset.id); compra(); } });
    m.addEventListener('focusin', e => { const g = e.target.closest('.stella'); if (g && g.matches(':focus-visible')) scegli(g.dataset.id); });
    m.addEventListener('pointerover', e => { const g = e.target.closest('.stella'); if (g && e.pointerType === 'mouse' && !dita.size) scegli(g.dataset.id); });
  }
  const dita = new Map(); let mosso = 0, d0 = 0;
  function misuraCielo() { if (!cam.pronto) { const r = $('cielo').getBoundingClientRect(); if (r.width < 2) return; cam.k = Math.min(1, Math.max(0.62, Math.min(r.width / 900, r.height / 760))); cam.pronto = true; } muoviCielo(); }
  function muoviCielo() { const r = $('cielo').getBoundingClientRect(); cam.x = Math.max(-760, Math.min(760, cam.x)); cam.y = Math.max(-760, Math.min(690, cam.y)); gruppo.setAttribute('transform', `translate(${r.width / 2 - cam.x * cam.k} ${r.height * (r.width < 640 ? 0.36 : 0.5) - cam.y * cam.k}) scale(${cam.k})`); }
  const ingrandisci = f => { cam.k = Math.min(1.7, Math.max(0.32, cam.k * f)); muoviCielo(); };
  { const c = $('cielo');
    c.addEventListener('pointerdown', e => { dita.set(e.pointerId, [e.clientX, e.clientY]); mosso = dita.size > 1 ? 99 : 0; if (dita.size === 2) { const [a, b] = [...dita.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    addEventListener('pointermove', e => { const p = dita.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; dita.set(e.pointerId, [e.clientX, e.clientY]); mosso += Math.abs(dx) + Math.abs(dy); if (mosso < 7) return; c.classList.add('mosso');
      cam.x -= dx / cam.k / dita.size; cam.y -= dy / cam.k / dita.size; if (dita.size === 2) { const [a, b] = [...dita.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) cam.k = Math.min(1.7, Math.max(0.32, cam.k * d / d0)); d0 = d; } muoviCielo(); });
    const su = e => { if (!dita.delete(e.pointerId)) return; c.classList.remove('mosso'); if (e.type === 'pointerup' && mosso < 7) { const g = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.stella'); if (g) { const id = g.dataset.id, gia = id === scelta; scegli(id); if (gia || e.pointerType === 'mouse') compra(); } } };
    addEventListener('pointerup', su); addEventListener('pointercancel', su);
    c.addEventListener('wheel', e => { e.preventDefault(); ingrandisci(Math.exp(-e.deltaY * 0.0014)); }, { passive: false });
    $('zoom').onclick = e => { if (e.target.dataset.z) ingrandisci(+e.target.dataset.z); }; }
  function scegli(id) { if (!G.visibile(s, id)) return; scelta = id; dCielo(); }
  function compra() {
    const ok = G.compraStella(s, scelta); if (ok) { A.compra(s.stelle[scelta]); traguardi(); testata(); dCielo(); } else A.no(); return ok;
  }
  function dCielo() {
    for (const t of G.STELLE) {
      const g = nodi[t.id], l = s.stelle[t.id] || 0, vis = G.visibile(s, t.id), mx = l >= t.max, c = G.costoStella(s, t.id);
      const cl = `stella${l ? ' su' : ''}${mx ? ' max' : ''}${!vis ? ' lontana' : ''}${vis && !mx && c <= s.luce ? ' ok' : ''}${t.id === scelta ? ' scelta' : ''}`; if (g.getAttribute('class') !== cl) g.setAttribute('class', cl);
      g.setAttribute('tabindex', vis ? 0 : -1); const tx = mx ? 'al massimo' : num(c), e = g.lastChild; if (e.textContent !== tx) e.textContent = tx;
      g.querySelector('.giro').setAttribute('stroke-dasharray', `${l / t.max * 100} 100`); g.setAttribute('aria-label', `${t.nome}, livello ${l} di ${t.max}${mx ? '' : ', costa ' + num(c)}`); if (fili[t.id]) fili[t.id].classList.toggle('su', !!l);
    }
    const t = G.STELLA[scelta], l = s.stelle[scelta] || 0, mx = l >= t.max, c = G.costoStella(s, scelta), ok = !mx && c <= s.luce;
    const h = `<h2>${t.nome}</h2><span class="liv">Livello ${l} di ${t.max}</span>${l ? `<p>${t.testo(l)}</p>` : ''}${mx ? '' : `<p class="poi">${l ? 'Poi: ' : ''}${t.testo(l + 1)}</p>`}<button id="compra" class="${ok ? 'forte' : 'piano'}" ${ok ? '' : 'disabled'}>${mx ? 'Al massimo' : ok ? `Accendi per ${num(c)}` : `Ti mancano ${num(c - s.luce)} luce`}</button>`;
    if (h !== vecchia) { vecchia = h; $('scheda').innerHTML = h; }
  }
  $('scheda').addEventListener('pointerdown', e => { if (e.target.id === 'compra') ripeti(compra); });
  $('scheda').addEventListener('click', e => { if (e.target.id === 'compra' && e.detail === 0) { compra(); $('compra')?.focus(); } });

  // ---- fondale (perle e marea) ----
  function dFondale() {
    const n = G.perleMarea(s), ap = G.mareaAperta(s), y = $('v-fondale').scrollTop;
    $('v-fondale').innerHTML = `<h2>Il fondale</h2><p>Quando l'acqua si ritira, sul fondo restano le perle. Quello che compri qui non si perde mai.</p>
      <div class="foglio marea"><div><strong>${ap ? `La marea ti porterebbe ${n} ${n === 1 ? 'perla' : 'perle'}` : 'La marea è ferma'}</strong><p>${ap ? 'Porta via luce, stelle, case e naufraghi. Restano le perle, i mari raggiunti, il diario e i traguardi. Più luce raccogli prima, più perle trovi.' : 'Supera il Banco delle Meduse, il quarto mare, per poterla chiamare.'}</p></div>${ap ? `<button id="marea" class="${n ? 'forte' : 'piano'}" ${n ? '' : 'disabled'}>Chiama la marea</button>` : ''}</div>
      <div class="perle">${G.PERLE.map(p => { const l = s.fondo[p.id] || 0, c = G.costoPerla(s, p.id), mx = l >= p.max; return `<div class="perla"><div><b>${p.nome}</b> <em>${l}/${p.max}</em><small>${p.testo(mx ? l : l + 1)}</small></div><button data-p="${p.id}" class="${!mx && c <= s.perle ? 'ok' : ''}" ${mx || c > s.perle ? 'disabled' : ''} aria-label="Compra ${p.nome}">${mx ? 'Fatto' : `<i class="g-perla"></i>${c}`}</button></div>`; }).join('')}</div>`;
    $('v-fondale').scrollTop = y;
  }
  $('v-fondale').addEventListener('click', e => {
    const b = e.target.closest('[data-p]'); if (b && G.compraPerla(s, b.dataset.p)) { A.oro(); testata(); dFondale(); salva(true); }
    if (e.target.id === 'marea') { const n = G.perleMarea(s); apri(`<h2>Chiamare la marea?</h2><p>Perdi luce, stelle, case e naufraghi. Le navi continueranno a sentirti e tutti i mari raggiunti restano aperti.</p><div class="grande"><i class="g-perla"></i>+${n}</div>`, [['Sì, chiamala', () => { chiudi(); G.marea(s); A.marea(); traguardi(); salva(true); scelta = 'l1'; vai('fondale'); avviso('La marea è passata', `Hai trovato ${n} perle.`); }, 1], ['Non ancora', chiudi]]); }
  });

  // ---- diario ----
  function dDiario() {
    const y = $('v-diario').scrollTop, tr = Object.keys(s.traguardi).length, o = s.opz;
    const B = (k, t) => `<button data-o="${k}" aria-pressed="${!!o[k]}">${t}: ${o[k] ? 'sì' : 'no'}</button>`;
    $('v-diario').innerHTML = `<h2>Il quaderno</h2><div class="pagine">${G.DIARIO.slice(0, Math.min(11, s.vinti + 1)).map(p => `<p>${p}</p>`).join('')}</div>
      <h2>Ombre incontrate</h2><div class="griglia">${Object.entries(G.OMBRE).map(([k, q]) => s.visti[k] ? `<div><b>${q.nome}</b><small>${q.nota}</small></div>` : '<div class="no"><b>Qualcosa, là sotto</b><small>Non l’hai ancora vista.</small></div>').join('')}</div>
      <h2>Traguardi</h2><p>${tr} su ${G.TRAGUARDI.length}. Ognuno aggiunge il 2% di luce raccolta, per sempre.</p><div class="griglia">${G.TRAGUARDI.map(t => `<div class="${s.traguardi[t.id] ? 'si' : 'no'}"><b>${t.nome}</b><small>${t.testo}</small></div>`).join('')}</div>
      <h2>Numeri</h2><div class="griglia">${[['Tempo di gioco', tempo(s.giocato)], ['Notti', num(s.st.notti)], ['Ombre bruciate', num(s.st.ombre)], ['Navi salvate', num(s.st.navi)], ['Luce raccolta in tutto', num(s.totale)], ['Notte migliore', num(s.migliorNotte)], ['Maree', s.maree], ['Fila più lunga', num(s.st.fila)]].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
      <h2>Opzioni</h2><div class="opz">${B('suono', 'Effetti')}${B('musica', 'Musica')}${B('numeri', 'Numeri dei danni')}${B('scossa', 'Scosse dello schermo')}</div>
      <h2>Salvataggio</h2><p>${G.disco.stato === 'account' ? 'La partita si salva da sola, in questo browser e nel tuo account.' : 'La partita si salva da sola in questo browser.'} Con il codice puoi portarla altrove.</p><div class="opz"><button data-a="copia">Copia il codice</button><button data-a="carica">Carica un codice</button><button data-a="azzera">Ricomincia da zero</button></div><textarea id="codice" aria-label="Codice di salvataggio" placeholder="Incolla qui un codice, poi premi «Carica un codice»" spellcheck="false"></textarea>`;
    $('v-diario').scrollTop = y;
  }
  $('v-diario').addEventListener('click', async e => {
    const k = e.target.dataset.o, a = e.target.dataset.a;
    if (k) { s.opz[k] = !s.opz[k]; applicaOpzioni(); const v = $('codice').value; dDiario(); $('codice').value = v; $('v-diario').querySelector(`[data-o=${k}]`).focus({ preventScroll: true }); salva(); }
    if (a === 'copia') { const c = $('codice'); c.value = G.disco.codice(s); c.select(); try { await navigator.clipboard.writeText(c.value); avviso('Codice copiato', 'Conservalo dove vuoi.'); } catch (x) { avviso('Codice pronto', 'Selezionalo e copialo dal riquadro.'); } }
    if (a === 'carica') { const n = G.disco.daCodice($('codice').value); if (!n) { avviso('Codice non valido', 'Controlla di averlo incollato per intero.'); return; } const nuovo = G.normalizza(n); apri(`<h2>Caricare questa partita?</h2><p>Mare ${G.ultimoMare(nuovo)}, ${tempo(nuovo.giocato)} di gioco. Sostituisce quella attuale.</p>`, [['Carica', () => { const g = s.gen; carica(n); s.gen = Math.max(g, s.gen) + 1; chiudi(); salva(true); vai('porto'); }, 1], ['Annulla', chiudi]]); }
    if (a === 'azzera') apri('<h2>Ricominciare da zero?</h2><p>Si cancella tutto: stelle, perle, mari, diario e traguardi. Non si può annullare.</p>', [['Annulla', chiudi, 1], ['Cancella tutto', () => { const g = s.gen, o = s.opz; carica(null); s.gen = g + 1; s.opz = o; o.ripeti = false; applicaOpzioni(); chiudi(); salva(true); vai('porto'); }]]);
  });

  // ---- la notte ----
  const inp = { ang: null, conc: false, tasti: new Set(), ultimo: 0 }, tocchi = new Map();
  function accendi() {
    A.avvia(); chiudi(); A.accendi(); A.umore = 'notte'; $('terra').hidden = true; $('notte').hidden = false; scena.misura();
    N = new G.Notte(s, s.mare, scena.aspetto()); scena.inizia(N); inPausa = false; chiusa = false; inp.ang = null; inp.conc = false; tocchi.clear(); inp.tasti.clear(); resto = 0; tuto = 0;
    $('concentra').hidden = !(N.S.concentra && matchMedia('(pointer:coarse)').matches); $('concentra').classList.remove('su'); $('fila').textContent = ''; $('annuncio').classList.remove('su');
    if (s.st.notti === 0) annuncia('', matchMedia('(pointer:coarse)').matches ? 'Trascina il dito: il fascio brucia le ombre prima che tocchino il faro.' : 'Muovi il mouse: il fascio brucia le ombre prima che tocchino il faro.', 7000);
    else annuncia(N.m.nome, null, 1800);
  }
  let tuto = 0;
  function eventi() {
    for (const e of N.eventi) {
      scena.evento(e);
      switch (e.k) {
        case 'muore': e.oro ? A.oro() : A.muore(N.fila); break;
        case 'colpo': A.colpo(); break;
        case 'campana': A.campana(); break;
        case 'scoppio': A.scoppio(); break;
        case 'nave': A.nave(); if (s.st.navi < 2) annuncia('Una nave!', 'Tienila nella luce finché arriva al faro.', 4500); break;
        case 'salva': A.salva(); break;
        case 'nuova': if (!N.boss) annuncia(G.OMBRE[e.tipo].nome, G.OMBRE[e.tipo].nota, 4500); break;
        case 'boss': A.boss(); A.umore = 'boss'; annuncia(e.nome, s.vinti === 0 ? 'Brucialo prima che finisca l’olio.' : N.n >= 2 && s.vinti < 2 ? 'Quando si immerge non lo puoi ferire.' : null, 3600); break;
        case 'goccia': annuncia('Ultima goccia', 'La lampada si riaccende.', 1800); break;
        case 'vinto': A.umore = 'alba'; A.alba(); break;
      }
    }
    N.eventi.length = 0;
  }
  let hudT = 0;
  function hud(dt) {
    if ((hudT -= dt) > 0) return; hudT = 0.05; const q = Math.max(0, N.olio / N.olioMax);
    $('b-olio').style.transform = `scaleX(${q})`; $('b-olio').parentNode.classList.toggle('poco', q < 0.2); $('t-olio').textContent = `Olio, ${Math.ceil(Math.max(0, N.olio))} s`;
    const b = N.boss; $('b-buio').parentNode.classList.toggle('boss', !!b); $('b-buio').style.transform = `scaleX(${b ? Math.max(0, b.hp / b.max) : Math.min(1, N.prog / N.quota)})`; $('t-buio').textContent = b ? N.m.boss + (b.imm > 0 ? ' (immerso)' : '') : `Buio, ${Math.min(N.prog, N.quota)} di ${N.quota}`;
    $('n-luce').textContent = num(N.luce); $('fila').textContent = N.fila >= 10 ? `${N.fila} di fila` : '';
  }
  let attesa = 0;
  function finita() {
    chiusa = true; attesa = N.fine === 'alba' ? 2.3 : 1.2; if (N.fine === 'buio') A.fine();
  }
  function riepilogo() {
    const r = N.chiudi(); s.giocato += r.durata; N = null; const premi = G.controllaTraguardi(s); if (premi.length) A.oro(); salva(r.primo); A.umore = r.esito === 'alba' ? 'alba' : 'porto';
    const vinto = r.esito === 'alba', auto = s.opz.ripeti && s.fondo.auto && !r.primo;
    const fin = r.primo && r.n === 10;
    const riga = (a, b) => `<li><span>${a}</span><b>${b}</b></li>`;
    apri(`<h2>${fin ? 'È sorto il sole' : vinto ? 'Un po’ di alba' : 'Olio finito'}</h2><p>${fin ? 'Hai finito il gioco. Il mare continua: oltre l’alba i mari non finiscono più.' : vinto ? `${G.mare(r.n).boss} si è sciolto nella luce.` : r.boss != null ? `A ${G.mare(r.n).boss.replace(/^(La|Il) /, x => x.toLowerCase())} restava il ${Math.ceil(r.boss * 100)}% della vita.` : `Il buio era al ${Math.floor(r.prog * 100)}%. Riempilo per far emergere il mostro.`}</p>
      <div class="grande"><i class="g-luce"></i>+${num(r.luce)}</div>${r.perle ? `<div class="grande"><i class="g-perla"></i>+${r.perle} ${r.perle === 1 ? 'perla' : 'perle'}</div>` : ''}
      <ul>${riga('Ombre bruciate', num(r.uccise))}${r.salvate ? riga('Navi salvate', r.salvate + (r.gente ? ` (+${r.gente} ${r.gente === 1 ? 'naufrago' : 'naufraghi'})` : ', ma i posti nel villaggio sono finiti')) : ''}${r.perso ? riga('Olio perso per i colpi', r.perso.toFixed(1).replace('.', ',') + ' s') : ''}${riga('Durata', tempo(r.durata))}${premi.map(t => riga('Traguardo: ' + t.nome, '+2% luce')).join('')}</ul>${r.primo && r.n <= 10 ? `<p class="pagina">${G.DIARIO[r.n]}</p>` : ''}`,
      [...(fin ? [['Guarda l’alba', () => { chiudi(); terra('porto'); }, 1]] : []), [puoComprare() ? 'Accendi le stelle' : 'Vai alle stelle', () => { chiudi(); terra(r.primo ? 'porto' : 'cielo'); if (r.primo) vai('cielo'); }, !fin], ['Riaccendi il faro', () => accendi()], ...(!fin && (r.primo || G.liberi(s)) ? [['Torna in porto', () => { chiudi(); terra('porto'); }]] : [])]);
    if (auto) { let n = 4; const b = [...$('foglio').querySelectorAll('.azioni button')].find(x => x.textContent.startsWith('Riaccendi')); const g = () => { if (!b.isConnected || $('velo').hidden || N) return; if (n-- <= 0) return accendi(); b.textContent = `Riaccendi (${n + 1})`; setTimeout(g, 1000); }; g(); }
  }
  function terra(v) { $('notte').hidden = true; $('terra').hidden = false; A.umore = 'porto'; vai(v); }
  function pausa() {
    if (!N || chiusa || inPausa) return; inPausa = true; ferma();
    apri(`<h2>Pausa</h2><p>${N.S.concentra ? 'Tieni premuto il mouse, la barra spaziatrice o il tasto Concentra per stringere il fascio.' : 'Il fascio segue il mouse o il dito. Anche le frecce lo fanno girare.'}</p>`, [['Riprendi', riprendi, 1], ['Rientra con il raccolto', () => { chiudi(); inPausa = false; N.fine = 'buio'; finita(); }]]);
  }
  function riprendi() { chiudi(); inPausa = false; }
  { const m = $('mare');
    const punta = e => { const r = m.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; if (Math.hypot(x, y) > 8) { inp.ang = Math.atan2(y, x); inp.ultimo = performance.now(); } };
    m.addEventListener('pointerdown', e => { A.avvia(); tocchi.set(e.pointerId, 1); try { m.setPointerCapture(e.pointerId); } catch (x) {} if (tocchi.size === 1) punta(e); inp.conc = e.pointerType === 'mouse' || tocchi.size > 1; });
    m.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || tocchi.keys().next().value === e.pointerId) punta(e); });
    const su = e => { tocchi.delete(e.pointerId); if (tocchi.size < 2) inp.conc = false; }; m.addEventListener('pointerup', su); m.addEventListener('pointercancel', su); m.addEventListener('contextmenu', e => e.preventDefault());
    const c = $('concentra'); c.addEventListener('pointerdown', e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch (x) {} inp.bott = true; c.classList.add('su'); }); for (const k of ['pointerup', 'pointercancel']) c.addEventListener(k, () => { inp.bott = false; c.classList.remove('su'); }); c.addEventListener('contextmenu', e => e.preventDefault());
    $('pausa').onclick = pausa;
    addEventListener('keydown', e => { if (e.key === 'Escape') { if (inPausa) riprendi(); else if (N) pausa(); return; } if (N && !inPausa && ['ArrowLeft', 'ArrowRight', 'a', 'd', ' '].includes(e.key)) { inp.tasti.add(e.key); e.preventDefault(); } });
    addEventListener('keyup', e => inp.tasti.delete(e.key)); addEventListener('blur', () => { inp.tasti.clear(); inp.conc = false; }); }

  let tSec = 0, tSalva = 0, tPorto = 0;
  function giro(ora) {
    requestAnimationFrame(giro); const dt = Math.min(0.1, (ora - ultimoT) / 1000 || 0); ultimoT = ora;
    if (!s) return;
    if ((tSec += dt) >= 1) { // la pesca continua sempre, anche durante la notte
      const p = G.pesca(s) * tSec; if (p) G.guadagna(s, p); if (!N) s.giocato += tSec; tSec = 0; s.ultimo = Date.now(); if (!N && $('velo').hidden) { traguardi(); testata(); if (vista === 'cielo') dCielo(); if (vista === 'porto' && $('casa') && $('casa').disabled && s.luce >= G.costoCasa(s)) dPorto(); }
    }
    if ((tSalva += dt) > 8) { tSalva = 0; salva(); }
    if (N) {
      if (!inPausa) {
        const K = inp.tasti; if (K.has('ArrowLeft') || K.has('a') || K.has('ArrowRight') || K.has('d')) { inp.ang = N.ang + (K.has('ArrowLeft') || K.has('a') ? -1 : 1) * 0.5; inp.ultimo = ora; }
        const fermo = N.S.auto && !tocchi.size && performance.now() - inp.ultimo > 2500;
        const i = { ang: fermo ? null : inp.ang, conc: inp.conc || inp.bott || K.has(' ') };
        if (!chiusa) { resto += dt; let n = 0; while (resto >= 1 / 60 && n++ < 6) { N.passo(1 / 60, i); resto -= 1 / 60; if (N.fine) break; } if (n >= 6) resto = 0; eventi(); hud(dt); if (N.fine) { hudT = 0; hud(0); finita(); } }
        scena.disegna(dt); if (chiusa && (attesa -= dt) <= 0) riepilogo();
      }
    } else if (!$('notte').hidden) scena.disegna(dt);
    else if (vista === 'porto' && (tPorto -= dt) <= 0) { tPorto = 0.033; G.porto($('porto'), ora / 1000, s); }
  }
  $('nav').onclick = e => { const v = e.target.dataset.v; if (v) { A.avvia(); vai(v); } }; $('accendi').onclick = accendi;
  addEventListener('resize', () => { if (scena && !$('notte').hidden) scena.misura(); if (vista === 'cielo' && gruppo) muoviCielo(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pausa(); salva(true); A.pausa(true); } else { A.pausa(false); if (s) rientro(); } });
  addEventListener('pagehide', () => salva(true));

  function parti(dati) {
    scena = new G.Scena($('mare')); carica(G.disco.meglio(G.disco.leggi(), dati && dati.s)); creaCielo(); vai('porto'); rientro(); requestAnimationFrame(giro);
    G.disco.collega(nube => { if (!nube) { salva(true); return; } if (G.disco.meglio(s, nube) === nube) { if (N) { G.disco.stato = 'locale'; } const usa = () => { if (N) return setTimeout(usa, 2000); if (G.disco.meglio(s, nube) !== nube) return; chiudi(); carica(nube); terra('porto'); rientro(); avviso('Partita ritrovata', 'Ho ripreso quella salvata nel tuo account.'); }; usa(); } });
  }
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => { salva(); return { s: JSON.parse(JSON.stringify(s)) }; });
  if (hot && hot.ready) hot.ready(parti); else parti(hot && hot.data);
  G.prova = { get s() { return s; }, set s(v) { carica(v); vai(vista); }, get N() { return N; }, accendi, vai, inp }; // per i collaudi
})(window.G);
