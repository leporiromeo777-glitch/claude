// Un bot gioca la partita intera: node strumenti/bilancia.js [seme] [-q] [-r]   (-r: usa anche «rimetti a posto»)
require('../js/dati.js'); require('../js/motore.js');
let sm = +(process.argv[2] || 1); const Q = process.argv.includes('-q'), RI = process.argv.includes('-r'); const rnd = () => (sm = (sm * 1664525 + 1013904223) >>> 0) / 4294967296; Math.random = rnd;
const s = G.nuovoSalvataggio(); let T = 0, W = new G.Mondo(s, 0, rnd), meta = null, tM = 0, yaw = 0, riga = [], t0 = 0, tb = 0, alto = 0, vy = 0; const DT = 1 / 12, m = () => (T / 60).toFixed(0) + "'";
const P = { muscoli: 2.2, valore: 2.4, sacco: 2, gambe: 1.2, topo: 1.5, robot: 1.4, drone: 1.2, turbo: 0.8, pile: 1, raffica: 1.2, oro: 1, tubo: 1.2, onda: 0.7, caccia: 0.5, secco: 0.5 }; if (W.S.a.modo) P.tubo = 1.2;
function spendi() {
  let n = 0; for (let g = 0; g < 300; g++) {
    const A = G.ATTREZZI[s.att + 1]; if (A && s.monete >= A.costo) { G.compraA(s); riga.push(`${m()}[${A.nome}]`); n++; continue; } let b = null, bv = 0; const c0 = A ? A.costo : Infinity;
    for (const u of G.POT) { const l = s.pot[u.id] || 0; if ((u.max && l >= u.max) || !G.aperto(s, u.id)) continue; const v = P[u.id] / G.costo(s, u.id); if (v > bv) { bv = v; b = () => G.compra(s, u.id); } }
    for (const [t] of G.ATTREZZI[s.inuso].migl) { if (G.livello(s, s.inuso, t) >= 10) continue; const v = 3 / G.costoM(s, s.inuso, t); if (v > bv) { bv = v; b = () => G.compraM(s, s.inuso, t); } }
    if (!b || 1 / bv * 2 > c0 * 0.35 || !b()) break; n++;
  }
  for (let g = 0; g < 40; g++) { const o = ['forza', 'valore', 'sacco', 'avvio', 'robot', 'oro'].filter(x => (s.bisc[x] || 0) < G.BISC[x].max).sort((a, b) => G.costoB(s, a) - G.costoB(s, b))[0]; if (!o || !G.compraB(s, o)) break; n++; } if (n) W.aggiorna(); return n;
}
function bot() {
  const p = W.p, S = W.S; let g = null; if (W.boss) { const b = W.boss, q = Math.hypot(b.x - p.x, b.z - p.z); W.turbo(); return { a: Math.atan2(-(b.x - p.x), -(b.z - p.z)), mov: [q > S.portata + 1.2 ? 1 : 0, Math.sin(T * 1.2)], salta: W.onde.some(o => Math.abs(Math.hypot(o.x - p.x, o.z - p.z) - o.r) < 2) && rnd() < 0.6 }; }
  if (W.sacco >= S.sacco * 0.97 || (W.tScarico > 0 && W.sacco > 0) || (!W.resta && W.sacco)) g = W.trita; else { if (!meta || meta.via || tM <= 0) { tM = 1.5; let b = -1; meta = null; for (const o of W.tutti) { if (o.via) continue; const v = 1 / (Math.max(0, Math.hypot(o.x - p.x, o.z - p.z) - S.portata) / S.passo + o.hp / S.alSec + 0.3); if (v > b) { b = v; meta = o; } } } g = meta; }
  if (!g) return { a: yaw, mov: [0, 0] }; const q = Math.hypot(g.x - p.x, g.z - p.z); return { a: Math.atan2(-(g.x - p.x), -(g.z - p.z)), mov: [g === W.trita || q > S.portata * 0.7 + (g.r || 0) ? 1 : 0, bloc ? 1 : 0] };
}
let bloc = 0, px = 0, pz = 0, pr = 0; const tempi = []; const vai = n => { W.esci(); W = new G.Mondo(s, n, rnd); s.zona = n; meta = null; riga.push(`${m()} zona${n + 1}`); t0 = T; };
while (T < 3600 * 10 && !s.finito) {
  const b = bot(); yaw += Math.max(-4 * DT, Math.min(4 * DT, G.giro(b.a - yaw))); if (b.salta && alto <= 0) { vy = 5.2; } if (vy || alto > 0) { alto = Math.max(0, alto + vy * DT); vy = alto > 0 ? vy - 15 * DT : 0; } W.passo(DT, { yaw, mov: b.mov, asp: true, alto }); tM -= DT; T += DT; if (W.carica >= 1 && !W.boss) W.turbo();
  for (const e of W.eventi) { if (e.k === 'pulito') tb = T; if (e.k === 'vinto') { tempi.push([tb - t0, T - tb]); riga.push(`${m()} CAPO${W.zona + 1}(${(T - tb).toFixed(0)}s)`); if (!Q) console.log(`${m()} zona ${W.zona + 1} in ${((T - t0) / 60).toFixed(0)}' attr ${s.inuso} forza/s ${G.num(W.S.alSec)} n ${W.S.n} valore ${G.num(W.S.valore)} monete ${G.num(s.monete)} ${JSON.stringify(s.pot)}`); if (e.nuova) { vai(s.aperte); break; } } } W.eventi.length = 0;
  const k = (T / DT) | 0; if (k % 24 === 0) { bloc = Math.hypot(W.p.x - px, W.p.z - pz) < 0.4 && W.q.n === pr && !W.boss ? 1 - bloc : 0; px = W.p.x; pz = W.p.z; pr = W.q.n; }
  if (k % 300 === 0) { if (spendi()) T += 4; if (RI && G.puoRimettere(s) && !s.giri) { const n = G.rimetti(s); riga.push(`${m()} RIMETTI+${n}`); W.contenuto = 0; W = new G.Mondo(s, 0, rnd); spendi(); } }
}
console.log(riga.join('  ')); console.log(`seme ${process.argv[2] || 1}: ${s.finito ? 'finito' : 'NON finito'} in ${(T / 3600).toFixed(2)} h, zona ${W.zona + 1}, restano ${W.resta}, stelle ${G.stelleTot(s)}, raffica ${s.st.raffica}`);
if (process.env.J) console.log('J' + JSON.stringify(tempi));
