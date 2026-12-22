// Regole del gioco senza grafica: salvataggio, statistiche e simulazione di una zona vista dall'alto (x, z).
// Gira uguale nel browser e in Node (strumenti/bilancia.js).
(function (G) {
  const TAU = Math.PI * 2;
  const UN = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'De'];
  G.num = n => {
    if (n < 10 && n % 1 > 0.05) return n.toFixed(1).replace('.', ',');
    if (n < 1e4) return Math.floor(n).toLocaleString('it-IT', { useGrouping: 'always' });
    if (n >= 1e36) return n.toExponential(2).replace('.', ',').replace('e+', 'e');
    const i = Math.floor(Math.log10(n) / 3 + 1e-9), v = n / 1000 ** i, d = v < 10 ? 100 : v < 100 ? 10 : 1;
    return String(Math.floor(v * d) / d).replace('.', ',') + ' ' + UN[i];
  };
  const giro = G.giro = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };

  G.nuovoSalvataggio = () => ({
    v: 1, gen: 0, monete: 0, moneteGiro: 0, totale: 0, pot: {}, bisc: {}, biscotti: 0, biscTot: 0, zona: 0, aperte: 0, pulito: [0, 0, 0, 0, 0, 0, 0], capi: [0, 0, 0, 0, 0, 0, 0], primi: 0,
    album: {}, giri: 0, ritmo: 0, giocato: 0, ultimo: 0, finito: false, visto: {}, st: { presi: 0, oro: 0, capi: 0, svuoti: 0 },
    opz: { suono: true, musica: true, sempre: false, mira: 1, inverti: false },
  });
  G.normalizza = s => {
    const b = G.nuovoSalvataggio(); if (!s || typeof s !== 'object') return b;
    const o = { ...b, ...s, st: { ...b.st, ...(s.st || {}) }, opz: { ...b.opz, ...(s.opz || {}) } };
    for (const k of ['monete', 'moneteGiro', 'totale', 'biscotti', 'biscTot', 'aperte', 'primi', 'ritmo', 'giocato', 'ultimo', 'giri']) if (!Number.isFinite(o[k]) || o[k] < 0) o[k] = 0;
    for (const k of ['pulito', 'capi']) o[k] = b[k].map((_, i) => Number.isFinite(o[k] && o[k][i]) ? o[k][i] : 0);
    o.aperte = Math.min(6, o.aperte); o.zona = Math.max(0, Math.min(o.aperte, o.zona | 0)); return o;
  };
  G.stelleDi = (s, id) => { const n = s.album[id] || 0; let k = 0; while (k < 5 && n >= G.STELLE_ALBUM[k]) k++; return k; };
  G.stelleTot = s => { let k = 0; for (const id in s.album) k += G.stelleDi(s, id); return k; };
  G.statistiche = s => {
    const L = k => s.pot[k] || 0, B = k => s.bisc[k] || 0;
    return {
      forza: 10 * G.fForza(L('forza')) * 1.5 ** B('forza'), sacco: 16 * G.fSacco(L('sacco')) * 1.4 ** B('sacco'),
      raggio: 5 * (1 + 0.08 * L('raggio')), cono: 0.34 * (1 + 0.12 * L('cono')), passo: 6 * (1 + 0.07 * L('gambe')),
      valore: G.fValore(L('valore')) * 1.5 ** B('valore') * (1 + 0.02 * G.stelleTot(s)), turbo: L('turbo') ? 5 + L('turbo') : 0,
      oro: 0.007 * L('oro') + 0.007 * B('oro'), robot: L('robot'), robotF: 0.2 + 0.06 * L('robotF'), secco: 0.02 * L('secco'),
      ricresci: 1 + 0.2 * L('ricresci'), tubo: 0.012 * L('tubo'), caccia: 1 + 0.2 * L('caccia'), onda: 0.25 * L('onda'), fretta: 1 - 0.09 * B('fretta'),
    };
  };
  G.costo = (s, id, l) => { const u = G.POTENZ[id]; return Math.round(u.costo * u.cresc ** (l ?? (s.pot[id] || 0))); };
  G.aperto = (s, id) => s.aperte >= G.POTENZ[id].zona || !!s.pot[id];
  G.compra = (s, id) => { const u = G.POTENZ[id], l = s.pot[id] || 0, c = G.costo(s, id); if ((u.max && l >= u.max) || s.monete < c || !G.aperto(s, id)) return false; s.monete -= c; s.pot[id] = l + 1; return true; };
  G.costoB = (s, id) => { const b = G.BISC[id]; return b.costo + b.passo * (s.bisc[id] || 0); };
  G.compraB = (s, id) => { const c = G.costoB(s, id); if ((s.bisc[id] || 0) >= G.BISC[id].max || s.biscotti < c) return false; s.biscotti -= c; s.bisc[id] = (s.bisc[id] || 0) + 1; return true; };
  G.guadagna = (s, n) => { s.monete += n; s.moneteGiro += n; s.totale += n; };
  // robottini a gioco chiuso: una parte del ritmo recente del giocatore
  G.renditaVia = s => (s.pot.robot || 0) * 0.02 * s.ritmo * (1 + 0.5 * (s.bisc.sonno || 0));
  G.oreMax = s => 8 + 4 * (s.bisc.sonno || 0);
  G.assenza = (s, sec) => { const n = Math.floor(G.renditaVia(s) * Math.min(sec, G.oreMax(s) * 3600)); if (n > 0) G.guadagna(s, n); return n; };

  G.puoRimettere = s => s.primi >= 4;
  G.biscottiOra = s => Math.floor(1.8 * (s.moneteGiro / 60000) ** 0.17);
  G.rimetti = s => {
    const n = G.biscottiOra(s); if (!G.puoRimettere(s) || n < 1) return 0;
    s.biscotti += n; s.biscTot += n; s.giri++; s.monete = s.moneteGiro = 0; s.ritmo = 0; s.pot = {}; s.zona = s.aperte = 0; s.pulito = s.pulito.map(() => 0); s.capi = s.capi.map(() => 0);
    const a = 5 * (s.bisc.avvio || 0); if (a) s.pot = { forza: a, sacco: a, valore: a }; if (s.bisc.robot) s.pot.robot = s.bisc.robot; return n;
  };

  G.Mondo = class {
    constructor(s, zona, rnd = Math.random) {
      this.s = s; this.rnd = rnd; this.zona = zona; this.z = G.ZONE[zona]; this.S = G.statistiche(s); this.L = this.z.lato;
      this.p = { x: 0, z: 3, yaw: 0 }; this.trita = { x: 0, z: -this.L + 5, r: 3.6 };
      this.oggetti = []; this.robot = []; this.palle = []; this.boss = null; this.eventi = []; this.uid = 1; this.max = 105;
      this.sacco = 0; this.contenuto = 0; this.carica = 0; this.turboT = 0; this.tNuovo = 0; this.stordito = 0; this.pieno = false; this.soffio = false; this.t = 0; this.tScarico = 0; this.finestra = 0; this.monT = 0;
      for (let i = 0; i < this.max; i++) this.crea(); this.sistemaRobot();
    }
    aggiorna() { this.S = G.statistiche(this.s); this.sistemaRobot(); }
    sistemaRobot() { while (this.robot.length < this.S.robot) { const a = this.robot.length * 1.1; this.robot.push({ x: this.trita.x + Math.cos(a) * 4, z: this.trita.z + 3 + Math.sin(a) * 2, yaw: 0, o: null, k: this.robot.length }); } }
    ev(k, d) { this.eventi.push({ k, ...d }); }
    get quota() { return this.z.quota * this.S.fretta * (1 + 0.5 * Math.min(4, this.s.capi[this.zona])); }
    scegliTipo() { let q = this.rnd() * this.z.freqTot; for (const t of this.z.tipi) if ((q -= t.freq) <= 0) return t; return this.z.tipi[0]; }
    crea() {
      let t = this.scegliTipo(), x, z, k = 0;
      // gli oggetti ancora troppo grossi non devono mai riempire la zona, altrimenti non resta niente da aspirare
      const grosso = q => q.hp > this.S.forza * 6; if (grosso(t) && this.oggetti.filter(o => grosso(o.t)).length >= 26) { const ok = this.z.tipi.filter(q => !grosso(q) && !q.scappa); t = ok.length ? ok[this.rnd() * ok.length | 0] : this.z.tipi[0]; } const B = this.L - 1.2 - t.r;
      do { x = (this.rnd() * 2 - 1) * B; z = (this.rnd() * 2 - 1) * B; } while (++k < 14 && (Math.hypot(x - this.p.x, z - this.p.z) < (this.t ? 9 : 2.5) || Math.hypot(x - this.trita.x, z - this.trita.z) < 5.5 || (t.r > 0.6 && this.oggetti.some(o => o.r > 0.6 && Math.hypot(o.x - x, o.z - z) < o.r + t.r))));
      const o = { id: this.uid++, t, x, z, yaw: this.rnd() * TAU, hp: t.hp, r: t.r, oro: this.rnd() < this.S.oro, sc: 0.88 + this.rnd() * 0.26, tira: 0, nato: this.t, f: this.rnd() * TAU, dir: this.rnd() * TAU, bloc: 0 };
      this.oggetti.push(o); return o;
    }
    nelCono(o, extra = 0) {
      const dx = o.x - this.p.x, dz = o.z - this.p.z, d = Math.hypot(dx, dz), R = this.S.raggio * (this.turboT > 0 ? 1.4 : 1);
      if (d - o.r > R + extra) return 0; if (d < 1.1 + o.r * 0.5) return 1;
      // yaw 0 guarda verso -z
      return Math.abs(giro(Math.atan2(-dx, -dz) - this.p.yaw)) < this.S.cono + Math.asin(Math.min(1, o.r / d)) * 0.9 ? 1 : 0;
    }
    prendi(o, daRobot) {
      o.morto = true; const s = this.s, v = o.t.val * this.S.valore * (o.oro ? 15 : 1);
      const prima = G.stelleDi(s, o.t.id); s.album[o.t.id] = (s.album[o.t.id] || 0) + 1; const poi = G.stelleDi(s, o.t.id); if (poi > prima) this.ev('figurina', { t: o.t, stelle: poi });
      s.st.presi++; if (o.oro) s.st.oro++;
      if (!this.boss) s.pulito[this.zona] += o.t.pul;
      if (daRobot) { this.incassa(v); this.ev('robot', { o, v, r: daRobot }); return; }
      this.sacco += o.t.vol; this.contenuto += v; if (!this.turboT) this.carica = Math.min(1, this.carica + 0.018 + 0.006 * o.t.i);
      this.ev('preso', { o, v });
      if (this.S.onda) for (const q of this.oggetti) if (!q.morto && Math.hypot(q.x - o.x, q.z - o.z) < 3.2 + q.r) { q.hp -= o.t.hp * this.S.onda; q.tira = 1; if (q.hp <= 0) { q.hp = 1e-6; } }
    }
    incassa(v) { G.guadagna(this.s, v); this.monT += v; }
    turbo() { if (this.S.turbo && this.carica >= 1 && this.turboT <= 0) { this.turboT = this.S.turbo; this.carica = 0; this.ev('turbo', {}); return true; } return false; }
    // mov: [avanti, destra] tra -1 e 1; asp: sta aspirando
    passo(dt, inp) {
      const S = this.S, p = this.p, L = this.L; this.t += dt;
      if (inp.yaw != null) p.yaw = inp.yaw;
      this.stordito = Math.max(0, this.stordito - dt); if (this.turboT > 0) { this.turboT -= dt; if (this.turboT <= 0) { this.turboT = 0; this.ev('turboFine', {}); } }
      let [a, d] = inp.mov || [0, 0]; const m = Math.hypot(a, d); if (m > 1) { a /= m; d /= m; }
      const v = S.passo * (this.stordito > 0 ? 0.3 : 1) * dt, sn = Math.sin(p.yaw), cs = Math.cos(p.yaw);
      p.x += (-sn * a + cs * d) * v; p.z += (-cs * a - sn * d) * v;
      if (this.boss && this.boss.t.bossId === 'buconero' && this.boss.fuori > 1.2) { const q = Math.hypot(this.boss.x - p.x, this.boss.z - p.z) || 1; p.x += (this.boss.x - p.x) / q * 1.5 * dt; p.z += (this.boss.z - p.z) / q * 1.5 * dt; }
      for (const o of this.oggetti) if (o.r > 0.6) { const dx = p.x - o.x, dz = p.z - o.z, q = Math.hypot(dx, dz), R = o.r * 0.8 + 0.35; if (q < R && q > 0.001) { p.x = o.x + dx / q * R; p.z = o.z + dz / q * R; } }
      { const dx = p.x - this.trita.x, dz = p.z - this.trita.z, q = Math.hypot(dx, dz); if (q < 1.9 && q > 0.001) { p.x = this.trita.x + dx / q * 1.9; p.z = this.trita.z + dz / q * 1.9; } }
      p.x = Math.max(-L + 0.8, Math.min(L - 0.8, p.x)); p.z = Math.max(-L + 0.8, Math.min(L - 0.8, p.z));
      // aspirazione
      this.pieno = this.sacco >= S.sacco; this.soffio = !!inp.asp; this.preda = 0; this.troppo = null;
      const forza = S.forza * (this.turboT > 0 ? 3 : 1);
      for (const o of this.oggetti) {
        if (o.morto) continue; o.tira = Math.max(0, o.tira - dt * 4);
        if (inp.asp && !this.pieno && this.nelCono(o)) {
          if (o.t.hp > forza * 6) { o.bloc = 0.3; this.troppo = o; }
          else {
            this.preda++; o.tira = 1; o.hp -= forza * dt; if (S.secco && this.rnd() < S.secco * dt) { o.hp = 0; this.ev('secco', { o }); }
            const dx = p.x - o.x, dz = p.z - o.z, q = Math.hypot(dx, dz) || 1, k = Math.min(q - 0.9, (1.2 + 2.6 * (1 - Math.max(0, o.hp) / o.t.hp)) * dt); if (k > 0) { o.x += dx / q * k; o.z += dz / q * k; }
            o.yaw += giro(Math.atan2(dx, dz) - o.yaw) * Math.min(1, dt * 8);
            if (o.hp <= 0) { this.prendi(o); this.pieno = this.sacco >= S.sacco; if (this.pieno) this.ev('pieno', {}); }
          }
        } else if (o.hp < o.t.hp) o.hp = Math.min(o.t.hp, o.hp + o.t.hp * 0.25 * dt);
        o.bloc = Math.max(0, o.bloc - dt);
        if (o.t.scappa && !o.morto) { // conigli: scappano se ti avvicini
          const dx = o.x - p.x, dz = o.z - p.z, q = Math.hypot(dx, dz) || 1; let vv = 1;
          if (q < 7) { o.dir = Math.atan2(dx, dz) + Math.sin(this.t * 2 + o.f) * 0.7; vv = 3.6; } else if (this.rnd() < dt * 0.6) o.dir = this.rnd() * TAU;
          o.salta = vv; if (o.tira) vv *= 0.45; o.x += Math.sin(o.dir) * vv * dt; o.z += Math.cos(o.dir) * vv * dt; if (!o.tira) o.yaw = o.dir;
          const B = L - 1.5; if (Math.abs(o.x) > B || Math.abs(o.z) > B) { o.x = Math.max(-B, Math.min(B, o.x)); o.z = Math.max(-B, Math.min(B, o.z)); o.dir = Math.atan2(-o.x, -o.z); }
        }
      }
      // scarico: vicino alla Trita, oppure da solo con il tubo
      const vicino = Math.hypot(p.x - this.trita.x, p.z - this.trita.z) < this.trita.r;
      this.scarica = vicino && this.sacco > 0;
      if (this.sacco > 0) {
        const q = vicino ? Math.min(1, dt / Math.max(0.05, 0.7 - this.tScarico)) : Math.min(1, S.tubo * dt * S.sacco / this.sacco);
        if (vicino) this.tScarico += dt;
        if (q > 0) { const c = this.contenuto * q; this.contenuto -= c; this.sacco -= this.sacco * q; this.incassa(c); if (vicino) this.ev('monete', { v: c }); if (this.sacco < 1e-3 * S.sacco || (vicino && this.tScarico > 0.7)) { this.incassa(this.contenuto); this.contenuto = this.sacco = 0; if (vicino) { this.s.st.svuoti++; this.ev('svuotato', {}); } } }
      }
      if (!vicino) this.tScarico = 0;
      // robottini
      for (const r of this.robot) {
        if (!r.o || r.o.morto) { r.o = null; let b = 1e9; for (const o of this.oggetti) { if (o.morto || o.t.scappa || o.t.hp > S.forza * S.robotF * 5) continue; const q = Math.hypot(o.x - r.x, o.z - r.z) - o.t.i * 1.6 + ((o.id * 7 + r.k * 13) % 5); if (q < b) { b = q; r.o = o; } } if (!r.o) continue; }
        const o = r.o, dx = o.x - r.x, dz = o.z - r.z, q = Math.hypot(dx, dz) || 1; r.yaw += giro(Math.atan2(dx, dz) - r.yaw) * Math.min(1, dt * 5); r.lav = q < 0.9 + o.r;
        if (r.lav) { o.hp -= S.forza * S.robotF * dt + (o.hp < o.t.hp ? o.t.hp * 0.25 * dt : 0); o.tira = Math.max(o.tira, 0.6); if (o.hp <= 0) this.prendi(o, r); } else { r.x += dx / q * 2.6 * dt; r.z += dz / q * 2.6 * dt; }
      }
      if (this.oggetti.some(o => o.morto)) this.oggetti = this.oggetti.filter(o => !o.morto);
      this.tNuovo -= dt; if (this.tNuovo <= 0 && this.oggetti.length < this.max) { this.tNuovo = 0.42 / S.ricresci; this.crea(); }
      // capo
      if (!this.boss && this.s.pulito[this.zona] >= this.quota) this.creaBoss(); if (this.boss) this.passoBoss(dt, inp, forza);
      for (const b of this.palle) { b.t += dt; b.x += b.vx * dt; b.z += b.vz * dt; if (Math.hypot(b.x - p.x, b.z - p.z) < 0.85 && b.t > 0.15) { b.t = 99; this.stordito = 0.9; const c = this.contenuto * 0.12; this.contenuto -= c; this.sacco *= 0.88; this.ev('colpito', { b }); } }
      this.palle = this.palle.filter(b => b.t < 3.2);
      // ritmo di guadagno, per la rendita a gioco chiuso
      this.finestra += dt; if (this.finestra >= 60) this.misuraRitmo();
    }
    misuraRitmo() { const r = this.monT / this.finestra; this.s.ritmo = this.s.ritmo ? this.s.ritmo * 0.6 + r * 0.4 : r; this.finestra = this.monT = 0; }
    // si cambia zona: quello che c'è nel sacco viene pagato lo stesso
    esci() { if (this.contenuto > 0) this.incassa(this.contenuto); this.contenuto = this.sacco = 0; if (this.finestra > 15) this.misuraRitmo(); }
    creaBoss() {
      const l = this.s.capi[this.zona], a = this.rnd() * TAU; const hp = this.z.bossHp * 6 ** l;
      this.boss = { t: this.z, x: Math.cos(a) * this.L * 0.5, z: Math.sin(a) * this.L * 0.4 + 2, yaw: 0, hp, max: hp, r: 1.9, fuori: 0, tTiro: 3, tira: 0, dir: this.rnd() < 0.5 ? 1 : -1, tDir: 3, liv: l };
      this.ev('boss', { nome: this.z.boss, liv: l });
    }
    passoBoss(dt, inp, forza) {
      const b = this.boss, p = this.p, S = this.S; b.fuori += dt; const dx = p.x - b.x, dz = p.z - b.z, q = Math.hypot(dx, dz) || 1; b.yaw += giro(Math.atan2(dx, dz) - b.yaw) * Math.min(1, dt * 4);
      if (b.fuori < 1.4) return;
      b.tira = Math.max(0, b.tira - dt * 3);
      if (inp.asp && this.nelCono(b, 1)) { b.tira = 1; b.hp -= forza * S.caccia * dt; } else b.hp = Math.min(b.max, b.hp + b.max * 0.012 * dt);
      if (b.hp <= 0) return this.vinciBoss();
      if ((b.tDir -= dt) <= 0) { b.tDir = 2 + this.rnd() * 3; if (this.rnd() < 0.5) b.dir *= -1; }
      const v = 3 * (b.tira ? 0.45 : 1) * dt, r = q > 6.5 ? 1 : q < 4.2 ? -1 : 0; b.x += (dx / q * r + dz / q * b.dir * 0.8) * v; b.z += (dz / q * r - dx / q * b.dir * 0.8) * v;
      const B = this.L - 2.5; b.x = Math.max(-B, Math.min(B, b.x)); b.z = Math.max(-B, Math.min(B, b.z));
      if ((b.tTiro -= dt) <= 0) { b.tTiro = Math.max(1.3, 2.6 - 0.15 * this.zona); const n = this.zona >= 3 ? 3 : 1; for (let i = 0; i < n; i++) { const a = Math.atan2(dx, dz) + (i - (n - 1) / 2) * 0.34; this.palle.push({ id: this.uid++, x: b.x + Math.sin(a) * 1.5, z: b.z + Math.cos(a) * 1.5, vx: Math.sin(a) * 7.5, vz: Math.cos(a) * 7.5, t: 0 }); } this.ev('tiro', { b }); }
    }
    vinciBoss() {
      const s = this.s, n = this.zona, b = this.boss, v = this.z.bossVal * this.S.valore * 4 ** b.liv; this.boss = null; this.palle = []; this.incassa(v); s.capi[n]++; s.st.capi++; s.pulito[n] = 0; let bis = 0, prima = false, nuova = false;
      if (n + 1 > s.primi) { s.primi = n + 1; bis = 1 + n; prima = true; } else if (b.liv > 0) bis = 1;
      s.biscotti += bis; s.biscTot += bis; if (n === s.aperte && n < 6) { s.aperte++; nuova = true; } const fine = n === 6 && !s.finito; if (fine) s.finito = true;
      this.ev('vinto', { nome: this.z.boss, x: b.x, z: b.z, v, bis, prima, nuova, fine });
    }
  };
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
