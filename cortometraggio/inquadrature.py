"""La storia. Ogni funzione riceve il set e il tempo t (secondi dall'inizio dell'inquadratura)."""
from base import *
from render import camera
import mondo, personaggi
from mondo import quota, strada, COLLE
BATTUTA = 2.0      # 3/4 a 90 bpm: una battuta = 2 s = 24 pose
CX, CY = COLLE
def V(x, y, z=0.): return Vector((x, y, quota(x, y) + z))

class Set:
    def __init__(s):
        s.W = mondo.Mondo(); s.A = personaggi.Lume('Lume', '#b02f22', '#e0a93c'); s.B = personaggi.Lume('Nina', '#d08f1f', '#2a7d86', .76, True); s.P = personaggi.Pertica(); s.An = personaggi.Anima(); s.faro = Geo().ball((0, 0, 0), .44, luce('faro2', (1, .52, .16), (1, .52, .16), 9.), 14).obj('faro2'); s.faro.visible_diffuse = False
    def pulisci(s, A=True, B=False, P=False, fronte=True):
        s.A.nascondi(not A); s.B.nascondi(not B); s.P.o.hide_render = s.P.f.hide_render = not P; s.P.l.data.energy = 0; s.An.set(None); s.faro.hide_render = True; s.W.fronte_visibile(fronte)
        if not A: s.A.luce.data.energy = 0
        if not B: s.B.luce.data.energy = 0
        s.W.cielo.set(); set_nebbia(dens=.011, start=9, alt=26); s.W.ultimo.set(0); s.W.ultimo.e.location = s.W.ultimo.base; s.W.finestre(lambda x: 1.); s.W.lampade([1] * 7, 0)
        for o in s.W.lontani: o.hide_render = True

def cammina(L, p0, p1, t, vel, falcata=.21, **k):
    """Avanza da p0 verso p1 a velocita' costante, coi piedi che non scivolano."""
    d = math.hypot(p1[0] - p0[0], p1[1] - p0[1]); s = clamp(t * vel, 0, d); u = s / d; x, y = lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u)
    fermo = s >= d or t <= 0; k.setdefault('yaw', math.atan2(p1[1] - p0[1], p1[0] - p0[0]))
    L.posa(V(x, y), passo=None if fermo else s / (4 * falcata * L.scala), falcata=falcata, t=k.pop('tt', t), **k); return x, y
def sbatti(t, *quando):
    return min([1.] + [abs(t - q) / .13 if abs(t - q) < .13 else 1. for q in quando])

def disco(cam, verso, dist=165, raggio=15):
    c = Vector(cam); d = (Vector(verso) - c).normalized(); return dict(disco=c + d * dist, raggio=raggio)

# ------------------------------------------------------------------ 1. il villaggio al buio
def largo(S, t, u, livelli, fin):
    cam = Vector((-8.5 + 1.6 * u, -29 + 2.4 * u, 9.6 - .5 * u)); camera(cam, (3.2 + .8 * u, 6, 6.0 - .2 * u), 21.5)
    S.W.cielo.set(disco=(12, 165, 45), raggio=8, luna=.62, dir=(.25, -.75, -.62), amb=.30); set_nebbia(dens=.0095, start=16, alt=20)
    S.W.neve.set(t, cam + Vector((5, 14, -1)), (34, 26, 18), scala=1.9, vic=8, vento=(.4, .1), caduta=1.0); S.W.lampade(livelli, t); S.W.finestre(fin)
def s01(S, t):
    S.pulisci(P=True); u = smooth(t / 8) * .9 + t / 80
    cammina(S.A, (-9.4, -9.4), (-11.2, -1.6), t, .98, forza=70)
    S.P.set(S.A.mondo(S.A.mano_d), S.A.mondo((.5, -.2, 2)), t=t); largo(S, t, u, [0] * 7, lambda x: .035)
# ------------------------------------------------------------------ 2. il primo lampione
def s02(S, t):
    S.pulisci(P=True, fronte=False); L = S.W.lamp[1]; lx, ly = L.base.x, L.base.y; on = 6.0
    k = 0 if t < on else 1 + .5 * math.exp(-(t - on) * 5) ; alza = ease(4.1, 5.5, t) * (1 - ease(6.9, 7.8, t))
    mano = vlerp((.17, -.23, .50), (.24, -.20, .84), alza)
    su = ease(3.9, 4.8, t); p1 = (lx - .72, ly - .62); x, y = p1
    yaw = lerp(0, .72, ease(3.4, 4.0, t)); gi = dict(testa=(-.26 * su + .16 * pulse(7.1, 7.9, t), 0, 0), occhi=(0, .03 * su), palpebre=sbatti(t, 1.4, 4.6, 6.5), md=mano, incl=(-.05 * alza, 0))
    cammina(S.A, (p1[0] - 4.0, p1[1] - .15), p1, t, 1.12, yaw=yaw, **gi)
    m = S.A.mondo(S.A.mano_d); riposo = m + Vector((.10, 0, 1)); S.P.set(m, vlerp(riposo, L.pos() + Vector((-.05, -.05, -.02)), alza), presa=lerp(.62, .22, alza), t=t)
    S.W.lampade([1, k, 0, 0, 0, 0, 0], t); S.W.finestre(lambda x: 1. if x < -12 else (.05 + .95 * ease(on + .3, on + .9, t) if x < -7 else .05))
    c = Vector((lx - 1.0 + .25 * smooth(t / 8), ly - 5.4 + .5 * smooth(t / 8), quota(lx, ly) + 1.12)); camera(c, (lx - .72, ly, quota(lx, ly) + 1.30), 28, (lx - .7, ly - .6, 1), 2.8)
    S.W.cielo.set(luna=.5, dir=(.5, .5, -.7), amb=.36); S.W.neve.set(t, (lx - 1, ly - 1, 2.2), (11, 9, 6))
# ------------------------------------------------------------------ 3. carrellata
def s03(S, t):
    S.pulisci(P=True, fronte=False); v = 1.25; x0 = -6.05; x = x0 + v * t; y = strada(x) + .72
    T = [(S.W.lamp[2], 1.0), (S.W.lamp[3], 4.5)]; lv = [1, 1] + [0 if t < q else 1 + .5 * math.exp(-(t - q) * 5) for _, q in T] + [0] * 3
    al = max(pulse(q - .75, q + .65, t) for _, q in T); qu = min(T, key=lambda a: abs(a[1] - t))[0]
    yaw = math.atan(.8 * .16 * math.cos(x * .16)); f = .21
    S.A.posa(V(x, y), yaw, passo=v * t / (4 * f), falcata=f, t=t, md=vlerp((.17, -.23, .52), (.16, -.05, .86), al), testa=(-.12 * al, 0, .35 * al), occhi=(.18 * al, .02 * al), palpebre=sbatti(t, 2.7, 5.4), vento=(-.42, 0))
    m = S.A.mondo(S.A.mano_d); S.P.set(m, vlerp(m + Vector((.12, .03, 1)), qu.pos() + Vector((0, -.12, 0)), al), presa=lerp(.62, .35, al), t=t)
    S.W.lampade(lv, t); S.W.finestre(lambda h: .05 + .95 * (ease(1.2, 1.8, t) if -6 < h < -1.5 else ease(4.7, 5.3, t) if -1.5 <= h < 3 else float(h < -6)))
    cx = x + .75 - .25 * t / 6; camera((cx + .3, -4.7, 1.15), (cx - .1, 1.2, 1.24), 28, (x, y, 1), 2.8)
    S.W.cielo.set(luna=.5, dir=(.5, .5, -.7), amb=.36); S.W.neve.set(t + 20, (cx, -.5, 2.2), (14, 9, 6))
# ------------------------------------------------------------------ 4. tutto acceso
def s04(S, t):
    S.pulisci(P=False); on = (0.05, .70, 1.37); lv = [1] * 4 + [0 if t < q else 1 + .6 * math.exp(-(t - q) * 5) for q in on]
    cammina(S.A, (9.5, strada(9.5) + .6), (14, 1.0), t, .9, forza=60)
    largo(S, t + 9, .9 + t / 40, lv, lambda x: 1. if x < 3 else .035 + .965 * ease(.35 if x < 7 else 1.0 if x < 10 else 1.6, 1.1 if x < 7 else 1.7 if x < 10 else 2.3, t))
# ------------------------------------------------------------------ 5. qualcosa manca
def s05(S, t):
    S.pulisci(P=True); p = V(13.4, 1.0); yaw = -.35; su = ease(1.9, 2.7, t)
    S.A.posa(p, yaw, t=t, md=(.17, -.24, .52), testa=(-.24 * su + .10 * pulse(.3, 1.2, t), .05 * su, .38 * su), occhi=(lerp(-.05, .20, ease(1.7, 2.2, t)), .035 * su), palpebre=sbatti(t, .8, 1.75, 3.2) * lerp(.82, 1.12, su), vento=(-.3, .1))
    m = S.A.mondo(S.A.mano_d); S.P.set(m, m + Vector((.05, -.05, 1)), presa=.62, t=t)
    c = p + Vector((0, 0, .84)); cam = c + Vector((2.35 - .18 * t / 4, -.55, .06)); camera(cam, c + Vector((0, .02, .0)), 50, c + Vector((.2, 0, 0)), 2.)
    S.W.cielo.set(luna=.5, dir=(-.6, .3, -.7), amb=.36); S.W.neve.set(t + 5, c + Vector((0, 0, .5)), (7, 7, 4), scala=.8)
# ------------------------------------------------------------------ 6. la collina
def s06(S, t):
    S.pulisci(A=False); cam = Vector((15.5 + .5 * t / 4, 1.5 + .25 * t / 4, quota(15.5, 1.5) + .9)); S.W.ultimo.e.location = V(28.9, 7.6, -.04); top = S.W.ultimo.pos(); camera(cam, top + Vector((-1.6, 0, -2.0)), 40 + t)
    d = top - cam; S.W.cielo.set(**disco(cam, top + Vector((.4, 0, -.1)), 165, 17), luna=.75, dir=-d + Vector((8, 0, 0)), amb=.24, orizz=(.06, .12, .25)); set_nebbia(dens=.010, start=9, alt=40)
    S.W.neve.set(t, cam + d * .35, (14, 14, 12), scala=1.1, vic=2.5, vento=(-1.2, -.3))
# ------------------------------------------------------------------ 7. la salita
def s07(S, t):
    S.pulisci(P=True, fronte=False); v = .52; x = 19.2 + v * t; y = 9.0; f = .15; ph = v * t / (4 * f); pd = (quota(x + .3, y) - quota(x - .3, y)) / .6
    raf = .9 + .35 * math.sin(t * 1.7) + .2 * math.sin(t * 4.1); piedi = []
    for i, yy in enumerate((.085, -.085)):
        q = (ph + i * .5) % 1; a = (lerp(f, -f, q * 2), 0) if q < .5 else (lerp(-f, f, smooth((q - .5) * 2)), .11 * math.sin((q - .5) * TAU)); piedi.append((a[0], yy, a[1] + a[0] * pd, -math.atan(pd) * .8))
    S.A.posa(V(x, y), 0, piedi=piedi, incl=(.40 + .05 * raf, .05 * math.sin(ph * TAU)), testa=(-.12, 0, 0), t=t, vento=(-1.05 * raf, .15), md=(.38, -.18, .50 + .05 * math.sin(ph * TAU)), ms=(.26, .16, .62), luce=.85 + .12 * math.sin(t * 9), palpebre=.7, forza=34)
    m = S.A.mondo(S.A.mano_d); S.P.set(m, m + Vector((-.16, 0, 1)), presa=.66, t=t, acceso=.6)
    cam = Vector((20.2 + .30 * t, 2.4, quota(20.2, 2.4) + 1.15)); g = V(20.75 + .30 * t, 9., 1.05); camera(cam, g, 26)
    S.W.cielo.set(**disco(cam, V(21.7, 9., 1.25), 165, 27), luna=.8, dir=(.05, -1, -.42), amb=.22, orizz=(.06, .12, .25)); set_nebbia(dens=.009, start=9, alt=40)
    S.W.neve.set(t, cam + Vector((0, 6, 1.5)), (18, 12, 9), scala=1.05, vic=2.2, vento=(-4.6 * raf ** .2, -.4), caduta=1.3, turb=.5)
# ------------------------------------------------------------------ 8. in cima
HP = (33.18, 9.42); HY = .62
def cielo_colle(S, **k):
    S.W.cielo.set(**{**dict(luna=.62, dir=(-.55, .45, -.65), amb=.36), **k}); set_nebbia(dens=.0095, start=9, alt=40)
def s08(S, t):
    S.pulisci(P=True); su = ease(2.6, 3.4, t)
    x, y = cammina(S.A, (30.35, 9.1), (32.4, 9.3), t, .72, .16, testa=(.10 - .42 * su, 0, .1 * su), occhi=(0, .03 * su), incl=(.12 * (1 - su), 0), vento=(-.55, .1), md=(.24, -.24, .56), palpebre=sbatti(t, 1.2, 3.55), forza=30)
    m = S.A.mondo(S.A.mano_d); S.P.set(m, m + Vector((.04, 0, 1)), presa=.66, t=t); z = quota(34, 10)
    camera((37.0 - .25 * t / 4, 6.4 + .1 * t / 4, z + .72), (33.0, 9.95, z + 1.36), 26, (32.8, 9.6, z + 1), 3.4)
    cielo_colle(S, **disco((37, 6.4, z + .7), (31.4, 11.2, z + 3.1), 165, 10)); S.W.neve.set(t, (34, 9, z + 1.6), (11, 10, 6), vento=(-1.3, .1))
# ------------------------------------------------------------------ 9. non si accende
def s09(S, t):
    S.pulisci(P=True); U = S.W.ultimo; z = quota(34, 10)
    al = keys(t, (.2, 0.), (1.25, 1.), (2.3, 1.), (2.8, .72), (3.35, 1.), (4.2, 1.), (5.1, 0.)); giu = ease(4.6, 5.5, t)
    def sc(t0, a, d): return a * (1 - (t - t0) / d) * (.55 + .45 * h01('sc', round(t * 12))) if t0 <= t < t0 + d else 0
    k = sc(1.5, .85, .85) + sc(3.5, .45, .55)
    S.A.posa(V(*HP), HY, t=t, md=vlerp((.17, -.23, .52), (.25, -.17, .86), al), testa=(-.30 + .62 * giu, 0, 0), occhi=(0, .035 - .06 * giu), palpebre=sbatti(t, 2.6, 4.45) * (1 - .3 * giu), incl=(.09 * giu, 0), molle=.45 * giu, vento=(-.35, .1), luce=1 - .15 * giu)
    m = S.A.mondo(S.A.mano_d); S.P.set(m, vlerp(m + Vector((.05, -.05, 1)), U.pos() + Vector((-.04, -.08, -.03)), al), presa=lerp(.62, .10, al), t=t); U.set(k, t)
    camera((31.3 + .2 * t / 6, 4.1 + .35 * t / 6, z + .95), (33.55, 9.8, z + 1.46), 28, V(*HP, 1), 3.4); cielo_colle(S); S.W.neve.set(t + 7, (33, 8, z + 1.8), (11, 10, 6), vento=(-.7, .1))
# ------------------------------------------------------------------ 10. la decisione
def testaA(S): return S.A.mondo((0, 0, .90))
def pianta(S): S.P.set(V(HP[0] - .55, HP[1] + .55, .5), V(HP[0] - .50, HP[1] + .58, 2), presa=.62, acceso=0)
def fronte(S, a, d, dz=0.):
    c = V(*HP, .86); return c, c + Vector((d * math.cos(HY + a), d * math.sin(HY + a), dz))
def s10(S, t):
    S.pulisci(P=True); a, b, c_ = ease(.2, .8, t) * (1 - ease(1.2, 1.8, t)), ease(1.3, 1.9, t) * (1 - ease(2.4, 3.0, t)), ease(2.6, 3.3, t)
    S.A.posa(V(*HP), HY, t=t, testa=(-.26 * a + .02 * b + .20 * c_, 0, .55 * b), occhi=(.16 * b, .035 * a - .045 * c_), palpebre=sbatti(t, 1.25, 2.5) * lerp(1, .55, ease(3.0, 3.6, t)), molle=.3, vento=(-.3, .1), luce=1 + .15 * pulse(2.9, 4.2, t)); pianta(S)
    c, cam = fronte(S, -.42, 2.15 - .22 * t / 4, .03); camera(cam, c + Vector((0, 0, .03)), 52, c + (cam - c).normalized() * .2, 2.); cielo_colle(S); S.W.neve.set(t + 3, c + Vector((0, 0, .4)), (7, 7, 4), scala=.8, vento=(-.5, .1))
# ------------------------------------------------------------------ 11. il dono
def s11(S, t):
    S.pulisci(P=True); A = S.A; su = ease(.2, 1.3, t); off = ease(1.7, 2.9, t); av = ease(2.6, 3.5, t)
    lato = vlerp((.17, .22, .45), (.10, .235, .93), su); m = vlerp(lato, (.32, .10, .71), av); tap = ease(1.0, 1.6, t) * (1 - ease(3.2, 3.9, t))
    p = keys(t, (1.55, (0, 0, .10)), (2.55, (.03, 0, .53)), (3.05, (.31, 0, .46)), (3.8, (.37, 0, .13)), (6., (.37, 0, .16))); fuori = t > 1.55
    guarda = keys(t, (1.6, 0.), (2.4, 1.), (3.1, .6), (3.8, -1.), (4.9, -1.), (5.6, 1.4))
    A.posa(V(*HP), HY, t=t, ms=m, md=(m[0], -m[1], m[2]), tappo=tap, luce=0 if fuori else 1, alone=max(.12, 1 - off), testa=(-.10 * guarda, 0, 0), occhi=(0, .035 * guarda), palpebre=sbatti(t, .9, 4.3), vento=(-.25, .1), molle=.15); pianta(S)
    if fuori: S.An.set(A.mondo(p, A.testa), 1., t, forza=lerp(22, 12, off))
    c, cam = fronte(S, -.62, 2.75 - .25 * t / 6, .10); camera(cam, c + Vector((0, 0, .11)), 38, c + (cam - c).normalized() * .18, 2.2); cielo_colle(S, luna=.42, amb=.26); S.W.neve.set(t + 9, c + Vector((0, 0, .4)), (8, 8, 4), scala=.8, vento=(-.3, .1), caduta=.5)
# ------------------------------------------------------------------ 12. si accende
def s12(S, t):
    S.pulisci(P=True); A, U = S.A, S.W.ultimo; z = quota(34, 10); on = 2.0; seg = ease(.1, 1.8, t)
    giu = ease(.8, 1.9, t); m = vlerp((.32, .10, .71), (.05, .22, .30), giu); m = vlerp(m, (.30, .16, .80), .0)
    A.posa(V(*HP), HY, t=t, ms=m, md=(m[0], -m[1], m[2]), luce=0, alone=0, testa=(-.10 - .26 * seg, 0, 0), occhi=(0, .035), palpebre=sbatti(t, 3.4, 4.9), vento=(-.3 - .5 * pulse(2, 3, t), .1), incl=(-.10 * pulse(2.0, 3.0, t), 0)); pianta(S)
    if t < on:
        a = A.mondo((.37, 0, .86)); b = U.pos() + Vector((0, 0, -.10)); u = ease(.15, 1.9, t); p = a.lerp(b, u) + Vector((math.cos(u * 7), math.sin(u * 7), 0)) * .22 * math.sin(u * math.pi); S.An.set(p, 1., t, forza=lerp(9, 26, u)); U.set(.0, t)
    else: e = t - on; U.set(1.15 + 1.9 * math.exp(-e * 1.9) - .8 * math.exp(-e * 9), t)
    q = ease_out(2.0, 4.5, t); camera((31.3 - 1.1 * q, 4.4 - 2.0 * q, z + .95 + .5 * q), (33.6, 9.8, z + 1.46 + .05 * q), 28, V(*HP, 1), 3.4); cielo_colle(S, luna=.45, amb=.28)
    S.W.neve.set(t + 7, (33, 8, z + 1.8), (12, 12, 7), vento=(-.5, .1), caduta=.7)
# ------------------------------------------------------------------ 13. nel bosco
def s13(S, t):
    S.pulisci(A=False, B=True); on = 2.9; B = S.B; U = S.W.ultimo; x0 = 61.4; k = 0 if t < on else 1 + 1.2 * math.exp(-(t - on) * 2.6)
    U.set(k * 2, t); S.faro.hide_render = k < .01; S.faro.location = U.pos(); S.faro.color = (min(k, 2.2), 0, 0, 1); raf = .8 + .3 * math.sin(t * 2.1); s = .62 * min(t, 2.7) + 1.25 * max(0, t - 4.3); x = x0 - s; su = ease(3.05, 3.6, t); cor = ease(4.2, 4.6, t); f = lerp(.13, .20, cor); mv = t < 2.7 or t > 4.3
    B.posa(V(x, 10), math.pi, passo=s / (4 * f * B.scala) if mv else None, falcata=f, t=t, incl=(.26 * (1 - su) + .16 * cor, 0), testa=(.16 - .40 * su, 0, .12 * math.sin(t * 2) * (1 - su)), luce=.42 + .10 * math.sin(t * 8) + .25 * su, vento=(-.8 * raf, .2), ms=vlerp((.17, .10, .42), (.05, .24, .3), su), md=vlerp((.17, -.10, .42), (.05, -.24, .3), su), forza=30)
    cam = V(x0 + 3.7, 8.8, 1.05) + Vector((-.45 * t / 6, 0, .1 * t / 6)); camera(cam, V(x0 - 5, 10.1, 0) + Vector((0, 0, 1.55)), 23, V(x0 - 1, 10, .6), 5.6)
    S.W.cielo.set(luna=.34, dir=(-.4, .5, -.75), amb=.25, orizz=(.034, .070, .150), medio=(.013, .03, .085)); set_nebbia(dens=.017, start=5, alt=30)
    S.W.neve.set(t, cam + Vector((-4.5, 1, .8)), (13, 11, 7), vic=1.5, vento=(2.6 * raf, .6), caduta=1.1, turb=.5)
# ------------------------------------------------------------------ 14. il buio dentro
AP = (33.32, 9.62)
def s14(S, t):
    S.pulisci(); z = quota(*AP); S.W.ultimo.set(1, t); ch = ease(2.4, 5.0, t); giu = ease(.8, 4.6, t)
    S.A.posa(V(*AP), math.pi + .12, t=t, luce=0, alone=0, molle=.35 + .55 * giu, testa=(.02 + .26 * giu, .05 * giu, .06), occhi=(0, .0 - .015 * giu), palpebre=lerp(1, .10, ch) * sbatti(t, 1.0, 1.9), incl=(.02 + .06 * giu, .02), neve_=.25 + .75 * t / 6, vento=(-.12, .06), forza=0)
    c = V(*AP, .80); cam = c + Vector((-2.75 + .45 * t / 6, -1.15 + .2 * t / 6, .06)); camera(cam, c + Vector((0, 0, .06 - .03 * t / 6)), 47, c + Vector((-.18, 0, 0)), 2.2); cielo_colle(S, luna=.5, amb=.30)
    S.W.neve.set(t + 2, c + Vector((0, 0, .6)), (8, 8, 5), scala=.9, vento=(-.12, .04), caduta=.42, turb=.15)
# ------------------------------------------------------------------ 15. arriva qualcuno
BP = (32.62, 9.56)
def s15(S, t):
    S.pulisci(B=True); z = quota(34, 10); S.W.ultimo.set(1, t)
    S.A.posa(V(*AP), math.pi + .12, t=t, luce=0, alone=0, molle=.9, testa=(.28, .05, .06), occhi=(0, -.015), palpebre=.10, incl=(.08, .02), neve_=1, vento=(-.12, .06))
    P = [Vector(p) for p in ((36.2, 7.7), (33.6, 8.35), (32.75, 8.75), BP)]; Ls = [(b - a).length for a, b in zip(P, P[1:])]; v = 1.22; s = v * t - .0; tot = sum(Ls); fermo = s >= tot; q = min(s, tot - 1e-3); i = 0
    while q > Ls[i]: q -= Ls[i]; i += 1
    p = P[i].lerp(P[i + 1], q / Ls[i]); D = lambda j: math.atan2(*(P[j + 1] - P[j]).yx) % TAU; h = D(i)
    if i < 2: h = lerp(D(i), D(i + 1), smooth((q / Ls[i] - .55) / .45))
    if i == 2: h = lerp(D(2), 0.08, smooth(q / Ls[2])) if D(2) < math.pi else lerp(D(2), TAU + .08, smooth(q / Ls[2]))
    f = .20; S.B.posa(V(p.x, p.y), h, passo=None if fermo else s / (4 * f * S.B.scala), falcata=f, t=t, luce=.6, testa=(-.12 * ease(2.2, 3.2, t), 0, 0), vento=(-.45 * (not fermo), .05), palpebre=sbatti(t, 1.5, 3.75), forza=30)
    camera((34.9 - .3 * t / 4, 5.0 + .3 * t / 4, z + .85), (33.35, 9.6, z + 1.0), 34, V(*AP, .8), 3.4); cielo_colle(S, luna=.5, amb=.32); S.W.neve.set(t + 12, (33.5, 8, z + 1.5), (10, 10, 6), vento=(-.2, .05), caduta=.45)
# ------------------------------------------------------------------ 16. la scintilla
def s16(S, t):
    S.pulisci(B=True); A, B = S.A, S.B; z = quota(*AP); S.W.ultimo.set(1, t); on = 4.0
    mani = ease(1.3, 2.2, t); tocca = ease(2.3, 3.4, t) * (1 - ease(5.6, 6.5, t)); viv = ease(4.35, 6.0, t); su = ease(5.0, 6.2, t); car = ease(6.2, 7.0, t)
    A.posa(V(*AP), math.pi, t=t, luce=viv * (1 + .35 * pulse(4.6, 6.2, t)), alone=viv * (1 + .5 * pulse(4.6, 6.2, t)), molle=lerp(.9, .1, su), testa=(lerp(.28, .20, su), lerp(.05, 0, su), .0), occhi=(0, lerp(-.015, -.045, su)), palpebre=lerp(.10, 1.05, ease(4.8, 5.3, t)) * sbatti(t, 5.75, 7.3), incl=(lerp(.12, .07, su), .02), neve_=1 - .9 * ease(4.9, 5.6, t), vento=(-.12, .06),
           ms=vlerp((.05, .22, .30), (.36, -.02, .66), car), forza=24)
    bp = Vector(BP) + Vector((.075, .055)) * tocca
    B.posa(V(bp.x, bp.y), .06, t=t, luce=.6 + .5 * viv, testa=(-.30 + .34 * tocca, 0, 0), occhi=(0, .035 - .02 * tocca), palpebre=lerp(1.05, .12, ease(2.7, 3.3, t) * (1 - ease(4.7, 5.2, t))) * sbatti(t, .8, 6.6), incl=(.22 * tocca, 0), punte=.075 * max(tocca, mani * (1 - su)), ms=vlerp((.05, .23, .30), (.40, .15, .86), mani * (1 - su)), md=vlerp((.05, -.23, .30), (.40, -.15, .86), mani * (1 - su)), vento=(-.12, .05), forza=30)
    if 3.55 < t < 4.55:
        u = ease(3.6, 4.45, t); a, b = B.mondo((0, 0, .22), B.testa), A.mondo((0, 0, .16), A.testa); S.An.set(a.lerp(b, u) + Vector((0, 0, .10 * math.sin(u * math.pi))), .9, t, scala=.42 + .2 * u, forza=9)
    c = Vector(((AP[0] + BP[0]) / 2 + .02, 9.6, z + .80)); cam = c + Vector((-.15 + .25 * t / 8, -2.75 + .35 * smooth(t / 5), .07)); camera(cam, c + Vector((0, 0, .05)), 41, c + Vector((0, -.12, 0)), 2.4); cielo_colle(S, luna=.42, amb=.27)
    S.W.neve.set(t + 4, c + Vector((0, 0, .6)), (8, 8, 5), scala=.85, vento=(-.12, .04), caduta=.40, turb=.15)
# ------------------------------------------------------------------ 17. le altre luci
def s17(S, t):
    S.pulisci(B=True); z = quota(34, 10); S.W.ultimo.set(1, t); S.W.finestre(lambda x: 1.9); A, B = S.A, S.B; g = pulse(1.2, 3.2, t)
    A.posa(V(33.05, 9.25), math.pi - .06, t=t, md=(.06, -.27, .37), testa=(.06 * g - .05, 0, -.45 * g), palpebre=1, vento=(-.2, .05), forza=24)
    B.posa(V(33.02, 9.80), math.pi + .06, t=t, ms=(.06, .33, .46), testa=(-.18 * g - .05, 0, .5 * g), luce=1.05, vento=(-.2, .05), forza=30)
    q = smooth(t / 10) * .75 + .25 * t / 10; cam = Vector((36.1 + 6.6 * q, 8.6 - 1.0 * q, z + 1.25 + 3.65 * q)); camera(cam, Vector((22 - 6 * q, 9.9 + .6 * q, z + lerp(-.6, -.35, q))), 31 - 5 * q, V(33.05, 9.5, .8), 4.5 + 9 * q)
    for i, o in enumerate(S.W.lontani): q0 = 3.3 + i * .5; o.hide_render = t < q0; o.color = (1 + 1.2 * math.exp(-(t - q0) * 3), 0, 0, 1)
    al = ease(2, 10, t); S.W.cielo.set(luna=.45, dir=(-.35, .5, -.7), amb=.30, orizz=tuple(vlerp((.052, .105, .215), (.17, .125, .205), al)), medio=tuple(vlerp((.020, .046, .125), (.040, .060, .160), al))); set_nebbia(dens=.0085, start=14, alt=22)
    S.W.neve.set(t + 2, cam + Vector((-8, 1, -.5)), (20, 16, 10), vic=2.5, vento=(-.25, .05), caduta=.5)

SCENE = [('s01', s01, 4), ('s02', s02, 4), ('s03', s03, 3), ('s04', s04, 2), ('s05', s05, 2), ('s06', s06, 2), ('s07', s07, 3), ('s08', s08, 2), ('s09', s09, 3), ('s10', s10, 2), ('s11', s11, 3), ('s12', s12, 3), ('s13', s13, 3), ('s14', s14, 3), ('s15', s15, 2), ('s16', s16, 4), ('s17', s17, 5)]
