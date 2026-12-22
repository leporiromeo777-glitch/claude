// Un bot gioca la partita intera: node strumenti/bilancia.js [seme] [-q]
require('../js/dati.js'); require('../js/motore.js');
let seme = +(process.argv[2] || 1); const Q = process.argv.includes('-q'); const rnd = () => (seme = (seme * 1664525 + 1013904223) >>> 0) / 4294967296;
const s = G.nuovoSalvataggio(); let T = 0, W = new G.Mondo(s, 0, rnd), mete = null, tM = 0, yaw = 0, ultimoCapo = 0, riga = []; const DT = 1 / 12;
const P = { forza: 3, valore: 2, sacco: 1.6, robot: 1.2, turbo: 1, onda: 1, raggio: 1.1, cono: 1.1 };
function spendi() { let n = 0; for (;;) { let b = null, bv = 0; for (const u of G.POT) { const l = s.pot[u.id] || 0; if ((u.max && l >= u.max) || !G.aperto(s, u.id)) continue; const c = G.costo(s, u.id), v = (P[u.id] || 0.8) / c; if (v > bv) { bv = v; b = u.id; } } if (!b || !G.compra(s, b)) break; n++; } for (let g = 0; g < 40; g++) { const o = ['forza', 'valore', 'avvio', 'sacco', 'fretta', 'robot', 'oro', 'sonno'].filter(x => (s.bisc[x] || 0) < G.BISC[x].max).sort((a, b) => G.costoB(s, a) - G.costoB(s, b))[0]; if (!o || !G.compraB(s, o)) break; n++; } if (n) W.aggiorna(); return n; }
function bot() {
  const p = W.p, S = W.S; let m = null;
  if (W.boss) { const b = W.boss, q = Math.hypot(b.x - p.x, b.z - p.z); if (W.carica >= 1) W.turbo(); return { a: Math.atan2(-(b.x - p.x), -(b.z - p.z)), mov: [q > S.raggio * 0.8 ? 1 : 0, Math.sin(T * 1.2)] }; }
  if (W.sacco >= S.sacco * 0.97 || (W.tScarico > 0 && W.sacco > 0)) m = W.trita;
  else { if (!mete || mete.morto || tM <= 0) { tM = 2; let b = -1; mete = null; for (const o of W.oggetti) { if (o.t.hp > S.forza * 6) continue; const v = o.t.val * (o.oro ? 15 : 1) / (Math.max(0, Math.hypot(o.x - p.x, o.z - p.z) - S.raggio) / S.passo + o.t.hp / S.forza + 0.4); if (v > b) { b = v; mete = o; } } } m = mete; }
  if (!m) return { a: yaw, mov: [1, 0] }; const q = Math.hypot(m.x - p.x, m.z - p.z); return { a: Math.atan2(-(m.x - p.x), -(m.z - p.z)), mov: [m === W.trita || q > S.raggio * 0.7 ? 1 : 0, 0] };
}
const vaiA = n => { W.esci(); W = new G.Mondo(s, n, rnd); }; let tetto = 6;
while (T < 3600 * 9 && !s.finito) {
  const b = bot(); yaw += Math.max(-4 * DT, Math.min(4 * DT, G.giro(b.a - yaw))); W.passo(DT, { yaw, mov: b.mov, asp: true }); tM -= DT; T += DT; if (W.carica >= 1 && !W.boss) W.turbo();
  for (const e of W.eventi) if (e.k === 'vinto') { riga.push(`${(T / 60).toFixed(0)}' capo${W.zona + 1}`); if (!Q) console.log(`${(T / 60).toFixed(0)}' CAPO ${W.zona + 1} forza ${G.num(W.S.forza)} valore ${G.num(W.S.valore)} sacco ${G.num(W.S.sacco)} liv ${JSON.stringify(s.pot)} tot ${G.num(s.totale)}`); ultimoCapo = T; if (e.nuova) { vaiA(s.aperte); } break; }
  W.eventi.length = 0;
  if (((T / DT) | 0) % 360 === 0) { if (spendi()) T += 5; { let n = 0; while (n < s.aperte && G.ZONE[n + 1].tipi[3].hp <= W.S.forza * 6) n++; if (n !== W.zona && !W.boss) vaiA(n); }
    const n = G.biscottiOra(s); if (G.puoRimettere(s) && T - ultimoCapo > 900 && n >= 5 && n > s.biscTot * 0.2) { G.rimetti(s); riga.push(`${(T / 60).toFixed(0)}' RIMETTI +${n}`); if (!Q) console.log(`${(T / 60).toFixed(0)}' rimette a posto +${n}`); W.contenuto = 0; spendi(); W = new G.Mondo(s, 0, rnd); ultimoCapo = T; } }
}
console.log(riga.join('  ')); console.log(`seme ${process.argv[2] || 1}: ${s.finito ? 'finito' : 'NON finito'} in ${(T / 3600).toFixed(2)} h, giri ${s.giri}, stelle album ${G.stelleTot(s)}, ritmo ${G.num(s.ritmo)}/s`);
