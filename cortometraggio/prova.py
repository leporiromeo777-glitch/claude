import sys, time; sys.path.insert(0, '.')
from base import *; from render import prepara, scatta
import mondo, personaggi
t0 = time.time(); prepara(960, 408, 16); W = mondo.Mondo(); print('mondo', time.time() - t0)
A = personaggi.Lume('A', '#b5382a', '#e2b04a'); B = personaggi.Lume('B', '#d79a2b', '#2f7f86', .74, True); P = personaggi.Pertica()
from render import camera
OUT = sys.argv[1]
def foto(n, cam, tgt, lente=35, fuoco=None, f=4.): camera(cam, tgt, lente, fuoco, f); t = time.time(); scatta(f'{OUT}/{n}.exr'); print(n, round(time.time() - t, 1))
q = mondo.quota
W.neve.set(0, (0, -14, 6), (40, 30, 18)); W.lampade([1, 1, 1, .0, 0, 0, 0], 0); W.finestre(lambda x: 1. if x < -2 else 0)
A.posa((-2.6, mondo.strada(-2.6) + .7, q(-2.6, .3)), 0, passo=.1); B.posa((36, 9.5, q(36, 9.5)), 2.5); P.set(A.mondo(A.mano_d), A.mondo((.5, -.3, 2)))
W.cielo.set(disco=(75, 190, 62), raggio=13)
foto('largo', (-6, -27, 11.5), (4.5, 6, 3.2), 30)
W.neve.set(0, (-3, -1, 2), (12, 10, 5))
W.fronte_visibile(False); foto('strada', (-3.6, -4.6, 1.5), (-3.2, 1.2, 1.15), 40, (-2.6, .3, 1), 2.8)
c = A.mondo((0, 0, .85)); foto('viso', c + Vector((2.0, -.9, .05)), c + Vector((0, 0, -.12)), 60, c + Vector((.2, 0, 0)), 2.8)
W.ultimo.set(1); p = Vector((33.1, 9.4, q(33.1, 9.4))); A.posa(p, .5, luce=0); W.neve.set(0, (33, 10, 12), (14, 14, 6)); W.fronte_visibile(True)
foto('colle', (38.5, 5.2, 12.6), (33.4, 10.0, 11.9), 35, p + Vector((0, 0, .8)), 4)
