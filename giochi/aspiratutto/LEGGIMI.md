# Aspiratutto

Gioco incrementale in prima persona. Si comincia raccogliendo briciole a mano nude e si finisce con un buco nero tascabile.

Per giocare basta aprire `index.html` in un browser: non serve compilare nulla.

## Regole in breve

- Otto attrezzi in scala: mano, scopa, aspirabriciole, aspirapolvere di nonna, turboaspiratore, cannone risucchiante, tornado in bottiglia, buco nero tascabile. Ognuno ha tre miglioramenti suoi.
- Sette zone, da 640 a circa 1.450 oggetti ammucchiati. Gli oggetti sono contati: tolti quelli, la zona è vuota davvero e non ricompare nulla. A zero oggetti arriva il capo.
- Una zona pulita resta pulita, anche ricaricando. Dalla mappa si può scegliere di sporcarla di nuovo.
- Il bot finisce il gioco in circa tre ore; una persona ci mette di più.

## File

- `js/dati.js`: zone, oggetti, attrezzi, prezzi, testi.
- `js/motore.js`: regole e simulazione, senza grafica.
- `js/modelli3d.js`: modelli 3D, generato da Blender. Non modificarlo a mano.
- `js/materiali.js`: legge i modelli e disegna legno, stoffa, metallo.
- `js/scena.js`: ambienti, oggetti, capi animati, attrezzi in mano.
- `js/gioco.js`: comandi e interfaccia. `js/suono.js`, `js/salva.js`: suoni e salvataggi.
- `js/three.min.js`: libreria three.js (licenza MIT, accanto).

## Strumenti

I modelli si costruiscono con `strumenti/blender/` (richiede Python con `bpy` e `numpy`): `forme.py` sono le forme di base, `oggetti.py` gli oggetti da raccogliere, `altri.py` attrezzi, capi, personaggi e scenografie.

```bash
python strumenti/blender/esporta.py 0 1 /tmp/modelli
```

```bash
python strumenti/blender/esporta.py unisci /tmp/modelli js/modelli3d.js
```

Dopo aver cambiato i numeri, il bot gioca una partita intera (`-r` usa anche «rimetti a posto»):

```bash
node strumenti/bilancia.js 1
```
