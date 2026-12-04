# Sostituisci la colla con pressione e attrito

Un ECG sul petto che non consuma nulla e si porta come un cerotto oggi non esiste, né in commercio né in laboratorio. Tutti i cerotti "riutilizzabili" (VivaLNK, Philips ePatch, Bittium, Movesense, il nuovo Zywie Z3 di giugno 2026) riusano solo l'elettronica. La parte che tocca la pelle è un adesivo con idrogel da buttare ogni 3–14 giorni. Le soluzioni davvero senza ricambi sono fasce e magliette con elettrodi asciutti (Polar H10, Movesense, Hexoskin, Nuubo, Myant SKIIN, Toray hitoe). Pagano in segnale: nelle prove di 24 ore danno un ECG leggibile per circa il **70–82% del tempo**, contro circa il **99%** di un cerotto. Il segnale non si perde perché l'elettrodo asciutto non funziona: da fermi la qualità è vicina a quella del gel. Si perde quando la fascia scivola, in alcune posizioni nel sonno e quando la togli per la doccia. Sul fastidio i dati sono più rassicuranti di quanto temi. Una fascia con elettrodi asciutti, portata fino a 12 settimane, è stata giudicata comoda nel **94,9%** delle risposte; un cerotto nel **93,7%** (studi diversi, entrambi pagati dall'industria). Il compromesso più vicino al tuo obiettivo è quindi un ibrido. Una fascia larga o una maglia aderente preme a circa 10–20 mmHg. Sotto ci sono elettrodi pieni in acciaio inox, su un'imbottitura più larga di loro, con silicone contro lo scivolamento e un terzo elettrodo di riferimento sul fianco. Il controllo del contatto e del movimento, che hai già nel firmware, marca i tratti non validi. Non si ricompra nulla, tranne la fascia ogni qualche mese. Il prezzo è una pausa al giorno per la doccia e circa il 15–25% del tempo da dichiarare "nessuna misura". Il piano qui sotto lo verifica in otto prove, dal gel di stasera a una notte intera, con circa 25–40 sterline di materiale.

**Le mie stime di probabilità.** Sono giudizi ragionati sui numeri di questo rapporto, non calcoli. Vanno aggiornate dopo ogni prova.

| Traguardo | Probabilità stimata |
|---|---|
| Prova col gel sul petto: QRS sopra 0,5 mV | oltre il 95% |
| Acciaio inox asciutto, fermo, dopo 10 minuti: QRS sopra 0,5 mV e almeno il 95% dei battiti | circa 80% |
| Lo stesso camminando: almeno il 90% dei battiti | circa 50% |
| Fascia cardio commerciale con i suoi elettrodi tessili inumiditi, fermo: almeno il 95% dei battiti | circa 80% |
| Quattro ore di giornata: almeno l'80% delle finestre di 10 s leggibili | circa 50% |
| Una notte: almeno il 90% delle finestre leggibili | circa 50% |
| "Comodo come un cerotto", doccia compresa, senza nulla da ricomprare | sotto il 10% |

> **Come leggere questo rapporto.** Un numero con un **link** viene da un articolo, un documento FDA, un datasheet o una pagina di prodotto. *[venditore]* vuol dire che lo afferma chi vende il prodotto, senza verifica indipendente. *[fonte debole]* vuol dire che l'abbiamo letto solo nel riassunto di un motore di ricerca, oppure che viene da marketing o da uno studio piccolo o pagato dall'azienda. *[tua misura]* è un tuo dato. *[calcolo]* è un conto nostro. *[inferenza]* è un nostro ragionamento non verificato. *[stima]* è un giudizio o un prezzo indicativo, da controllare prima di comprare. I ricercatori hanno letto per intero i documenti FDA e gli studi chiave (Joutsen 2024, Tsukada 2019, Neri 2024, Machino 2023, Fouassier 2019, Fraunhofer 2025). Altre pagine le hanno viste solo nel riassunto, perché i crediti dello strumento di ricerca sono finiti a metà lavoro. L'ultima sezione elenca i numeri più fragili.

**Piccolo glossario.**

| Termine | Cosa vuol dire qui |
|---|---|
| Idrogel | Il gel acquoso degli elettrodi usa e getta: bagna la pelle e dà subito un buon contatto |
| Elettrodo asciutto | Tocca la pelle senza gel: metallo, tessuto argentato, gomma conduttiva |
| Pod | La scatolina con l'elettronica che si aggancia al cerotto o alla fascia |
| Tempo analizzabile | La parte di una registrazione in cui si riconoscono i battiti |
| mmHg | Millimetri di mercurio, l'unità della pressione del sangue. 15 mmHg è circa la pressione di una calza elastica leggera |
| Impedenza | Quanto il contatto pelle–elettrodo "resiste" alla corrente. Più è bassa, meglio è |
| SNR e dB | Rapporto segnale/rumore. In decibel: +20 dB = segnale 10 volte più grande del rumore |
| Riferimento (RLD) | Il terzo elettrodo: tiene il corpo al punto di lavoro dell'amplificatore e toglie il ronzio comune |
| Misura del contatto (lead-off AC) | Una piccolissima corrente di prova che dice se l'elettrodo tocca bene. Il tuo firmware la ha già |
| Holter | Registratore con cavi ed elettrodi a gel, portato 24–48 ore |
| BLE | Bluetooth a basso consumo |

## Ogni cerotto «riutilizzabile» nasconde un adesivo da ricomprare

Le prove con due bracciali ai polsi hanno chiuso una porta. Ogni bracciale senza filo vede solo circa l'1% dell'ECG, contro un rumore proprio di 4–6 mV *[tua misura]*. Almeno un elettrodo deve stare sul torso. La domanda di oggi è quindi: che cosa esiste sul petto, senza nulla da ricomprare, comodo come un cerotto e in tempo reale? Il mercato si divide in tre famiglie. La prima ha un pod riutilizzabile su un cerotto monouso. La seconda è un cerotto intero usa e getta, batteria compresa. La terza sono fasce e maglie con elettrodi asciutti. Solo la terza non ha consumabili.

| Prodotto | Come si porta | Cosa ricompri | ECG in tempo reale? | Numeri chiave |
|---|---|---|---|---|
| VivaLNK VV330 | Pod da 7,5 g su cerotto | Adesivo con idrogel: 3 giorni nel 2020 ([FDA K191870](https://www.accessdata.fda.gov/cdrh_docs/pdf19/K191870.pdf)), 7 giorni dal 2025 ([VivaLNK](https://www.vivalink.com/blog/vivalink-introduces-new-adhesive-for-wearable-ecg-to-enhance-ambulatory-cardiac-monitoring-and-clinical-research)) | Sì, Bluetooth verso telefono e cloud | Fino a 14 giorni per carica in streaming, memoria di 30 giorni *[venditore]* ([VivaLNK](https://www.vivalink.com/wearable-ecg-monitor)) |
| Philips ePatch | Sensore da 20 g su cerotto | Cerotto con gel ogni 5 giorni | No: si scarica al PC dopo | 14 giorni per carica a 256 Hz ([IFU Philips](https://www.documents.philips.com/assets/Instruction%20for%20Use/20240111/c50efb67fa6e458e875fb0f401565746.pdf?feed=ifu_docs_feed)) |
| Bittium Faros | Registratore su adattatore a scatto | Cerotti a scatto, EasyFlex fino a 7 giorni, o elettrodi standard | Non descritto | Batteria 7–21 giorni ([Bittium](https://www.bittium.com/medical/bittium-faros/)) |
| Movesense MD (CE classe IIa) | Pod da 9,4 g con pila a bottone, 349 € | Cerotti Ag/AgCl, 39,90 € per 2 coppie ([Movesense](https://www.movesense.com/product/electrode-kit/)); oppure fascia da 25 € | Sì, Bluetooth | Circa 7 giorni di ECG in streaming a 256 Hz con una pila ([Movesense FAQ](https://www.movesense.com/faq/)) |
| Zywie Z3 (FDA, giugno 2026) | Sensore da 27 g, vita 5 anni | Adesivo con idrogel monouso | "Quasi" in tempo reale | 10 giorni per carica, 3 canali ([K252839](https://fda.innolitics.com/device/K252839)) |
| Zio monitor (iRhythm) | Cerotto intero usa e getta, 10 g | Tutto | No (lo Zio AT sì, con un ricevitore da 158 g) | Fino a 14 giorni ([FDA K243650](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243650.pdf)) |
| VitalPatch | Cerotto intero usa e getta, 13 g | Tutto, ogni 7 giorni | Sì, Bluetooth | Elettrodi a 7,8 cm *[fonte debole]* ([Springer](https://link.springer.com/content/pdf/10.1007/s13239-022-00617-3.pdf)) |
| Polar H10 | Fascia tessile + sensore, 86,50 £ ([Polar UK](https://www.polar.com/uk-en/products/accessories/h10_heart_rate_sensor)) | Pila CR2025 ogni ~400 ore ([Polar](https://www.polar.com/us-en/sensors/h10-heart-rate-sensor)); la fascia si usura *[inferenza]* | Sì: ECG grezzo a 130 Hz con il kit di sviluppo ([Polar SDK](https://github.com/polarofficial/polar-ble-sdk/blob/master/documentation/products/PolarH10.md)) | 99,6% di intervalli RR corretti contro 94,6% di un Holter ([Gilgen-Ammann 2019](https://pubmed.ncbi.nlm.nih.gov/31004219/)) |
| Hexoskin (versione medica, FDA nov. 2025) | Maglia con elettrodi in nylon argentato | Niente: maglia lavabile | **No**: "non per il monitoraggio attivo (in tempo reale)" ([FDA K243981](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K243981.pdf)) | Versione sportiva: kit 899 $, maglia 249 $ ([Hexoskin](https://hexoskin.com/blogs/news/a-breakthrough-in-remote-care-hexoskin-medical-system-receives-fda-510k-clearance-for-long-term-ecg-and-respiratory-monitoring)) |
| Nuubo Smart (FDA 2023) | Fascia tessile + registratore | Fascia nuova ogni 30 giorni + crema conduttiva nella scatola | **No**: nessun allarme in tempo reale | 2 derivazioni per 30 giorni ([FDA K231620](https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231620.pdf)) |
| Myant SKIIN (Health Canada) | Due fasce tessili + pod, 499,99 CAD | Nulla dichiarato; il kit ha due fasce e un sacchetto per il bucato | Non indicato | ([Myant](https://myanthealth.com/connected-care/)) |
| Chronolife Keesense (CE IIa) | Maglia lavabile con l'elettronica dentro | Nulla dichiarato | Sì, Bluetooth al telefono | Materiali e durata non pubblicati ([Chronolife](https://chronolife.net/products/keesense/)) |
| Toray hitoe (Giappone) | Maglia con polimero conduttivo PEDOT:PSS | Niente | Registratore | 82,4% di tempo acquisito in 2 settimane ([Machino 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/)) |
| Frontier X2 / X Plus | Fascia + pod | La fascia si usura *[inferenza]* | Sì, link ECG in diretta | 24 ore per carica; X Plus autorizzato FDA nel 2024 ([the5krunner](https://the5krunner.com/2024/01/25/fourth-frontier-x2-review-discount/); [FDA K240794](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240794)) |
| QardioCore | Fascia "senza cerotti", 3 canali | — | Sì, fino al 2025 | Morto nel 2025: server spenti, l'hardware non funziona più ([Wikipedia](https://en.wikipedia.org/wiki/Qardio)) |

La tabella nasconde un paradosso. **I tre tessili autorizzati dalla FDA che abbiamo controllato (Hexoskin, Nuubo, Nanowear) dichiarano tutti di non essere per il tempo reale.** Registrano e caricano dopo. Nanowear, in più, è autorizzato solo per pazienti a riposo ([K212160](https://fda.innolitics.com/device/K212160)). Sembra una scelta regolatoria, non un limite tecnico: la versione sportiva di Hexoskin, Keesense, Zephyr BioHarness e QardioCore trasmettono in Bluetooth *[inferenza]*. In tempo reale e senza adesivo, oggi, ci sono soprattutto le fasce sportive: Polar H10, Movesense, Frontier X2. È esattamente lo spazio del tuo progetto.

Anche "senza consumabili" va letto con attenzione. Movesense scrive che la sua fascia va cambiata **ogni 100 ore d'uso** ([Movesense care](https://www.movesense.com/care/)) *[venditore; fonte debole]*: portata giorno e notte, sarebbero quattro giorni. Probabilmente è pensata per lo sport, non per il 24/7 *[inferenza]*. Nuubo cambia il tessuto ogni 30 giorni e mette nella scatola una crema conduttiva. Anche la pila a bottone è un ricambio: con circa 7 giorni di streaming, Movesense ne consuma una cinquantina l'anno *[calcolo]*. Il tuo progetto con batteria ricaricabile evita almeno questo.

I fallimenti insegnano più dei successi. Nessuno è nato da "l'ECG tessile non funziona". OMsignal ha chiuso nel 2019 ([MobiHealthNews](https://www.mobihealthnews.com/news/early-smart-clothing-firm-omsignal-out-business)), eppure la sua maglia era vicina all'Holter. Qardio è caduta nel 2025: quando i server si sono spenti, apparecchi funzionanti sono diventati inutili ([Wikipedia](https://en.wikipedia.org/wiki/Qardio)). Le cause sono commerciali: prezzo, taglie, lavaggi, dipendenza dal cloud. Per te la lezione è semplice. Tieni il percorso dei dati in casa tua, come fai già.

### I laboratori hanno colle riutilizzabili, ma reggono giorni, non mesi

Esistono adesivi lavabili. Il gel di silicone medico (per esempio la medicazione Mepiform) si stacca e si riattacca. Le istruzioni però dicono di cambiarlo **ogni 3–7 giorni**, o quando non tiene più ([IFU Mepiform](https://intecorporate.molnlycke.com/fr-ch/SysSiteAssets/master-and-local-markets/documents/master/wound-care-documents/dermatologyscar-mgmt--compression/mepiform-instructions-for-use.pdf)). I reggiseni adesivi in silicone promettono 10–50 usi ([Honeylove](https://www.honeylove.com/answers/how-many-times-can-you-reuse-a-sticky-bra)) *[venditore]*. Grasso della pelle, sudore e cellule morte consumano la colla. Nessun ECG in commercio usa un adesivo siliconico riutilizzabile.

I laboratori vanno oltre, con risultati brillanti ma brevi. Un elettrodo "a geco" in nanotubi e silicone tiene circa 13 kPa sulla pelle e si riusa più di 30 volte ([Kim 2016](https://pubmed.ncbi.nlm.nih.gov/26986477/)). Ventose "a polpo" conduttive tengono 37–72 kPa e reggono circa 10.000 cicli, ma su pelle di maiale ([Kang 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12224995/)). Micro-pilastri con metallo liquido tengono 60 kPa per 1–7 giorni senza irritare. Però perdono un carico di 100 g in 30 minuti se tirato in verticale, mentre reggono più di 10 ore se tirato di lato ([Lee 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767012/)). Un polimero conduttivo autoadesivo funziona ancora dopo 50 attacchi e stacchi; un elettrodo a gel diventa illeggibile dopo 20 ([Bae 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13609114/)). Tutti richiedono stampi fatti in camera pulita, e nessuno è stato portato per settimane su un petto umano. I tatuaggi elettronici sono usa e getta per natura ([UT Austin](https://sites.utexas.edu/nanshulu/wp-content/uploads/sites/6035/2021/08/57.pdf)). Le ventose classiche riutilizzabili sono cadute nel 35% dei pazienti, contro lo 0% degli elettrodi monouso ([studio Ambu](https://www.ambuusa.com/Files/Images/ambu/clinical-studies/BlueSensor_ECG_Electrodes/Disposable-vs-reusable-electrodes-for-resting-ECG.pdf)) *[fonte sponsorizzata]*.

Il limite di fondo è la pelle. Lo strato esterno si rinnova circa ogni 14 giorni ([3M](https://3m.com/3M/en_US/medical-device-components-us/technical-information/skin-structure)): qualunque colla è attaccata a cellule che stanno cadendo. C'è poi un motivo meno ovvio per cui il "cerotto senza gel" non esiste. **Il gel bagna la pelle, quindi un cerotto non ha bisogno di premere. Un elettrodo asciutto invece funziona solo se premuto.** Una cornice adesiva gli tiene la posizione, ma non gli dà pressione *[inferenza]*. È per questo che tutte le soluzioni asciutte vendute sono fasce o maglie.

## Fasce e maglie perdono un quinto del tempo, non la qualità

Gli studi di più ore raccontano la stessa storia. Da fermi, gli elettrodi asciutti sono quasi pari al gel. Nella giornata perdono un quinto o un terzo del tempo.

| Studio | Dispositivo | Persone e durata | Segnale utile | Comodità e pelle |
|---|---|---|---|---|
| [Barrett 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3882198) | Cerotto Zio contro Holter | 146, fino a 14 giorni | Analizzabile 99% su 26.751 pazienti ([Turakhia 2013](https://pubmed.ncbi.nlm.nih.gov/23672988/)) | Comodo 93,7% contro 51,7%; 81% lo preferisce |
| [Saggu 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/) | Fascia, elettrodi asciutti Zephyr | 34, fino a 12 settimane | Qualità diagnostica 76,5%; 18,7% perso per movimento e spostamento | Comoda 94,9%; 93% delle rimozioni per lavarsi |
| [Neri 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969) (YouCare) | Top con elettrodi polimerici e riferimento sulla schiena | 30, 24 ore | Buono 70% + accettabile 12%; illeggibile 18% | Comodo per 22 su 23, contro 5 su 23 per l'Holter |
| [Machino 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/) (hitoe) | Maglia PEDOT:PSS | 67, 2 settimane | Acquisito 82,4% contro 100%; ma 11 giorni analizzabili contro 1 | 79% la preferisce; arrossamento 3% |
| [Steinberg 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/) (OMsignal) | Maglia o reggiseno con sensori in silicone | 15, 24 ore | Poco o niente rumore: 69% contro 81% Holter (donne 78%, uomini 53%) | Irritazione 7% contro 47% |
| [Fouassier 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC7050501) (Cardioskin) | Maglia a 12 derivazioni | 30, pochi minuti per postura | Fermi: linea di base stabile 99,9%. Camminando: 6,7% contro 36,7% | Nessuna irritazione |
| [Fraunhofer 2025](https://arxiv.org/html/2508.21554v1) | Maglia in tessuto argentato coperto da silicone conduttivo | 30, da fermi alla corsa | Battiti trovati 95% contro 96–97% col gel | Comodità 3–4 su 5 |
| [Weder 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/) | Fascia argento-titanio con serbatoio d'acqua | Più giorni | Uguale dopo 1 ora e dopo 72 ore; da asciutta, "nessun segnale" in movimento | Nessuna irritazione |

Il conto finale non è solo negativo. La maglia hitoe ha perso il 18% del tempo, ma ha trovato la fibrillazione atriale nel **18% dei pazienti contro il 6%** dell'Holter, perché è rimasta addosso 11 giorni invece di uno ([Machino 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9955627/)). Le perdite hanno quattro cause diverse, ognuna con il suo rimedio. La prima è lo **scivolamento** col movimento: 18,7% del tempo nella fascia di Saggu, che aveva solo due taglie e nessun controllo della tensione. La seconda sono alcune **posizioni nel sonno** (YouCare). La terza è la **doccia**: il 93% delle rimozioni della fascia era per lavarsi, quasi tutte sotto le due ore ([Saggu 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/)). La quarta è la **radio**: in YouCare il Bluetooth ha perso da 1 a 20 ore di dati in 13 pazienti su 30, separatamente dalla qualità ([Neri 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969)). Un dato pesa per il 24/7 da remoto. Nello studio di Saggu **tutti** gli allarmi automatici di pausa e di tachicardia erano falsi, causati da movimento o rimozione. Senza un indice di qualità, una fascia asciutta grida "allarme" a vuoto.

Anche il corpo conta. Con la maglia OMsignal le donne avevano il 78% di tempo pulito, gli uomini il 53%, e l'onda P era corretta solo nel 25% degli uomini ([Steinberg 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)). Torcendo il busto, il rumore è comparso nel 41% delle registrazioni tessili degli uomini, contro il 6% col gel ([Tsukada 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)). Nello studio Fraunhofer, invece, la derivazione I andava peggio nelle donne ([Fraunhofer 2025](https://arxiv.org/html/2508.21554v1)). La forma del torace decide quanto la fascia aderisce: per questo i produttori fanno modelli diversi per uomini e donne.

### Il metallo pieno batte il tessuto, soprattutto in movimento

Lo studio più utile per te ha portato per 48 ore, sulla pelle vera, dischi da 20 mm di cinque materiali ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). Il rapporto segnale/rumore, in dB:

| Materiale (disco 20 mm, asciutto) | Fermo, subito | Fermo, 24 h | Fermo, 48 h | In movimento, subito | In movimento, 48 h |
|---|---|---|---|---|---|
| Acciaio inox | 36,2 | 43,8 | 40,9 | 29,4 | 26,5 |
| Argento | 36,2 | 38,5 | 36,5 | 30,0 | 24,2 |
| Platino | 34,3 | 40,5 | 39,0 | 29,7 | 31,6 |
| Polimero conduttivo | 28,7 | 33,2 | 36,5 | 10,7 | 18,2 |
| Tessuto argentato | 24,3 | 24,4 | 17,4 | 8,2 | −1,9 |

Il messaggio è netto. **I metalli pieni tengono il segnale anche in movimento; il tessuto lo perde quasi tutto.** Le superfici porose toccano la pelle solo sulle "punte", mentre una piastra piena appoggia tutta. L'acciaio inox, il materiale più economico, è tra i migliori. Non tutti gli studi concordano sull'ordine dei metalli, perché dipende dalla misura e dal tempo di posa ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). Ma il metallo pieno davanti al tessuto è un risultato solido.

Tre regole pratiche vengono dagli stessi lavori. **Primo, aspetta.** Nei primi 10 minuti l'impedenza scende dell'88% per gli elettrodi pieni e del 77% per quelli porosi, perché il sudore riempie i vuoti; poi il segnale migliora ancora per ore ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). **Secondo, premi il giusto.** Il meglio sta tra circa 10 e 20 mmHg; sotto 7,5 mmHg il segnale è rumoroso e deriva; troppo schiaccia e dà fastidio. Una fascia commerciale regolata "comoda ma aderente" preme in media 14 mmHg (da 7 a 36) ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). **Terzo, sostieni largo.** Un supporto più largo del contatto elettrico ferma la pelle attorno all'elettrodo e riduce l'artefatto ([Cömert & Hyttinen 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4432977/)). L'umidità aiuta molto: una fascia argento-titanio da asciutta non dava segnale in movimento, e inumidita da un piccolo serbatoio era "eccellente" ([Weder 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4327101/)). Polar stessa consiglia di bagnare gli elettrodi prima di indossare la fascia ([Polar](https://support.polar.com/us-en/wearing-the-heart-rate-sensor)). Acqua del rubinetto: non è un ricambio da comprare.

Il tessuto ha un secondo limite: i lavaggi. La maglia hitoe ha retto 50 lavaggi delicati a 30 °C in un sacchetto a rete; senza sacchetto, a 40 °C, la resistenza è salita molto ([Tsukada 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)). Un altro tessuto argentato, dopo 50 lavaggi, era sceso da 39 a 21 dB di SNR ([Zaman 2020](https://iopscience.iop.org/article/10.1088/1757-899X/827/1/012025/pdf)). Lavandolo ogni giorno, un elettrodo tessile dura uno o due mesi *[inferenza]*. Una rondella d'acciaio si lava per sempre.

### Sul fastidio i numeri danno ragione a metà alla tua paura

Hai scritto che un cerotto non dà fastidio, mentre una fascia può darne di più e può scivolare. Sulla seconda parte i dati ti danno ragione: lo scivolamento è la prima causa di segnale perso. Sulla prima molto meno. Il cerotto Zio è stato giudicato comodo dal 93,7% delle persone ([Barrett 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3882198)); la fascia asciutta di Saggu dal 94,9% delle risposte, con fastidio nel sonno solo nel 2,8% ([Saggu 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11480840/)). Non sono confronti diretti: popolazioni diverse, ed entrambi pagati dall'industria. In uno studio su 146 pazienti, un gilet tessile e una fascia erano ugualmente comodi di giorno e di notte. Il gilet però veniva portato più a lungo e dava più tempo analizzato ([Schuch 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12954708/)). Uno studio belga, letto solo nel riassunto, dice che la fascia dava registrazioni migliori dei cerotti, ma spesso non veniva rimessa dopo la doccia ([UHasselt](https://documentserver.uhasselt.be/bitstream/1942/49674/1/main.pdf)) *[fonte debole]*. La vera differenza, quindi, non è il fastidio. **È il "dimenticarsene": il cerotto resta sotto la doccia e non va rimesso.** Una fascia va tolta, asciugata e rimessa ogni giorno.

### La pelle sopporta bene acciaio e argento, male colle e nichel

Le allergie da ECG vengono soprattutto dagli acrilati delle colle ([van Amerongen 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6899871/)). Gli elettrodi dell'Holter hanno irritato il 47% delle persone, i sensori in silicone della maglia il 7% ([Steinberg 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6468449/)). Acciaio, argento, platino, polimero e tessuto, portati 48 ore, non hanno irritato nessuno; solo il cerotto che li fissava ha arrossato un po' ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). Il nichel è il rischio da evitare: ne è sensibilizzato circa l'8–18% degli europei ([EDEN](https://pmc.ncbi.nlm.nih.gov/articles/PMC6001707/)) *[fonte debole]*. Gli acciai inox 304 e 316L rilasciano pochissimo nichel nel sudore e non hanno dato reazioni nemmeno a persone allergiche. Il 303 va evitato, e le parti nichelate ancora di più ([Haudrechy 1997](https://pubmed.ncbi.nlm.nih.gov/9330816)). Niente rame nudo e niente contatti dorati su nichel. Per l'alluminio della stagnola non abbiamo trovato dati sull'uomo: va bene per prove brevi, non per giorni.

## Quindici idee da rubare, sette da usare subito

Ecco le idee, in ordine di utilità per noi. "Sì" vuol dire subito, "Più tardi" vuol dire dopo che le prove base funzionano, "No" vuol dire che non conviene.

| # | Idea | Da chi | Verdetto | Perché |
|---|---|---|---|---|
| 1 | Elettrodi pieni in acciaio inox (rondelle A2/A4, 25–30 mm) | Studio di Joutsen; OpenHRStrap usa bottoni d'acciaio | **Sì** | Migliore SNR fermo e in movimento; costa pochi pence; si lava per sempre; sicuro per la pelle |
| 2 | Pressione di 10–20 mmHg con un supporto più largo dell'elettrodo (la tua spugna da 2 cm) | Joutsen; Cömert | **Sì** | È la leva più grande contro il rumore da movimento |
| 3 | Terzo elettrodo di riferimento sul fianco o sulla schiena, dentro la fascia | YouCare; OpenHRStrap; ProtoCentral | **Sì** | Con elettrodi asciutti diversi tra loro il ronzio non si cancella da solo (vedi sotto) |
| 4 | Una fascia cardio commerciale come supporto pronto (puntini di silicone, bottoni a 44,5 mm) | Polar Pro; OpenHRStrap; Shimmer | **Sì** | Circa 14–45 £, lavabile, già studiata per non scivolare; niente cuciture |
| 5 | Ogni tratto marcato "valido" o "nessuna misura" con il contatto e l'accelerometro | Hexoskin; luce di contatto dello Zio; i falsi allarmi di Saggu | **Sì** | Hai già i sensori; manca solo un conteggio nell'analisi |
| 6 | Inumidire con acqua all'avvio e aspettare 5–10 minuti | Polar; Joutsen | **Sì** | Gratis; i primi minuti sono i peggiori |
| 7 | Due fasce a rotazione, lavaggio a 30 °C in un sacchetto a rete | Nuubo; SKIIN; hitoe | **Sì**, quando scegli la fascia | Una addosso, una ad asciugare; i lavaggi delicati raddoppiano la vita del tessuto |
| 8 | Memoria locale sul bracciale e reinvio dei dati persi | VivaLNK (cache di 30 giorni); VitalPatch (10 ore) | **Più tardi** | Il Bluetooth ha perso ore di dati in YouCare. È solo software |
| 9 | Silicone antiscivolo all'interno della fascia (puntini o strisce) | Polar Pro; idea della "gonna" 3M | **Più tardi** (prova 6b) | Trasforma la tensione in attrito: la fascia può stare più morbida senza scivolare |
| 10 | Coppia verticale sullo sterno, 7–8 cm | VivaLNK 2025; ePatch; Bardy | **Più tardi** | Meno muscoli e onda P migliore, ma serve una maglia, non una fascia orizzontale |
| 11 | Elettrodo "semi-asciutto" con serbatoio d'acqua | Weder 2015 | **Più tardi** | Gel quasi pari in movimento, con acqua del rubinetto; difficile da costruire |
| 12 | Elettrodo attivo MCP602 sul petto | Analog Devices; maglia a 12 derivazioni | **Più tardi**, solo se serve | Con metallo pieno basta l'ADS1292R; serve solo se il tessuto deforma il QRS |
| 13 | Pod piccolo, sotto 15 g, a tenuta d'acqua, con Bluetooth BLE | Movesense; VivaLNK | **Più tardi** | È ciò che dà la sensazione "cerotto"; prima serve sapere se il segnale regge |
| 14 | Cornice adesiva in silicone lavabile attorno a elettrodi asciutti | Mepiform; reggiseni adesivi | **No, per ora** | Dura giorni, poi si ricompra; e non dà la pressione che un elettrodo asciutto vuole |
| 15 | Ventose a polpo, geco, metallo liquido, tatuaggi, microaghi, gel o crema | Laboratori; Nuubo; Cardioskin | **No** | Serve una camera pulita, oppure sono consumabili per natura |

Le prime sette idee costano quasi nulla e attaccano proprio le quattro cause di perdita viste sopra. Alcune conseguenze per il tuo hardware vanno dette chiaramente.

**Il riferimento conta più della qualità del chip.** L'ADS1292R ha un'ottima reiezione del ronzio comune, 120 dB tipici ([datasheet TI](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)). Ma se i due elettrodi asciutti hanno impedenze diverse di 1 MΩ, la reiezione reale scende a circa 44 dB *[calcolo]*. È "lo sbilanciamento" degli elettrodi, non il chip, a far passare la rete ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). I rimedi: elettrodi uguali per materiale, misura e pressione, e il riferimento RLD sempre collegato.

**L'ingresso dell'ADS1292R basta per il metallo, forse non per il tessuto asciutto.** Il chip ha circa 1000 MΩ d'ingresso e 20 pF ([datasheet TI](https://www.ti.com/lit/ds/symlink/ads1292r.pdf)). La letteratura chiede oltre 3 GΩ, fino a circa 7 GΩ, per il tessuto asciutto peggiore. Un ingresso troppo basso crea un "avvallamento" dopo l'onda R ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). Con piastre metalliche di qualche cm² ben premute dovrebbe bastare *[inferenza]*. Gli MCP602 in arrivo il 7 dicembre restano quindi per la scommessa dei polsi, o per il tessuto se la prova 4 mostra quell'avvallamento.

**Il metallo asciutto ha una tensione propria, e il guadagno 6 può non bastare.** Gli elettrodi metallici asciutti possono avere centinaia di mV di tensione continua, e derivano ([Joutsen 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11024137/)). A guadagno 6 l'ingresso accetta ±0,40 V; a guadagno 3, ±0,81 V *[calcolo, dal datasheet]*. Se registra_duo scrive SATURO, o il livello supera ±0,3 V, passa a `--guadagno 3`: il QRS sul petto resta comunque di millivolt. La tua misura del contatto in alternata a 6 nA è la scelta giusta. Quella in continua a 22 nA, con 9 MΩ di tessuto, sposterebbe l'ingresso di circa 0,2 V *[calcolo]*.

**L'energia va bene per le prove, non per la settimana.** La XIAO con ESP-NOW sempre in ascolto consuma nell'ordine di 100 mA, e già 28 mA senza radio ([Qoitech](https://www.qoitech.com/blog/esp32-s3-c3-c6-sleep-power-consumption/)). Un chip Bluetooth BLE accende la radio a 3,4–4,8 mA solo per brevi istanti ([Nordic](https://www.nordicsemi.com/Products/nRF54L15)), e la media scende a circa 0,3–1 mA *[calcolo]*. Per tutte le prove di questo piano il power bank basta.

**I conti dei ricambi danno ragione al tuo obiettivo.** I cerotti Movesense costano circa 20 € a coppia di elettrodi. Se durassero 5–7 giorni (il venditore non lo dice), farebbero 3–4 € al giorno *[calcolo]*. Tre elettrodi a gel generici cambiati ogni giorno costano circa 0,25 $ al giorno, cioè circa 90 $ l'anno, prendendo una scatola da 500 a 40 $ ([Target](https://www.target.com/p/nikomed-ekg-electrodes-adult-21-x-34-mm-box-of-500/-/A-1002879201)) *[calcolo]*. Una fascia da 14 £ cambiata ogni 3–6 mesi fa circa 30–60 £ l'anno *[stima]*.

## Otto prove, dal gel di stasera a una notte intera

La logica è questa. Prima si misura il petto col gel, che diventa il metro. Poi si cambia una cosa per volta: il materiale, il supporto, la durata. Ogni prova ha una soglia che decide la successiva. Le soglie vengono dalla letteratura. Le fasce e le maglie arrivano al 70–82% di tempo leggibile in 24 ore; le fasce al braccio, a letto, al 95–98% ([Lázaro 2020](https://pubmed.ncbi.nlm.nih.gov/32305891/)); un cerotto al 99%.

### La spesa: circa 25–40 sterline

| Cosa | A cosa serve | Dove (Regno Unito) | Dove (Svizzera) | Prezzo indicativo |
|---|---|---|---|---|
| Fascia cardio compatibile Polar/Garmin, con puntini di silicone | Supporto pronto con elettrodi tessili | Ricambio fitspur, circa 14 £ ([Desertcart UK](https://www.desertcart.co.uk/products/715364780-polar-h10-h9-h7-chest-strap-replacement-adjustable-soft-hrm.md)); fascia Polar Pro, 44,95 £ ([First Class Watches](https://firstclasswatches.co.uk/polar-pro-sensor-chest-strap-red-beat-m-xxl-strap-only-910106247-p-104299)) | Galaxus, Ochsner Sport, Decathlon | 14–45 £; CHF 15–50 *[stima]* |
| Rondelle larghe in inox A2 o A4, 25–30 mm (per esempio M6×25 o M8×30) | Elettrodi pieni lavabili | Screwfix, Toolstation, B&Q | Jumbo, Hornbach, OBI, Bauhaus | 2–6 £ la confezione *[stima]* |
| Maglietta tecnica aderente (base layer o a compressione) | Alternativa più morbida alla fascia | Decathlon, Primark, Uniqlo | Decathlon, Manor, H&M | 8–20 £ *[stima]* |
| Elastico largo 5 cm + velcro | Fascia regolabile sopra la maglietta | Hobbycraft, John Lewis | Manor, Coop City, mercerie | 3–8 £ *[stima]* |
| Elastico siliconato antiscivolo (quello dei pantaloncini da ciclismo) | Prova 6b, contro lo scivolamento | Negozi di cucito online | Idem | 4–10 £ al metro *[stima]* |
| Matita lavabile per la pelle (anche un eyeliner) | Misurare di quanto scivola | Farmacia, supermercato | Idem | circa 2 £ *[stima]* |
| Già in arrivo: morsetto Adafruit 2790 (jack 3,5 mm → morsetti a vite) | Collegare qualsiasi elettrodo con le pinze a coccodrillo | The Pi Hut, ordine #1679874 | — | già pagato |
| Facoltativo: filo d'acciaio 316L Adafruit | Cucire un bottone di riferimento sulla fascia | The Pi Hut, 9,60 £ ([Pi Hut](https://thepihut.com/collections/adafruit/products/stainless-medium-conductive-thread-3-ply-18-meter-60-ft)) | — | 9,60 £ |

Per collegare gli elettrodi asciutti ai tuoi cavi a scatto c'è un trucco semplice. Incolla un elettrodo a gel, anche usato, sul **retro** del quadrato di stagnola o della rondella. Il gel tocca il metallo, non la pelle. La clip si aggancia al bottone come sempre, e la pelle vede solo metallo asciutto. Shimmer ha usato un'idea simile, due elettrodi incollati schiena contro schiena, e l'adattatore funzionava ancora dopo 30 giorni ([Shimmer](https://www.shimmersensing.com/experimental-ecg-electrode-to-chest-strap-connector/)). Le fasce cardio hanno di solito due prese "femmina" a 44,5 mm, fatte per i bottoni "maschio" del sensore ([Powr Labs](https://www.powr-labs.com/products/chest-heart-rate-monitor-replacement-strap); [Omegawave](https://www.omegawave.com/wp-content/uploads/2021/10/Omegawave-ECG-chest-strap-technical-specification-compressed.pdf)). Le tue clip sono anche loro femmina e probabilmente non si agganciano *[inferenza; prova a mano]*. In quel caso hai tre strade. Puoi usare l'adattatore Shimmer (due elettrodi schiena contro schiena: un bottone va nella presa, l'altro prende la clip). Puoi usare una pinza a coccodrillo sul bordo della presa, con il morsetto 2790. Oppure, come OpenHRStrap, puoi saldare un filo a un bottone maschio d'acciaio ([GitHub](https://github.com/MilosRasic98/OpenHRStrap)).

### Il piano in una tabella

| # | Quando | Cosa fai | Cosa guardi | Successo se… | Altrimenti… |
|---|---|---|---|---|---|
| 1 | Stasera | Gel sul petto (prova A): fermo e camminando | Battito medio, onde R, rapporto, impedenza | QRS ≥ 500 µV; onde R ≥ 95% fermo e camminando | Sposta IN+ di 2–3 cm verso l'ascella; controlla i cavi |
| 2 | Stasera, facoltativa | Gel all'ascella (prova B) | Come la 1 | ≥ 50 µV e rapporto ≥ 10, fermo | Si conferma che il petto vale 10–30 volte di più |
| 3 | Stasera o domani | Asciutto nelle stesse posizioni: stagnola, inox, inox bagnato; maglietta + elastico | Livello, SATURO, ronzio; poi come la 1 | Fermo: ≥ 500 µV, ≥ 95% onde R, rapporto ≥ metà del gel. Camminando: ≥ 90% (buono), 80–90% (accettabile) | SATURO → guadagno 3; più pressione; acqua |
| 4 | Arrivata la fascia | Fascia commerciale: i suoi elettrodi tessili bagnati su IN+ e IN−; riferimento a destra | Come la 3; avvallamento dopo l'onda R | Come la 3 | Avvallamento → elettrodo attivo, più tardi |
| 5 | Subito dopo | Rondelle inox su spugna, sotto la fascia, nelle posizioni della prova A | Come la 3 | La migliore tra 3, 4 e 5 diventa "la candidata" | — |
| 6 | Giorno 2–3 | Un'ora di vita vera con la candidata, poi un'ora con la maglietta aderente | % finestre leggibili, cambi bruschi del contatto, scivolamento in cm, voto di comodità | ≥ 85% finestre; ≤ 1 cm; comodità ≥ 7/10 | 6b: silicone antiscivolo |
| 7 | Giorno 4–5 | Quattro ore di giornata in casa | Come la 6 | ≥ 80% finestre; nessun segno rosso dopo 30 minuti | Più morbida o più larga; cambia posizione |
| 8 | Fine settimana | Una notte | Come la 6, più i risvegli | ≥ 90% finestre la notte; al massimo 1 risveglio per la fascia | Prova la maglia invece della fascia |

### Le prove passo per passo

**Prova 1, il gel sul petto.** È la prova A che ti abbiamo già proposto. Diventa il metro per tutte le altre. IN+ (verde sul cavo DFRobot, blu sul SparkFun) va sul fianco sinistro, sotto il seno sinistro, sulla linea dove passerebbe una fascia. IN− (rosso) va sul bordo sinistro dello sterno alla stessa altezza, a 8–10 cm. Il riferimento (giallo DFRobot, nero SparkFun) va sulle costole basse a destra. Registra 60 secondi fermo e 60 camminando per la stanza. Aggiungi `--contatto si`: col gel ti dà l'impedenza di partenza, da confrontare con gli elettrodi asciutti.

```
python3 registra_duo.py --modo n --guadagno 6 --contatto si --secondi 60 --nome petto_gel_fermo
python3 registra_duo.py --modo n --guadagno 6 --contatto si --secondi 60 --nome petto_gel_cammino
python3 analizza_duo.py ../dati/duo_petto_gel_fermo_*.csv
```

Annota quattro numeri dell'analisi: le onde R con i bpm, il "battito medio" in µV, il "rapporto" e l'"impedenza equivalente". Per sapere quanti battiti ha trovato, dividi le onde R per i battiti attesi, cioè bpm × secondi ÷ 60. Per esempio, a 75 bpm in 60 secondi ne attendi 75: se ne trova 72, è il 96%. Le coppie di elettrodi sul petto danno 0,7–2,3 mV; la migliore, a 8,7 cm, circa 1,9 mV ([Nedios 2014](https://pubmed.ncbi.nlm.nih.gov/24857184/)). Il successo è un QRS di almeno 500 µV, con almeno il 95% dei battiti sia fermo sia camminando. Se il QRS esce rovesciato, hai solo invertito IN+ e IN−.

**Prova 2, l'ascella (facoltativa).** È la prova B, come nel disegno prove_petto_ascella.png. IN+ va sul fianco sinistro del petto, un palmo sotto l'ascella; IN− sul lato esterno del braccio sinistro alla stessa altezza; il riferimento più in basso sul braccio. Con tutti gli elettrodi sul braccio la letteratura dà circa 70 µV ([Escalona 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9572383/)); con un elettrodo sul fianco ci aspettiamo di più, ma nessuno l'ha misurato *[inferenza]*. Serve solo a misurare quanto perdi rispetto al petto. Il successo è almeno 50 µV con un rapporto di almeno 10, da fermo.

**Prova 3, asciutto nelle stesse posizioni.** Prepara due quadrati di stagnola piegata in quattro (circa 3 × 4 cm) e due rondelle inox. Usa il trucco dell'elettrodo a gel incollato sul retro. Metti dietro ogni elettrodo la spugna da 2 cm, più larga del metallo. Tieni tutto con la maglietta aderente e, sopra, l'elastico largo. La maglietta da sola preme troppo poco: Polar scrive che le sue maglie devono essere "abbastanza strette" ([Polar](https://support.polar.com/en/polar-team-pro-shirt)). Stringi l'elastico "comodo ma aderente": sotto deve passare a fatica il dito *[stima]*. Poi aspetta 10 minuti guardando lo stato:

```
python3 registra_duo.py --modo n --guadagno 6 --contatto si --solo-stato --secondi 600
```

Il "livello" deve smettere di correre e il "ronzio (rete)" deve scendere. Se compare SATURO, o il livello supera ±0,3 V, ripeti con `--guadagno 3`. Poi registra 60 secondi fermo, 60 camminando e 20 di torsione del busto, che è il caso peggiore ([Tsukada 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556171/)). Fai tre versioni: stagnola asciutta, inox asciutto, inox con la pelle appena bagnata d'acqua. Da fermo, il successo è almeno 500 µV, almeno il 95% dei battiti e un rapporto almeno pari alla metà di quello col gel. Camminando, il 90% dei battiti è un buon risultato e l'80–90% è accettabile.

**Prova 4, la fascia cardio commerciale.** Bagna i suoi elettrodi tessili, come consiglia Polar. Collega la presa sul tuo lato sinistro a IN+ e quella destra a IN−. La prima volta metti il riferimento come elettrodo a gel sulle costole destre; la seconda volta usa una rondella inox infilata sotto la fascia, sul fianco destro, come fa YouCare con il suo elettrodo sulla schiena ([Neri 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11129969)). Ripeti le registrazioni della prova 3. Guarda anche la forma del battito medio: un avvallamento dopo l'onda R, più profondo che col gel, vuol dire che l'ingresso dell'ADS1292R è troppo "debole" per il tessuto. In quel caso l'elettrodo attivo con l'MCP602 ha senso anche sul petto.

**Prova 5, le rondelle sotto la fascia.** Togli di mezzo gli elettrodi tessili (oppure usa l'elastico al loro posto). Metti le rondelle su spugna nelle posizioni della prova A, con la rondella di riferimento sul fianco destro. Confronta con la 4. La configurazione migliore tra 3, 4 e 5 diventa la candidata per le prove lunghe.

**Prova 6, un'ora di vita vera.** Prima segna con la matita il bordo di ogni elettrodo sulla pelle. Metti il bracciale con il power bank in una tasca o in un marsupio. Lancia un'ora di registrazione con `caffeinate -i` davanti, che impedisce al Mac di addormentarsi:

```
caffeinate -i python3 registra_duo.py --modo n --guadagno 6 --contatto si --secondi 3600 --nome ora_fascia
```

Durante l'ora alterna scrivania, camminata, scale, due minuti sdraiato sulla schiena, sul fianco sinistro, sul fianco destro e a pancia in giù, 20 secondi di torsione e le braccia sopra la testa. Annota gli orari su un foglio. Alla fine misura in cm quanto si sono spostati gli elettrodi rispetto ai segni, dai un voto di comodità da 0 a 10 e guarda se restano segni rossi. Poi ripeti un'altra ora con la maglietta aderente al posto della fascia: è il confronto diretto sulla tua domanda, fascia o maglia. L'analisi ti dà già i "cambi bruschi" del contatto, una buona misura di quanto scivola. Per la percentuale di tempo leggibile serve una piccola aggiunta ad analizza_duo: dividere la registrazione in finestre di 10 secondi e contare quelle con battiti regolari e contatto stabile. Possiamo prepararla prima di questa prova. Il successo è almeno l'85% di finestre leggibili, al massimo 1 cm di scivolamento e almeno 7 su 10 di comodità. Se la fascia scivola, fai la prova 6b: cuci o incolla una striscia di elastico siliconato sul lato interno, come i puntini della fascia Polar Pro ([Polar](https://www.polar.com/us-en/products/accessories/polar_pro_strap)).

**Prova 7, quattro ore.** Stessa configurazione, una normale mattina in casa. Il successo è almeno l'80% di finestre leggibili, nessun segno rosso 30 minuti dopo averla tolta e comodità almeno 7 su 10 alla fine. È il livello delle migliori maglie pubblicate.

**Prova 8, una notte.** Registra file da un'ora in fila, così un problema non rovina tutto:

```
for i in 1 2 3 4 5 6 7 8; do caffeinate -i python3 registra_duo.py --modo n --guadagno 6 --contatto si --secondi 3600 --nome notte_$i; done
```

Lascia il coperchio del Mac aperto. Questa volta il Mac può stare in carica, perché il bracciale non è collegato a lui con fili: al massimo il ronzio sale un po'. Lo script ti ricorderà "Mac a batteria": per questa prova puoi ignorarlo. Carica prima il power bank e leggi la sua capacità: a circa 100 mA, ogni 1000 mAh dà circa 8–10 ore *[calcolo]*. Il successo è almeno il 90% di finestre leggibili, al massimo un risveglio per colpa della fascia e almeno 7 su 10 di comodità al mattino.

**Sicurezza, per tutte le prove.** Non indossare mai il bracciale mentre il power bank si ricarica o mentre è collegato via USB al Mac o al muro. Togli tutto se senti prurito o bruciore, o se un arrossamento dura più di un'ora. Sulla pelle usa solo inox A2/A4: niente rame, niente parti nichelate. La stagnola va bene solo per prove brevi. Di notte metti il power bank in un astuccio morbido accanto a te, non sotto il corpo. E ricorda che è un prototipo: non usarlo per decisioni sulla tua salute.

### Che cosa decidi alla fine

Se le prove 3–8 passano, la strada è la fascia ibrida. I passi successivi sono la memoria locale con reinvio, due fasce a rotazione e, più avanti, un pod piccolo con BLE. Se l'asciutto regge da fermo ma crolla camminando, le leve sono l'umidità (idea 11) e l'elettrodo attivo (idea 12). Se la fascia dà fastidio ma la maglietta no, la strada è una maglia con le rondelle cucite dentro e un elastico regolabile sotto il petto.

## Numeri da prendere con le pinze

| Numero | Da dove viene | Perché va preso con cautela |
|---|---|---|
| VivaLNK: onda P "fino al 160% migliore"; 14 giorni per carica in streaming | Blog e pagina del produttore | *[venditore]* |
| VivaLNK: adesivo da 3, 7 o 14 giorni | FDA 2020, blog 2025, guida di un servizio clinico | Fonti in conflitto; l'adesivo è cambiato negli anni |
| Movesense: fascia da cambiare ogni 100 ore | Pagina del produttore, vista solo nel riassunto | *[venditore; fonte debole]* |
| Nuubo: qualità sopra il 90% del tempo per 14 giorni | Pagina "evidenze" di Nuubo ([Nuubo](https://www.nuubo.com/en-us/health-professionals/scientific-evidence)) | *[venditore]*; gli articoli originali non sono stati letti |
| Frontier X Plus: fibrillazione atriale con sensibilità 98,1% e specificità 97,9% | Dati del produttore ([the5krunner](https://the5krunner.com/specs/fourth-frontier/x-plus/)) | *[venditore]* |
| ePatch: "99% di aderenza in 14 giorni" | Distributore ([GoBio](https://www.gobio.com/epatch/)) | Marketing |
| Lubdub: "18 volte più pulito" di un Holter, 14 giorni senza gel | Articolo di giornale su un prototipo ([ThePrint](https://theprint.in/feature/australian-researchers-develop-waterproof-heart-monitor-that-records-ecg-for-14-days/3104435/)) | Non pubblicato; prova in corso |
| Zio: 7,6 giorni di media, 99% analizzabile; 12,6 giorni per il modello nuovo | Turakhia 2013 (pagato da iRhythm); dati aziendali 2024 ([HMP](https://hmpgloballearningnetwork.com/site/eplab/news/irhythm-unveils-data-demonstrating-superior-real-world-performance-next-generation)) | Conflitto d'interesse |
| Cerotto comodo per il 93,7% | Barrett 2014, legato all'industria | Conflitto d'interesse |
| Fascia comoda per il 94,9%; 76,5% diagnostico | Saggu 2024, pagato da Medtronic; 34 pazienti | Conflitto d'interesse; studio piccolo |
| Maglia OMsignal 69% contro 81% | Steinberg 2019; un autore era dipendente; 15 persone | Conflitto d'interesse; studio piccolo |
| Fasce non rimesse dopo la doccia | Studio di Hasselt, solo riassunto | *[fonte debole]* |
| Silicone: 10–50 riusi; nastro 3M da 4 o 7 giorni | Marchi di reggiseni adesivi; due fonti 3M in conflitto | Marketing; conflitto |
| Ventose e geco: da 500 a 10.000 cicli | Prove al banco o su pelle di maiale | Non su un petto umano per settimane |
| Nichel: 8–18% degli europei | Riassunti di studi europei | *[fonte debole]*; ordine di grandezza affidabile |
| Durata del tessuto argentato: 10–50 lavaggi | Pochi studi, lavaggi di laboratorio | Nessun dato su anni di uso reale |
| Le soglie di successo e le probabilità | Nostre stime sui dati sopra | *[stima]* |

Mancano anche alcune cose importanti. Nessuno ha confrontato fascia, maglia e cerotto sulle stesse persone, di notte, per settimane. Nessuno ha misurato quanto scivola una fascia in una notte. Nessuno ha pubblicato un ECG fatto in casa con rondelle d'acciaio e un ADS1292R. Le tue prove 6–8 riempiono proprio questi vuoti.

## Conclusione

Il cerotto è comodo perché fa tre lavori insieme. Tiene l'elettrodo al suo posto, bagna la pelle e si fa dimenticare, anche sotto la doccia. Togliendo i consumabili, questi tre lavori vanno separati e affidati a cose diverse. A tenere ci pensano la pressione e l'attrito: una fascia o una maglia a 10–20 mmHg, con il silicone contro lo scivolamento. A bagnare ci pensano il tempo e il sudore, o un po' d'acqua del rubinetto, con 5–10 minuti di attesa. A farsi dimenticare ci pensano un pod leggero e un indice di qualità che trasforma i buchi da errori in assenze dichiarate. Nessun prodotto oggi mette insieme i tre pezzi senza ricambi e in tempo reale. Ma ognuno dei tre è documentato da qualche parte, e costa poco.

La domanda da misurare cambia di conseguenza. Non è più "l'elettrodo asciutto funziona?": sul petto, da fermi, funziona quasi come il gel. Diventa "quanti centimetri scivola in una notte, e quante finestre di 10 secondi restano leggibili?". Sono due numeri che nessuno pubblica e che tu puoi misurare in una settimana, con rondelle da ferramenta e l'hardware che hai già. Se la fascia ibrida arriva all'80–90% di tempo leggibile, con la doccia come unica pausa, avrai un monitor in tempo reale che non chiede di ricomprare nulla. Nessun cerotto in commercio può dire lo stesso.
