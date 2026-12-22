// Suoni e musica generati al momento con WebAudio: nessun file audio.
(function (G) {
  let ac, uscita, musica, effetti, mareG, timer, passo = 0, ultimo = {};
  const SCALE = [0, 3, 5, 7, 10], nota = (i, base = 220) => base * 2 ** ((SCALE[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5)) / 12);
  const A = G.audio = { on: true, mus: true, umore: 'porto' };
  A.avvia = () => {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)(); uscita = ac.createDynamicsCompressor(); uscita.connect(ac.destination);
      effetti = ac.createGain(); musica = ac.createGain(); effetti.connect(uscita); musica.connect(uscita); A.regola();
      // risacca: rumore filtrato con un'onda lenta
      const b = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = b.getChannelData(0); let u = 0; for (let i = 0; i < d.length; i++) { u = u * 0.97 + (Math.random() * 2 - 1) * 0.03; d[i] = u * 6; }
      for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[d.length - 4000 + i] * (1 - k); }
      const n = ac.createBufferSource(); n.buffer = b; n.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520; mareG = ac.createGain(); mareG.gain.value = 0.05; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.11; lg.gain.value = 0.03; l.connect(lg); lg.connect(mareG.gain); n.connect(f); f.connect(mareG); mareG.connect(musica); n.start(); l.start();
      timer = setInterval(battuta, 600);
    } catch (e) { ac = null; }
  };
  A.regola = () => { if (!ac) return; effetti.gain.value = A.on ? 0.5 : 0; musica.gain.value = A.mus ? 0.55 : 0; };
  A.pausa = p => { if (ac) (p ? ac.suspend() : ac.resume()).catch(() => {}); };
  function tono(f, T, v, tipo = 'sine', dove = effetti, att = 0.005, quando = 0, f2) {
    if (!ac || ac.state !== 'running') return; const t = ac.currentTime + quando, o = ac.createOscillator(), g = ac.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + T);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + T); o.connect(g); g.connect(dove); o.start(t); o.stop(t + T + 0.05);
  }
  const ogni = (k, ms) => { const n = performance.now(); if (n - (ultimo[k] || 0) < ms) return false; ultimo[k] = n; return true; };
  const GIRI = [[0, 2, 4], [-2, 1, 3], [-3, 0, 2], [-1, 1, 4]];
  function battuta() {
    if (!A.mus || ac.state !== 'running') return; const p = passo++, giro = GIRI[(p >> 3) % 4], boss = A.umore === 'boss', alba = A.umore === 'alba';
    if (p % 8 === 0) for (const n of giro) tono(nota(n, 110), 5.4, 0.05, 'triangle', musica, 1.4);
    if (boss) { tono(p % 2 ? 55 : 49, 0.5, 0.16, 'triangle', musica, 0.01); if (p % 4 === 3) tono(nota(giro[1], 220), 0.6, 0.03, 'sawtooth', musica, 0.02); }
    else if (Math.random() < (A.umore === 'notte' ? 0.42 : 0.3) + (alba ? 0.4 : 0)) { const f = nota(giro[Math.random() * 3 | 0] + 5 * (1 + (Math.random() * 2 | 0)), 220); tono(f, 1.9, 0.035, 'sine', musica, 0.01); tono(f, 1.6, 0.014, 'sine', musica, 0.01, 0.3); }
  }
  A.muore = fila => { if (ogni('m', 45)) { const i = 5 + Math.min(12, Math.floor(fila / 6)) + (Math.random() * 3 | 0); tono(nota(i, 220), 0.32, 0.12, 'triangle'); } };
  A.oro = () => [7, 9, 11, 12].forEach((n, i) => tono(nota(n, 220), 0.5, 0.12, 'triangle', effetti, 0.005, i * 0.06));
  A.colpo = () => { if (ogni('c', 80)) { tono(120, 0.4, 0.5, 'sine', effetti, 0.004, 0, 38); tono(75, 0.2, 0.2, 'square', effetti, 0.004, 0, 40); } };
  A.campana = () => { for (const [k, v] of [[1, 0.2], [2.01, 0.1], [2.76, 0.07], [5.4, 0.03]]) tono(196 * k, 2.6 / Math.sqrt(k), v); };
  A.scoppio = () => { if (ogni('s', 90)) tono(200, 0.35, 0.22, 'triangle', effetti, 0.004, 0, 45); };
  A.compra = l => { const b = 5 + Math.min(10, l); tono(nota(b, 220), 0.35, 0.14, 'triangle'); tono(nota(b + 2, 220), 0.5, 0.12, 'triangle', effetti, 0.005, 0.07); };
  A.no = () => tono(150, 0.16, 0.12, 'triangle', effetti, 0.004, 0, 110);
  A.nave = () => { tono(131, 0.9, 0.14, 'sawtooth', effetti, 0.12); tono(98, 0.9, 0.12, 'triangle', effetti, 0.12); };
  A.salva = () => [5, 7, 9, 10].forEach((n, i) => tono(nota(n, 220), 0.7, 0.13, 'sine', effetti, 0.01, i * 0.09));
  A.boss = () => { tono(62, 2.4, 0.5, 'sawtooth', effetti, 0.3, 0, 38); tono(93, 2, 0.2, 'triangle', effetti, 0.3, 0, 60); };
  A.accendi = () => { tono(180, 0.7, 0.12, 'sine', effetti, 0.03, 0, 560); };
  A.fine = () => [9, 7, 5, 2].forEach((n, i) => tono(nota(n, 165), 0.9, 0.12, 'triangle', effetti, 0.01, i * 0.16));
  A.alba = () => [0, 2, 4, 5, 7, 9, 10, 12].forEach((n, i) => tono(nota(n, 220) * (n % 5 === 1 ? 1.06 : 1), 2.6, 0.12, 'triangle', effetti, 0.02, i * 0.14));
  A.marea = () => { tono(60, 3, 0.4, 'sine', effetti, 1, 0, 180); [12, 10, 9, 7, 5].forEach((n, i) => tono(nota(n, 220), 1.6, 0.1, 'sine', effetti, 0.02, 0.6 + i * 0.2)); };
})(window.G);
