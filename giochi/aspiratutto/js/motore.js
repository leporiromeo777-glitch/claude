// Regole del gioco senza grafica: salvataggio, statistiche e simulazione di una zona. Gira anche in Node (strumenti/bilancia.js).
(function (G) {
  const TAU = Math.PI * 2, UN = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'De'];
  G.num = n => {
    if (n < 10 && n % 1 > 0.05) return n.toFixed(1).replace('.', ','); if (n < 1e4) return Math.floor(n).toLocaleString('it-IT', { useGrouping: 'always' }); if (n >= 1e36) return n.toExponential(2).replace('.', ',').replace('e+', 'e');
    const i = Math.floor(Math.log10(n) / 3 + 1e-9), v = n / 1000 ** i, d = v < 10 ? 100 : v < 100 ? 10 : 1; return String(Math.floor(v * d) / d).replace('.', ',') + ' ' + UN[i];
  };
  const giro = G.giro = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  const seme = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const zonaNuova = () => ({ g: (Math.random() * 1e9) | 0, b: '', n: 0, v: 0 });

  G.nuovoSalvataggio = () => ({
    v: 2, gen: 0, monete: 0, moneteGiro: 0, totale: 0, att: 0, inuso: 0, migl: {}, pot: {}, bisc: {}, biscotti: 0, biscTot: 0, zona: 0, aperte: 0, zone: G.ZONE.map(zonaNuova), capi: [0, 0, 0, 0, 0, 0, 0], primi: 0,
    album: {}, giri: 0, ritmo: 0, giocato: 0, ultimo: 0, finito: false, visto: {}, st: { presi: 0, oro: 0, capi: 0, svuoti: 0, raffica: 0 }, opz: { suono: true, musica: true, sempre: false, mira: 1, inverti: false, ombre: true },
  });
  G.normalizza = s => {
    const b = G.nuovoSalvataggio(); if (!s || typeof s !== 'object' || s.v !== 2) return b; const o = { ...b, ...s, st: { ...b.st, ...(s.st || {}) }, opz: { ...b.opz, ...(s.opz || {}) } };
    for (const k of ['monete', 'moneteGiro', 'totale', 'biscotti', 'biscTot', 'aperte', 'primi', 'ritmo', 'giocato', 'ultimo', 'giri', 'att', 'inuso']) if (!Number.isFinite(o[k]) || o[k] < 0) o[k] = 0;
    for (const k of ['migl', 'pot', 'bisc', 'album', 'visto']) if (!o[k] || typeof o[k] !== 'object') o[k] = {};
    o.capi = b.capi.map((_, i) => (o.capi && Number.isFinite(o.capi[i])) ? o.capi[i] : 0); o.zone = b.zone.map((z, i) => { const q = o.zone && o.zone[i]; return q && Number.isFinite(q.g) && typeof q.b === 'string' ? { g: q.g, b: q.b, n: q.n | 0, v: q.v ? 1 : 0 } : z; });
    o.att = Math.min(7, o.att | 0); o.inuso = Math.min(o.att, o.inuso | 0); o.aperte = Math.min(6, o.aperte); o.zona = Math.max(0, Math.min(o.aperte, o.zona | 0)); return o;
  };
  G.stelleDi = (s, id) => { const n = s.album[id] || 0; let k = 0; while (k < 5 && n >= G.STELLE_ALBUM[k]) k++; return k; };
  G.stelleTot = s => { let k = 0; for (const id in s.album) k += G.stelleDi(s, id); return k; };
  G.livello = (s, k, tipo) => (s.migl[G.ATTREZZI[k].id + '.' + tipo] || 0);
  G.statistiche = s => {
    const L = k => s.pot[k] || 0, B = k => s.bisc[k] || 0, a = G.ATTREZZI[s.inuso], M = t => G.livello(s, s.inuso, t), lf = M('forza');
    const glob = G.fMuscoli(L('muscoli')) * 1.4 ** B('forza'), forza = a.forza * (1 + 0.25 * lf) * (lf >= 10 ? 1.6 : 1) * glob, ritmo = a.ritmo / (1 + 0.14 * M('ritmo'));
    return { a, forza, ritmo, alSec: a.ritmo ? forza / ritmo : forza, n: G.quanti(a, M('n')), portata: a.portata * (1 + 0.055 * M('portata')), ampio: a.ampio,
      sacco: 14 * G.fSacco(L('sacco')) * 1.4 ** B('sacco'), passo: 5.6 * (1 + 0.07 * L('gambe')), valore: G.fValore(L('valore')) * 1.4 ** B('valore') * (1 + 0.02 * G.stelleTot(s)), raffica: 0.3 + 0.12 * L('raffica'), turbo: L('turbo') ? 5 + L('turbo') : 0,
      oro: 0.006 * L('oro') + 0.006 * B('oro'), secco: 0.015 * L('secco'), caccia: 1 + 0.15 * L('caccia'), tubo: 0.012 * L('tubo'), onda: 0.06 * L('onda'), aiuti: [L('topo'), L('robot'), L('drone')], pile: 1 + 0.2 * L('pile') };
  };
  G.costoM = (s, k, tipo) => { const a = G.ATTREZZI[k]; return Math.round(a.base * [1, 1.15, 1.3][a.migl.findIndex(m => m[0] === tipo)] * 1.5 ** G.livello(s, k, tipo)); };
  G.compraM = (s, k, tipo) => { const l = G.livello(s, k, tipo), c = G.costoM(s, k, tipo); if (k > s.att || l >= G.MIGL_MAX || s.monete < c) return false; s.monete -= c; s.migl[G.ATTREZZI[k].id + '.' + tipo] = l + 1; return true; };
  G.compraA = s => { const a = G.ATTREZZI[s.att + 1]; if (!a || s.monete < a.costo) return false; s.monete -= a.costo; s.att++; s.inuso = s.att; return true; };
  G.costo = (s, id, l) => { const u = G.POTENZ[id]; return Math.round(u.costo * u.cresc ** (l ?? (s.pot[id] || 0))); };
  G.aperto = (s, id) => s.aperte >= G.POTENZ[id].zona || !!s.pot[id];
  G.compra = (s, id) => { const u = G.POTENZ[id], l = s.pot[id] || 0, c = G.costo(s, id); if ((u.max && l >= u.max) || s.monete < c || !G.aperto(s, id)) return false; s.monete -= c; s.pot[id] = l + 1; return true; };
  G.costoB = (s, id) => { const b = G.BISC[id]; return b.costo + b.passo * (s.bisc[id] || 0); };
  G.compraB = (s, id) => { const c = G.costoB(s, id); if ((s.bisc[id] || 0) >= G.BISC[id].max || s.biscotti < c) return false; s.biscotti -= c; s.bisc[id] = (s.bisc[id] || 0) + 1; return true; };
  G.guadagna = (s, n) => { s.monete += n; s.moneteGiro += n; s.totale += n; };
  const nAiuti = s => (s.pot.topo || 0) + 2 * (s.pot.robot || 0) + 3 * (s.pot.drone || 0);
  G.renditaVia = s => Math.min(0.5, nAiuti(s) * 0.004) * s.ritmo * 0.25 * (1 + 0.5 * (s.bisc.sonno || 0)); G.oreMax = s => 8 + 4 * (s.bisc.sonno || 0);
  G.assenza = (s, sec) => { const n = Math.floor(G.renditaVia(s) * Math.min(sec, G.oreMax(s) * 3600)); if (n > 0) G.guadagna(s, n); return n; };
  G.puoRimettere = s => s.primi >= 4; G.biscottiOra = s => Math.floor(3 * (s.moneteGiro / 1e6) ** 0.16);
  G.rimetti = s => {
    const n = G.biscottiOra(s); if (!G.puoRimettere(s) || n < 1) return 0; s.biscotti += n; s.biscTot += n; s.giri++; s.monete = s.moneteGiro = s.ritmo = 0; s.pot = {}; s.migl = {}; s.att = s.inuso = s.bisc.avvio || 0; s.zona = s.aperte = 0; s.zone = G.ZONE.map(zonaNuova); s.capi = s.capi.map(() => 0); if (s.bisc.robot) s.pot.topo = 3 * s.bisc.robot; return n;
  };
  G.sporca = (s, n) => { s.zone[n] = zonaNuova(); };

  const C = 0.85; // lato di una cella del pavimento: gli oggetti vi stanno impilati
  G.Mondo = class {
    constructor(s, zona, rnd = Math.random) {
      this.s = s; this.rnd = rnd; this.zona = zona; this.z = G.ZONE[zona]; this.q = s.zone[zona]; this.S = G.statistiche(s); this.L = this.z.lato; this.p = { x: 0, z: 2.5, yaw: 0 }; this.trita = { x: 0, z: -this.L + 3.4, r: 3.6 };
      this.aiuti = []; this.palle = []; this.onde = []; this.boss = null; this.eventi = []; this.uid = 1; this.sacco = this.contenuto = this.carica = this.turboT = this.stordito = this.tColpo = this.tScarico = this.finestra = this.monT = this.t = this.raffica = this.tRaff = 0; this.soffio = this.pieno = false; this.mira = null; this.spinta = { x: 0, z: 0 };
      this.genera(); this.sistemaAiuti(); this.tBoss = 1.2;
    }
    ev(k, d) { this.eventi.push({ k, ...d }); }
    get resta() { return this.tutti.length - this.q.n; }
    get pulito() { return this.q.n / this.tutti.length; }
    aggiorna() { this.S = G.statistiche(this.s); this.sistemaAiuti(); }
    cella(x, z) { const i = Math.floor((x + this.L) / C), j = Math.floor((z + this.L) / C); return i < 0 || j < 0 || i >= this.nc || j >= this.nc ? null : this.celle[j * this.nc + i]; }
    genera() { // sempre uguale a parità di seme: si salvano solo i bit di ciò che è stato tolto
      const r = seme(this.q.g), L = this.L, B = L - 0.9; this.nc = Math.ceil(2 * L / C); this.celle = Array.from({ length: this.nc ** 2 }, (_, k) => ({ x: -L + (k % this.nc + 0.5) * C, z: -L + (Math.floor(k / this.nc) + 0.5) * C, l: [], h: 0, no: false }));
      const vietato = (x, z, m = 0) => Math.hypot(x, z - 2.5) < 2.4 + m || Math.hypot(x - this.trita.x, z - this.trita.z) < 3.6 + m || (Math.abs(x) < 1.1 + m && z < 2.5) || Math.abs(x) > B - m || Math.abs(z) > B - m;
      for (const c of this.celle) c.no = vietato(c.x, c.z);
      const lista = []; for (const t of this.z.tipi) for (let i = 0; i < t.quanti; i++) lista.push(t); lista.sort((a, b) => (b.r > 0.65 ? b.r : 0) - (a.r > 0.65 ? a.r : 0)); const gr = lista.filter(t => t.r > 0.65), pic = lista.filter(t => t.r <= 0.65); for (let i = pic.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pic[i], pic[j]] = [pic[j], pic[i]]; }
      this.tutti = []; const tin = G.TINTE, nuovo = (t, x, z, c) => { const o = { id: this.tutti.length, t, x, z, x0: x, z0: z, y: 0, ty: 0, vy: 0, yaw: r() * TAU, ix: 0, iz: 0, hp: t.hp, r: t.r, u: r(), sc: 0.85 + r() * 0.3, tira: 0, f: r() * TAU, dir: r() * TAU, c, tin: (tin[t.id] || tin.tutte)[Math.floor(r() * (tin[t.id] || tin.tutte).length)] }; this.tutti.push(o); if (c) c.l.push(o); return o; };
      for (const t of gr) { let x, z, k = 0; do { x = (r() * 2 - 1) * B; z = (r() * 2 - 1) * B; } while (++k < 60 && (vietato(x, z, t.r) || this.tutti.some(o => Math.hypot(o.x - x, o.z - z) < o.r + t.r + 0.1))); const c = this.cella(x, z); nuovo(t, x, z, c); for (const q of this.celle) if (Math.hypot(q.x - x, q.z - z) < t.r + 0.25) q.no = true; }
      const m = Array.from({ length: 7 + this.zona }, () => { let x, z, k = 0; do { x = (r() * 2 - 1) * (B - 1.5); z = (r() * 2 - 1) * (B - 1.5); } while (vietato(x, z, 1.4) && ++k < 40); return { x, z, s: 1.1 + r() * 1.3 }; });
      this.liberi = [];
      for (const t of pic) {
        if (t.scappa) { let x, z; do { x = (r() * 2 - 1) * B; z = (r() * 2 - 1) * B; } while (vietato(x, z)); this.liberi.push(nuovo(t, x, z, null)); continue; }
        let c = null, x, z; for (let k = 0; k < 40; k++) { if (r() < 0.72 && k < 25) { const q = m[Math.floor(r() * m.length)], a = r() * TAU, d = q.s * Math.sqrt(-Math.log(1 - r() * 0.95)); x = q.x + Math.cos(a) * d; z = q.z + Math.sin(a) * d; } else { x = (r() * 2 - 1) * B; z = (r() * 2 - 1) * B; } c = this.cella(x, z); if (c && !c.no && c.l.length < 8 && c.h < 2.6) break; c = null; }
        if (!c) c = this.celle.find(q => !q.no && q.l.length < 9) || this.celle.find(q => !q.no); const o = nuovo(t, c.x + (r() - 0.5) * 0.42, c.z + (r() - 0.5) * 0.42, c); o.ty = o.y = c.h; if (c.h > 0.05) { o.ix = (r() - 0.5) * 0.9; o.iz = (r() - 0.5) * 0.9; } c.h += t.r * 1.05;
      }
      const b = this.q.b; let n = 0; for (const o of this.tutti) if ((parseInt(b[o.id >> 2] || '0', 16) >> (o.id & 3)) & 1) { o.via = true; n++; } this.q.n = n;
      this.liberi = this.liberi.filter(o => !o.via); for (const c of this.celle) if (c.l.some(o => o.via)) { c.l = c.l.filter(o => !o.via); this.assesta(c); for (const o of c.l) o.y = o.ty; }
    }
    assesta(c) { let h = 0; for (const o of c.l) { o.ty = h; h += o.r * 1.05; if (o.y > o.ty + 0.01) this.cadono ? this.cadono.add(o) : 0; } c.h = h; }
    salvaBit() { const a = new Array(Math.ceil(this.tutti.length / 4)).fill(0); for (const o of this.tutti) if (o.via) a[o.id >> 2] |= 1 << (o.id & 3); this.q.b = a.map(x => x.toString(16)).join(''); }
    sistemaAiuti() { const v = [2.1, 2.8, 4.6], q = [0.1, 0.24, 0.6]; this.S.aiuti.forEach((n, k) => { let h = this.aiuti.filter(a => a.k === k).length; while (h++ < n) { const a = this.rnd() * TAU; this.aiuti.push({ k, x: this.trita.x + Math.cos(a) * 2.5, z: this.trita.z + 3 + Math.sin(a), yaw: 0, o: null, v: v[k], q: q[k], f: this.rnd() * TAU, tin: G.TINTE.tutte[h % 8] }); } }); }
    eOro(o) { return o.u < this.S.oro; }
    // oggetti a portata, dal più adatto; ang = apertura
    vicini(R, amp, n) {
      const p = this.p, S = [], sx = -Math.sin(p.yaw), sz = -Math.cos(p.yaw), cosA = amp > 3 ? -2 : Math.cos(amp); const prova = o => { const dx = o.x - p.x, dz = o.z - p.z, d = Math.hypot(dx, dz); if (d - o.r > R) return; const al = d > 0.01 ? (dx * sx + dz * sz) / d : 1; if (d > 0.9 + o.r * 0.6 && al < cosA - Math.min(0.5, o.r / d * 0.6)) return; S.push([d - al * (amp > 3 ? 0 : 1.6) - o.y * 0.4, o]); };
      const g = Math.ceil((R + 2.4) / C), ci = Math.floor((p.x + this.L) / C), cj = Math.floor((p.z + this.L) / C); for (let j = Math.max(0, cj - g); j <= Math.min(this.nc - 1, cj + g); j++) for (let i = Math.max(0, ci - g); i <= Math.min(this.nc - 1, ci + g); i++) for (const o of this.celle[j * this.nc + i].l) prova(o); for (const o of this.liberi) prova(o);
      S.sort((a, b) => a[0] - b[0]); return S.slice(0, n).map(q => q[1]);
    }
    togli(o) { o.via = true; this.q.n++; if (o.c) { o.c.l.splice(o.c.l.indexOf(o), 1); this.assesta(o.c); } else this.liberi.splice(this.liberi.indexOf(o), 1); }
    prendi(o, chi) {
      if (o.via) return; const s = this.s, oro = this.eOro(o); this.togli(o); let v = o.t.val * this.S.valore * (oro ? 12 : 1); const prima = G.stelleDi(s, o.t.id); s.album[o.t.id] = (s.album[o.t.id] || 0) + 1; const poi = G.stelleDi(s, o.t.id); if (poi > prima) { this.ev('figurina', { t: o.t, stelle: poi }); this.S.valore *= 1; }
      s.st.presi++; if (oro) s.st.oro++; if (this.resta === 0) this.ev('pulito', {});
      if (chi) { this.incassa(v); this.ev('aiuto', { o, v, r: chi, oro }); return; }
      this.raffica++; this.tRaff = 1.5; if (this.raffica > s.st.raffica) s.st.raffica = this.raffica; v *= this.molt; this.sacco += o.t.vol; this.contenuto += v; if (!this.turboT) this.carica = Math.min(1, this.carica + 0.006 + 0.003 * o.t.i); this.ev('preso', { o, v, oro });
      if (this.S.onda && o.c) for (const q of this.vicini(this.S.portata, this.S.ampio, 40)) if (Math.hypot(q.x - o.x, q.z - o.z) < 2) { q.hp -= Math.min(o.t.hp, this.S.alSec) * this.S.onda; q.tira = 1; this.mossi.add(q); }
    }
    get molt() { return 1 + this.S.raffica * Math.min(1, this.raffica / 40); }
    incassa(v) { G.guadagna(this.s, v); this.monT += v; }
    turbo() { if (this.S.turbo && this.carica >= 1 && this.turboT <= 0) { this.turboT = this.S.turbo; this.carica = 0; this.ev('turbo', {}); return true; } return false; }
    // mov: [avanti, destra] tra -1 e 1; asp: sta usando l'attrezzo; alto: altezza del salto
    passo(dt, inp) {
      const S = this.S, p = this.p, L = this.L, s = this.s, b = this.boss, fermo = b && (b.st === 'entra' || b.st === 'muore'); this.t += dt; if (inp.yaw != null) p.yaw = inp.yaw;
      this.stordito = Math.max(0, this.stordito - dt); if (this.turboT > 0 && (this.turboT -= dt) <= 0) { this.turboT = 0; this.ev('turboFine', {}); } if (this.tRaff > 0 && (this.tRaff -= dt) <= 0) this.raffica = 0;
      let [a, d] = fermo ? [0, 0] : inp.mov || [0, 0]; const m = Math.hypot(a, d); if (m > 1) { a /= m; d /= m; } const v = S.passo * (this.stordito > 0 ? 0.35 : 1) * dt, sn = Math.sin(p.yaw), cs = Math.cos(p.yaw), sp = this.spinta;
      p.x += (-sn * a + cs * d) * v + sp.x * dt; p.z += (-cs * a - sn * d) * v + sp.z * dt; sp.x *= Math.exp(-5 * dt); sp.z *= Math.exp(-5 * dt);
      const ci = Math.floor((p.x + L) / C), cj = Math.floor((p.z + L) / C); for (let j = cj - 2; j <= cj + 2; j++) for (let i = ci - 2; i <= ci + 2; i++) { if (i < 0 || j < 0 || i >= this.nc || j >= this.nc) continue; const c = this.celle[j * this.nc + i]; if (!c.l.length) continue; const g = c.l[0].r > 0.65 ? c.l[0] : null; if (!g && c.h < 1.15) continue; const X = g ? g.x : c.x, Z = g ? g.z : c.z, R = (g ? g.r * 0.8 : 0.36) + 0.34, dx = p.x - X, dz = p.z - Z, q = Math.hypot(dx, dz); if (q < R && q > 1e-3) { p.x = X + dx / q * R; p.z = Z + dz / q * R; } }
      { const dx = p.x - this.trita.x, dz = p.z - this.trita.z, q = Math.hypot(dx, dz); if (q < 1.9 && q > 1e-3) { p.x = this.trita.x + dx / q * 1.9; p.z = this.trita.z + dz / q * 1.9; } } p.x = Math.max(-L + 0.6, Math.min(L - 0.6, p.x)); p.z = Math.max(-L + 0.6, Math.min(L - 0.6, p.z));
      // attrezzo
      this.pieno = this.sacco >= S.sacco; const usa = !!inp.asp && !fermo && this.stordito < 0.4, x3 = this.turboT > 0 ? 3 : 1, T = S.a; this.soffio = usa && (T.modo === 'getto' || T.modo === 'giro'); this.preda = 0; this.tColpo -= dt; this.mira = null; let danno = 0;
      if (usa && !this.pieno || usa && b) {
        const R = S.portata * (x3 > 1 ? 1.25 : 1), nn = Math.max(1, Math.round(S.n * (x3 > 1 ? 1.5 : 1)));
        if (T.modo === 'presa' || T.modo === 'colpo') {
          if (this.tColpo <= 0) { const V = this.pieno ? [] : this.vicini(R, S.ampio, nn); const bb = b && this.colpibile(R, S.ampio); if (V.length || bb || T.modo === 'colpo') { this.tColpo = S.ritmo; this.ev('colpo', { n: V.length, o: V[0], boss: bb }); for (const o of V) { o.hp -= S.forza * x3; o.tira = 1; this.tiraVerso(o, 0.35); } if (bb) danno = S.forza * x3 * (T.modo === 'presa' ? Math.max(1, nn * 0.75) : 3); for (const o of V) if (o.hp <= 0) { this.prendi(o); if (this.sacco >= S.sacco) { this.pieno = true; this.ev('pieno', {}); break; } } } }
          else { const V = this.vicini(R, S.ampio, 1); if (V[0]) { this.preda = 1; this.mira = V[0]; } }
        } else {
          if (!this.pieno) { const V = this.vicini(R, S.ampio, nn); this.preda = V.length; this.mira = V[0] || null; for (const o of V) { if (o.via) continue; o.tira = 1; o.hp -= S.forza * x3 * dt; if (S.secco && this.rnd() < S.secco * dt) { o.hp -= S.forza * 5; this.ev('secco', { o }); } this.tiraVerso(o, (0.8 + 2.4 * (1 - Math.max(0, o.hp) / o.t.hp)) * dt); if (o.hp <= 0) { this.prendi(o); if (this.sacco >= S.sacco) { this.pieno = true; this.ev('pieno', {}); break; } } } }
          if (b && this.colpibile(R, S.ampio)) danno = S.forza * x3 * dt * Math.min(6, 1 + nn * 0.06);
        }
      }
      for (const o of this.cadono) { o.vy += 12 * dt; o.y -= o.vy * dt; if (o.y <= o.ty) { o.y = o.ty; o.vy = 0; this.cadono.delete(o); } else if (o.via) this.cadono.delete(o); }
      for (const o of this.mossi) { o.tira = Math.max(0, o.tira - dt * 4); if (o.via) this.mossi.delete(o); else if (o.tira <= 0) { const dx = o.x0 - o.x, dz = o.z0 - o.z, q = Math.hypot(dx, dz); if (!o.c || q < 0.03) this.mossi.delete(o); else { const k = Math.min(1, dt * 3 / q); o.x += dx * k; o.z += dz * k; } } }
      for (const o of this.liberi) { // conigli
        const dx = o.x - p.x, dz = o.z - p.z, q = Math.hypot(dx, dz) || 1; let w = 0.8; if (q < 5.5) { o.dir = Math.atan2(dx, dz) + Math.sin(this.t * 2 + o.f) * 0.8; w = 3.3; } else if (this.rnd() < dt * 0.6) o.dir = this.rnd() * TAU; o.salta = w; if (o.tira > 0.3) w *= 0.3; o.x += Math.sin(o.dir) * w * dt; o.z += Math.cos(o.dir) * w * dt; if (o.tira <= 0) o.yaw = o.dir; const B = L - 1.2; if (Math.abs(o.x) > B || Math.abs(o.z) > B) { o.x = Math.max(-B, Math.min(B, o.x)); o.z = Math.max(-B, Math.min(B, o.z)); o.dir = Math.atan2(-o.x, -o.z) + this.rnd() - 0.5; }
      }
      // scarico: vicino alla Trita, o da solo con lo scarico automatico
      const vic = Math.hypot(p.x - this.trita.x, p.z - this.trita.z) < this.trita.r; this.scarica = vic && this.sacco > 0;
      if (this.sacco > 0) { const q = vic ? Math.min(1, dt / Math.max(0.05, 0.6 - this.tScarico)) : Math.min(1, S.tubo * dt * S.sacco / this.sacco); if (vic) this.tScarico += dt; if (q > 0) { const c = this.contenuto * q; this.contenuto -= c; this.sacco -= this.sacco * q; this.incassa(c); if (vic) this.ev('monete', { v: c }); if (this.sacco < 1e-3 * S.sacco || (vic && this.tScarico > 0.6)) { this.incassa(this.contenuto); this.contenuto = this.sacco = 0; if (vic) { s.st.svuoti++; this.ev('svuotato', {}); } } } } if (!vic) this.tScarico = 0;
      this.passoAiuti(dt);
      if (!b && !this.q.v && this.resta === 0) { this.tBoss -= dt; if (this.tBoss <= 0) this.creaBoss(); } if (b) this.passoBoss(dt, danno, inp.alto || 0);
      this.finestra += dt; if (this.finestra >= 60) this.misuraRitmo();
    }
    tiraVerso(o, k) { const p = this.p, dx = p.x - o.x, dz = p.z - o.z, q = Math.hypot(dx, dz) || 1; k = Math.min(q - 0.9 - o.r * 0.5, k * (o.r > 0.65 ? 0.4 : 1)); if (k > 0) { o.x += dx / q * k; o.z += dz / q * k; if (o.c) { const X = o.x - o.x0, Y = o.z - o.z0, D = Math.hypot(X, Y); if (D > 1.2) { o.x = o.x0 + X / D * 1.2; o.z = o.z0 + Y / D * 1.2; } } } this.mossi.add(o); o.yaw += giro(Math.atan2(dx, dz) - o.yaw) * 0.18; }
    colpibile(R, amp) { const b = this.boss, p = this.p; if (!b || b.st === 'entra' || b.st === 'muore' || b.alto > 1.5) return false; const dx = b.x - p.x, dz = b.z - p.z, d = Math.hypot(dx, dz); return d - 1.9 < R + 0.6 && (amp > 3 || Math.abs(giro(Math.atan2(-dx, -dz) - p.yaw)) < amp + 0.35); }
    passoAiuti(dt) {
      const F = this.S.alSec * this.S.pile; for (const r of this.aiuti) {
        if (!r.o || r.o.via) { r.o = null; r.tc = (r.tc || 0) - dt; if (r.tc > 0) continue; r.tc = 0.3; let best = 1e9; const lim = F * r.q * [3, 5, 9][r.k]; for (let i = 0, n = this.tutti.length, j = Math.floor(this.rnd() * n), pas = n > 500 && this.resta > 300 ? 3 : 1; i < n; i += pas) { const o = this.tutti[(j + i) % n]; if (o.via || o.t.scappa) continue; const top = o.c.l[o.c.l.length - 1] === o; if (!top) continue; const q = Math.hypot(o.x - r.x, o.z - r.z) + (o.hp > lim ? 60 + o.hp / lim : 0) + (o.presoDa && o.presoDa !== r && !o.presoDa.o ? 0 : o.presoDa && o.presoDa.o === o ? 8 : 0); if (q < best) { best = q; r.o = o; } } if (!r.o) continue; r.o.presoDa = r; }
        const o = r.o, dx = o.x - r.x, dz = o.z - r.z, q = Math.hypot(dx, dz) || 1; r.yaw += giro(Math.atan2(dx, dz) - r.yaw) * Math.min(1, dt * 6); r.lav = q < 0.55 + o.r; if (r.lav) { o.hp -= F * r.q * dt; o.tira = Math.max(o.tira, 0.5); this.mossi.add(o); if (o.hp <= 0) this.prendi(o, r); } else { const v = r.v * dt; r.x += dx / q * v; r.z += dz / q * v; }
      }
    }
    misuraRitmo() { const r = this.monT / this.finestra; this.s.ritmo = this.s.ritmo ? this.s.ritmo * 0.6 + r * 0.4 : r; this.finestra = this.monT = 0; }
    esci() { if (this.contenuto > 0) this.incassa(this.contenuto); this.contenuto = this.sacco = 0; if (this.finestra > 15) this.misuraRitmo(); this.salvaBit(); }

    // ---- capo ----
    creaBoss() { const l = this.s.capi[this.zona], hp = this.z.bossHp * 5 ** l, a = this.p.yaw; let x = this.p.x - Math.sin(a) * 7, z = this.p.z - Math.cos(a) * 7; const B = this.L - 4; x = Math.max(-B, Math.min(B, x)); z = Math.max(-B + 3, Math.min(B, z)); if (Math.hypot(x - this.p.x, z - this.p.z) < 4) { x *= -0.3; z = this.p.z > 0 ? -2 : 5; }
      this.boss = { t: this.z, x, z, yaw: Math.atan2(this.p.x - x, this.p.z - z), hp, max: hp, liv: l, st: 'entra', ts: 0, dur: 4, alto: 0, tira: 0, soglia: 0, dir: 1, prossimo: 2.2 }; this.ev('boss', { nome: this.z.boss, liv: l }); }
    stato(st, dur) { const b = this.boss; b.st = st; b.ts = 0; b.dur = dur; this.ev('capoStato', { st }); }
    colpisci(px, pz, f) { if (this.stordito > 0.3) return; this.stordito = 0.85; const dx = this.p.x - px, dz = this.p.z - pz, q = Math.hypot(dx, dz) || 1; this.spinta = { x: dx / q * f, z: dz / q * f }; const b = this.boss; b.hp = Math.min(b.max, b.hp + b.max * 0.015); this.raffica = 0; this.ev('colpito', {}); }
    passoBoss(dt, danno, alto) {
      const b = this.boss, p = this.p, B = this.L - 2.4; b.ts += dt; const dx = p.x - b.x, dz = p.z - b.z, q = Math.hypot(dx, dz) || 1, k = b.k = Math.min(1, b.ts / b.dur); const guarda = r => { b.yaw += giro(Math.atan2(dx, dz) - b.yaw) * Math.min(1, dt * r); }; b.tira = Math.max(0, b.tira - dt * 3);
      if (danno > 0) { b.tira = 1; b.hp -= danno * this.S.caccia * (b.st === 'stordito' ? 2 : 1); const u = 1 - b.hp / b.max, sg = Math.min(2, Math.floor(u * 3)); if (b.hp <= 0) { b.hp = 0; this.palle = []; this.onde = []; b.alto = 0; this.stato('muore', 2.6); return; } if (sg > b.soglia) { b.soglia = sg; b.alto = 0; this.stato('stordito', 3.2); return; } }
      const furia = 1 + b.soglia * 0.3;
      switch (b.st) {
        case 'entra': guarda(4); if (k >= 1) this.stato('vaga', 99); break;
        case 'vaga': { guarda(4); if (this.rnd() < dt * 0.4) b.dir *= -1; const v = 2.5 * furia * (b.tira ? 0.5 : 1) * dt, r = q > 6 ? 1 : q < 4 ? -1 : 0; b.x += (dx / q * r + dz / q * b.dir * 0.8) * v; b.z += (dz / q * r - dx / q * b.dir * 0.8) * v; if ((b.prossimo -= dt * furia) <= 0) { const u = this.rnd(); if (this.zona >= 1 && u < 0.34) this.stato('mollaSalto', 0.75); else if (this.zona >= 2 && u < 0.58) this.stato('mollaCorsa', 0.85); else this.stato('mollaTiro', 0.65); } break; }
        case 'mollaTiro': guarda(6); if (k >= 1) { const n = Math.min(5, 1 + Math.ceil(this.zona / 2) + b.soglia); for (let i = 0; i < n; i++) { const a = Math.atan2(dx, dz) + (i - (n - 1) / 2) * 0.3; this.palle.push({ id: this.uid++, x: b.x + Math.sin(a) * 1.8, z: b.z + Math.cos(a) * 1.8, vx: Math.sin(a) * 8, vz: Math.cos(a) * 8, t: 0, m: i }); } this.ev('tiro', {}); this.stato('tiro', 0.5); } break;
        case 'tiro': if (k >= 1) this.pausa(2); break;
        case 'mollaSalto': guarda(5); if (k >= 1) { b.vx = dx * 0.7; b.vz = dz * 0.7; this.stato('salto', 0.8); } break;
        case 'salto': b.x += b.vx * dt / 0.8 * (q > 2.5 ? 1 : 0); b.z += b.vz * dt / 0.8 * (q > 2.5 ? 1 : 0); b.alto = Math.sin(k * Math.PI) * 3.2; if (k >= 1) { b.alto = 0; this.onde.push({ x: b.x, z: b.z, r: 1.2, id: this.uid++ }); this.ev('tonfo', {}); if (q < 2.4) this.colpisci(b.x, b.z, 9); this.stato('atterra', 0.7); } break;
        case 'atterra': if (k >= 1) this.pausa(2.2); break;
        case 'mollaCorsa': guarda(6); if (k >= 1) { b.vx = dx / q * 13; b.vz = dz / q * 13; this.stato('corsa', 0.9); } break;
        case 'corsa': b.x += b.vx * dt; b.z += b.vz * dt; if (q < 2.3) this.colpisci(b.x - b.vx * 0.1, b.z - b.vz * 0.1, 12); if (k >= 1 || Math.abs(b.x) > B || Math.abs(b.z) > B) { if (k < 1) { this.ev('tonfo', {}); this.stato('stordito', 2); } else this.pausa(2.2); } break;
        case 'stordito': if (k >= 1) this.pausa(1.2); break;
        case 'muore': if (k >= 1) return this.vinciBoss();
      }
      b.x = Math.max(-B, Math.min(B, b.x)); b.z = Math.max(-B, Math.min(B, b.z)); if (b.st !== 'muore' && b.st !== 'entra' && q < 1.9) { p.x = b.x + dx / q * 1.9; p.z = b.z + dz / q * 1.9; }
      for (const o of this.palle) { o.t += dt; o.x += o.vx * dt; o.z += o.vz * dt; if (o.t > 0.12 && Math.hypot(o.x - p.x, o.z - p.z) < 0.75 && alto < 1) { o.t = 99; this.colpisci(o.x - o.vx, o.z - o.vz, 6); } } this.palle = this.palle.filter(o => o.t < 3.4);
      for (const o of this.onde) { const r0 = o.r; o.r += 9 * dt; const d = Math.hypot(o.x - p.x, o.z - p.z); if (d > r0 - 0.3 && d < o.r + 0.3 && alto < 0.35 && !o.fatto) { o.fatto = true; this.colpisci(o.x, o.z, 7); } } this.onde = this.onde.filter(o => o.r < 16);
    }
    pausa(t) { this.boss.prossimo = t * (0.7 + this.rnd() * 0.6); this.stato('vaga', 99); }
    vinciBoss() {
      const s = this.s, n = this.zona, b = this.boss, v = this.z.bossVal * this.S.valore * 3 ** b.liv; this.boss = null; this.incassa(v); s.capi[n]++; s.st.capi++; this.q.v = 1; let bis = 0, prima = false, nuova = false; if (n + 1 > s.primi) { s.primi = n + 1; bis = 1 + n; prima = true; } else if (b.liv > 0) bis = 1;
      s.biscotti += bis; s.biscTot += bis; if (n === s.aperte && n < 6) { s.aperte++; nuova = true; } const fine = n === 6 && !s.finito; if (fine) s.finito = true; this.ev('vinto', { nome: this.z.boss, x: b.x, z: b.z, v, bis, prima, nuova, fine });
    }
  };
  G.Mondo.prototype.cadono = null; const cos = G.Mondo.prototype.genera; G.Mondo.prototype.genera = function () { this.cadono = new Set(); this.mossi = new Set(); cos.call(this); this.cadono.clear(); };
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
