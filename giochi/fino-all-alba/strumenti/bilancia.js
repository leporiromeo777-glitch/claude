// Fa giocare un bot per misurare il ritmo: node strumenti/bilancia.js [seme] [abilità 0-1]
require('../js/dati.js'); require('../js/motore.js');
let seme = +(process.argv[2] || 1); const abil = +(process.argv[3] || 0.7), VERB = !process.argv.includes('-q');
const rnd = () => { seme = (seme * 1664525 + 1013904223) >>> 0; return seme / 4294967296; };
const s = G.nuovoSalvataggio(); let T = 0; const min = () => (T / 60).toFixed(0).padStart(4) + "'";
const log = (...a) => VERB && console.log(min(), ...a);
const f = n => n >= 1e4 ? n.toExponential(1) : Math.round(n);
let stallo = 0, acquisti = 0, vuote = 0;
const PRIOR = { l1: 3, l2: 3, l5: 3, l7: 3, l8: 4, l3: 1.6, l4: 1.6, r1: 2.4, r5: 2.4, r7: 3, o1: 2.4, o6: 1.3, r2: 1.6, t1: 1.6, t2: 1.3, n0: 4, n4: .8, t4: 1.5, t5: 1.4, l9: 1 };
function spendi() {
  let n = 0;
  for (;;) {
    let b = null, bv = 0;
    for (const t of G.STELLE) { const l = s.stelle[t.id] || 0; if (l >= t.max || !G.visibile(s, t.id)) continue; const c = G.costoStella(s, t.id), v = (PRIOR[t.id] || 0.8) / c; if (c <= s.luce && v > bv) { bv = v; b = t.id; } }
    if (s.naufraghi >= G.posti(s) - 1 && G.costoCasa(s) < s.luce * 0.5) { G.compraCasa(s); n++; continue; }
    if (!b) break; G.compraStella(s, b); n++;
  }
  while (G.liberi(s) > 0) { const w = s.lavoro, o = ['vetrai', 'cantori', 'pescatori', 'oliatori'].sort((a, b) => w[a] - w[b]); G.assegna(s, o[0], 1); }
  const op = ['forza', 'luce', 'auto', 'olio', 'radici', 'porto', 'rotta', 'caccia', 'oro', 'sonno'];
  for (let g = 0; g < 30; g++) { let b = null, c = 1e9; for (const p of op) if ((s.fondo[p] || 0) < G.PERLA[p].max && G.costoPerla(s, p) < c) { c = G.costoPerla(s, p); b = p; } if (!b || !G.compraPerla(s, b)) break; }
  acquisti += n; if (!n) vuote++; return n;
}
function notte(n) {
  const N = new G.Notte(s, n, 1, rnd); let ang = 0, tt = 0, err = 0;
  while (!N.fine) { if ((tt -= 1 / 20) <= 0) { tt = 0.45 - 0.3 * abil; err = (rnd() - .5) * 0.5 * (1 - abil); ang = N.miraAuto() + err; } N.passo(1 / 20, { ang, conc: !!N.boss && !N.boss.imm }); N.eventi.length = 0; }
  const r = N.chiudi(); T += r.durata; const g = G.pesca(s) * (r.durata + 25); G.guadagna(s, g); T += 8 + 14 * Math.min(1, 1 / Math.sqrt(1 + stallo * .1)); return r;
}
let nGen = 0, record = 0;
while (T < 3600 * 9 && s.vinti < 10) {
  spendi(); let n = G.ultimoMare(s);
  // sceglie il mare migliore: prova l'ultimo, scende se rende meno
  if (s.maree && s._m) n = Math.min(n, s._m); if (!s._m) s._m = n;
  const r = notte(n); G.controllaTraguardi(s); nGen++; stallo++;
  if (nGen <= 25 && VERB) log('notte', nGen, 'mare', n, r.esito, 'luce', f(r.luce), 'durata', r.durata.toFixed(0), 'uccise', r.uccise, 'prog', r.prog.toFixed(2), 'boss', r.boss?.toFixed(2) ?? '-', 'stelle', Object.values(s.stelle).reduce((a, b) => a + b, 0));
  if (r.esito === 'alba') s._m = Math.min(n + 1, G.ultimoMare(s)); else if (r.prog < 0.5 && n > 1) s._m = n - 1; 
  if (r.primo) { log('*** ALBA', n, G.mare(n).nome, '| notti', nGen, 'maree', s.maree, 'forza', f(G.statistiche(s).forza), 'luceX', f(G.statistiche(s).luce), 'naufraghi', s.naufraghi, 'case', s.case, 'tot', f(s.totale), 'durata', r.durata.toFixed(0)); stallo = 0; }
  const pm = G.perleMarea(s);
  if (G.mareaAperta(s) && stallo > (s.maree ? 14 : 9) && pm >= 8 && pm > s.perleTot * 0.2) { log('~~~ MAREA', s.maree + 1, '+' + G.marea(s), 'perle, tot', s.perleTot); stallo = 0; s._m = 1; }
}
console.log(`seme ${process.argv[2] || 1} abil ${abil}: vinti ${s.vinti} in ${(T / 3600).toFixed(2)} h, notti ${nGen}, maree ${s.maree}, perle ${s.perleTot}, notti senza acquisti ${vuote}`);
