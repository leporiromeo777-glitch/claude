// Contenuti e numeri di Aspiratutto: zone, oggetti, attrezzi, potenziamenti, biscotti, testi.
(function (G) {
  const E = JSON.parse((typeof process !== 'undefined' && process.env.K) || '{}'), VITA = E.H || [17.6, 1520, 1.38e5, 9.5e6, 4.8e8, 1.9e10, 2.4e11], CAPO = E.B || [54000, 1e6, 8.8e7, 4.8e9, 9.8e10, 1.8e12, 1.15e13], VALZ = E.va || 7;
  const PESO = [1, 1.4, 2, 3.2, 5, 8, 13, 22, 38, 65, 110], PARTE = [22, 18, 15, 12, 10, 8, 6, 4, 2.6, 1.6, 1], RAGGIO = [0.23, 0.27, 0.3, 0.34, 0.39, 0.46, 0.55, 0.7, 0.9, 1.1, 1.4];
  const Z = (id, nome, frase, boss, bossId, quanti, oggetti) => ({ id, nome, frase, boss, bossId, quanti, oggetti });
  G.ZONE = [
    Z('salotto', 'Il salotto', 'Ho perso l’anello di nozze, tesoro. Comincia a raccogliere, ché qui non si vede più il pavimento.', 'Re Polverone', 'polverone', 640, [['briciola', 'Briciola'], ['mattoncino', 'Mattoncino'], ['matita', 'Matita'], ['gomitolo', 'Gomitolo'], ['calzino', 'Calzino spaiato'], ['libro', 'Libro mai finito'], ['cuscino', 'Cuscino'], ['vaso', 'Pianta grassa'], ['sedia', 'Sedia zoppa'], ['lampada', 'Lampada'], ['poltrona', 'Poltrona']]),
    Z('giardino', 'Il giardino', 'In salotto non c’è. L’avrò perso innaffiando.', 'Il Nanone', 'nanone', 880, [['ghianda', 'Ghianda'], ['foglia', 'Foglia secca'], ['margherita', 'Margherita'], ['carota', 'Carota'], ['fungo', 'Fungo sospetto'], ['mela', 'Mela'], ['annaffiatoio', 'Annaffiatoio'], ['nano', 'Nano da giardino'], ['cespuglio', 'Cespuglio'], ['albero', 'Albero']]),
    Z('piazza', 'La piazza', 'Ora che ci penso, quel giorno ero andata a prendere il pane.', 'Il Piccione Supremo', 'piccionissimo', 1020, [['tappo', 'Tappo'], ['lattina', 'Lattina'], ['bottiglia', 'Bottiglia'], ['giornale', 'Giornale di ieri'], ['gelato', 'Gelato caduto'], ['piccione', 'Piccione'], ['cono', 'Cono stradale'], ['bidone', 'Bidone'], ['panchina', 'Panchina'], ['motorino', 'Motorino'], ['auto', 'Utilitaria']]),
    Z('spiaggia', 'La spiaggia', 'O forse era agosto? Guarda sotto la sabbia. Tutta.', 'Il Granchione', 'granchione', 1150, [['conchiglia', 'Conchiglia'], ['stellamarina', 'Stella marina'], ['papera', 'Paperella'], ['pallone', 'Pallone'], ['granchio', 'Granchio'], ['secchiello', 'Secchiello'], ['sdraio', 'Sdraio'], ['ombrellone', 'Ombrellone'], ['pedalo', 'Pedalò'], ['cabina', 'Cabina']]),
    Z('citta', 'La città', 'Bevi il mio brodo, che ti fa crescere. Ecco, adesso in città ci stai di misura.', 'Il Grattacielone', 'grattacielone', 1250, [['idrante', 'Idrante'], ['semaforo', 'Semaforo'], ['taxi', 'Taxi'], ['camion', 'Camion'], ['autobus', 'Autobus'], ['casetta', 'Casetta'], ['treno', 'Treno in ritardo'], ['chiesa', 'Chiesetta'], ['palazzo', 'Condominio'], ['grattacielo', 'Grattacielo']]),
    Z('stivale', 'Lo Stivale', 'Un altro mestolo di brodo. Il viaggio di nozze l’abbiamo fatto in tutta Italia, sai.', 'Il Vulcanone', 'vulcanone', 1350, [['cannolo', 'Cannolo'], ['pizza', 'Pizza'], ['anfora', 'Anfora'], ['gondola', 'Gondola'], ['trullo', 'Trullo'], ['pisa', 'Torre storta'], ['cupola', 'Cupolone'], ['colosseo', 'Colosseo'], ['crociera', 'Nave da crociera'], ['monte', 'Montagna']]),
    Z('spazio', 'Lo spazio', 'Sulla Terra non c’è rimasto niente. Copriti, che lassù fa freddo.', 'Il Buco Nero', 'buconero', 1450, [['cometa', 'Cometa'], ['stellina', 'Stellina'], ['astronauta', 'Astronauta'], ['satellite', 'Satellite'], ['asteroide', 'Asteroide'], ['razzo', 'Razzo'], ['ufo', 'Disco volante'], ['luna', 'Luna'], ['marte', 'Pianeta rosso'], ['saturno', 'Pianeta con l’anello']]),
  ];
  const TINTE = ['#e2553f', '#3f8fd6', '#f2b430', '#57ab6a', '#a36bd0', '#f08aa0', '#2fa5a0', '#e8864a'];
  G.TINTE = { foglia: ['#e2703a', '#d98a2e', '#c2452f', '#e0b03a'], fungo: ['#d8322e', '#e2703a', '#a36bd0'], mela: ['#d8322e', '#8fbf3a', '#e2a03a'], stellamarina: ['#f0805a', '#e2553f', '#f2b430'], conchiglia: ['#ffb7a0', '#ffd9c0', '#e8b0c8'], bidone: ['#5c8a6a', '#7a8290', '#4f7aa8'], casetta: ['#ffe0a3', '#f3b9a0', '#bfe0d0', '#ffd0d8'], palazzo: ['#f08b6d', '#f0c070', '#8fbfc8', '#e0a0b0'], grattacielo: ['#4b8fd6', '#5aa8a8', '#8a7ad0'], gomitolo: TINTE, bottiglia: ['#4f9a5a', '#3f8fa8', '#a8683a'], idrante: ['#d8322e', '#f2b430'], razzo: ['#e2553f', '#3f8fd6', '#57ab6a'], crociera: ['#e2553f', '#f2b430'], treno: ['#d8322e', '#3f8fd6', '#57ab6a'], tutte: TINTE };
  G.TIPI = {};
  G.ZONE.forEach((z, n) => {
    z.n = n; const k = z.oggetti.length, salta = 11 - k, H = VITA[n], V = VALZ ** n;
    z.tipi = z.oggetti.map(([id, nome], i) => { const j = i < 3 ? i : i + salta, p = PESO[j], ph = n ? p : [0.3, 0.55, 0.9, 1.8, 3.6][j] || p; return G.TIPI[id] = { id, nome, zona: n, i: j, hp: H * ph, val: V * p ** 0.95, vol: 2.1 ** n * p ** 0.5, r: RAGGIO[j], parte: PARTE[j] }; });
    const c = G.TIPI['coniglio' + n] = { id: 'coniglio' + n, nome: ['Coniglio di polvere', 'Coniglio di terra', 'Coniglio di smog', 'Coniglio di sabbia', 'Coniglio di cemento', 'Coniglio di farina', 'Coniglio di stelle'][n], zona: n, i: 6, hp: H * 6, val: V * 40, vol: 2.1 ** n * 2, r: 0.42, parte: 1.2, scappa: true }; z.tipi.push(c);
    const tot = z.tipi.reduce((a, t) => a + t.parte, 0); z.tipi.forEach(t => { t.quanti = Math.max(2, Math.round(z.quanti * t.parte / tot)); }); z.totale = z.tipi.reduce((a, t) => a + t.quanti, 0); z.monete = z.tipi.reduce((a, t) => a + t.quanti * t.val, 0);
    z.lato = 17 + n * 1.5; z.bossHp = CAPO[n]; z.bossVal = z.monete * 0.12;
  });

  const n1 = x => (Math.round(x * 10) / 10).toString().replace('.', ','), pc = x => Math.round(x * 100) + '%';
  const n2 = x => x < 10 ? (Math.round(x * 100) / 100).toString().replace('.', ',') : G.num(x);
  // Attrezzi, in ordine. modo: presa (afferra n oggetti a ogni colpo), colpo (spazza a ventaglio), getto (cono continuo), giro (tutto attorno)
  const A = (id, nome, modo, forza, ritmo, portata, ampio, n, costo, frase, migl) => ({ id, nome, modo, forza, ritmo, portata, ampio, n, costo, frase, migl });
  G.ATTREZZI = [
    A('mano', 'La mano', 'presa', 5.5, 0.42, 2.5, 0.42, 1, 0, 'Quella con cui sei nato. Per cominciare basta.', [['ritmo', 'Dita svelte'], ['forza', 'Presa salda'], ['n', 'Due per volta']]),
    A('scopa', 'Scopa', 'colpo', 9, 0.46, 2.9, 0.75, 7, 260, 'Spazza via un ventaglio di roba a ogni colpo.', [['ritmo', 'Polso sciolto'], ['forza', 'Setole di cinghiale'], ['portata', 'Manico lungo']]),
    A('briciole', 'Aspirabriciole', 'getto', 62, 0, 3.7, 0.4, 8, 3600, 'Niente più colpi: tieni premuto e aspira.', [['forza', 'Pile alcaline'], ['n', 'Becco largo'], ['portata', 'Prolunga']]),
    A('nonna', 'Aspirapolvere di nonna', 'getto', 430, 0, 5, 0.44, 12, 60000, 'Ha fatto due guerre e le ha vinte.', [['forza', 'Motore truccato'], ['n', 'Bocchettone'], ['portata', 'Tubo elastico']]),
    A('turbina', 'Turboaspiratore', 'getto', 3200, 0, 6.2, 0.5, 18, 1.1e6, 'Vietato in ventisei nazioni.', [['forza', 'Terza ventola'], ['n', 'Imbuto'], ['portata', 'Galleria del vento']]),
    A('cannone', 'Cannone risucchiante', 'getto', 26000, 0, 7.6, 0.54, 27, 1.6e7, 'Spara al contrario.', [['forza', 'Bobine al plasma'], ['n', 'Canna svasata'], ['portata', 'Mirino da cecchino']]),
    A('bottiglia', 'Tornado in bottiglia', 'giro', 210000, 0, 6.4, 7, 42, 2.4e8, 'Si stappa e gira tutto attorno a te.', [['forza', 'Annata migliore'], ['n', 'Occhio del ciclone'], ['portata', 'Bottiglione']]),
    A('buco', 'Buco nero tascabile', 'giro', 1.8e6, 0, 8.6, 7, 70, 4e9, 'Tenere lontano da bambini e galassie.', [['forza', 'Più massa'], ['n', 'Più fame'], ['portata', 'Orizzonte largo']]),
  ];
  G.ATTREZZI.forEach((a, i) => { a.k = i; a.base = i ? a.costo * 0.075 : 5; });
  G.MIGL_MAX = 10; G.quanti = (a, l) => a.modo === 'presa' ? 1 + Math.ceil(l * 0.5) : Math.floor(a.n * (1 + 0.2 * l) + 1e-6);
  G.EFFETTI = { forza: l => `Forza ×${n2((1 + 0.25 * l) * (l >= 10 ? 1.6 : 1))}`, ritmo: l => `${pc(0.14 * l)} più veloce`, n: (l, a) => `Prende fino a ${G.quanti(a, l)} oggetti insieme`, portata: l => `Arriva più lontano del ${pc(0.055 * l)}` };
  // [id, gruppo, nome, massimo (0 = infinito), costo, crescita, zona, testo(livello)]
  const U = (id, gruppo, nome, max, costo, cresc, zona, testo) => ({ id, gruppo, nome, max, costo, cresc, zona, testo });
  G.fMuscoli = l => (1 + 0.15 * l) * 1.8 ** Math.floor(l / 10); G.fSacco = l => (1 + 0.4 * l) * 1.8 ** Math.floor(l / 10); G.fValore = l => (1 + 0.12 * l) * 1.6 ** Math.floor(l / 10);
  G.POT = [
    U('muscoli', 'Tu', 'Minestrone di nonna', 0, 14, E.cm || 1.42, 0, l => `Tutti gli attrezzi hanno forza ×${n2(G.fMuscoli(l))}`),
    U('sacco', 'Tu', 'Tasche sfondate', 0, 9, 1.42, 0, l => `Porti ${G.num(14 * G.fSacco(l))} di roba prima di svuotare`),
    U('valore', 'Tu', 'Fiuto per gli affari', 0, 22, E.cv || 1.5, 0, l => `Monete ×${n2(G.fValore(l))}`),
    U('gambe', 'Tu', 'Ciabatte da corsa', 10, 15, 2.1, 0, l => `Corri più veloce del ${pc(l * 0.07)}`),
    U('raffica', 'Tu', 'Prendici gusto', 10, 60, 2.4, 0, l => `Raccogliere senza pause vale fino al ${pc(0.3 + l * 0.12)} in più`),
    U('turbo', 'Tu', 'Caffè corretto', 6, 500, 4.5, 0, l => `Raccogli per caricare la barra, poi Turbo: ×3 di forza per ${n1(5 + l)} secondi`),
    U('oro', 'Tu', 'Tocco di Mida', 10, 900, 3, 0, l => `${n1(l * 0.6)}% di oggetti d’oro, che valgono 12 volte tanto`),
    U('secco', 'Tu', 'Colpo secco', 10, 6000, 3.2, 1, l => `${n1(l * 1.5)}% di probabilità al secondo di dare uno strattone fortissimo`),
    U('caccia', 'Tu', 'Cattiveria', 10, 9000, 3.2, 1, l => `+${pc(l * 0.15)} di forza contro i capi`),
    U('tubo', 'Tu', 'Scarico automatico', 8, 90000, 5, 2, l => `Il sacco si svuota da solo del ${n1(l * 1.2)}% al secondo`),
    U('onda', 'Tu', 'Risucchio a catena', 8, 1.2e6, 5, 3, l => `Ogni oggetto preso strattona i vicini con il ${pc(l * 0.06)} della tua forza`),
    U('topo', 'Aiutanti', 'Topolino spazzino', 12, 90, 1.75, 0, l => `${l} ${l === 1 ? 'topolino raccoglie' : 'topolini raccolgono'} le cose piccole`),
    U('robot', 'Aiutanti', 'Robottino', 10, 6000, 2.1, 1, l => `${l} ${l === 1 ? 'robottino lavora' : 'robottini lavorano'} con te`),
    U('drone', 'Aiutanti', 'Drone a ventosa', 8, 400000, 2.7, 3, l => `${l} ${l === 1 ? 'drone pesca' : 'droni pescano'} dall’alto`),
    U('pile', 'Aiutanti', 'Pile nuove', 25, 200, 2.0, 0, l => `Gli aiutanti hanno forza ×${n1(1 + l * 0.2)}`),
  ];
  G.POTENZ = Object.fromEntries(G.POT.map(u => [u.id, u]));
  const B = (id, nome, max, costo, passo, testo) => ({ id, nome, max, costo, passo, testo });
  G.BISCOTTI = [
    B('forza', 'Biscotto al burro', 12, 1, 1, l => `Forza ×${n1(1.4 ** l)}, per sempre`),
    B('valore', 'Biscotto con lo zucchero', 12, 1, 1, l => `Monete ×${n1(1.4 ** l)}, per sempre`),
    B('sacco', 'Biscotto gonfio', 8, 1, 1, l => `Capienza ×${n1(1.4 ** l)}, per sempre`),
    B('avvio', 'Colazione al sacco', 4, 3, 2, l => `Quando rimetti a posto riparti già con: ${G.ATTREZZI[l].nome.toLowerCase()}`),
    B('robot', 'Biscotto al formaggio', 4, 2, 2, l => `Riparti con ${l * 3} topolini già al lavoro`),
    B('sonno', 'Latte e miele', 5, 1, 1, l => `Mentre sei via gli aiutanti rendono +${pc(l * 0.5)} e lavorano fino a ${8 + l * 4} ore`),
    B('oro', 'Biscotto dorato', 5, 2, 1, l => `Oggetti d’oro +${n1(l * 0.6)}%`),
  ];
  G.BISC = Object.fromEntries(G.BISCOTTI.map(b => [b.id, b]));
  G.STELLE_ALBUM = [1, 10, 50, 150, 400];
  // dove stanno i pezzi snodati dei capi: occhi [x, y, z, grandezza], bocca, spalla, colore della pelle
  G.SNODI = {
    polverone: { occhi: [0.5, 2.62, 1.0, 0.85], bocca: [0, 1.7, 1.2, 0.72], spalla: [1.15, 1.75, 0.2], pelle: '#9d90ac', colpo: ['briciola', 'calzino', 'gomitolo'] },
    nanone: { occhi: [0.36, 2.86, 0.66, 0.56], bocca: [0, 2.22, 0.9, 0.42], spalla: [0.85, 2.05, 0.1], pelle: '#f3b98f', colpo: ['fungo', 'mela', 'carota'] },
    piccionissimo: { occhi: [0.46, 3.12, 0.82, 0.6], becco: [0, 2.72, 0.95, 1], spalla: [0.95, 2.0, 0], pelle: '#7f879f', colpo: ['tappo', 'lattina', 'gelato'] },
    granchione: { occhi: [0.5, 3.3, 0.35, 0.8], bocca: [0, 1.62, 0.86, 0.8], spalla: [1.35, 2.0, 0.4], pelle: '#e2492f', colpo: ['conchiglia', 'papera', 'pallone'] },
    grattacielone: { occhi: [0.38, 2.78, 0.6, 0.6], bocca: [0, 1.95, 0.86, 0.56], spalla: [1.0, 2.3, 0], pelle: '#3f77b8', colpo: ['taxi', 'idrante', 'semaforo'] },
    vulcanone: { occhi: [0.5, 2.3, 0.98, 0.78], bocca: [0, 1.3, 1.28, 0.8], spalla: [1.35, 1.6, 0.1], pelle: '#6d4444', colpo: ['pizza', 'anfora', 'cannolo'] },
    buconero: { occhi: [0.55, 2.55, 1.22, 0.9], bocca: [0, 1.45, 1.42, 0.7], spalla: [1.35, 1.8, 0], pelle: '#1c1030', colpo: ['cometa', 'stellina', 'asteroide'] },
  };
  G.BATTUTE = ['Alza i piedi quando passi!', 'Quello era un regalo di tua zia. Meglio così.', 'Hai mangiato?', 'Mettiti la maglia di lana.', 'Il nonno faceva più in fretta. Con una mano sola.', 'Non dimenticare gli angoli!', 'Se trovi anche i miei occhiali, meglio.', 'Attento alla schiena.', 'Quando hai finito c’è la lasagna.', 'Il sacco è pieno? Portalo alla Trita!', 'Non guardarli negli occhi.', 'Togli da sotto, che da sopra vengono giù da soli.'];
  G.FINALE = ['«Tesoro», dice nonna Pina, mentre l’universo è vuoto e lucido come un pavimento appena passato.', '«Ho trovato l’anello. Era nella tasca del grembiule.»', '«Adesso però rimetti tutto a posto.»'];
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
