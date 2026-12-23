"""gira.py CARTELLA LARGHEZZA CAMPIONI [scene] [ogni N pose | tempi t1,t2,...] — salta le pose gia' girate."""
import os, sys, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import *; from render import prepara, scatta; import inquadrature as I
out, w, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); quali = sys.argv[4].split(',') if len(sys.argv) > 4 and sys.argv[4] != 'tutte' else [s[0] for s in I.SCENE]
modo = sys.argv[5] if len(sys.argv) > 5 else '1'; os.makedirs(out, exist_ok=True)
prepara(w, round(w * 408 / 960), spp); S = I.Set(); D = {n: (f, b) for n, f, b in I.SCENE}; t0 = time.time(); n = 0
for q in quali:
    f, b = D[q]; tot = b * 24; pose = [min(tot - 1, round(float(x) * 12)) for x in modo[1:].split(',')] if modo[0] == 't' else [round(tot * (k + .5) / int(modo[1:])) for k in range(int(modo[1:]))] if modo[0] == 'x' else range(0, tot, int(modo))
    for k in pose:
        p = f'{out}/{q}_{k:04d}.exr'
        if os.path.exists(p) and modo == '1': continue
        f(S, k / 12); scatta(p.replace('.exr', '_tmp.exr')); os.replace(p.replace('.exr', '_tmp.exr'), p); n += 1
    print('SCENA', q, n, round(time.time() - t0, 1), flush=True)
