# L'ultimo lampione

Cortometraggio muto di 1'46", scritto interamente in Python: nessun modello 3D, texture, campione audio o servizio generativo esterno.

| File | Cosa fa |
| --- | --- |
| `base.py` | Matematica dell'animazione, materiali, geometria procedurale |
| `mondo.py` | Terreno, villaggio, lampioni, bosco, montagne, cielo, neve |
| `personaggi.py` | Le due marionette-lanterna: pose, braccia (IK), sciarpa, fiamma |
| `inquadrature.py` | La storia: 17 inquadrature come funzioni del tempo |
| `render.py`, `gira.py` | Cycles e la ripresa delle 1200 pose |
| `musica.py` | Colonna sonora e rumori sintetizzati con numpy |
| `sviluppa.py`, `monta.py` | Bagliore, colore, grana, titoli, montaggio |

```bash
pip install bpy numpy scipy opencv-python-headless OpenEXR pillow
python gira.py pose 960 4                 # circa un'ora su 4 core
python musica.py musica.wav
python monta.py pose musica.wav film.mp4 --font YesevaOne.ttf
```

`gira.py` riprende da dove si era fermato. Font del titolo: Yeseva One (OFL).
