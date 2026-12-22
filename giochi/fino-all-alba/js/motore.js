// Regole del gioco, senza grafica: salvataggio, statistiche, simulazione della notte.
// Gira identico nel browser e in Node (strumenti/bilancia.js lo usa con un bot).
(function (G) {
  const TAU = Math.PI * 2;
  const giro = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  G.giro = giro;

  G.nuovoSalvataggio = () => ({
    v: 1, gen: 0, luce: 0, luceMarea: 0, totale: 0, stelle: {}, perle: 0, perleTot: 0, fondo: {},
    vinti: 0, mare: 1, naufraghi: 0, case: 0, lavoro: { pescatori: 0, vetrai: 0, oliatori: 0, cantori: 0 },
    maree: 0, migliorNotte: 0, traguardi: {}, visti: { velo: 1 }, diario: 0, giocato: 0, ultimo: 0, finito: false,
    st: { ombre: 0, navi: 0, notti: 0, case: 0, fila: 0, oro: 0, pulite: 0 },
    opz: { suono: true, musica: true, numeri: true, ripeti: false, scossa: true },
  });
  // Completa un salvataggio vecchio o parziale con i campi mancanti.
  G.normalizza = s => {
    const b = G.nuovoSalvataggio();
    if (!s || typeof s !== 'object') return b;
    const o = { ...b, ...s };
    for (const k of ['lavoro', 'st', 'opz']) o[k] = { ...b[k], ...(s[k] || {}) };
    for (const k of ['luce', 'luceMarea', 'totale', 'perle', 'naufraghi', 'case', 'vinti', 'migliorNotte', 'giocato', 'ultimo'])
      if (!Number.isFinite(o[k]) || o[k] < 0) o[k] = 0;
    for (const id in o.stelle) if (!G.STELLA[id]) delete o.stelle[id];
    return o;
  };

  G.statistiche = s => {
    const L = id => s.stelle[id] || 0, P = id => s.fondo[id] || 0, W = s.lavoro;
    const tr = Object.keys(s.traguardi).length;
    return {
      forza: (10 + 3 * L('l1')) * (1 + 0.15 * L('l2')) * 1.25 ** L('l5') * 1.3 ** L('l7') * 2 ** L('l8') * 1.35 ** P('forza') * (1 + 0.03 * W.vetrai),
      crit: 0.04 * L('l3'), critX: 3 + 0.5 * L('l4'), boss: (1 + 0.2 * L('l9')) * (1 + 0.3 * P('caccia')), brace: 0.12 * L('l6'),
      largo: 0.23 * (1 + 0.12 * L('t1')), lungo: 300 * (1 + 0.06 * L('t2')), gira: 3.4 * (1 + 0.2 * L('t3')),
      concentra: L('t4') > 0, concX: 1.9 * (1 + 0.2 * L('t5')), lento: 0.09 * L('t8'), retro: 0.25 * L('t6'), lati: 0.2 * L('t7'),
      olio: (28 + 3 * L('o1')) * 1.07 ** L('o6') * (1 + 0.1 * P('olio')) * (1 + 0.01 * W.oliatori), consumo: 0.95 ** L('o2'),
      colpo: 1 - 0.09 * L('o3'), recupero: 0.03 * L('o4'), goccia: 0.08 * L('o5'),
      luce: (1 + 0.2 * L('r1')) * 1.2 ** L('r5') * 1.35 ** L('r7') * 1.5 ** P('luce') * (1 + 0.02 * W.cantori) * (1 + 0.02 * tr),
      folla: 1 + 0.09 * L('r2'), oro: 0.006 * L('r3') + 0.006 * P('oro'), oroX: 12 * (1 + 0.25 * P('oro')), gruppo: 0.08 * L('r4'), fila: 0.003 * L('r6'),
      navi: L('n0') > 0, naviOgni: 15 * 0.92 ** L('n1'), naviVel: 58 * (1 + 0.14 * L('n2')), naviLuce: 1 + 0.4 * L('n4'), naviGente: 1 + L('n3'), naviPaura: 9 * (1 + 0.25 * L('n5')), naviAura: 0.3 * L('n6'),
      campana: L('c1') > 0, campDanno: 1.6 * (1 + 0.6 * L('c2')), campOgni: 8 * 0.91 ** L('c3'), campR: 170 * (1 + 0.14 * L('c4')),
      boe: L('b1'), boeDanno: 0.5 * (1 + 0.4 * L('b2')), boeR: 46 * (1 + 0.14 * L('b3')),
      razzi: L('z1') ? 1 + L('z2') : 0, razziDanno: 3 * (1 + 0.5 * L('z3')), razziOgni: 5 * 0.9 ** L('z4'), catena: 0.06 * L('z5'),
      quota: 1 - 0.08 * P('rotta'), auto: [0, 0.6, 0.8, 1][P('auto')],
    };
  };

  G.costoStella = (s, id, liv) => { const t = G.STELLA[id]; return Math.round(t.costo * t.cresc ** (liv ?? (s.stelle[id] || 0))); };
  G.visibile = (s, id) => { const t = G.STELLA[id]; return !t.da || !!s.stelle[t.da]; };
  G.compraStella = (s, id) => {
    const t = G.STELLA[id], l = s.stelle[id] || 0, c = G.costoStella(s, id);
    if (l >= t.max || s.luce < c || !G.visibile(s, id)) return false;
    s.luce -= c; s.stelle[id] = l + 1; return true;
  };
  G.costoPerla = (s, id) => { const p = G.PERLA[id]; return p.costo + p.passo * (s.fondo[id] || 0); };
  G.compraPerla = (s, id) => {
    const p = G.PERLA[id], c = G.costoPerla(s, id);
    if ((s.fondo[id] || 0) >= p.max || s.perle < c) return false;
    s.perle -= c; s.fondo[id] = (s.fondo[id] || 0) + 1; return true;
  };
  G.posti = s => 4 + 4 * s.case;
  G.costoCasa = s => Math.round(45 * 1.85 ** s.case);
  G.compraCasa = s => {
    const c = G.costoCasa(s); if (s.luce < c) return false;
    s.luce -= c; s.case++; s.st.case = Math.max(s.st.case, s.case); return true;
  };
  G.liberi = s => s.naufraghi - Object.values(s.lavoro).reduce((a, b) => a + b, 0);
  G.assegna = (s, m, d) => {
    d = d > 0 ? Math.min(d, G.liberi(s)) : Math.max(d, -s.lavoro[m]);
    s.lavoro[m] += d; return d;
  };
  // Luce al secondo dei pescatori: proporzionale alla miglior notte di questa marea.
  G.pesca = s => s.lavoro.pescatori ? s.lavoro.pescatori ** 0.8 * 0.0025 * s.migliorNotte / 60 * (1 + 0.4 * (s.fondo.sonno || 0)) : 0;
  G.oreMax = s => 8 + 4 * (s.fondo.sonno || 0);
  G.guadagna = (s, n) => { s.luce += n; s.luceMarea += n; s.totale += n; };
  G.assenza = (s, sec) => { const t = Math.min(sec, G.oreMax(s) * 3600), n = Math.floor(G.pesca(s) * t); if (n > 0) G.guadagna(s, n); return n; };

  G.mareaAperta = s => s.vinti >= 4;
  G.perleMarea = s => Math.floor(1.7 * (s.luceMarea / 3000) ** 0.215);
  G.marea = s => {
    const n = G.perleMarea(s); if (!G.mareaAperta(s) || n < 1) return 0;
    s.perle += n; s.perleTot += n; s.maree++;
    const r = 2 * (s.fondo.radici || 0), k = 0.25 * (s.fondo.porto || 0);
    s.stelle = {}; s.luce = 0; s.luceMarea = 0; s.migliorNotte = 0; s.mare = 1;
    if (r) for (const id of ['l1', 'l2', 't1', 't2', 'o1', 'r1', 'r2', 'n1']) s.stelle[id] = Math.min(r, G.STELLA[id].max);
    s.stelle.n0 = 1; if (!s.stelle.l1) s.stelle.l1 = 1;
    s.case = Math.floor(s.case * k); s.naufraghi = Math.floor(s.naufraghi * k);
    for (const m in s.lavoro) s.lavoro[m] = Math.floor(s.lavoro[m] * k);
    return n;
  };
  G.controllaTraguardi = s => {
    const nuovi = [];
    for (const t of G.TRAGUARDI) if (!s.traguardi[t.id] && t.ok(s)) { s.traguardi[t.id] = 1; nuovi.push(t); }
    return nuovi;
  };

  // ---- La notte ----
  G.Notte = class {
    constructor(s, n, aspetto = 1, rnd = Math.random) {
      this.s = s; this.S = G.statistiche(s); this.m = G.mare(n); this.n = n; this.rnd = rnd;
      const a = Math.min(1.9, Math.max(0.52, aspetto));
      this.hx = 500 * Math.sqrt(a); this.hy = 500 / Math.sqrt(a);
      this.t = 0; this.olioMax = this.olio = this.S.olio; this.recuperato = 0; this.goccia = this.S.goccia > 0;
      this.ang = -Math.PI / 2; this.conc = false; this.concV = 0; this.auto = false;
      this.ombre = []; this.navi = []; this.boss = null; this.eventi = [];
      this.quota = Math.round(this.m.quota * this.S.quota); this.prog = 0;
      this.luce = 0; this.uccise = 0; this.salvate = 0; this.gente = 0; this.fila = 0; this.filaT = 0; this.colpi = 0; this.persoOlio = 0;
      this.prossima = 0.4; this.nave = 5; this.tCamp = 3; this.tRazzi = 2; this.fine = null; this.uid = 1;
      this.mix = Object.entries(this.m.mix); this.mixTot = this.mix.reduce((q, e) => q + e[1], 0);
    }
    ev(k, d) { this.eventi.push({ k, ...d }); }
    bordo() {
      const { hx, hy, rnd } = this, p = rnd() * (hx + hy) * 4;
      if (p < 4 * hx) return [(p % (2 * hx)) - hx, p < 2 * hx ? -hy : hy];
      const q = p - 4 * hx; return [q < 2 * hy ? -hx : hx, (q % (2 * hy)) - hy];
    }
    crea(tipo, x, y, piccola) {
      const d = G.OMBRE[tipo], S = this.S, oro = !piccola && this.rnd() < S.oro;
      // le ombre si fanno più robuste man mano che la notte avanza
      const hp = 9 * this.m.hp * d.hp * (1 + Math.min(1, this.prog / this.quota) * 0.35) * (piccola ? 0.5 : 1);
      const o = { id: this.uid++, tipo, x, y, hp, max: hp, r: d.r * (piccola ? 0.75 : 1), vel: d.vel * (0.88 + this.rnd() * 0.24), oro, cd: 0, lit: 0, br: 0, brD: 0, f: this.rnd() * TAU, t: 0, dir: this.rnd() < 0.5 ? 1 : -1, kx: 0, ky: 0, piccola };
      this.ombre.push(o); return o;
    }
    genera() {
      let q = this.rnd() * this.mixTot, tipo = 'velo';
      for (const [k, w] of this.mix) if ((q -= w) <= 0) { tipo = k; break; }
      const [x, y] = this.bordo(), leg = tipo === 'velo' || tipo === 'guizzo';
      const n = this.rnd() < this.S.gruppo ? (leg ? 5 : 2) : 1;
      for (let i = 0; i < n; i++) this.crea(tipo, x + (i ? (this.rnd() - 0.5) * 110 : 0), y + (i ? (this.rnd() - 0.5) * 110 : 0));
      if (!this.s.visti[tipo]) { this.s.visti[tipo] = 1; this.ev('nuova', { tipo }); }
    }
    creaNave() {
      const S = this.S, a = this.rnd() * TAU;
      let d = Math.min(S.lungo * 0.96, 440);
      const c = Math.abs(Math.cos(a)), z = Math.abs(Math.sin(a));
      d = Math.min(d, (this.hx - 25) / Math.max(c, 0.01), (this.hy - 25) / Math.max(z, 0.01));
      this.navi.push({ id: this.uid++, x: Math.cos(a) * d, y: Math.sin(a) * d, d0: d, paura: 0, lit: false, f: this.rnd() * TAU });
      this.ev('nave', {});
    }
    creaBoss() {
      const [x, y] = this.bordo(), n = this.n;
      const hp = 9 * this.m.hp * (38 + 7 * Math.min(n, 10)) * (n === 10 ? 1.7 : 1);
      this.boss = { id: 0, boss: true, tipo: 'boss', corpo: this.m.corpo, x, y, hp, max: hp, r: n === 10 ? 74 : 52, vel: 30 + n, cd: 0, lit: 0, br: 0, brD: 0, f: 0, t: 0, dir: this.rnd() < 0.5 ? 1 : -1, kx: 0, ky: 0, imm: 0, tImm: 9, tFigli: 4 };
      this.olio = Math.min(this.olioMax, this.olio + this.olioMax * 0.25);
      this.ev('boss', { nome: this.m.boss });
    }
    ferisci(o, d, tipo) {
      if (o.morta || (o.boss && o.imm > 0)) return;
      if (o.boss) d *= this.S.boss;
      if (o.scudo) d *= 0.6;
      let c = false;
      if (tipo !== 'brace' && this.rnd() < this.S.crit) { d *= this.S.critX; c = true; }
      o.hp -= d;
      if (tipo !== 'brace') this.ev('danno', { x: o.x, y: o.y - o.r, d, c });
      if (o.hp <= 0) this.muore(o);
    }
    muore(o) {
      o.morta = true;
      const S = this.S;
      if (o.boss) {
        const v = 60 * this.m.luce * S.luce * (1 + this.olio / this.olioMax);
        this.luce += v; this.ev('luce', { x: o.x, y: o.y, v, grande: true }); this.ev('vinto', { x: o.x, y: o.y });
        for (const q of this.ombre) if (!q.morta) { q.morta = true; this.ev('muore', { x: q.x, y: q.y, r: q.r, tipo: q.tipo }); }
        this.fine = 'alba'; return;
      }
      this.uccise++; this.fila++; this.filaT = 2.5; this.s.st.ombre++;
      if (this.fila > this.s.st.fila) this.s.st.fila = this.fila;
      if (!this.boss && !o.figlia) this.prog += o.tipo === 'mole' || o.tipo === 'relitto' ? 2 : 1;
      let v = G.OMBRE[o.tipo].luce * this.m.luce * S.luce * (o.piccola ? 0.4 : 1) * (1 + S.fila * Math.min(100, this.fila));
      if (o.oro) { v *= S.oroX; this.s.st.oro++; }
      this.luce += v; this.ev('muore', { x: o.x, y: o.y, r: o.r, tipo: o.tipo, oro: o.oro }); this.ev('luce', { x: o.x, y: o.y, v, oro: o.oro });
      if (S.recupero && this.recuperato < this.olioMax * 0.4) { this.olio = Math.min(this.olioMax, this.olio + S.recupero); this.recuperato += S.recupero; }
      if (o.tipo === 'mole') for (let i = 0; i < 3; i++) { const q = this.crea('velo', o.x + Math.cos(i * 2.1) * 24, o.y + Math.sin(i * 2.1) * 24, true); q.figlia = true; }
      if (S.catena && !o.scoppio && this.rnd() < S.catena) this.esplode(o.x, o.y, 75, S.forza * 1.5, true);
    }
    esplode(x, y, r, d, catena) {
      this.ev('scoppio', { x, y, r });
      for (const o of this.tutte()) if (Math.hypot(o.x - x, o.y - y) < r + o.r) { if (catena) o.scoppio = true; this.ferisci(o, d, 'area'); }
    }
    tutte() { return this.boss && !this.boss.morta ? [...this.ombre, this.boss] : this.ombre.slice(); }

    // mira automatica: la direzione che copre più minacce
    miraAuto() {
      let best = -1, ang = this.ang; const S = this.S, L = S.lungo * 1.05;
      const cand = [];
      for (const o of this.tutte()) { const d = Math.hypot(o.x, o.y); if (d - o.r < L && !(o.boss && o.imm > 0)) cand.push([Math.atan2(o.y, o.x), (o.boss ? 5 : 1 + 90 / (d + 25)) * (o.tipo === 'relitto' ? 2 : 1)]); }
      for (const n of this.navi) cand.push([Math.atan2(n.y, n.x), 1.5 + n.paura / S.naviPaura * 1.2]);
      for (const c of cand) {
        let q = 0; for (const e of cand) if (Math.abs(giro(e[0] - c[0])) < S.largo) q += e[1];
        q -= Math.abs(giro(c[0] - this.ang)) * 0.45;
        if (q > best) { best = q; ang = c[0]; }
      }
      return ang;
    }
    // quanto il fascio illumina il punto: 0 = buio, altrimenti moltiplicatore della forza
    illumina(x, y, r) {
      const d = Math.hypot(x, y); if (d > this.lungo + r) return 0;
      const a = Math.atan2(y, x), m = Math.asin(Math.min(1, r / Math.max(d, 1))) * 0.8;
      const S = this.S, q = giro(a - this.ang);
      if (Math.abs(q) < this.largo + m) return this.conc ? S.concX : 1;
      if (S.retro && Math.abs(giro(q + Math.PI)) < this.largo + m) return S.retro;
      if (S.lati && Math.abs(Math.abs(q) - Math.PI / 2) < this.largo + m) return S.lati;
      return 0;
    }

    passo(dt, inp) {
      if (this.fine) return;
      const S = this.S, rnd = this.rnd;
      this.t += dt;
      // mira
      let mira = inp && inp.ang, forzaAuto = 1;
      this.auto = false;
      if (mira == null && S.auto) { this.tAuto = (this.tAuto || 0) - dt; if (this.tAuto <= 0) { this.angAuto = this.miraAuto(); this.tAuto = 0.22; } mira = this.angAuto; forzaAuto = S.auto; this.auto = true; }
      if (mira != null) { const q = giro(mira - this.ang), mx = S.gira * dt; this.ang = giro(this.ang + Math.max(-mx, Math.min(mx, q))); }
      this.conc = !!(S.concentra && ((inp && inp.conc) || (this.auto && this.boss)));
      this.concV += ((this.conc ? 1 : 0) - this.concV) * Math.min(1, dt * 12);
      this.largo = S.largo * (1 - 0.55 * this.concV); this.lungo = S.lungo * (1 + 0.15 * this.concV);
      const forza = S.forza * forzaAuto;
      // olio
      this.olio -= dt * S.consumo * (this.conc ? 1.4 : 1);
      // arrivi
      this.prossima -= dt;
      if (this.prossima <= 0 && this.ombre.length < 130) {
        this.genera();
        const ritmo = (0.95 + 0.05 * Math.min(this.n, 12)) * S.folla * (1 + Math.min(0.8, this.t / 90)) * (this.boss ? 0.55 : 1);
        this.prossima = (0.6 + rnd() * 0.8) / ritmo;
      }
      if (!this.boss && this.prog >= this.quota) this.creaBoss();
      if (S.navi) { this.nave -= dt; if (this.nave <= 0 && this.navi.length < 4) { this.creaNave(); this.nave = S.naviOgni * (0.8 + rnd() * 0.4); } }
      if (this.fila && (this.filaT -= dt) <= 0) this.fila = 0;

      const nebbie = this.ombre.filter(o => o.tipo === 'nebbia');
      const boe = this.posBoe = [];
      for (let i = 0; i < S.boe; i++) { const a = this.t * 0.55 + i * TAU / S.boe; boe.push([Math.cos(a) * 185, Math.sin(a) * 185]); }

      for (const o of this.tutte()) {
        if (o.morta) continue;
        o.t += dt; o.cd -= dt;
        const d = Math.hypot(o.x, o.y) || 1;
        o.scudo = o.tipo !== 'nebbia' && nebbie.some(q => Math.hypot(q.x - o.x, q.y - o.y) < 95);
        // luce
        let k = this.illumina(o.x, o.y, o.r);
        if (k && o.tipo === 'vetro' && !this.conc) k *= 0.5;
        o.lit = k ? Math.min(1, o.lit + dt * 9) : Math.max(0, o.lit - dt * 5);
        if (o.cd <= 0) {
          let dn = k * forza * 0.2;
          for (const b of boe) if (Math.hypot(b[0] - o.x, b[1] - o.y) < S.boeR + o.r) { dn += forza * S.boeDanno * 0.2; o.lit = 1; }
          if (S.naviAura) for (const n of this.navi) if (Math.hypot(n.x - o.x, n.y - o.y) < 80) dn += forza * S.naviAura * 0.2;
          if (dn > 0) { o.cd = 0.2; if (S.brace && k) { o.br = 2; o.brD = forza * S.brace; } this.ferisci(o, dn, 'luce'); if (o.morta) continue; }
        }
        if (o.br > 0 && !k) { o.br -= dt; this.ferisci(o, o.brD * dt, 'brace'); if (o.morta) continue; }
        if (o.tipo === 'medusa' && !k && o.hp < o.max) o.hp = Math.min(o.max, o.hp + o.max * 0.12 * dt);
        this.muovi(o, d, k, dt);
        // tocca il faro
        if (Math.hypot(o.x, o.y) < 26 + o.r * 0.6) {
          const perso = 1.7 * (o.boss ? 3.2 : G.OMBRE[o.tipo].colpo * (o.piccola ? 0.5 : 1)) * S.colpo;
          this.olio -= perso; this.persoOlio += perso; this.colpi++; this.fila = 0;
          this.ev('colpo', { x: o.x, y: o.y, perso });
          if (o.boss) { const a = Math.atan2(o.y, o.x); o.kx = Math.cos(a) * 900; o.ky = Math.sin(a) * 900; o.x = Math.cos(a) * 90; o.y = Math.sin(a) * 90; }
          else o.morta = true;
        }
      }
      // navi
      for (const n of this.navi) {
        const d = Math.hypot(n.x, n.y); n.lit = this.illumina(n.x, n.y, 16) > 0; n.f += dt;
        if (n.lit) { const v = S.naviVel * dt; n.x -= n.x / d * v; n.y -= n.y / d * v; n.paura = Math.max(0, n.paura - dt * 0.5); }
        else n.paura += dt;
        if (d < 48) {
          n.via = true; this.salvate++; this.s.st.navi++;
          const v = 9 * this.m.luce * S.luce * S.naviLuce; this.luce += v;
          const posto = G.posti(this.s) - this.s.naufraghi, g = Math.max(0, Math.min(S.naviGente, posto)); this.s.naufraghi += g; this.gente += g;
          this.ev('salva', { x: n.x, y: n.y, g }); this.ev('luce', { x: n.x, y: n.y, v, grande: true });
        } else if (n.paura > S.naviPaura) { n.via = true; this.ev('persa', { x: n.x, y: n.y }); }
      }
      if (this.navi.some(n => n.via)) this.navi = this.navi.filter(n => !n.via);
      // campana e razzi
      if (S.campana && (this.tCamp -= dt) <= 0) {
        this.tCamp = S.campOgni; this.ev('campana', { r: S.campR });
        for (const o of this.tutte()) { const d = Math.hypot(o.x, o.y) || 1; if (d < S.campR + o.r) { this.ferisci(o, forza * S.campDanno, 'area'); const f = o.boss ? 60 : 330; o.kx = o.x / d * f; o.ky = o.y / d * f; } }
      }
      if (S.razzi && (this.tRazzi -= dt) <= 0) {
        const b = this.tutte().filter(o => !o.morta && !(o.boss && o.imm > 0));
        if (b.length) { this.tRazzi = S.razziOgni; for (let i = 0; i < S.razzi; i++) { const o = b[rnd() * b.length | 0]; this.ev('razzo', { x: o.x, y: o.y }); this.esplode(o.x, o.y, 78, forza * S.razziDanno); } }
      }
      if (this.ombre.some(o => o.morta)) this.ombre = this.ombre.filter(o => !o.morta);
      if (this.olio <= 0 && !this.fine) {
        if (this.goccia) { this.goccia = false; this.olio = this.olioMax * S.goccia; this.ev('goccia', {}); }
        else { this.olio = 0; this.fine = 'buio'; }
      }
    }
    muovi(o, d, k, dt) {
      const ux = -o.x / d, uy = -o.y / d, S = this.S;
      let v = o.vel * (k ? 1 - S.lento * (o.boss ? 0.4 : 1) : 1), lat = 0, avanti = 1;
      if (o.boss) return this.muoviBoss(o, d, v, dt);
      switch (o.tipo) {
        case 'guizzo': lat = Math.sin(o.t * 5 + o.f) * 1.1; break;
        case 'medusa': v *= 0.4 + 1.3 * Math.max(0, Math.sin(o.t * 2.4 + o.f)) ** 2; break;
        case 'corvo': lat = o.dir * 0.95 * Math.min(1, d / 150); avanti = 0.33; break;
        case 'abissale': v = (o.t + o.f) % 2.6 < 0.55 ? o.vel : 3; break;
        case 'relitto': if ((o.fig = (o.fig ?? 2.5) - dt) <= 0 && this.ombre.length < 110) { o.fig = 3.2; const q = this.crea('velo', o.x, o.y, true); q.figlia = true; } break;
        default: lat = Math.sin(o.t * 1.3 + o.f) * 0.25;
      }
      o.x += (ux * avanti - uy * lat) * v * dt + o.kx * dt; o.y += (uy * avanti + ux * lat) * v * dt + o.ky * dt;
      const a = Math.exp(-5 * dt); o.kx *= a; o.ky *= a;
    }
    muoviBoss(o, d, v, dt) {
      const ux = -o.x / d, uy = -o.y / d, c = o.corpo; let lat = 0, av = 1;
      if (c === 'serpe') { lat = o.dir * 1.9; av = 0.5 + 0.3 * Math.sin(o.t); }
      else if (c === 'corvo') { lat = o.dir * 3; av = Math.sin(o.t * 0.9) > 0.55 ? 3 : 0.25; }
      else if (c === 'medusa') { v *= 0.5 + 1.6 * Math.max(0, Math.sin(o.t * 1.7)); lat = 0.8 * Math.sin(o.t * 0.5); }
      else if (c === 'piovra') { lat = o.dir * 0.9; av = 0.8; }
      else if (c === 'buio') { lat = o.dir * 0.7; av = 0.75; }
      else lat = Math.sin(o.t * 0.7) * 0.8;
      if (d > 430) { av = 1.6; lat *= 0.4; }
      // si immerge: dal secondo mare in poi, per pochi secondi è irraggiungibile
      if (this.n >= 2) { if (o.imm > 0) { o.imm -= dt; if (o.imm <= 0) this.ev('emerge', { x: o.x, y: o.y }); } else if ((o.tImm -= dt) <= 0) { o.imm = 1.7; o.tImm = 8; this.ev('immerge', { x: o.x, y: o.y }); if (this.rnd() < 0.5) o.dir *= -1; } }
      if ((o.tFigli -= dt) <= 0 && this.ombre.length < 90) {
        o.tFigli = o.corpo === 'buio' ? 3.2 : 5;
        const t = o.corpo === 'buio' ? this.mix[this.rnd() * this.mix.length | 0][0] : this.n > 3 && this.rnd() < 0.35 ? this.m.nuova || 'velo' : 'velo';
        for (let i = 0; i < (t === 'velo' ? 3 : 1); i++) this.crea(t, o.x + (this.rnd() - 0.5) * 90, o.y + (this.rnd() - 0.5) * 90);
      }
      o.x += (ux * av - uy * lat) * v * dt + o.kx * dt; o.y += (uy * av + ux * lat) * v * dt + o.ky * dt;
      o.x = Math.max(-this.hx, Math.min(this.hx, o.x)); o.y = Math.max(-this.hy, Math.min(this.hy, o.y));
      o.a = Math.atan2(uy * av + ux * lat, ux * av - uy * lat);
      const a = Math.exp(-4 * dt); o.kx *= a; o.ky *= a;
    }

    // Chiude la notte: versa il raccolto nel salvataggio e restituisce il riepilogo.
    chiudi() {
      const s = this.s, L = Math.floor(this.luce); let perle = 0, primo = false;
      G.guadagna(s, L); s.st.notti++;
      if (L > s.migliorNotte) s.migliorNotte = L;
      if (this.fine === 'alba') {
        if (!this.colpi) s.st.pulite++;
        if (this.n > s.vinti) { primo = true; s.vinti = this.n; perle = this.n <= 10 ? 1 + Math.floor(this.n / 2) : 6; s.perle += perle; s.perleTot += perle; if (this.n === 10) s.finito = true; s.mare = G.ultimoMare(s); }
      }
      return { esito: this.fine, luce: L, uccise: this.uccise, salvate: this.salvate, gente: this.gente, perso: this.persoOlio, durata: this.t, perle, primo, n: this.n, prog: Math.min(1, this.prog / this.quota), boss: this.boss ? Math.max(0, this.boss.hp / this.boss.max) : null };
    }
  };
  G.ultimoMare = s => s.finito ? s.vinti + 1 : Math.min(10, s.vinti + 1);
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
