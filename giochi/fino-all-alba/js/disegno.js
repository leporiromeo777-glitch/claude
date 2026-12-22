// Disegno su canvas: il mare di notte (G.Scena) e la veduta del porto (G.porto).
(function (G) {
  const TAU = Math.PI * 2;
  const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
  const CREMA = '#fff1c9', ROSSO = '#e4573d';
  const caso = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

  function onda(c, x, y, w, col, sp) {
    c.strokeStyle = col; c.lineWidth = sp; c.beginPath(); c.moveTo(x - w, y);
    c.quadraticCurveTo(x - w / 2, y - w * 0.32, x, y); c.quadraticCurveTo(x + w / 2, y - w * 0.32, x + w, y); c.stroke();
  }

  G.Scena = class {
    constructor(tela) { this.tela = tela; this.c = tela.getContext('2d'); this.part = []; this.num = []; this.cerchi = []; this.scie = {}; this.scossa = 0; this.lampo = 0; this.t = 0; this.numeri = true; this.trema = true; }
    misura() {
      const r = this.tela.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.W = Math.max(1, r.width); this.H = Math.max(1, r.height); this.dpr = dpr;
      this.tela.width = Math.round(this.W * dpr); this.tela.height = Math.round(this.H * dpr);
      this.sporco = true;
    }
    aspetto() { return this.W / Math.max(1, this.H); }
    scala(N) { this.k = Math.min(this.W / (2 * N.hx), this.H / (2 * N.hy)); this.cx = this.W / 2; this.cy = this.H / 2; }
    inizia(N) { this.N = N; this.part = []; this.num = []; this.cerchi = []; this.scie = {}; this.alba = 0; this.sporco = true; this.scala(N); }
    fondali() {
      const N = this.N, [h, s] = N.m.tinta, W = this.W, H = this.H, R = Math.hypot(W, H) / 2;
      const fai = (chiaro) => {
        const t = document.createElement('canvas'); t.width = this.tela.width; t.height = this.tela.height;
        const c = t.getContext('2d'); c.scale(this.dpr, this.dpr);
        const g = c.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, R);
        if (chiaro) { g.addColorStop(0, hsl(h - 14, s + 10, 66)); g.addColorStop(0.45, hsl(h, s + 6, 48)); g.addColorStop(1, hsl(h + 12, s + 4, 34)); }
        else { g.addColorStop(0, hsl(h, s, 15)); g.addColorStop(0.5, hsl(h + 6, s, 10)); g.addColorStop(1, hsl(h + 14, s, 6)); }
        c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round';
        const passo = 46 * Math.max(0.6, this.k * 1.3);
        for (let y = 0, i = 0; y < H + passo; y += passo * 0.62, i++) for (let x = (i % 2) * passo * 0.8; x < W + passo; x += passo * 1.7) {
          const q = caso(i * 91 + x * 0.37), w = passo * (0.22 + q * 0.3);
          if (q < 0.18) continue;
          onda(c, x + q * 16, y + caso(x + i) * 12, w, chiaro ? hsl(h - 10, s + 14, q > 0.8 ? 86 : 72, q > 0.8 ? 0.85 : 0.5) : hsl(h, s, 22, 0.5), chiaro ? 2 : 1.4);
        }
        return t;
      };
      this.buio = fai(false); this.giorno = fai(true); this.sporco = false;
    }
    evento(e) {
      const p = this.part;
      const scintille = (n, x, y, v, col, r = 3) => { if (p.length > 420) n = Math.ceil(n / 4); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, q = v * (0.3 + Math.random()); p.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, t: 0, T: 0.4 + Math.random() * 0.5, r: r * (0.5 + Math.random()), col }); } };
      switch (e.k) {
        case 'muore': scintille(e.oro ? 22 : 7 + e.r * 0.25, e.x, e.y, 90 + e.r, e.oro ? '#ffd23e' : CREMA); this.cerchi.push({ x: e.x, y: e.y, r: e.r, R: e.r * 2.2, t: 0, T: 0.35, col: CREMA }); break;
        case 'luce': { const n = e.grande ? 14 : e.oro ? 8 : 2; if (p.length < 500) for (let i = 0; i < n; i++) p.push({ x: e.x + (Math.random() - 0.5) * 20, y: e.y + (Math.random() - 0.5) * 20, vx: (Math.random() - 0.5) * 260, vy: (Math.random() - 0.5) * 260, t: 0, T: 1.6, r: e.oro ? 5 : 3.4, col: e.oro ? '#ffd23e' : '#fff8dd', casa: true }); if (e.grande || e.oro) this.num.push({ x: e.x, y: e.y - 20, s: '+' + G.num(e.v), t: 0, T: 1.4, z: 24, col: e.oro ? '#ffd23e' : CREMA }); break; }
        case 'danno': if (this.numeri && this.num.length < (e.c ? 22 : 12)) this.num.push({ x: e.x + (Math.random() - 0.5) * 18, y: e.y, s: G.num(e.d), t: 0, T: e.c ? 0.8 : 0.5, z: e.c ? 21 : 13, col: e.c ? '#ffe27a' : 'rgba(255,248,225,.8)' }); break;
        case 'colpo': this.scossa = Math.min(14, this.scossa + 5 + e.perso); scintille(14, e.x, e.y, 160, ROSSO, 4); this.num.push({ x: e.x, y: e.y - 40, s: '−' + e.perso.toFixed(1).replace('.', ',') + ' s', t: 0, T: 1, z: 20, col: '#ff9c86' }); break;
        case 'scoppio': this.cerchi.push({ x: e.x, y: e.y, r: 8, R: e.r, t: 0, T: 0.4, col: ROSSO, pieno: true }); scintille(9, e.x, e.y, 190, '#ff9c6b', 3.4); break;
        case 'razzo': p.push({ x: 0, y: 0, vx: e.x * 5, vy: e.y * 5, t: 0, T: 0.2, r: 5, col: '#ffb08f', dritto: true }); break;
        case 'campana': this.cerchi.push({ x: 0, y: 0, r: 30, R: e.r, t: 0, T: 0.55, col: CREMA, sp: 7 }); break;
        case 'salva': scintille(24, e.x, e.y, 150, '#ffffff'); this.cerchi.push({ x: 0, y: 0, r: 40, R: 130, t: 0, T: 0.7, col: '#ffffff', sp: 4 }); break;
        case 'persa': this.cerchi.push({ x: e.x, y: e.y, r: 30, R: 6, t: 0, T: 0.8, col: 'rgba(255,255,255,.5)', sp: 2 }); this.num.push({ x: e.x, y: e.y, s: 'nave perduta', t: 0, T: 1.4, z: 17, col: 'rgba(255,255,255,.7)' }); break;
        case 'emerge': case 'immerge': this.cerchi.push({ x: e.x, y: e.y, r: 20, R: 110, t: 0, T: 0.8, col: 'rgba(255,255,255,.6)', sp: 4 }); break;
        case 'boss': this.scossa = 16; break;
        case 'goccia': this.lampo = 1; break;
        case 'vinto': scintille(90, e.x, e.y, 420, CREMA, 6); this.scossa = 16; this.lampo = 1; this.alba = 0.001; break;
      }
    }
    fascio(N, a, largo, lungo, alfa) {
      const c = this.c;
      c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, lungo, a - largo, a + largo); c.closePath(); c.clip();
      c.globalAlpha = alfa; c.drawImage(this.giorno, -N.hx - this.ox, -N.hy - this.oy, this.W / this.k, this.H / this.k); c.restore();
    }
    disegna(dt) {
      const N = this.N, c = this.c; if (!N) return;
      this.scala(N); if (this.sporco) this.fondali(); this.t += dt;
      const k = this.k; this.ox = this.W / 2 / k - N.hx; this.oy = this.H / 2 / k - N.hy;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.drawImage(this.buio, 0, 0);
      this.scossa *= Math.exp(-7 * dt); const sx = this.trema ? (Math.random() - 0.5) * this.scossa : 0, sy = this.trema ? (Math.random() - 0.5) * this.scossa : 0;
      c.setTransform(this.dpr * k, 0, 0, this.dpr * k, this.dpr * (this.cx + sx), this.dpr * (this.cy + sy));
      const [h, s] = N.m.tinta, S = N.S; this.h = h; this.s = s;
      const vivo = N.fine === 'buio' ? Math.max(0, 1 - (this.spento = (this.spento || 0) + dt) * 1.4) : (this.spento = 0, 1);
      const poco = N.olio / N.olioMax < 0.15 && !N.fine ? 0.82 + 0.18 * Math.sin(this.t * 22) * Math.sin(this.t * 7) : 1, F = vivo * poco;
      const largo = N.largo || S.largo, lungo = N.lungo || S.lungo;
      if (F > 0.01) {
        if (S.retro) this.fascio(N, N.ang + Math.PI, largo, lungo, F * (0.2 + S.retro * 0.6));
        if (S.lati) for (const q of [-1, 1]) this.fascio(N, N.ang + q * Math.PI / 2, largo, lungo, F * (0.2 + S.lati * 0.6));
        this.fascio(N, N.ang, largo * 1.28, lungo * 1.05, F * 0.35);
        this.fascio(N, N.ang, largo, lungo, F);
        // cuore caldo del fascio
        const g = c.createRadialGradient(0, 0, 20, 0, 0, lungo);
        g.addColorStop(0, `rgba(255,241,201,${0.75 * F})`); g.addColorStop(0.35, `rgba(255,241,201,${(0.2 + 0.25 * N.concV) * F})`); g.addColorStop(1, `rgba(255,241,201,${0.25 * N.concV * F})`);
        c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, lungo, N.ang - largo, N.ang + largo); c.fill();
      }
      for (const n of N.navi) this.nave(n, S);
      if (N.posBoe) for (const b of N.posBoe) this.boa(b, S.boeR);
      for (const o of N.ombre) if (!o.morta) this.ombra(o);
      if (N.boss && !N.boss.morta) this.mostro(N.boss);
      this.faro(N, F);
      this.effetti(dt);
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.lampo > 0.01) { c.fillStyle = `rgba(255,246,220,${this.lampo * 0.7})`; c.fillRect(0, 0, this.W, this.H); this.lampo *= Math.exp(-3.5 * dt); }
      if (this.alba) { // il cielo si apre
        this.alba = Math.min(1, this.alba + dt * 0.45); const a = this.alba, g = c.createLinearGradient(0, this.H, 0, this.H * (1 - a * 1.2));
        g.addColorStop(0, `rgba(255,190,120,${0.85 * a})`); g.addColorStop(0.4, `rgba(240,120,110,${0.55 * a})`); g.addColorStop(1, 'rgba(120,70,130,0)');
        c.fillStyle = g; c.fillRect(0, 0, this.W, this.H);
      }
    }
    effetti(dt) {
      const c = this.c;
      for (const q of this.cerchi) { q.t += dt; const u = Math.min(1, q.t / q.T), e = 1 - (1 - u) ** 3; c.globalAlpha = 1 - u; c.beginPath(); c.arc(q.x, q.y, q.r + (q.R - q.r) * e, 0, TAU); if (q.pieno) { c.fillStyle = q.col; c.globalAlpha = (1 - u) * 0.5; c.fill(); } c.strokeStyle = q.col; c.lineWidth = q.sp || 2.5; c.stroke(); }
      this.cerchi = this.cerchi.filter(q => q.t < q.T);
      for (const p of this.part) {
        p.t += dt;
        if (p.casa) { const d = Math.hypot(p.x, p.y) || 1, a = 1500 * p.t; p.vx += (-p.x / d * a - p.vx * 3) * dt; p.vy += (-p.y / d * a - p.vy * 3) * dt; if (d < 24) p.t = p.T; }
        else if (!p.dritto) { p.vx *= 1 - 2.5 * dt; p.vy *= 1 - 2.5 * dt; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        c.globalAlpha = p.casa ? 0.95 : Math.max(0, 1 - p.t / p.T); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.casa ? p.r : p.r * (1 - 0.6 * p.t / p.T), 0, TAU); c.fill();
      }
      this.part = this.part.filter(p => p.t < p.T);
      c.textAlign = 'center'; const z = Math.max(1, 0.62 / this.k);
      for (const n of this.num) { n.t += dt; const u = n.t / n.T; c.globalAlpha = Math.max(0, 1 - u * u); c.fillStyle = n.col; c.font = `800 ${n.z * z}px "Alegreya Sans", sans-serif`; c.fillText(n.s, n.x, n.y - u * 34); }
      this.num = this.num.filter(n => n.t < n.T); c.globalAlpha = 1;
    }
    faro(N, F) {
      const c = this.c, t = this.t, [h, s] = N.m.tinta;
      const roccia = (r, col, w = 0) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, q = r * (0.9 + 0.22 * caso((i % 14) + 3)) + Math.sin(t * 1.6 + i) * w; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } c.fill(); };
      roccia(48, hsl(h, s + 10, 80, 0.35), 2.5); roccia(42, hsl(h + 20, 16, 20)); roccia(34, hsl(h + 20, 14, 30));
      c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(4, 5, 23, 0, TAU); c.fill();
      for (const [r, col] of [[23, '#f6efe0'], [18.5, ROSSO], [14, '#f6efe0']]) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }
      c.fillStyle = '#2b2430'; c.beginPath(); c.arc(0, 0, 10.5, 0, TAU); c.fill();
      c.save(); c.rotate(N.ang); c.fillStyle = F > 0.05 ? `rgba(255,244,205,${0.4 + 0.6 * F})` : '#6d6470'; c.beginPath(); c.arc(0, 0, 8, -1.2, 1.2); c.lineTo(-4, 0); c.fill(); c.restore();
      // olio rimasto, come un anello intorno alla torre
      const q = Math.max(0, N.olio / N.olioMax); c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.arc(0, 0, 30, 0, TAU); c.stroke();
      if (q > 0) { c.strokeStyle = q < 0.2 ? '#ff7a5c' : CREMA; c.beginPath(); c.arc(0, 0, 30, -Math.PI / 2, -Math.PI / 2 + q * TAU); c.stroke(); } c.lineCap = 'butt';
    }
    boa(b, R) { const c = this.c; c.fillStyle = 'rgba(255,241,201,.16)'; c.beginPath(); c.arc(b[0], b[1], R, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,241,201,.22)'; c.beginPath(); c.arc(b[0], b[1], R * 0.6, 0, TAU); c.fill(); c.fillStyle = ROSSO; c.beginPath(); c.arc(b[0], b[1], 9, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(b[0], b[1], 4.5, 0, TAU); c.fill(); }
    nave(n, S) {
      const c = this.c, dir = n.x > 0 ? -1 : 1, u = n.paura / S.naviPaura; c.save(); c.translate(n.x, n.y + Math.sin(n.f * 2) * 2); c.scale(dir * 1.25, 1.25); c.rotate(Math.sin(n.f * 1.7) * 0.06);
      const chiaro = n.lit; c.globalAlpha = chiaro ? 1 : 0.8;
      c.fillStyle = chiaro ? '#7a3b2c' : '#4b3b46'; c.beginPath(); c.moveTo(-20, 4); c.lineTo(21, 4); c.quadraticCurveTo(16, 15, 9, 15); c.lineTo(-13, 15); c.quadraticCurveTo(-19, 12, -20, 4); c.fill();
      c.fillStyle = chiaro ? '#fffaf0' : '#a79fb0'; c.beginPath(); c.moveTo(1, -26); c.quadraticCurveTo(18, -12, 17, 1); c.lineTo(1, 1); c.fill();
      c.fillStyle = chiaro ? ROSSO : '#7d5866'; c.beginPath(); c.moveTo(-2, -20); c.quadraticCurveTo(-14, -8, -15, 1); c.lineTo(-2, 1); c.fill();
      c.fillStyle = '#ffd977'; c.beginPath(); c.arc(-17, 0, 3, 0, TAU); c.fill(); c.restore();
      if (u > 0.03) { c.lineWidth = 4; c.strokeStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(n.x, n.y, 34, 0, TAU); c.stroke(); c.strokeStyle = u > 0.6 ? '#ff7a5c' : '#fff'; c.beginPath(); c.arc(n.x, n.y, 34, -Math.PI / 2, -Math.PI / 2 + (1 - u) * TAU); c.stroke(); }
    }
    occhi(x, y, d, r, o) {
      const c = this.c; if ((this.t * 0.7 + o.f) % 3.1 < 0.12) return; // battito
      c.fillStyle = o.oro ? '#ffd23e' : o.lit > 0.4 ? '#fff' : '#e9f2d8';
      for (const q of [-1, 1]) { c.beginPath(); c.ellipse(x + q * d, y, r, r * 1.35, q * 0.25, 0, TAU); c.fill(); }
    }
    corpo(o) { const h = this.h, L = o.lit; return o.oro ? `hsl(44,85%,${22 + 22 * L}%)` : hsl(h + 24, 32 + 10 * L, 17 - 7 * L, 0.55 + 0.45 * L); }
    ombra(o) {
      const c = this.c, r = o.r, t = o.t, L = o.lit, a = Math.atan2(-o.y, -o.x); c.save(); c.translate(o.x + (L > 0.5 ? (Math.random() - 0.5) * 2.5 : 0), o.y);
      if (L > 0.05) { c.strokeStyle = `rgba(255,214,140,${L * 0.9})`; c.lineWidth = 3.5; } else { c.strokeStyle = 'transparent'; c.lineWidth = 0; }
      c.fillStyle = this.corpo(o); const riga = () => { c.fill(); if (L > 0.05) c.stroke(); };
      switch (o.tipo) {
        case 'guizzo': { c.save(); c.rotate(a + Math.sin(t * 5 + o.f) * 0.5); const w = Math.sin(t * 16) * 5; c.beginPath(); c.moveTo(r * 1.5, 0); c.quadraticCurveTo(0, -r, -r * 1.1, 0); c.lineTo(-r * 2, -r * 0.8 + w); c.lineTo(-r * 1.7, w * 0.4); c.lineTo(-r * 2, r * 0.8 + w); c.lineTo(-r * 1.1, 0); c.quadraticCurveTo(0, r, r * 1.5, 0); riga(); c.fillStyle = '#e9f2d8'; c.beginPath(); c.arc(r * 0.6, -r * 0.15, 2.8, 0, TAU); c.fill(); c.restore(); break; }
        case 'medusa': { const p = 1 + 0.14 * Math.sin(t * 4.8 + o.f); c.beginPath(); c.arc(0, 0, r * p, Math.PI, 0); for (let i = 0; i < 4; i++) { const x = r * p * (1 - i * 0.5); c.quadraticCurveTo(x - r * 0.12, r * 0.5, x - r * 0.5 * p, 0); } riga(); c.lineWidth = 3; c.strokeStyle = this.corpo(o); for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * r * 0.5, 2); c.quadraticCurveTo(i * r * 0.5 + Math.sin(t * 3 + i) * 10, r, i * r * 0.55, r * 1.7); c.stroke(); } this.occhi(0, -r * 0.35, r * 0.34, 3, o); break; }
        case 'corvo': { c.save(); c.rotate(a + o.dir * 1.2); const w = Math.sin(t * 9 + o.f) * 0.55; c.beginPath(); c.moveTo(r * 1.3, 0); c.quadraticCurveTo(r * 0.3, -r * 0.4, -r * 0.1, -r * (1.9 - Math.abs(w))); c.lineTo(-r * 0.7, -r * 0.6); c.lineTo(-r * 1.5, 0); c.lineTo(-r * 0.7, r * 0.6); c.lineTo(-r * 0.1, r * (1.9 - Math.abs(w))); c.quadraticCurveTo(r * 0.3, r * 0.4, r * 1.3, 0); riga(); c.fillStyle = '#e9f2d8'; for (const q of [-1, 1]) { c.beginPath(); c.arc(r * 0.6, q * 3.5, 2.4, 0, TAU); c.fill(); } c.restore(); break; }
        case 'vetro': { c.rotate(Math.sin(t + o.f) * 0.4); const h = this.h; c.beginPath(); c.moveTo(0, -r * 1.35); c.lineTo(r, 0); c.lineTo(0, r * 1.35); c.lineTo(-r, 0); c.closePath(); riga(); c.fillStyle = hsl(h, 40, 80, 0.2 + 0.4 * L); c.beginPath(); c.moveTo(0, -r * 1.35); c.lineTo(r, 0); c.lineTo(0, 0); c.fill(); c.fillStyle = hsl(h, 40, 92, 0.1 + 0.3 * L); c.beginPath(); c.moveTo(0, r * 1.35); c.lineTo(-r, 0); c.lineTo(0, 0); c.fill(); this.occhi(0, 0, r * 0.36, 2.8, o); break; }
        case 'relitto': { c.rotate(Math.sin(t * 0.8) * 0.12); c.beginPath(); c.moveTo(-r * 1.3, -r * 0.1); c.lineTo(r * 1.35, -r * 0.35); c.quadraticCurveTo(r, r * 0.8, r * 0.4, r * 0.7); c.lineTo(-r * 0.9, r * 0.7); c.closePath(); riga(); c.beginPath(); c.moveTo(-4, 0); c.lineTo(3, -r * 1.5); c.lineTo(9, -r * 1.45); c.lineTo(5, 0); c.fill(); c.beginPath(); c.moveTo(7, -r * 1.35); c.lineTo(r * 0.8, -r * 0.9); c.lineTo(r * 0.45, -r * 0.75); c.lineTo(r * 0.7, -r * 0.45); c.lineTo(5, -r * 0.4); c.fill(); this.occhi(0, r * 0.2, r * 0.4, 4, o); break; }
        case 'nebbia': { c.fillStyle = hsl(this.h, 14, 76, 0.13 + 0.1 * L); c.beginPath(); c.arc(0, 0, 95, 0, TAU); c.fill(); c.fillStyle = hsl(this.h, 14, 70 - 45 * L, 0.45 + 0.3 * L); for (let i = 0; i < 6; i++) { const q = i / 6 * TAU + t * 0.3; c.beginPath(); c.arc(Math.cos(q) * r * 0.7, Math.sin(q) * r * 0.45, r * 0.62, 0, TAU); c.fill(); } this.occhi(0, 0, r * 0.35, 3.6, o); break; }
        case 'abissale': { const sc = (t + o.f) % 2.6 < 0.55; c.save(); c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); c.beginPath(); c.moveTo(r * 1.2, sc ? -r * 0.7 : -r * 0.2); c.quadraticCurveTo(0, -r * 1.3, -r, -r * 0.2); c.lineTo(-r * 1.7, -r * 0.7); c.lineTo(-r * 1.6, r * 0.6); c.lineTo(-r, r * 0.2); c.quadraticCurveTo(0, r * 1.3, r * 1.2, sc ? r * 0.7 : r * 0.3); c.lineTo(r * 0.5, 0); c.closePath(); riga(); c.strokeStyle = this.corpo(o); c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(r, -r * 2, r * 1.6, -r); c.stroke(); c.fillStyle = '#bff7e6'; c.beginPath(); c.arc(r * 1.6, -r, 4 + Math.sin(t * 5), 0, TAU); c.fill(); c.fillStyle = '#e9f2d8'; c.beginPath(); c.arc(r * 0.35, -r * 0.4, 3.4, 0, TAU); c.fill(); c.restore(); break; }
        default: { // velo e mole: macchia con coda
          const n = o.tipo === 'mole' ? 12 : 9, ux = Math.cos(a), uy = Math.sin(a); c.beginPath();
          for (let i = 0; i <= n; i++) { const q = i / n * TAU, die = Math.max(0, -(Math.cos(q) * ux + Math.sin(q) * uy)), rr = r * (1 + 0.1 * Math.sin(q * 3 + t * 3 + o.f) + (o.tipo === 'mole' ? 0.14 * (i % 2) : 0.75 * die ** 3)); const x = Math.cos(q) * rr, y = Math.sin(q) * rr; if (!i) c.moveTo(x, y); else c.lineTo(x, y); }
          c.lineJoin = 'round'; riga(); this.occhi(ux * r * 0.25, uy * r * 0.25, r * 0.36, r * 0.17 + 0.8, o);
          if (o.tipo === 'mole') { c.beginPath(); c.arc(0, -r * 0.5, 3.4, 0, TAU); c.fill(); }
        }
      }
      c.restore();
      if (o.hp < o.max * 0.98 && o.r > 16) { c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(o.x - r, o.y + r + 7, r * 2, 4); c.fillStyle = CREMA; c.fillRect(o.x - r, o.y + r + 7, r * 2 * Math.max(0, o.hp / o.max), 4); }
    }
    mostro(o) {
      const c = this.c, r = o.r, t = o.t, a = o.a ?? 0, sotto = o.imm > 0; o.f = 0.3;
      const col = o.lit > 0.3 ? hsl(this.h + 24, 40, 9) : hsl(this.h + 24, 34, 19);
      c.save(); c.globalAlpha = sotto ? 0.22 : 1; c.fillStyle = col; c.strokeStyle = `rgba(255,214,140,${o.lit * 0.9})`; c.lineWidth = 5; c.lineJoin = 'round';
      const tent = (n, lung, w) => { c.save(); c.strokeStyle = col; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const q = i / n * TAU + Math.sin(t * 0.7) * 0.2; for (let j = 0, x = Math.cos(q) * r * 0.6, y = Math.sin(q) * r * 0.6, d = q; j < 6; j++) { const x2 = x + Math.cos(d) * lung, y2 = y + Math.sin(d) * lung; c.lineWidth = w * (1 - j / 6.5); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); x = x2; y = y2; d += Math.sin(t * 2.2 + i * 1.3 + j * 0.8) * 0.45; } } c.restore(); };
      const macchia = (R, n, amp) => { c.beginPath(); for (let i = 0; i <= n; i++) { const q = (i % n) / n * TAU, rr = R * (1 + amp * Math.sin(q * 4 + t * 2) + amp * 0.6 * Math.sin(q * 7 - t * 3)); c[i ? 'lineTo' : 'moveTo'](Math.cos(q) * rr, Math.sin(q) * rr); } c.fill(); if (o.lit > 0.05) c.stroke(); };
      if (o.corpo === 'serpe') {
        const sc = this.scie[0] = this.scie[0] || []; const u = sc[0]; if (!u || Math.hypot(u[0] - o.x, u[1] - o.y) > 8) { sc.unshift([o.x, o.y]); if (sc.length > 44) sc.pop(); }
        for (let i = sc.length - 1; i >= 0; i--) { const q = 1 - i / 46; c.beginPath(); c.arc(sc[i][0], sc[i][1], r * 0.62 * q + 4, 0, TAU); c.fill(); if (i % 5 === 2) { c.save(); c.fillStyle = hsl(this.h + 24, 40, o.lit > 0.3 ? 22 : 28); c.beginPath(); c.arc(sc[i][0], sc[i][1], r * 0.22 * q, 0, TAU); c.fill(); c.restore(); } }
        c.translate(o.x, o.y); c.rotate(a); c.beginPath(); c.moveTo(r * 1.15, 0); c.quadraticCurveTo(r * 0.6, -r * 0.8, -r * 0.5, -r * 0.6); c.lineTo(-r * 0.5, r * 0.6); c.quadraticCurveTo(r * 0.6, r * 0.8, r * 1.15, 0); c.fill(); if (o.lit > 0.05) c.stroke(); c.rotate(Math.PI / 2); this.occhi(0, -r * 0.4, r * 0.3, 7, o);
      } else if (o.corpo === 'balena') {
        c.translate(o.x, o.y); c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); const w = Math.sin(t * 2.5) * 12;
        c.beginPath(); c.moveTo(r * 1.5, r * 0.1); c.quadraticCurveTo(r * 1.4, -r * 0.9, 0, -r * 0.8); c.quadraticCurveTo(-r, -r * 0.5, -r * 1.7, w * 0.4); c.lineTo(-r * 2.3, -r * 0.55 + w); c.lineTo(-r * 2.05, w); c.lineTo(-r * 2.3, r * 0.55 + w); c.lineTo(-r * 1.7, w * 0.4 + 8); c.quadraticCurveTo(-r * 0.8, r * 0.8, r * 0.4, r * 0.75); c.quadraticCurveTo(r * 1.3, r * 0.7, r * 1.5, r * 0.1); c.fill(); if (o.lit > 0.05) c.stroke();
        c.strokeStyle = hsl(this.h, 25, 60, 0.6); c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(r * 1.25 - i * 6, r * (0.3 + i * 0.1)); c.lineTo(r * 0.2 + i * 5, r * (0.38 + i * 0.1)); c.stroke(); }
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(r * 0.85, -r * 0.12, 6, 9, 0, 0, TAU); c.fill();
      } else if (o.corpo === 'corvo') {
        c.translate(o.x, o.y); c.rotate(a); const w = r * (2.4 - 0.9 * Math.abs(Math.sin(t * 4))); c.beginPath(); c.moveTo(r * 1.3, 0); c.quadraticCurveTo(r * 0.5, -r * 0.5, 0, -w); for (let i = 1; i < 5; i++) c.lineTo(-r * 0.25 * i - (i % 2) * 14, -w * (1 - i * 0.2)); c.lineTo(-r * 1.6, 0); for (let i = 4; i > 0; i--) c.lineTo(-r * 0.25 * i - (i % 2) * 14, w * (1 - i * 0.2)); c.lineTo(0, w); c.quadraticCurveTo(r * 0.5, r * 0.5, r * 1.3, 0); c.fill(); if (o.lit > 0.05) c.stroke(); c.rotate(Math.PI / 2); this.occhi(0, -r * 0.6, 12, 6, o);
      } else if (o.corpo === 'medusa') {
        c.translate(o.x, o.y); const p = 1 + 0.1 * Math.sin(t * 3.4), R = r * 1.2 * p; c.save(); c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 7; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * R * 0.26, 0); c.bezierCurveTo(i * R * 0.3 + Math.sin(t * 2 + i) * 22, r, i * R * 0.3 - Math.sin(t * 2 + i) * 22, r * 1.6, i * R * 0.36, r * 2.3); c.stroke(); } c.restore();
        c.beginPath(); c.arc(0, 0, R, Math.PI, 0); for (let i = 0; i < 6; i++) { const x = R * (1 - i / 3); c.quadraticCurveTo(x - R / 6, r * 0.45, x - R / 3, 0); } c.fill(); if (o.lit > 0.05) c.stroke(); c.fillStyle = hsl(this.h, 45, 60, 0.3); c.beginPath(); c.arc(0, -4, R * 0.6, Math.PI, 0); c.fill(); this.occhi(0, -R * 0.36, R * 0.3, 7, o);
      } else if (o.corpo === 'piovra') { c.translate(o.x, o.y); tent(8, 25, 20); macchia(r, 16, 0.05); this.occhi(0, 0, r * 0.38, 9, o); }
      else { c.translate(o.x, o.y); c.globalAlpha *= 0.5; macchia(r * 1.75, 22, 0.1); c.globalAlpha = sotto ? 0.22 : 1; tent(11, 30, 24); macchia(r * 1.15, 20, 0.08); for (let i = 0; i < 9; i++) { const q = i * 2.4 + t * 0.15, d = r * 0.28 * Math.sqrt(i + 0.4); o.f = i * 0.7; this.occhi(Math.cos(q) * d, Math.sin(q) * d, 7, 3 + (i % 3) * 1.6, o); } }
      c.restore();
    }
  };

  // ---- Veduta del porto (schermata principale) ----
  G.porto = function (tela, t, s) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), r = tela.getBoundingClientRect(), W = r.width, H = r.height; if (W < 2 || H < 2) return;
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr); if (tela.width !== pw || tela.height !== ph) { tela.width = pw; tela.height = ph; }
    const c = tela.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); const giorno = s.finito;
    const oriz = H * 0.62, u = Math.min(W / 900, H / 640) * 0.98 + 0.1;
    let g = c.createLinearGradient(0, 0, 0, oriz);
    const cielo = giorno ? ['#5b6f9e', '#d98a8a', '#ffcf94'] : ['#10262f', '#1a4550', '#3d7a78']; cielo.forEach((x, i) => g.addColorStop(i / 2, x)); c.fillStyle = g; c.fillRect(0, 0, W, oriz + 1);
    if (!giorno) for (let i = 0; i < 90; i++) { const x = caso(i) * W, y = caso(i + 200) * oriz * 0.85; c.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(t * 0.6 + i)); c.fillStyle = '#f2f6df'; c.beginPath(); c.arc(x, y, caso(i + 50) * 1.4 + 0.4, 0, TAU); c.fill(); } c.globalAlpha = 1;
    const lx = W * (W > 760 ? 0.5 : 0.24), ly = giorno ? oriz - 6 : H * 0.2, lr = giorno ? 74 * u : 34 * u; // luna o sole
    c.fillStyle = giorno ? '#fff0c2' : '#f4efd4'; c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.fill(); if (!giorno) { c.fillStyle = '#163b46'; c.beginPath(); c.arc(lx + lr * 0.42, ly - lr * 0.18, lr * 0.9, 0, TAU); c.fill(); }
    // coste lontane
    for (const [q, col, am] of [[0.05, giorno ? '#c58a94' : '#2c6264', 26], [0.55, giorno ? '#9a6f86' : '#214f55', 40]]) { c.fillStyle = col; c.beginPath(); c.moveTo(0, oriz + 2); for (let x = 0; x <= W; x += 12) c.lineTo(x, oriz - (am * u) * Math.max(0, Math.sin(x / W * 5 + q * 9) * 0.6 + Math.sin(x / W * 13 + q * 4) * 0.25)); c.lineTo(W, oriz + 2); c.fill(); }
    g = c.createLinearGradient(0, oriz, 0, H); (giorno ? ['#f2a98a', '#7a6a90', '#3f4f78'] : ['#2f716f', '#174751', '#0c2933']).forEach((x, i) => g.addColorStop(i / 2, x)); c.fillStyle = g; c.fillRect(0, oriz, W, H - oriz);
    c.lineCap = 'round'; for (let i = 0; i < 70; i++) { const q = caso(i + 9), y = oriz + 8 + (H - oriz) * q * q, w = 8 + 40 * q, x = (caso(i + 77) * (W + 100) + t * 6 * (0.3 + q)) % (W + 100) - 50, rif = Math.abs(x - lx) < 60 * u * (1 + q); onda(c, x, y, w * 0.6, rif ? 'rgba(255,244,214,.55)' : giorno ? 'rgba(255,220,200,.25)' : 'rgba(150,215,205,.2)', 1.6 + q); }
    // scogliera
    const bx = W * (W > 760 ? 0.72 : 0.6), T = oriz - 60 * u;
    const lamp = [bx + 60 * u, T - 236 * u];
    if (!giorno) { const a = Math.PI + Math.sin(t * 0.25) * 0.38 + 0.02; c.save(); c.translate(...lamp); for (const [w, al] of [[0.13, 0.14], [0.075, 0.3]]) { const g2 = c.createRadialGradient(0, 0, 5, 0, 0, W); g2.addColorStop(0, `rgba(255,244,205,${al * 2.4})`); g2.addColorStop(1, 'rgba(255,244,205,0)'); c.fillStyle = g2; for (const e of [0, Math.PI]) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, W * 1.2, a + e - w, a + e + w); c.fill(); } } c.restore(); }
    const R1 = giorno ? '#6a5470' : '#1b3a40', R2 = giorno ? '#4b4060' : '#122a31', V = giorno ? '#7f8a62' : '#2a5a4c';
    c.fillStyle = R1; c.beginPath(); c.moveTo(bx - 330 * u, H); c.lineTo(bx - 300 * u, oriz + 40 * u); c.lineTo(bx - 210 * u, oriz + 8 * u); c.lineTo(bx - 120 * u, oriz - 14 * u); c.lineTo(bx - 40 * u, T); c.lineTo(bx + 150 * u, T - 6 * u); c.lineTo(W + 40, T + 34 * u); c.lineTo(W + 40, H); c.fill();
    c.fillStyle = V; c.beginPath(); c.moveTo(bx - 300 * u, oriz + 40 * u); c.lineTo(bx - 210 * u, oriz + 8 * u); c.lineTo(bx - 120 * u, oriz - 14 * u); c.lineTo(bx - 40 * u, T); c.lineTo(bx + 150 * u, T - 6 * u); c.lineTo(W + 40, T + 34 * u); c.lineTo(W + 40, T + 62 * u); c.lineTo(bx + 140 * u, T + 16 * u); c.lineTo(bx - 20 * u, T + 26 * u); c.lineTo(bx - 110 * u, oriz + 14 * u); c.lineTo(bx - 200 * u, oriz + 30 * u); c.fill();
    c.fillStyle = R2; c.beginPath(); c.moveTo(bx + 30 * u, H); c.lineTo(bx + 60 * u, T + 40 * u); c.lineTo(bx + 110 * u, T + 90 * u); c.lineTo(bx + 200 * u, T + 60 * u); c.lineTo(W + 40, T + 110 * u); c.lineTo(W + 40, H); c.fill();
    // case: una per ogni casa costruita, lungo il pendio
    const n = Math.min(s.case + 1, 26); const posti = []; for (let i = 0; i < n; i++) { const fila = i % 3, k = Math.floor(i / 3); posti.push([bx - (70 + k * 25 + fila * 11) * u, oriz + (fila * 26 - 8 + k * 5.2) * u, i]); }
    posti.sort((a, b) => a[1] - b[1]);
    for (const [x, y, i] of posti) { const w = (19 + caso(i) * 6) * u, h = (17 + caso(i + 5) * 9) * u, muro = ['#e9dcc3', '#d9a58a', '#c9cfc0', '#e0c07e'][i % 4]; c.fillStyle = giorno ? muro : ['#8c9a90', '#8d6c67', '#718a88', '#917f63'][i % 4]; c.fillRect(x - w / 2, y - h, w, h + 14 * u); c.fillStyle = giorno ? '#b2523e' : '#5b3034'; c.beginPath(); c.moveTo(x - w * 0.62, y - h); c.lineTo(x, y - h - 10 * u); c.lineTo(x + w * 0.62, y - h); c.fill(); const acc = i * 4 < s.naufraghi + 1; c.fillStyle = acc && !giorno ? '#ffe2a0' : 'rgba(20,30,40,.55)'; c.fillRect(x - 3.4 * u, y - h * 0.68, 6.8 * u, 7.5 * u); }
    // faro
    c.save(); c.translate(bx + 60 * u, T); c.scale(u, u);
    c.fillStyle = giorno ? '#efe0c8' : '#a3aea2'; c.fillRect(22, -44, 62, 48); c.fillStyle = giorno ? '#b2523e' : '#6a343a'; c.beginPath(); c.moveTo(14, -44); c.lineTo(53, -70); c.lineTo(92, -44); c.fill(); c.fillStyle = giorno ? '#5a4a58' : '#ffe2a0'; c.fillRect(46, -32, 13, 15);
    const torre = (y0, y1, col) => { const w = y => 34 - 14 * (y / 200); c.fillStyle = col; c.beginPath(); c.moveTo(-w(y0), -y0); c.lineTo(w(y0), -y0); c.lineTo(w(y1), -y1); c.lineTo(-w(y1), -y1); c.fill(); };
    for (let i = 0; i < 5; i++) torre(i * 40, i * 40 + 40.5, i % 2 ? (giorno ? '#d9553c' : '#b94a3b') : (giorno ? '#fff4e0' : '#dcdccb')); torre(0, 200, 'rgba(0,0,0,0)');
    c.fillStyle = 'rgba(8,26,34,.28)'; c.beginPath(); c.moveTo(6, 0); c.lineTo(34, 0); c.lineTo(20, -200); c.lineTo(4, -200); c.fill();
    c.fillStyle = '#22333b'; c.fillRect(-28, -208, 56, 9); for (let i = -26; i <= 26; i += 8.6) c.fillRect(i - 1, -220, 2, 13); c.fillRect(-28, -221, 56, 2.5);
    c.fillStyle = giorno ? '#cfe3e0' : '#fff4cd'; c.fillRect(-14, -252, 28, 44); c.fillStyle = '#22333b'; for (const x of [-14, -5, 4, 13]) c.fillRect(x, -252, 2, 44); c.fillStyle = giorno ? '#d9553c' : '#b94a3b'; c.beginPath(); c.moveTo(-20, -252); c.quadraticCurveTo(0, -284, 20, -252); c.fill(); c.fillStyle = '#22333b'; c.fillRect(-1.5, -284, 3, 16);
    c.fillStyle = '#22333b'; c.beginPath(); c.arc(0, -10, 8, Math.PI, 0); c.lineTo(8, 0); c.lineTo(-8, 0); c.fill(); c.fillStyle = '#ffe2a0'; for (const y of [70, 130, 170]) c.fillRect(-4, -y, 7, 11); c.restore();
    // barchette salvate all'ormeggio
    for (let i = 0; i < Math.min(5, Math.ceil(s.naufraghi / 8)); i++) { const x = bx - (350 + i * 52) * u, y = oriz + (62 + (i % 2) * 28) * u + Math.sin(t * 1.4 + i) * 2.5; if (x < 10) break; c.save(); c.translate(x, y); c.scale(u * 1.2, u * 1.2); c.fillStyle = '#4a2c2a'; c.beginPath(); c.moveTo(-15, 0); c.lineTo(16, 0); c.lineTo(10, 9); c.lineTo(-10, 9); c.fill(); c.fillStyle = i % 2 ? '#c8553f' : '#d8dccb'; c.beginPath(); c.moveTo(0, -24); c.quadraticCurveTo(13, -10, 12, -2); c.lineTo(0, -2); c.fill(); c.restore(); }
  };
})(window.G);
