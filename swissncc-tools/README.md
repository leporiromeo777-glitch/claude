# Strumenti per il sito Swiss NCC

Generano le pagine del sito in `../swissncc` (HTML statico, nessuna build su Netlify).

Ordine per rigenerare tutto:

```
python3 build_tours.py       # /tours/, /tours/<città>/, /tours/zurich/<tour>/
python3 build_transfers.py   # /transfers/, 8 pagine tratta, /hourly-hire
python3 patch_pages.py       # home, about, contact, terms, team, prenota, pagamento, landing
python3 build_seo.py         # sitemap.xml e _redirects
```

- `common.py`: head, menu, footer, FAQ e icone condivisi.
- `tours_data.py`: testi e itinerari dei tour (le chiavi `key` sono i nomi in `site-config.json`).
- `source/`: pagine di partenza già tradotte in inglese (servizi.html e le pagine in `pages/`).
- `../swissncc/track.html` (tracciamento corsa) e `googlea31b82fc00ad1cdc.html` (verifica Google) si modificano a mano.
- `translate-html.mjs`, `extract-dict.mjs`, `attrs-en.py`, `dict-it-en.json`: traduzione IT→EN usata una volta.

I prezzi dei tour si leggono da `site-config.json` (daytrips: `price` = 1–3 persone, `price47` = 4–7 persone),
modificabili dall'admin. Le pagine mostrano un valore di riserva e `script.js` li aggiorna al caricamento.
