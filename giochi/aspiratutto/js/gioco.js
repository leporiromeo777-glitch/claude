// Comandi, interfaccia e ciclo di gioco.
(function (G) {
  const $ = i => document.getElementById(i), A = G.audio, num = G.num, tocco = matchMedia('(pointer:coarse)').matches;
  const tempo = t => { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h ? `${h} h ${m} min` : m ? `${m} min` : `${t} s`; };
  let s, W, sc, stato = 'titolo', scheda = 'negozio', ult = 0, resto = 0; const v = { pitch: -0.12, salto: 0, corsa: 0, gira: 0, parla: false };

  // ---- salvataggio ----
  function opzioni() { A.on = s.opz.suono; A.mus = s.opz.musica; A.regola(); $('aspira').hidden = !(tocco && !s.opz.sempre); }
  function carica(d) { s = G.normalizza(d); if (!d && tocco) s.opz.sempre = true; if (s.sospeso > 0) G.guadagna(s, s.sospeso); delete s.sospeso; opzioni(); entra(s.zona); }
  function salva(f) { if (!s) return; if (W) s.sospeso = W.contenuto; G.disco.scrivi(s, f); delete s.sospeso; }
  function entra(n) { if (W) W.esci(); s.zona = n; W = new G.Mondo(s, n); sc.zona(W); v.pitch = -0.12; if (!s.visto['z' + n]) { if (stato === 'gioco') presenta(); } }
  function presenta() { const n = W.zona; s.visto['z' + n] = 1; parla(G.ZONE[n].frase, 7); grossa(G.ZONE[n].nome); }
  function rientro() { const sec = s.ultimo ? (Date.now() - s.ultimo) / 1000 : 0; if (sec < 60) return; const n = G.assenza(s, sec); s.ultimo = Date.now(); if (n < 1) return; if (sec < 600 || !$('velo').hidden) return avviso(`I robottini hanno raccolto ${num(n)} monete`); if (stato === 'gioco') apriQ();
    finestra(`<h2>Bentornato!</h2><p>Sei stato via ${tempo(sec)}. ${sec > G.oreMax(s) * 3600 ? `Dopo ${G.oreMax(s)} ore i robottini hanno finito le pile.` : 'I robottini hanno lavorato tutto il tempo.'}</p><div class="premio"><i class="mon"></i>+${num(n)}</div>`, [['Bravi robottini', chiudi]]); }

  // ---- testi a schermo ----
  let tP; function parla(t, sec = 4.5) { $('fumetto').hidden = false; $('fumetto').lastElementChild.textContent = t; v.parla = true; A.nonna(); clearTimeout(tP); tP = setTimeout(() => { $('fumetto').hidden = true; v.parla = false; }, sec * 1000); }
  function scritta(t, x, y, cl) { const b = $('scritte'); if (b.children.length > 14) b.firstChild.remove(); const e = document.createElement('span'); e.textContent = t; if (cl) e.className = cl; e.style.left = x + 'px'; e.style.top = y + 'px'; b.append(e); setTimeout(() => e.remove(), 950); }
  const grossa = (t, cl = '') => scritta(t, innerWidth / 2, innerHeight * 0.4, 'grossa ' + cl);
  function avviso(t) { const e = document.createElement('div'); e.textContent = t; $('avvisi').append(e); while ($('avvisi').children.length > 2) $('avvisi').firstChild.remove(); setTimeout(() => e.remove(), 3200); }
  function finestra(h, az) { if (document.pointerLockElement) { ignora = true; document.exitPointerLock(); } $('foglio').innerHTML = h + '<div class="azioni"></div>'; az.forEach(([t, f, ch], i) => { const b = document.createElement('button'); b.className = 'tasto' + (ch ? ' chiaro' : ''); b.textContent = t; b.onclick = f; $('foglio').lastChild.append(b); }); $('velo').hidden = false; $('foglio').focus({ preventScroll: true }); }
  function chiudi() { $('velo').hidden = true; }

  // ---- comandi ----
  const K = new Set(); let topo = false, ignora = false, senzaBlocco = false, vy = 0, gx = 0; const dita = new Map(); let leva = null, sguardo = null, bott = false;
  function guarda(dx, dy, k) { W.p.yaw = G.giro(W.p.yaw - dx * k * s.opz.mira); v.pitch = Math.max(-1.1, Math.min(1.1, v.pitch - dy * k * s.opz.mira * (s.opz.inverti ? -1 : 1))); gx += dx * k; }
  const cv = $('mondo'); const inGioco = () => stato === 'gioco' && $('velo').hidden;
  function blocca() { if (tipo !== 'mouse' || senzaBlocco || document.pointerLockElement) return; try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(nonBlocca); } catch (e) { senzaBlocco = true; } } let falliti = 0, tipo = tocco ? 'touch' : 'mouse';
  addEventListener('pointerdown', e => { tipo = e.pointerType; if (tipo !== 'mouse' && s && !s.opz.sempre) $('aspira').hidden = false; }, true);
  const nonBlocca = () => { if (++falliti === 3) { senzaBlocco = true; avviso('Tieni premuto e trascina per guardarti intorno'); } };
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) { falliti = 0; return; } topo = false; if (ignora) { ignora = false; return; } if (inGioco()) apriQ(); });
  document.addEventListener('mousemove', e => { if (inGioco() && document.pointerLockElement && Math.abs(e.movementX) < 400) guarda(e.movementX, e.movementY, 0.0023); });
  cv.addEventListener('pointerdown', e => {
    A.avvia(); if (!inGioco()) return; if (e.pointerType === 'mouse') { topo = true; if (!document.pointerLockElement) { blocca(); sguardo = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} } return; }
    if (e.clientX < innerWidth * 0.45 && !leva) { leva = { id: e.pointerId, x: e.clientX, y: e.clientY, a: 0, d: 0 }; const l = $('leva'); l.hidden = false; l.style.left = e.clientX + 'px'; l.style.top = e.clientY + 'px'; l.firstChild.style.transform = ''; } else if (!sguardo) sguardo = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  addEventListener('pointermove', e => {
    if (leva && e.pointerId === leva.id) { let dx = e.clientX - leva.x, dy = e.clientY - leva.y; const q = Math.hypot(dx, dy), m = Math.min(1, q / 48); if (q > 48) { dx *= 48 / q; dy *= 48 / q; } leva.d = q ? dx / 48 : 0; leva.a = q ? -dy / 48 : 0; if (m < 0.12) leva.a = leva.d = 0; $('leva').firstChild.style.transform = `translate(${dx}px,${dy}px)`; }
    else if (sguardo && e.pointerId === sguardo.id && !document.pointerLockElement && inGioco()) { guarda(e.clientX - sguardo.x, e.clientY - sguardo.y, 0.0052); sguardo.x = e.clientX; sguardo.y = e.clientY; }
  });
  const su = e => { if (leva && e.pointerId === leva.id) { leva = null; $('leva').hidden = true; } if (sguardo && e.pointerId === sguardo.id) sguardo = null; if (e.pointerType === 'mouse') topo = false; }; addEventListener('pointerup', su); addEventListener('pointercancel', su); cv.addEventListener('contextmenu', e => e.preventDefault());
  { const b = $('aspira'); b.addEventListener('pointerdown', e => { bott = true; b.classList.add('su'); try { b.setPointerCapture(e.pointerId); } catch (x) {} }); for (const k of ['pointerup', 'pointercancel']) b.addEventListener(k, () => { bott = false; b.classList.remove('su'); }); }
  const turbo = () => { if (inGioco() && W.turbo()) A.turbo(); }; $('turbo').addEventListener('pointerdown', turbo);
  addEventListener('keydown', e => { if (e.target.tagName === 'TEXTAREA' || e.target.type === 'range') return; const k = e.code; if (stato === 'quaderno' && $('velo').hidden && (k === 'Escape' || k === 'KeyB' || k === 'Tab' && !e.shiftKey && document.activeElement === document.body)) { e.preventDefault(); if (!e.repeat) chiudiQ(); return; } if (!inGioco()) return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(k)) e.preventDefault(); K.add(k); if (e.repeat) return; if (k === 'KeyB' || k === 'Tab' || k === 'Escape') apriQ(); if (k === 'KeyE' || k === 'KeyQ') turbo(); if (k === 'Space' && v.salto <= 0) { vy = 5.2; v.salto = 0.01; A.salto(); } });
  addEventListener('keyup', e => K.delete(e.code)); addEventListener('blur', () => { K.clear(); topo = false; });

  // ---- quaderno ----
  const novita = { negozio: () => G.POT.some(u => G.aperto(s, u.id) && !(u.max && (s.pot[u.id] || 0) >= u.max) && G.costo(s, u.id) <= s.monete), biscotti: () => G.BISCOTTI.some(b => (s.bisc[b.id] || 0) < b.max && G.costoB(s, b.id) <= s.biscotti) };
  function apriQ(q) { if (stato !== 'gioco') return; stato = 'quaderno'; A.umore = 'menu'; A.aspira(false, 0, 0); K.clear(); topo = bott = false; leva = sguardo = null; $('leva').hidden = true; if (document.pointerLockElement) { ignora = true; document.exitPointerLock(); } $('quaderno').hidden = false; mostra(q || scheda); salva(); }
  function chiudiQ() { $('quaderno').hidden = true; stato = 'gioco'; A.umore = W.boss ? 'capo' : 'gioco'; document.activeElement?.blur?.(); W.aggiorna(); blocca(); if (!s.visto['z' + W.zona]) presenta(); }
  function mostra(q) { const cambia = q !== scheda || !$('pagina').firstChild; scheda = q; for (const b of $('schede').children) b.toggleAttribute('aria-current', b.dataset.s === q); const y = $('pagina').scrollTop; PAG[q](); $('pagina').scrollTop = cambia ? 0 : y; tasca(); }
  function tasca() { $('q-mon').textContent = num(s.monete); $('q-bis').textContent = num(s.biscotti); const b = !s.biscTot; $('q-bis').hidden = $('q-bi').hidden = b; $('schede').children[3].hidden = b; for (const k of ['negozio', 'biscotti']) $('schede').querySelector(`[data-s=${k}]`).classList.toggle('nuovo', scheda !== k && novita[k]()); }
  const STELLA = p => `<svg viewBox="0 0 20 20"><path d="M10 1l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L10 15.3 4.3 18.5l1.2-6.4L.8 7.7l6.4-.8z" fill="${p ? '#ffb400' : '#fff'}" stroke="#2b2140" stroke-width="2"/></svg>`;
  const PAG = {
    negozio() { let h = ''; for (const g of ['Aspirapolvere', 'Tasche', 'Robottini']) { const L = G.POT.filter(u => u.gruppo === g && G.aperto(s, u.id)); const chiusi = G.POT.filter(u => u.gruppo === g && !G.aperto(s, u.id)); if (!L.length) continue; h += `<h2>${g}</h2><div class="lista">` + L.map(u => { const l = s.pot[u.id] || 0, mx = u.max && l >= u.max, c = G.costo(s, u.id), ok = !mx && c <= s.monete; return `<button class="voce${ok ? ' ok' : ''}${mx ? ' fatto' : ''}" data-u="${u.id}" ${ok ? '' : 'aria-disabled="true"'}><span><b>${u.nome}</b><em>Livello ${l}${u.max ? ' di ' + u.max : ''}</em><small>${u.testo(mx ? l : l + 1)}</small></span><span class="costo">${mx ? 'Al massimo' : `<i class="mon"></i>${num(c)}`}</span></button>`; }).join('') + `</div>${chiusi.length ? `<p style="margin-top:10px">Altro arriva quando raggiungi: ${[...new Set(chiusi.map(u => G.ZONE[u.zona].nome.toLowerCase()))].join(', ')}.</p>` : ''}`; } $('pagina').innerHTML = h; },
    mappa() { const C = ['#ffd58f', '#b9ea98', '#ffcdb0', '#ffe9a8', '#cdd3ff', '#aee3fa', '#d8c2ff']; $('pagina').innerHTML = `<h2>Dove andiamo?</h2><p>Puoi tornare in ogni zona aperta. Il contenuto del sacco viene pagato comunque.</p><div class="zone">${G.ZONE.map((z, i) => { const ap = i <= s.aperte, q = z.quota * G.statistiche(s).fretta * (1 + 0.5 * Math.min(4, s.capi[i])), p = Math.min(1, s.pulito[i] / q); return `<button class="zona${i === W.zona ? ' qui' : ''}" style="background:${C[i]}" data-z="${i}" ${ap ? '' : 'disabled'}><h3>${ap || i < s.primi + 1 ? z.nome : 'Ancora da scoprire'}</h3><span>${ap ? (s.capi[i] ? `${z.boss} sconfitto ${s.capi[i] === 1 ? 'una volta' : s.capi[i] + ' volte'}` : `${z.boss} ti aspetta`) : `Prima sconfiggi ${G.ZONE[i - 1].boss.replace(/^Il /, 'il ')}`}</span>${ap ? `<div class="barra"><i style="transform:scaleX(${p})"></i></div><b>${i === W.zona ? 'Sei qui' : 'Vai'}</b>` : ''}</button>`; }).join('')}</div>`; },
    album() { const foto = G.fotografa(Object.keys(G.TIPI)); const st = G.stelleTot(s); $('pagina').innerHTML = `<h2>Album</h2><p>${st} ${st === 1 ? 'stella' : 'stelle'} su ${Object.keys(G.TIPI).length * 5}: monete +${st * 2}%. Ogni figurina ne guadagna una a ${G.STELLE_ALBUM.map(n => num(n)).join(', ').replace(/, ([^,]*)$/, ' e $1')} oggetti aspirati. Le stelle non si perdono mai.</p>` + G.ZONE.map(z => `<h2>${z.n <= s.primi ? z.nome : 'Ancora da scoprire'}</h2><div class="figurine">${z.tipi.map(t => { const n = s.album[t.id] || 0, k = G.stelleDi(s, t.id); return `<div class="fig${n ? '' : ' no'}"><img alt="" src="${foto[t.id]}">${n ? t.nome : 'Da trovare'}<small>${n ? num(n) + (k < 5 ? ' di ' + num(G.STELLE_ALBUM[k]) : '') : ''}</small><span class="st">${n ? [0, 1, 2, 3, 4].map(i => STELLA(i < k)).join('') : ''}</span></div>`; }).join('')}</div>`).join(''); },
    biscotti() { const ap = G.puoRimettere(s), n = G.biscottiOra(s); $('pagina').innerHTML = `<div class="grande"><div><h3>${ap ? `Rimetti tutto a posto: ${n} ${n === 1 ? 'biscotto' : 'biscotti'}` : 'Rimetti tutto a posto'}</h3><p>${ap ? 'L’aspirapolvere risputa fuori il mondo intero. Perdi monete, potenziamenti e zone, ma nonna ti premia. Restano biscotti e album. Più monete hai guadagnato in questo giro, più biscotti ricevi.' : 'Quando avrai sconfitto il Granchione, in spiaggia, nonna ti chiederà di ricominciare in cambio di biscotti.'}</p></div>${ap ? `<button id="rimetti" class="tasto" ${n ? '' : 'disabled'}>Rimetti a posto</button>` : ''}</div><h2>I biscotti di nonna</h2><p>Quello che mangi resta per sempre.</p><div class="lista">${G.BISCOTTI.map(b => { const l = s.bisc[b.id] || 0, mx = l >= b.max, c = G.costoB(s, b.id), ok = !mx && c <= s.biscotti; return `<button class="voce${ok ? ' ok' : ''}${mx ? ' fatto' : ''}" data-b="${b.id}"><span><b>${b.nome}</b><em>${l} di ${b.max}</em><small>${b.testo(mx ? l : l + 1)}</small></span><span class="costo">${mx ? 'Finito' : `<i class="bis"></i>${c}`}</span></button>`; }).join('')}</div>`; },
    opzioni() { const o = s.opz, B = (k, t) => `<button data-o="${k}" aria-pressed="${!!o[k]}">${t}: ${o[k] ? 'sì' : 'no'}</button>`; $('pagina').innerHTML = `<h2>Opzioni</h2><div class="righe">${B('suono', 'Effetti')}${B('musica', 'Musica')}${B('sempre', 'Aspira da solo')}${B('inverti', 'Sguardo invertito')}<label>Velocità sguardo <input id="mira" type="range" min="0.4" max="2.2" step="0.1" value="${o.mira}"></label></div><h2>Comandi</h2><p>${COMANDI}</p><h2>Numeri</h2><div class="numeri">${[['Tempo di gioco', tempo(s.giocato)], ['Oggetti aspirati', num(s.st.presi)], ['D’oro', num(s.st.oro)], ['Capi sconfitti', num(s.st.capi)], ['Monete in tutto', num(s.totale)], ['Volte rimesso a posto', num(s.giri)]].map(([a, b]) => `<div><b>${b}</b>${a}</div>`).join('')}</div><h2>Salvataggio</h2><p>${G.disco.stato === 'account' ? 'La partita si salva da sola, in questo browser e nel tuo account.' : 'La partita si salva da sola in questo browser.'} Con il codice puoi portarla altrove.</p><div class="righe"><button data-a="copia">Copia il codice</button><button data-a="carica">Carica un codice</button><button data-a="azzera">Ricomincia da zero</button></div><textarea id="codice" aria-label="Codice di salvataggio" placeholder="Incolla qui un codice, poi premi «Carica un codice»" spellcheck="false"></textarea>`; $('mira').oninput = e => { s.opz.mira = +e.target.value; }; },
  };
  const COMANDI = tocco ? 'Metà sinistra dello schermo: cammini. Metà destra: ti guardi intorno. L’aspirapolvere parte da solo quando hai qualcosa davanti.' : 'WASD per camminare, mouse per guardare, tieni premuto per aspirare. Spazio salta, E attiva il Turbo, B apre il quaderno.'; $('comandi').textContent = COMANDI;
  let tR; const smetti = () => clearTimeout(tR); addEventListener('pointerup', smetti); addEventListener('pointercancel', smetti); addEventListener('blur', smetti);
  function compra(id) { if (!G.compra(s, id)) { return false; } A.compra(); W.aggiorna(); PAG.negozio(); tasca(); return true; }
  $('pagina').addEventListener('scroll', smetti);
  $('pagina').addEventListener('pointerdown', e => { const u = e.target.closest('[data-u]'); if (!u || e.pointerType !== 'mouse') return; const id = u.dataset.u; let w = 380; const y = () => { const t = $('pagina').scrollTop; if (compra(id)) { $('pagina').scrollTop = t; w = Math.max(55, w * 0.7); tR = setTimeout(y, w); } else if (w === 380) A.no(); }; y(); });
  $('pagina').addEventListener('click', async e => {
    const c = x => e.target.closest(x); let b;
    if ((b = c('[data-u]')) && (tipo !== 'mouse' || e.detail === 0)) { const id = b.dataset.u; if (!compra(id)) A.no(); if (e.detail === 0) $('pagina').querySelector(`[data-u=${id}]`)?.focus(); }
    if ((b = c('[data-b]'))) { const id = b.dataset.b; if (G.compraB(s, id)) { A.oro(); W.aggiorna(); mostra('biscotti'); salva(true); } else A.no(); }
    if ((b = c('[data-z]')) && !b.disabled) { if (+b.dataset.z !== W.zona) entra(+b.dataset.z); chiudiQ(); }
    if (c('#rimetti')) { const n = G.biscottiOra(s); finestra(`<h2>Rimettiamo a posto?</h2><p>Perdi monete, potenziamenti e zone aperte. Ti restano l’album e i biscotti.</p><div class="premio"><i class="bis"></i>+${n}</div>`, [['Sì, nonna', () => { chiudi(); W.contenuto = 0; G.rimetti(s); A.rimetti(); W = null; s.visto = {}; entra(0); salva(true); mostra('biscotti'); }], ['Non ancora', chiudi, 1]]); }
    if ((b = c('[data-o]'))) { const k = b.dataset.o; s.opz[k] = !s.opz[k]; opzioni(); mostra('opzioni'); $('pagina').querySelector(`[data-o=${k}]`).focus(); }
    const a = c('[data-a]')?.dataset.a;
    if (a === 'copia') { const t = $('codice'); t.value = G.disco.codice(s); t.select(); try { await navigator.clipboard.writeText(t.value); avviso('Codice copiato'); } catch (x) { avviso('Copia il codice dal riquadro'); } }
    if (a === 'carica') { const d = G.disco.daCodice($('codice').value); if (!d) return avviso('Codice non valido: controlla di averlo incollato per intero'); finestra(`<h2>Caricare questa partita?</h2><p>${tempo(G.normalizza(d).giocato)} di gioco. Sostituisce quella attuale.</p>`, [['Carica', () => { const g = s.gen; W = null; carica(d); s.gen = Math.max(g, s.gen) + 1; chiudi(); salva(true); mostra('opzioni'); }], ['Annulla', chiudi, 1]]); }
    if (a === 'azzera') finestra('<h2>Ricominciare da zero?</h2><p>Si cancella tutto, anche biscotti e album. Non si può annullare.</p>', [['Annulla', chiudi], ['Cancella tutto', () => { const g = s.gen, o = s.opz; W = null; carica(null); s.gen = g + 1; s.opz = o; opzioni(); chiudi(); salva(true); mostra('opzioni'); }, 1]]);
  });
  $('schede').onclick = e => { const q = e.target.closest('button')?.dataset.s; if (q) mostra(q); }; $('torna').onclick = chiudiQ; $('menu').onclick = () => apriQ();

  // ---- eventi del mondo ----
  let somma = 0, tSomma = 0, tBarb = 25; const URLA = ['SLURP!', 'FLOP!', 'GNAM!', 'SVUUUP!', 'STUMP!'];
  function eventi() {
    for (const e of W.eventi) { sc.evento(e); switch (e.k) {
      case 'preso': A.pop(e.o.t.i); somma += e.v; if (e.o.oro) { A.oro(); scritta('D’oro!', innerWidth / 2, innerHeight * 0.36, 'grossa'); } else if (e.o.t.i >= 6 && e.o.t.i < 8 && Math.random() < 0.6) scritta(URLA[Math.random() * 5 | 0], innerWidth * (0.38 + Math.random() * 0.24), innerHeight * 0.4, 'grossa'); break;
      case 'pieno': A.pieno(); if (!W.S.tubo) { grossa('Sacco pieno!', 'male'); if (s.st.svuoti < 1) parla('Il sacco è pieno! Portalo alla Trita, è qui vicino a me.', 6); } break;
      case 'monete': A.monete(); $('monete').classList.remove('su'); void $('monete').offsetWidth; $('monete').classList.add('su'); break;
      case 'svuotato': A.svuota(); if (s.st.svuoti === 1) parla(tocco ? 'Brava creatura! Con le monete compra qualcosa: tocca Quaderno.' : 'Brava creatura! Con le monete compra qualcosa: premi B.', 7); break;
      case 'figurina': A.figurina(); avviso(e.stelle === 1 ? `Figurina nuova: ${e.t.nome}` : `${e.t.nome}: ${e.stelle} stelle`); break;
      case 'turboFine': break; case 'tiro': A.tiro(); break; case 'colpito': A.colpo(); grossa('Ahi!', 'male'); break;
      case 'boss': A.capo(); A.umore = 'capo'; grossa(e.nome + '!'); parla(e.liv ? 'Ancora lui! E stavolta è più grosso.' : 'Santo cielo! Tienilo nel getto e schiva quello che ti tira.', 5); break;
      case 'vinto': vinto(e); break;
    } } W.eventi.length = 0;
  }
  function vinto(e) { A.vittoria(); A.umore = 'gioco'; salva(true); const n = W.zona; setTimeout(() => {
    if (stato === 'gioco') apriQ('mappa'); const premi = `<div class="premio"><i class="mon"></i>+${num(e.v)}</div>${e.bis ? `<div class="premio"><i class="bis"></i>+${e.bis}</div>` : ''}`;
    if (e.fine) return finestra(`<h2>L’universo è pulito</h2>${G.FINALE.map(x => `<p>${x}</p>`).join('')}${premi}<p>Hai finito il gioco. Puoi rimettere a posto, completare l’album o affrontare capi sempre più grossi.</p>`, [['Era nel grembiule?!', () => { chiudi(); mostra('biscotti'); }]]);
    finestra(`<h2>${e.nome} è nel sacco!</h2>${premi}${e.nuova ? `<p>Si apre una nuova zona: <b>${G.ZONE[n + 1].nome}</b>.</p>` : ''}${e.prima && n === 3 ? '<p>Nonna propone di rimettere tutto a posto in cambio di biscotti: trovi tutto nella pagina Biscotti.</p>' : ''}${e.prima && n === 0 ? '<p>I biscotti si spendono nel quaderno e valgono per sempre.</p>' : ''}`, e.nuova ? [[`Vai: ${G.ZONE[n + 1].nome.toLowerCase()}`, () => { chiudi(); entra(n + 1); chiudiQ(); }], ['Resta qui', () => { chiudi(); chiudiQ(); }, 1]] : [['Avanti', () => { chiudi(); chiudiQ(); }]]);
  }, 1500); }

  // ---- hud ----
  const T = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; }; let tH = 0;
  function hud(dt) {
    if ((tH -= dt) > 0) return; tH = 0.06; T('h-mon', num(s.monete)); const b = W.boss, p = W.sacco / W.S.sacco; T('h-zona', b ? b.t.boss + (b.liv ? ` ${b.liv + 1}` : '') : `${W.z.nome}: pulito al ${Math.min(100, Math.floor(s.pulito[W.zona] / W.quota * 100))}%`); $('pulizia').classList.toggle('capo', !!b); $('b-pul').style.transform = `scaleX(${b ? Math.max(0, b.hp / b.max) : Math.min(1, s.pulito[W.zona] / W.quota)})`;
    $('b-sacco').style.transform = `scaleX(${Math.min(1, p)})`; $('sacco').classList.toggle('pieno', p >= 1); T('t-sacco', p >= 1 ? 'Sacco pieno' : 'Sacco'); $('turbo').hidden = !W.S.turbo; $('b-turbo').style.transform = `scaleX(${W.turboT > 0 ? W.turboT / W.S.turbo : W.carica})`; $('turbo').classList.toggle('ok', W.carica >= 1 || W.turboT > 0);
    $('mirino').className = W.preda ? 'preda' : W.troppo ? 'duro' : ''; T('nota', W.soffio && W.pieno ? 'Svuota il sacco alla Trita' : W.troppo && !W.preda ? `${W.troppo.t.nome}: troppo grosso, serve più forza` : ''); if (W.troppo && !W.preda) A.duro();
    $('menu').classList.toggle('nuovo', novita.negozio() || novita.biscotti());
    // freccia verso la Trita quando il sacco è pieno, verso il capo quando è fuori vista
    const f = $('freccia'), m = b ? [b.x, 2, b.z, 'Capo'] : p >= 0.999 ? [W.trita.x, 3.4, W.trita.z, 'Trita'] : null; const q = m && sc.schermo(m[0], m[1], m[2]); const fuori = m && (!q || Math.abs(q[2]) > 0.9 || Math.abs(q[3]) > 0.9);
    f.hidden = !m || (b && !fuori); if (m) { f.lastElementChild.textContent = m[3]; if (fuori) { const a = -G.giro(Math.atan2(-(m[0] - W.p.x), -(m[2] - W.p.z)) - W.p.yaw), R = Math.min(innerWidth, innerHeight) * 0.3; f.style.left = innerWidth / 2 + Math.sin(a) * R + 'px'; f.style.top = innerHeight / 2 - Math.cos(a) * R + 'px'; f.firstElementChild.style.transform = `rotate(${a}rad)`; } else { f.style.left = q[0] + 'px'; f.style.top = Math.max(120, q[1] - 40 + Math.sin(ult / 120) * 6) + 'px'; f.firstElementChild.style.transform = 'rotate(180deg)'; } }
  }

  // ---- ciclo ----
  let tSalva = 0; const inp = { yaw: 0, mov: [0, 0], asp: false };
  function giro(ora) {
    requestAnimationFrame(giro); const dt = Math.min(0.1, (ora - ult) / 1000 || 0); ult = ora; if (!s || !W || document.hidden) return; if ((tSalva += dt) > 9) { tSalva = 0; s.ultimo = Date.now(); if (stato !== 'titolo') salva(); }
    if (stato === 'titolo') { W.t += dt; W.p.x = 0; W.p.z = 7; W.p.yaw = Math.sin(ora / 5200) * 0.35; v.pitch = -0.1; sc.disegna(dt, v); return; }
    if (!inGioco()) return; s.giocato += dt; if (sguardo === null && K.size && !document.pointerLockElement) { if (K.has('ArrowLeft')) guarda(-430 * dt, 0, 0.0052); if (K.has('ArrowRight')) guarda(430 * dt, 0, 0.0052); }
    const a = (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0) - (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0) + (leva ? leva.a : 0), d = (K.has('KeyD') || (document.pointerLockElement && K.has('ArrowRight')) ? 1 : 0) - (K.has('KeyA') || (document.pointerLockElement && K.has('ArrowLeft')) ? 1 : 0) + (leva ? leva.d : 0);
    inp.yaw = W.p.yaw; inp.mov = [a, d]; inp.asp = topo || bott || K.has('ShiftLeft') || (s.opz.sempre && ((W.boss && W.nelCono(W.boss, 1)) || W.oggetti.some(o => o.t.hp <= W.S.forza * 6 && W.nelCono(o))) && !W.pieno);
    resto += dt; let n = 0; while (resto >= 1 / 60 && n++ < 6) { W.passo(1 / 60, inp); resto -= 1 / 60; } if (n >= 6) resto = 0;
    if (v.salto > 0) { vy -= 15 * dt; v.salto = Math.max(0, v.salto + vy * dt); } v.corsa += (Math.min(1, Math.hypot(a, d)) * (v.salto > 0 ? 0.2 : 1) - v.corsa) * Math.min(1, dt * 9); v.gira = gx / Math.max(dt, 0.001) * 0.05; v.gira = Math.max(-1.2, Math.min(1.2, v.gira)); gx = 0;
    eventi(); if ((tSomma -= dt) <= 0 && somma) { scritta('+' + num(somma), innerWidth * (0.5 + (Math.random() - 0.5) * 0.12), innerHeight * 0.47); somma = 0; tSomma = 0.32; }
    A.aspira(inp.asp && !W.pieno, W.turboT > 0, Math.min(1, W.preda / 5)); if ((tBarb -= dt) <= 0) { tBarb = 40 + Math.random() * 45; if (!W.boss && $('fumetto').hidden) parla(G.BATTUTE[Math.random() * G.BATTUTE.length | 0]); }
    sc.disegna(dt, v); hud(dt);
  }
  $('via').onclick = () => { A.avvia(); $('titolo').hidden = true; $('hud').style.visibility = ''; W.p.x = 0; W.p.z = 3; W.p.yaw = 0; stato = 'gioco'; chiudi(); blocca(); if (!s.visto['z' + W.zona]) presenta(); };
  addEventListener('resize', () => sc && sc.misura()); document.addEventListener('visibilitychange', () => { if (document.hidden) { s && salva(true); A.pausa(true); K.clear(); } else { A.pausa(false); if (s && stato !== 'titolo') rientro(); } }); addEventListener('pagehide', () => salva(true));
  function parti(d) {
    $('hud').style.visibility = 'hidden'; try { sc = new G.Scena(cv); } catch (e) { $('titolo').querySelector('p').textContent = 'Questo dispositivo non riesce ad aprire la grafica 3D. Prova con un altro browser o attiva l’accelerazione grafica.'; $('via').hidden = true; return; }
    const l = G.disco.meglio(G.disco.leggi(), d && d.s); carica(l); if (l) $('via').textContent = 'Riprendi'; rientro(); requestAnimationFrame(giro);
    G.disco.collega(nube => { if (!nube) return salva(true); const usa = () => { if (G.disco.meglio(s, nube) !== nube) return; if (stato === 'gioco') return setTimeout(usa, 1500); W = null; carica(nube); $('via').textContent = 'Riprendi'; if (stato === 'quaderno') mostra(scheda); avviso('Ho ripreso la partita salvata nel tuo account'); rientro(); }; usa(); });
  }
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => { salva(); return { s: JSON.parse(JSON.stringify(s)) }; }); if (hot && hot.ready) hot.ready(parti); else parti(hot && hot.data);
  G.prova = { get s() { return s; }, set s(d) { W = null; carica(d); }, get W() { return W; }, get sc() { return sc; }, entra, v, apriQ, chiudiQ, K, inp, set topo(x) { topo = x; } };
})(window.G);
