# Aspiratutto

Gioco incrementale in prima persona, 3D cartonesco, in italiano. Nonna Pina ha perso l'anello: si aspira tutto, dalle briciole del salotto ai pianeti.

Si apre `index.html` in un browser: nessuna compilazione. La grafica usa three.js r128, incluso in `js/three.min.js` (licenza MIT in `js/three.LICENSE.txt`).

| File | Contenuto |
| --- | --- |
| `js/dati.js` | Zone, oggetti, capi, potenziamenti, biscotti, testi. I numeri del bilanciamento stanno qui |
| `js/motore.js` | Regole senza grafica: simulazione, costi, prestigio, guadagni da chiusi |
| `js/modelli.js` | Modelli 3D composti da forme semplici |
| `js/scena.js` | Ambienti, animazioni, aspirapolvere in mano, foto dell'album |
| `js/gioco.js` | Comandi, quaderno, avvisi, ciclo di gioco |
| `js/suono.js` | Effetti e musica generati |
| `js/salva.js` | Salvataggio nel browser e, su claude.ai, nell'account |

Durata: `node strumenti/bilancia.js [seme] [-q]` fa giocare un bot fino al finale. Ora impiega circa 4 ore di gioco. Va rilanciato con più semi dopo ogni modifica ai numeri.
