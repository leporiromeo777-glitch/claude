// Tutti i contenuti e i numeri del gioco: mari, ombre, stelle (potenziamenti), perle, traguardi, diario.
(function (G) {
  // hp = robustezza delle ombre, luce = resa. Ogni mare introduce un'ombra nuova.
  const HP_MARE = 4.4, LUCE_MARE = 2.4;
  // Correzione per mare, ricavata dalle simulazioni: evita che i mari centrali scorrano via.
  const RITOCCO = [1, 1, 1, 1.05, 1.5, 1.7, 1.8, 1.2, 1.3, 1.8];
  G.MARI = [
    { nome: 'Baia Quieta', boss: 'La Vecchia Anguilla', corpo: 'serpe', nuova: 'velo', tinta: [178, 52], mix: { velo: 1 } },
    { nome: 'Secche di Sale', boss: 'Il Capodoglio Bianco', corpo: 'balena', nuova: 'guizzo', tinta: [200, 48], mix: { velo: 6, guizzo: 4 } },
    { nome: 'Canale dei Sospiri', boss: 'Madama Tentacolo', corpo: 'piovra', nuova: 'mole', tinta: [262, 34], mix: { velo: 6, guizzo: 3, mole: 1.6 } },
    { nome: 'Banco delle Meduse', boss: 'La Regina Velata', corpo: 'medusa', nuova: 'medusa', tinta: [318, 36], mix: { velo: 4, guizzo: 2, mole: 1, medusa: 4 } },
    { nome: 'Stretto del Corvo', boss: 'Il Corvo di Sartia', corpo: 'corvo', nuova: 'corvo', tinta: [222, 42], mix: { velo: 4, mole: 1.2, medusa: 2, corvo: 4 } },
    { nome: 'Mar di Vetro', boss: 'Il Leviatano di Vetro', corpo: 'balena', nuova: 'vetro', tinta: [164, 44], mix: { velo: 4, guizzo: 3, corvo: 1.5, vetro: 3.5 } },
    { nome: 'Fossa dei Relitti', boss: 'La Serpe delle Ancore', corpo: 'serpe', nuova: 'relitto', tinta: [22, 40], mix: { velo: 4, mole: 1.5, medusa: 2, vetro: 1.5, relitto: 0.8 } },
    { nome: 'Cintura di Nebbia', boss: 'La Sposa di Nebbia', corpo: 'medusa', nuova: 'nebbia', tinta: [196, 18], mix: { velo: 4, guizzo: 3, corvo: 2, nebbia: 2, relitto: 0.4 } },
    { nome: "L'Abisso", boss: 'Il Kraken', corpo: 'piovra', nuova: 'abissale', tinta: [244, 46], mix: { velo: 3, mole: 1.5, vetro: 2, abissale: 3.5, nebbia: 0.8 } },
    { nome: 'Il Buio', boss: 'Il Buio', corpo: 'buio', nuova: null, tinta: [350, 44], mix: { velo: 3, guizzo: 2, mole: 1.2, medusa: 1.5, corvo: 1.5, vetro: 1.5, relitto: 0.5, nebbia: 0.8, abissale: 1.5 } },
  ];
  G.mare = n => {
    if (n <= 10) return { ...G.MARI[n - 1], n, hp: HP_MARE ** (n - 1) * RITOCCO[n - 1], luce: LUCE_MARE ** (n - 1), quota: 34 + n * 7 };
    const b = G.MARI[(n - 11) % 9];
    return { ...G.MARI[9], corpo: b.corpo, tinta: [(n * 47) % 360, 46], n, nome: "Oltre l'alba " + (n - 10), boss: b.boss + ', di nuovo', hp: HP_MARE ** 9 * 1.8 * 2 ** (n - 10), luce: LUCE_MARE ** (n - 1), quota: 104 };
  };

  G.OMBRE = {
    velo: { nome: 'Velo', hp: 1, vel: 36, r: 15, luce: 1, colpo: 1, nota: "L'ombra più comune. Viene dritta al faro." },
    guizzo: { nome: 'Guizzo', hp: 0.55, vel: 80, r: 11, luce: 1.2, colpo: 0.7, nota: 'Fragile ma velocissimo, nuota a zig-zag.' },
    mole: { nome: 'Mole', hp: 5, vel: 21, r: 30, luce: 5, colpo: 2.4, nota: 'Lenta e coriacea. Quando si spezza libera tre veli.' },
    medusa: { nome: 'Medusa nera', hp: 2, vel: 30, r: 18, luce: 2.6, colpo: 1.2, nota: 'Al buio si rigenera: finisci quello che cominci.' },
    corvo: { nome: 'Corvo di mare', hp: 1.6, vel: 105, r: 14, luce: 2.6, colpo: 1.2, nota: 'Vola in cerchio, stringendo sempre di più.' },
    vetro: { nome: 'Specchio', hp: 2.4, vel: 32, r: 17, luce: 4, colpo: 1.4, nota: 'Riflette metà della luce, ma non quella concentrata.' },
    relitto: { nome: 'Relitto', hp: 14, vel: 15, r: 36, luce: 16, colpo: 3.5, nota: 'Una nave morta che semina veli lungo la rotta.' },
    nebbia: { nome: 'Banco di nebbia', hp: 4, vel: 27, r: 26, luce: 6, colpo: 1.5, nota: 'Protegge le ombre che le stanno vicino.' },
    abissale: { nome: 'Abissale', hp: 4.5, vel: 150, r: 20, luce: 7, colpo: 2, nota: 'Resta immobile, poi scatta.' },
  };

  // Stelle: [id, costellazione, x, y, genitore, nome, max, costo, crescita, testo(livello)]
  const S = (id, arco, x, y, da, nome, max, costo, cresc, testo) => ({ id, arco, x, y, da, nome, max, costo: costo > 50 ? costo * (costo / 50) ** 0.25 : costo, cresc, testo });
  const pc = (v) => Math.round(v) + '%';
  G.STELLE = [
    S('l1', 'Lente', 0, 0, null, 'Stoppino nuovo', 10, 4, 1.42, l => `+${l * 3} alla forza della luce`),
    S('l2', 'Lente', 0, -120, 'l1', 'Vetro molato', 10, 55, 1.5, l => `+${pc(l * 15)} forza della luce`),
    S('l3', 'Lente', -60, -225, 'l2', 'Lampo', 8, 260, 1.6, l => `${pc(l * 4)} di probabilità di colpo abbagliante (danno triplo)`),
    S('l4', 'Lente', -130, -320, 'l3', 'Lampo accecante', 6, 2600, 1.85, l => `I colpi abbaglianti fanno ×${(3 + l * 0.5).toFixed(1).replace('.', ',')} danni`),
    S('l9', 'Lente', 70, -215, 'l2', 'Arpioniere', 6, 700, 1.9, l => `+${pc(l * 20)} danni ai mostri di fine notte`),
    S('l5', 'Lente', 10, -335, 'l3', 'Lente di Fresnel', 8, 11000, 2.05, l => `Forza della luce ×${(1.25 ** l).toFixed(2).replace('.', ',')}`),
    S('l6', 'Lente', 110, -330, 'l9', 'Brace', 5, 36000, 2.2, l => `Le ombre continuano a bruciare per 2 secondi (${pc(l * 12)} della forza)`),
    S('l7', 'Lente', -40, -450, 'l5', 'Cuore di magnesio', 10, 5e5, 2.35, l => `Forza della luce ×${(1.3 ** l).toFixed(2).replace('.', ',')}`),
    S('l8', 'Lente', 40, -550, 'l7', 'Sole in bottiglia', 3, 6e7, 7, l => `Forza della luce ×${2 ** l}`),

    S('t1', 'Timone', 125, -50, 'l1', 'Fascio largo', 6, 10, 1.7, l => `Fascio più largo di ${pc(l * 12)}`),
    S('t2', 'Timone', 235, -95, 't1', 'Fascio lungo', 8, 16, 1.6, l => `La luce arriva più lontano del ${pc(l * 6)}`),
    S('t3', 'Timone', 235, 0, 't1', 'Cuscinetti oliati', 5, 24, 1.6, l => `Il faro gira più veloce del ${pc(l * 20)}`),
    S('t4', 'Timone', 335, -150, 't2', 'Concentrare', 1, 130, 1, () => 'Tieni premuto per stringere il fascio: quasi il doppio dei danni, ma consuma più olio'),
    S('t8', 'Timone', 345, -30, 't3', 'Luce che pesa', 5, 420, 1.8, l => `Le ombre illuminate rallentano del ${pc(l * 9)}`),
    S('t5', 'Timone', 420, -230, 't4', 'Punta di diamante', 6, 950, 1.9, l => `+${pc(l * 20)} danni quando concentri`),
    S('t6', 'Timone', 450, -90, 't8', 'Doppia lente', 4, 5200, 3.2, l => `Un secondo fascio sul retro, al ${pc(l * 25)} della forza`),
    S('t7', 'Timone', 560, -130, 't6', 'Rosa dei venti', 3, 3e6, 5, l => `Altri due fasci ai lati, al ${pc(l * 20)} della forza`),

    S('o1', 'Ampolla', -125, -50, 'l1', 'Serbatoio', 10, 8, 1.48, l => `+${l * 3} secondi di olio`),
    S('o3', 'Ampolla', -235, -100, 'o1', 'Scoglio alto', 6, 70, 1.6, l => `Le ombre che toccano il faro rubano il ${pc(l * 9)} in meno`),
    S('o2', 'Ampolla', -240, 0, 'o1', 'Fiamma parca', 5, 160, 1.8, l => `L'olio si consuma il ${pc((1 - 0.95 ** l) * 100)} più piano`),
    S('o4', 'Ampolla', -345, -140, 'o3', 'Grasso d’ombra', 5, 520, 1.95, l => `Ogni ombra bruciata rende ${(l * 0.03).toFixed(2).replace('.', ',')} s di olio (fino al 40% del serbatoio)`),
    S('o6', 'Ampolla', -350, -20, 'o2', 'Raffineria', 8, 8000, 2.15, l => `Serbatoio ×${(1.07 ** l).toFixed(2).replace('.', ',')}`),
    S('o5', 'Ampolla', -450, -180, 'o4', 'Ultima goccia', 4, 30000, 2.6, l => `Una volta per notte, a secco, recuperi il ${pc(l * 8)} del serbatoio`),

    S('r1', 'Rete', 0, 120, 'l1', 'Retino', 10, 12, 1.5, l => `+${pc(l * 20)} luce raccolta`),
    S('r2', 'Rete', -70, 220, 'r1', 'Acque pescose', 8, 38, 1.6, l => `+${pc(l * 9)} ombre in mare`),
    S('r3', 'Rete', 60, 225, 'r1', 'Lucciole d’oro', 6, 320, 1.85, l => `${(l * 0.6).toFixed(1).replace('.', ',')}% di ombre dorate, che valgono 12 volte tanto`),
    S('r4', 'Rete', -120, 325, 'r2', 'Banchi', 5, 2000, 2, l => `${pc(l * 8)} di probabilità che le ombre arrivino in gruppo`),
    S('r6', 'Rete', 100, 330, 'r3', 'Mano calda', 5, 5000, 2.2, l => `Ogni ombra bruciata di fila aggiunge ${(l * 0.3).toFixed(1).replace('.', ',')}% di luce (fino a 100 di fila)`),
    S('r5', 'Rete', -10, 370, 'r4', 'Maglia fitta', 8, 14000, 2.1, l => `Luce raccolta ×${(1.2 ** l).toFixed(2).replace('.', ',')}`),
    S('r7', 'Rete', 20, 490, 'r5', 'Rete d’argento', 8, 1.5e6, 2.5, l => `Luce raccolta ×${(1.35 ** l).toFixed(2).replace('.', ',')}`),

    S('n0', 'Nave', 130, 85, 'l1', 'Sirena da nebbia', 1, 30, 1, () => 'Le navi disperse ti sentono: tienile illuminate finché arrivano al faro'),
    S('n1', 'Nave', 235, 105, 'n0', 'Rotta commerciale', 6, 60, 1.7, l => `Navi più frequenti del ${pc((1 / 0.92 ** l - 1) * 100)}`),
    S('n2', 'Nave', 220, 200, 'n0', 'Vele cucite', 5, 130, 1.65, l => `Le navi illuminate vanno più veloci del ${pc(l * 14)}`),
    S('n4', 'Nave', 345, 95, 'n1', 'Stive piene', 8, 420, 1.9, l => `+${pc(l * 40)} luce da ogni nave salvata`),
    S('n5', 'Nave', 320, 215, 'n2', 'Nervi saldi', 4, 380, 1.8, l => `Le navi resistono al buio il ${pc(l * 25)} in più`),
    S('n3', 'Nave', 445, 150, 'n4', 'Passeggeri', 3, 1600, 4.5, l => `+${l} naufraghi per ogni nave`),
    S('n6', 'Nave', 430, 265, 'n5', 'Lanterne di bordo', 4, 60000, 2.9, l => `Le navi bruciano le ombre vicine (${pc(l * 30)} della forza)`),

    S('c1', 'Campana', -130, 85, 'l1', 'Campana di bronzo', 1, 650, 1, () => 'Ogni 8 secondi un rintocco ferisce e respinge le ombre vicine'),
    S('c2', 'Campana', -240, 95, 'c1', 'Bronzo pesante', 6, 1500, 2, l => `+${pc(l * 60)} danni della campana`),
    S('c3', 'Campana', -215, 195, 'c1', 'Batacchio', 6, 1900, 2, l => `Rintocchi ogni ${(8 * 0.91 ** l).toFixed(1).replace('.', ',')} secondi`),
    S('c4', 'Campana', -335, 170, 'c2', 'Eco', 5, 2800, 1.95, l => `Il rintocco arriva più lontano del ${pc(l * 14)}`),

    S('b1', 'Boe', 230, 325, 'n2', 'Boa luminosa', 5, 3200, 2.9, l => `${l} ${l === 1 ? 'boa gira' : 'boe girano'} intorno al faro e bruciano ciò che toccano`),
    S('b2', 'Boe', 330, 370, 'b1', 'Gas acetilene', 8, 6500, 2.05, l => `+${pc(l * 40)} danni delle boe`),
    S('b3', 'Boe', 240, 440, 'b1', 'Vetri colorati', 5, 9000, 2, l => `Le boe illuminano un'area più grande del ${pc(l * 14)}`),

    S('z1', 'Razzi', -225, 315, 'c3', 'Razzo di segnalazione', 1, 18000, 1, () => 'Ogni 5 secondi un razzo parte da solo ed esplode sulle ombre'),
    S('z2', 'Razzi', -335, 285, 'z1', 'Rastrelliera', 4, 55000, 3.2, l => `+${l} razzi a ogni lancio`),
    S('z3', 'Razzi', -300, 395, 'z1', 'Polvere rossa', 8, 45000, 2.1, l => `+${pc(l * 50)} danni dei razzi`),
    S('z4', 'Razzi', -190, 430, 'z1', 'Miccia corta', 6, 70000, 2.1, l => `Lanci ogni ${(5 * 0.9 ** l).toFixed(1).replace('.', ',')} secondi`),
    S('z5', 'Razzi', -410, 430, 'z3', 'Reazione a catena', 5, 2.5e6, 2.8, l => `${pc(l * 6)} di probabilità che un'ombra bruciata esploda`),
  ];
  G.STELLA = Object.fromEntries(G.STELLE.map(s => [s.id, s]));

  const P = (id, nome, max, costo, passo, testo) => ({ id, nome, max, costo, passo, testo });
  G.PERLE = [
    P('luce', 'Memoria della marea', 10, 1, 1, l => `Luce raccolta ×${(1.5 ** l).toFixed(1).replace('.', ',')}`),
    P('forza', 'Vetro antico', 10, 1, 1, l => `Forza della luce ×${(1.35 ** l).toFixed(1).replace('.', ',')}`),
    P('auto', 'Guardiano fantasma', 3, 2, 3, l => l ? `Il faro mira da solo quando non lo tocchi, al ${[0, 60, 80, 100][l]}% della forza` : 'Il faro mira da solo quando non lo tocchi'),
    P('olio', 'Olio eterno', 8, 1, 1, l => `Serbatoio +${l * 10}%`),
    P('rotta', 'Rotta nota', 5, 2, 1, l => `Il mostro di fine notte emerge con il ${l * 8}% di ombre in meno`),
    P('sonno', 'Sonno sereno', 5, 1, 1, l => `I pescatori rendono +${l * 40}% e lavorano fino a ${8 + l * 4} ore mentre sei via`),
    P('radici', 'Stelle fisse', 5, 2, 2, l => `Dopo una marea le stelle vicine al centro restano accese per ${l * 2} livelli`),
    P('porto', 'Porto sicuro', 4, 2, 2, l => `Dopo una marea resta il ${l * 25}% di case e naufraghi`),
    P('oro', 'Pepite', 5, 2, 1, l => `Ombre dorate +${(l * 0.6).toFixed(1).replace('.', ',')}% e più ricche del ${l * 25}%`),
    P('caccia', 'Fiocina benedetta', 5, 2, 2, l => `+${l * 30}% danni ai mostri di fine notte`),
  ];
  G.PERLA = Object.fromEntries(G.PERLE.map(p => [p.id, p]));

  G.MESTIERI = {
    pescatori: { nome: 'Pescatori', testo: 'Portano luce da soli, anche a gioco chiuso' },
    vetrai: { nome: 'Vetrai', testo: '+3% forza della luce ciascuno' },
    oliatori: { nome: 'Oliatori', testo: '+1% olio ciascuno' },
    cantori: { nome: 'Cantori', testo: '+2% luce raccolta ciascuno' },
  };

  const A = (id, nome, testo, ok) => ({ id, nome, testo, ok });
  G.TRAGUARDI = [
    A('a1', 'Prima scintilla', 'Brucia 10 ombre', s => s.st.ombre >= 10),
    A('a2', 'Turno di notte', 'Brucia 1.000 ombre', s => s.st.ombre >= 1000),
    A('a3', 'Insonnia', 'Brucia 10.000 ombre', s => s.st.ombre >= 10000),
    A('a4', 'Senza tregua', 'Brucia 50.000 ombre', s => s.st.ombre >= 50000),
    A('a5', 'Terra!', 'Salva la prima nave', s => s.st.navi >= 1),
    A('a6', 'Porto affollato', 'Salva 50 navi', s => s.st.navi >= 50),
    A('a7', 'Ammiraglio', 'Salva 300 navi', s => s.st.navi >= 300),
    A('a8', 'Prima alba', 'Sconfiggi la Vecchia Anguilla', s => s.vinti >= 1),
    A('a9', 'A metà del mare', 'Supera lo Stretto del Corvo', s => s.vinti >= 5),
    A('a10', 'Fondo del mondo', "Supera l'Abisso", s => s.vinti >= 9),
    A('a11', "Fino all'alba", 'Sconfiggi il Buio', s => s.vinti >= 10),
    A('a12', 'Alta e bassa', 'Fai salire la prima marea', s => s.maree >= 1),
    A('a13', 'Luna piena', 'Fai salire 5 maree', s => s.maree >= 5),
    A('a14', 'Borgo', 'Costruisci 5 case', s => s.st.case >= 5),
    A('a15', 'Paese', 'Costruisci 15 case', s => s.st.case >= 15),
    A('a16', 'In fila', 'Brucia 50 ombre di fila', s => s.st.fila >= 50),
    A('a17', 'Mano ferma', 'Brucia 200 ombre di fila', s => s.st.fila >= 200),
    A('a18', 'Pepita', 'Brucia 10 ombre dorate', s => s.st.oro >= 10),
    A('a19', 'Febbre dell’oro', 'Brucia 200 ombre dorate', s => s.st.oro >= 200),
    A('a20', 'Notte pulita', 'Sconfiggi un mostro senza che nulla tocchi il faro', s => s.st.pulite >= 1),
    A('a21', 'Astronomo', 'Accendi 25 stelle diverse', s => Object.keys(s.stelle).length >= 25),
    A('a22', 'Cielo pieno', 'Accendi tutte le stelle', s => Object.keys(s.stelle).length >= G.STELLE.length),
    A('a23', 'Milionario', 'Raccogli 1 milione di luce', s => s.totale >= 1e6),
    A('a24', 'Piccolo sole', 'Raccogli 1 miliardo di luce', s => s.totale >= 1e9),
    A('a25', 'Ancora più in là', "Supera 5 mari oltre l'alba", s => s.vinti >= 15),
    A('a26', 'Cento notti', 'Accendi il faro 100 volte', s => s.st.notti >= 100),
  ];

  // Una pagina per ogni mare superato (0 = inizio)
  G.DIARIO = [
    'Il vecchio guardiano se n’è andato senza spegnere la lampada. Sul tavolo ha lasciato un quaderno e una riga: «Se la luce regge fino all’alba, l’alba arriva».',
    'L’anguilla si è sciolta come sale. Per un minuto, a est, il cielo è diventato grigio. Poi è tornata la notte.',
    'I naufraghi raccontano tutti la stessa cosa: il sole non sorge da un anno. Al paese pensavano fosse un guasto.',
    'Ho trovato un’altra pagina: «Le ombre non odiano il faro. Hanno freddo. Vengono dove c’è luce, e la luce le consuma».',
    'La regina si è chiusa come un sipario e il mare si è ritirato fino a mostrare il fondo. C’erano delle perle. Il vecchio guardiano la chiamava «la marea», e sapeva farla tornare.',
    'Il corvo portava un anello con il nome del faro. Il vecchio guardiano non se n’è andato via terra.',
    'Nel Mar di Vetro mi sono visto riflesso. Il riflesso reggeva una lampada più grande della mia.',
    'Tra i relitti c’era la sua barca. Remi in ordine, lanterna accesa. Andava incontro a qualcosa, non scappava.',
    'La nebbia parla con la voce di chi aspetti. Le ho risposto con la sirena. In paese hanno cantato tutta la notte.',
    'Ultima pagina del quaderno: «Il Buio non è un mostro. È la notte che ha avuto paura di finire. Qualcuno deve farle vedere com’è l’alba».',
    'È sorto. Piano, arancione, un po’ storto. In paese sono usciti tutti in pigiama. Ho spento la lampada per la prima volta e ho dormito fino a mezzogiorno.',
  ];
})(typeof window === 'undefined' ? (globalThis.G = globalThis.G || {}) : (window.G = window.G || {}));
