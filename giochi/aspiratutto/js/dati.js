// Contenuti e numeri di Aspiratutto: zone, oggetti, potenziamenti, biscotti, battute della nonna.
(function (G) {
  const HPZ = 16, VALZ = 9, CF = 1.3, QU = 600, RIT = [1.3, 2.2, 2.2, 1.1, 0.5, 0.4, 0.5]; // crescita di peso e valore per zona; RIT: ritocchi ricavati dalle simulazioni
  // relativi agli 8 oggetti di ogni zona, dal più piccolo al più grosso
  const PESO = [1, 1.7, 3.2, 6, 12, 24, 48, 100], FREQ = [26, 20, 16, 12, 9, 6, 4, 2.4], RAGGIO = [0.3, 0.38, 0.45, 0.55, 0.7, 0.85, 1.05, 1.5];
  const Z = (id, nome, frase, boss, bossId, oggetti) => ({ id, nome, frase, boss, bossId, oggetti });
  G.ZONE = [
    Z('salotto', 'Il salotto', 'Ho perso l’anello di nozze, tesoro. Sarà sotto qualche briciola.', 'Re Polverone', 'polverone', [['briciola', 'Briciola'], ['gomitolo', 'Gomitolo'], ['calzino', 'Calzino spaiato'], ['libro', 'Libro mai finito'], ['cuscino', 'Cuscino'], ['vaso', 'Vaso di nonna'], ['sedia', 'Sedia zoppa'], ['poltrona', 'Poltrona']]),
    Z('giardino', 'Il giardino', 'In salotto non c’è. L’avrò perso innaffiando.', 'Il Nanone', 'nanone', [['foglia', 'Foglia secca'], ['margherita', 'Margherita'], ['fungo', 'Fungo sospetto'], ['mela', 'Mela'], ['annaffiatoio', 'Annaffiatoio'], ['nano', 'Nano da giardino'], ['cespuglio', 'Cespuglio'], ['albero', 'Albero']]),
    Z('piazza', 'La piazza', 'Ora che ci penso, quel giorno ero andata a prendere il pane.', 'Il Piccione Supremo', 'piccionissimo', [['lattina', 'Lattina'], ['gelato', 'Gelato caduto'], ['piccione', 'Piccione'], ['cono', 'Cono stradale'], ['bidone', 'Bidone'], ['panchina', 'Panchina'], ['motorino', 'Motorino'], ['auto', 'Utilitaria']]),
    Z('spiaggia', 'La spiaggia', 'O forse era agosto? Guarda sotto la sabbia. Tutta.', 'Il Granchione', 'granchione', [['conchiglia', 'Conchiglia'], ['papera', 'Paperella'], ['granchio', 'Granchio'], ['secchiello', 'Secchiello'], ['sdraio', 'Sdraio'], ['ombrellone', 'Ombrellone'], ['pedalo', 'Pedalò'], ['cabina', 'Cabina']]),
    Z('citta', 'La città', 'Bevi il mio brodo, che ti fa crescere. Ecco, adesso in città ci stai di misura.', 'Il Grattacielone', 'grattacielone', [['semaforo', 'Semaforo'], ['taxi', 'Taxi'], ['autobus', 'Autobus'], ['casetta', 'Casetta'], ['treno', 'Treno in ritardo'], ['chiesa', 'Chiesetta'], ['palazzo', 'Condominio'], ['grattacielo', 'Grattacielo']]),
    Z('stivale', 'Lo Stivale', 'Un altro mestolo di brodo. Il viaggio di nozze l’abbiamo fatto in tutta Italia, sai.', 'Il Vulcanone', 'vulcanone', [['pizza', 'Pizza'], ['gondola', 'Gondola'], ['trullo', 'Trullo'], ['pisa', 'Torre storta'], ['cupola', 'Cupolone'], ['colosseo', 'Colosseo'], ['crociera', 'Nave da crociera'], ['monte', 'Montagna']]),
    Z('spazio', 'Lo spazio', 'Sulla Terra non c’è rimasto niente. Copriti, che lassù fa freddo.', 'Il Buco Nero', 'buconero', [['stellina', 'Stellina'], ['satellite', 'Satellite'], ['asteroide', 'Asteroide'], ['razzo', 'Razzo'], ['ufo', 'Disco volante'], ['luna', 'Luna'], ['marte', 'Pianeta rosso'], ['saturno', 'Pianeta con l’anello']]),
  ];
  G.TIPI = {};
  G.ZONE.forEach((z, n) => {
    z.n = n;
    z.tipi = z.oggetti.map(([id, nome], i) => G.TIPI[id] = { id, nome, zona: n, i, hp: 6 * PESO[i] * HPZ ** n * RIT[n], val: PESO[i] ** 1.02 * VALZ ** n, vol: PESO[i] ** 0.62 * 2.6 ** n, r: RAGGIO[i], freq: FREQ[i], pul: PESO[i] ** 0.5 });
    // la creatura che scappa: poca massa, molte monete
    const c = { id: 'coniglio' + n, nome: ['Coniglio di polvere', 'Coniglio di terra', 'Coniglio di smog', 'Coniglio di sabbia', 'Coniglio di cemento', 'Coniglio di farina', 'Coniglio di stelle'][n], zona: n, i: 8, hp: 6 * 4 * HPZ ** n * RIT[n], val: 26 * VALZ ** n, vol: 1.5 * 2.6 ** n, r: 0.5, freq: 3.5, pul: 4, scappa: true };
    G.TIPI[c.id] = c; z.tipi.push(c); z.freqTot = z.tipi.reduce((a, t) => a + t.freq, 0);
    z.quota = QU + n * 220; z.bossHp = 6 * 260 * HPZ ** n * RIT[n] * (n === 6 ? 1.6 : 1); z.bossVal = 420 * VALZ ** n; z.lato = 25 + Math.min(n, 4);
  });

  const n1 = x => (Math.round(x * 10) / 10).toString().replace('.', ','), pc = x => Math.round(x * 100) + '%';
  // [id, gruppo, nome, massimo (0 = infinito), costo, crescita, zona da cui si compra, testo(livello)]
  const U = (id, gruppo, nome, max, costo, cresc, zona, testo) => ({ id, gruppo, nome, max, costo, cresc, zona, testo });
  const doppi = l => 2 ** Math.floor(l / 10);
  G.fForza = l => (1 + 0.3 * l) * doppi(l); G.fSacco = l => (1 + 0.35 * l) * 1.7 ** Math.floor(l / 10); G.fValore = l => (1 + 0.2 * l) * 1.8 ** Math.floor(l / 10);
  G.POT = [
    U('forza', 'Aspirapolvere', 'Motore truccato', 0, 6, CF, 0, l => `Forza ×${G.num(G.fForza(l))}. Raddoppia ogni 10 livelli`),
    U('sacco', 'Aspirapolvere', 'Sacco elastico', 0, 8, 1.36, 0, l => `Capienza ×${G.num(G.fSacco(l))}`),
    U('raggio', 'Aspirapolvere', 'Tubo lungo', 12, 12, 1.75, 0, l => `Arriva più lontano del ${pc(l * 0.08)}`),
    U('cono', 'Aspirapolvere', 'Bocchettone', 8, 20, 2, 0, l => `Prende più largo del ${pc(l * 0.12)}`),
    U('valore', 'Tasche', 'Raccolta differenziata', 0, 15, 1.38, 0, l => `Monete ×${G.num(G.fValore(l))}`),
    U('gambe', 'Tasche', 'Ciabatte da corsa', 8, 18, 1.9, 0, l => `Corri più veloce del ${pc(l * 0.07)}`),
    U('turbo', 'Aspirapolvere', 'Tasto Turbo', 6, 150, 3.2, 0, l => `Carica la barra aspirando, poi premi Turbo: ×3 di forza per ${n1(5 + l)} secondi`),
    U('oro', 'Tasche', 'Naso per gli affari', 10, 260, 2.1, 0, l => `${n1(l * 0.7)}% di oggetti d’oro, che valgono 15 volte tanto`),
    U('robot', 'Robottini', 'Robottino', 6, 700, 5, 1, l => `${l} ${l === 1 ? 'robottino pulisce' : 'robottini puliscono'} da soli, anche a gioco chiuso`),
    U('robotF', 'Robottini', 'Pile nuove', 20, 900, 1.75, 1, l => `I robottini hanno il ${pc(0.2 + l * 0.06)} della tua forza`),
    U('secco', 'Aspirapolvere', 'Colpo secco', 10, 1500, 2.2, 1, l => `${n1(l * 2)}% di probabilità al secondo di strappare un oggetto all’istante`),
    U('ricresci', 'Tasche', 'Vicini disordinati', 8, 1200, 2.3, 1, l => `La roba ricompare più in fretta del ${pc(l * 0.2)}`),
    U('tubo', 'Robottini', 'Scarico automatico', 5, 20000, 4.5, 2, l => `Il sacco si svuota da solo del ${n1(l * 1.2)}% al secondo`),
    U('caccia', 'Aspirapolvere', 'Cattiveria', 8, 9000, 2.6, 2, l => `+${pc(l * 0.2)} di forza contro i capi`),
    U('onda', 'Aspirapolvere', 'Risucchio a catena', 6, 120000, 3.4, 3, l => `Ogni oggetto aspirato strattona i vicini (${pc(l * 0.25)} del suo peso)`),
  ];
  G.POTENZ = Object.fromEntries(G.POT.map(u => [u.id, u]));

  const B = (id, nome, max, costo, passo, testo) => ({ id, nome, max, costo, passo, testo });
  G.BISCOTTI = [
    B('forza', 'Biscotto al burro', 12, 1, 1, l => `Forza ×${n1(1.5 ** l)}, per sempre`),
    B('valore', 'Biscotto con lo zucchero', 12, 1, 1, l => `Monete ×${n1(1.5 ** l)}, per sempre`),
    B('sacco', 'Biscotto gonfio', 8, 1, 1, l => `Capienza ×${n1(1.4 ** l)}, per sempre`),
    B('avvio', 'Colazione al sacco', 5, 2, 2, l => `Dopo aver rimesso a posto riparti con ${l * 5} livelli di motore, sacco e monete`),
    B('fretta', 'Biscotto al caffè', 5, 2, 1, l => `I capi arrivano con il ${pc(l * 0.09)} di pulizia in meno`),
    B('robot', 'Biscotto alle viti', 3, 3, 3, l => `Riparti con ${l} ${l === 1 ? 'robottino' : 'robottini'} già accesi`),
    B('sonno', 'Latte e miele', 5, 1, 1, l => `Mentre sei via i robottini rendono +${pc(l * 0.5)} e lavorano fino a ${8 + l * 4} ore`),
    B('oro', 'Biscotto dorato', 5, 2, 1, l => `Oggetti d’oro +${n1(l * 0.7)}%`),
  ];
  G.BISC = Object.fromEntries(G.BISCOTTI.map(b => [b.id, b]));
  G.STELLE_ALBUM = [1, 25, 100, 400, 1500]; // aspirati per avere ogni stella di una figurina

  G.BATTUTE = ['Alza i piedi quando passi!', 'Quello era un regalo di tua zia. Meglio così.', 'Hai mangiato?', 'Mettiti la maglia di lana.', 'Il nonno aspirava con più garbo.', 'Non dimenticare gli angoli!', 'Ma che bravo giovane, chiunque tu sia.', 'Se trovi anche i miei occhiali, meglio.', 'Attento alla schiena.', 'Ai miei tempi si usava la scopa.', 'Quando hai finito c’è la lasagna.', 'Quell’aspirapolvere ha fatto due guerre.', 'Il sacco è pieno? Portalo alla Trita!', 'Non guardarli negli occhi.'];
  G.FINALE = ['«Tesoro», dice nonna Pina, mentre l’universo è vuoto e lucido come un pavimento appena passato.', '«Ho trovato l’anello. Era nella tasca del grembiule.»', '«Adesso però rimetti tutto a posto.»'];
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
