# Fino all'alba

Gioco incrementale in italiano: sei il guardiano di un faro. Apri `index.html` in un browser, non serve installare nulla.

- `js/dati.js`: contenuti e numeri (mari, ombre, stelle, perle, traguardi, testi)
- `js/motore.js`: regole e simulazione della notte, senza grafica
- `js/disegno.js`, `js/suono.js`: canvas e audio generato
- `js/salva.js`, `js/gioco.js`: salvataggio e interfaccia
- `strumenti/bilancia.js`: un bot gioca la partita intera e stampa i tempi, `node strumenti/bilancia.js 1 0.7`

Con i numeri attuali il bot finisce in circa 4 ore e mezza. L'obiettivo è non scendere mai sotto le 2 ore.
