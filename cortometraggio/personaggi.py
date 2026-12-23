"""I personaggi: hanno una lanterna al posto della testa. La fiamma e' la loro vita."""
from base import *
from mondo import fiamma, AMBRA, quota

def capsula(nome, r0, r1, mat, parent=None):
    pr = [(1e-4, -r0)] + [(r0 * math.cos(a), r0 * math.sin(a)) for a in (-.9, -.45, 0)] + [(r1 * math.cos(a), 1 + r1 * math.sin(a) * .0) for a in (0,)] + [(r1 * .8, 1.), (1e-4, 1.)]
    return Geo().lathe(pr, mat, 14).obj(nome, parent=parent)
def stendi(o, a, b):
    d = b - a; o.location = a; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.scale = (1, 1, d.length)

class Lume:
    """Marionetta. Fronte = +X. Tutte le pose sono funzioni del tempo, niente keyframe."""
    def __init__(s, nome, stoffa, sciarpa, scala=1., bimbo=False):
        s.nome, s.scala, s.bimbo = nome, scala, bimbo
        panno = pittura('panno' + nome, stoffa, .95, .16, .55, 5, sheen=.4, bscale=70); orlo = pittura('orlo' + nome, tuple(c * .55 for c in hexc(stoffa)), .95, .2, .5, 6, sheen=.3, bscale=70)
        lana = pittura('lana' + nome, sciarpa, .97, .22, .9, 9, sheen=.5, bscale=46); cuoio = pittura('cuoio', '#3a2418', .6, .3, .4, 8); ott = pittura('ottone', '#c8923e', .35, .15, .1, metal=.9)
        nero = pittura('nero', '#07080b', .12, .0, .0); guanto = pittura('guanto' + nome, '#5b4636' if not bimbo else '#a8483a', .95, .2, .7, 8, sheen=.4, bscale=60)
        s.root = vuoto(nome); s.root.scale = (scala,) * 3
        s.corpo = vuoto(nome + 'corpo', (0, 0, .16), s.root)
        G = Geo(); w = lambda a, j: 1 + .035 * math.sin(6 * a + .6) * max(0, 3 - j) / 3
        G.lathe([(.205, -.015), (.262, -.03), (.268, 0), (.235, .13), (.19, .28), (.142, .40), (.10, .47), (.07, .49)], panno, 36, wob=w)
        G.torus((0, 0, -.018), .262, .022, orlo, 36, 8)
        for z, r in ((.10, .247), (.21, .214), (.32, .176)): G.ball((r, 0, z), (.014, .024, .024), ott, 10)
        G.obj(nome + 'cappotto', parent=s.corpo)
        if bimbo:   # borsina a tracolla
            B = Geo().box((0, .235, .10), (.17, .07, .14), cuoio).tube((.0, .225, .16), (.0, -.09, .46), .012, .012, cuoio, 8).tube((0, .225, .16), (-.06, .10, .44), .012, .012, cuoio, 8); B.obj(nome + 'borsa', parent=s.corpo, bevel=.015)
        Geo().torus((0, 0, .485), .118, .052, lana, 30, 12, sc=(1, 1.04, .95)).torus((.012, 0, .53), .10, .043, lana, 30, 12).obj(nome + 'sciarpa', parent=s.corpo)
        # coda della sciarpa: nastro aggiornato a ogni fotogramma
        s.nk = 11; n = s.nk; me = bpy.data.meshes.new(nome + 'coda'); me.from_pydata([(0, 0, 0)] * (n * 2), [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n - 1)]); me.materials.append(lana); me.polygons.foreach_set('use_smooth', [True] * (n - 1))
        s.coda = metti(nome + 'coda', me, parent=s.corpo); m = s.coda.modifiers.new('s', 'SOLIDIFY'); m.thickness = .028; m.offset = 0; b = s.coda.modifiers.new('b', 'BEVEL'); b.width = .009; b.segments = 2
        # testa-lanterna
        s.testa = vuoto(nome + 'testa', (0, 0, .545), s.corpo)
        base = Geo().lathe([(.09, -.03), (.15, -.02), (.172, .0), (.172, .028), (.15, .045)], ott, 32).obj(nome + 'basetta', parent=s.testa); base.visible_shadow = False
        s.HT, s.RT = .36, .205
        prof = [(s.raggio(z), z) for z in np.linspace(.04, .04 + s.HT, 15)]
        s.vetro = Geo().lathe([tuple(map(float, p)) for p in prof], vetro(), 40).obj(nome + 'vetro', parent=s.testa); s.vetro.visible_shadow = False
        for z in (.04, .04 + s.HT): pass
        s.tappo = vuoto(nome + 'tappo', (0, 0, .04 + s.HT), s.testa); T = Geo()
        if bimbo:   # berretto di lana col pompon
            T.lathe([(.176, -.02), (.196, .0), (.198, .045), (.182, .06), (.178, .10), (.15, .17), (.09, .23), (.02, .255)], lana, 32).torus((0, 0, .012), .186, .03, orlo, 32, 10); T.ball((0, 0, .29), .062, pittura('pompon', '#efe6d2', 1., .1, 1., 12, sheen=.6), 14)
        else:       # tettuccio da lanterna con anello
            T.lathe([(.16, -.012), (.226, -.006), (.23, .014), (.195, .035), (.12, .10), (.07, .125), (.066, .165), (.082, .175), (.05, .2), (.001, .205)], ott, 32); T.torus((0, 0, 0), .055, .011, ott, 24, 8, Matrix.Translation((0, 0, .25)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
        T.obj(nome + 'cappello', parent=s.tappo).visible_shadow = False
        s.nevina = Geo().lathe([(.21, .03), (.215, .055), (.16, .10), (.10, .15), (.05, .19), (.001, .20)], neve(), 24, wob=lambda a, j: 1 + .06 * math.sin(3 * a + j)).obj(nome + 'nevina', (0, 0, .015), parent=s.tappo); s.nevina.hide_render = True
        s.fiamma = fiamma(nome + 'fiamma', s.testa, (0, 0, .10), 1.15); s.luce = punto(nome + 'luce', AMBRA, .06, s.testa, (0, 0, .23))
        s.occhi = [Geo().ball((0, 0, 0), (.013, .024, .038), nero, 16).obj(nome + f'o{i}', parent=s.testa) for i in (0, 1)]
        s.lucc = [Geo().ball((0, 0, 0), .0075, luce('luccichio', (1, 1, 1), (1, 1, 1), 2.2), 8).obj(nome + f'lc{i}', parent=s.testa) for i in (0, 1)]
        for o in s.occhi + s.lucc: o.visible_shadow = False
        for o in s.lucc: o.color = (1, 0, 0, 1)
        # arti
        s.br = {k: (capsula(nome + 'ub' + k, .056, .05, panno, s.root), capsula(nome + 'fb' + k, .052, .058, panno, s.root), Geo().ball((0, 0, 0), (.058, .05, .05), guanto, 14).ball((.02, -.0, .045), (.022, .02, .032), guanto, 10).obj(nome + 'm' + k, parent=s.root)) for k in 'ds'}
        s.pi = [Geo().ball((.035, 0, .055), (.105, .062, .058), cuoio, 16).lathe([(.055, .05), (.05, .2)], cuoio, 12).obj(nome + f'p{i}', parent=s.root) for i in (0, 1)]
        s.posa()

    def raggio(s, z):
        u = (z - .04) / s.HT; return .158 + (s.RT - .158) * math.sin(math.pi * clamp(u * .92 + .06)) ** .7
    def mondo(s, p, da=None):
        """Coordinate locali (del nodo dato) -> mondo, senza passare dal depsgraph."""
        M = Matrix.Identity(4); o = da or s.root
        while o: M = o.matrix_basis @ M; o = o.parent
        return M @ Vector(p)
    def locale(s, p): return s.root.matrix_basis.inverted() @ Vector(p)

    def posa(s, pos=(0, 0, 0), yaw=0., passo=None, falcata=.17, incl=(0, 0), testa=(0, 0, 0), occhi=(0, 0), palpebre=1., luce=1., forza=26, md=None, ms=None,
             t=0., vento=(-.15, 0), molle=0., neve_=0., tappo=0., fiamma_=None, piedi=None, alone=None, punte=0.):
        """passo: fase del cammino; md/ms: mano destra/sinistra in coordinate locali della radice."""
        fo = round(t * 12); tr = lambda k, a: (h01(s.nome, k, fo) - .5) * a      # tremolio da stop-motion
        s.root.location = pos; s.root.rotation_euler = (0, 0, yaw)
        bob, piv = 0., [(0, .085, 0, 0), (0, -.085, 0, 0)]
        if passo is not None:
            piv = []
            for i, y in enumerate((.085, -.085)):
                f = (passo + i * .5) % 1
                if f < .5: x, z, r = lerp(falcata, -falcata, f * 2), 0, 0
                else: u = (f - .5) * 2; x, z, r = lerp(-falcata, falcata, smooth(u)), .085 * math.sin(u * math.pi), .5 * math.sin(u * TAU) * (1 - u)
                piv.append((x, y, z, r))
            bob = .024 * abs(math.sin(passo * TAU)); incl = (incl[0] + .04, incl[1] + .055 * math.sin(passo * TAU))
        if piedi: piv = piedi
        for o, (x, y, z, r) in zip(s.pi, piv): o.location = (x, y, z + punte * .7); o.rotation_euler = (0, r + punte * 5, 0)
        s.corpo.location = (0, 0, .16 + bob + punte - molle * .10); s.corpo.rotation_euler = (incl[1] + tr('a', .008), incl[0] + tr('b', .008), 0); s.corpo.scale = (1 + molle * .05, 1 + molle * .05, 1 - molle * .08)
        s.testa.rotation_euler = (testa[1] + tr('c', .01), testa[0] + tr('d', .01), testa[2])
        s.tappo.location = (-tappo * .10, 0, .04 + s.HT + tappo * .07); s.tappo.rotation_euler = (0, -tappo * .9, 0)
        s.nevina.hide_render = neve_ <= .02; s.nevina.scale = (1, 1, max(.05, neve_))
        # occhi sulla superficie del vetro
        for i, sg in enumerate((1, -1)):
            a = sg * .37 + occhi[0]; z = .205 + occhi[1]; r = s.raggio(z) + .002
            s.occhi[i].location = (r * math.cos(a), r * math.sin(a), z); s.occhi[i].rotation_euler = (0, 0, a); s.occhi[i].scale = (1, 1 + .15 * (1 - palpebre), max(.09, palpebre))
            s.lucc[i].location = ((r + .008) * math.cos(a + .025), (r + .008) * math.sin(a + .025), z + .014); s.lucc[i].hide_render = palpebre < .5
        # fiamma
        fl = 1 + .07 * math.sin(t * 13.1) + .10 * (h01(s.nome, 'f', fo) - .5); k = luce * fl if luce > 0 else 0
        s.vetro.color = (k if alone is None else alone * fl, 0, 0, 1); s.fiamma.color = (min(1.2, .35 + k * .75) if luce > .01 else 0, 0, 0, 1); s.fiamma.hide_render = luce < .01
        q = 1.15 * (.4 + .6 * clamp(luce)); s.fiamma.scale = (q, q, q * fl); s.fiamma.location = fiamma_ or (0, 0, .10); s.fiamma.rotation_euler = (tr('e', .14), tr('g', .14) - vento[0] * .1, 0)
        s.luce.data.energy = forza * k * s.scala ** 2; s.luce.location = (0, 0, .23) if not fiamma_ else Vector(fiamma_) + Vector((0, 0, .08))
        # braccia: IK a due ossa nello spazio della radice
        C = s.corpo.matrix_basis; osc = math.sin((passo or 0) * TAU) * .13 if passo is not None else 0
        for k_, y, mano in (('d', -1, md), ('s', 1, ms)):
            sp = C @ Vector((0, y * .125, .385)); ma = Vector(mano) if mano else C @ Vector((.05 + osc * -y, y * .27, .10 + abs(osc) * .15))
            L1 = L2 = .185; d = ma - sp; D = min(d.length, (L1 + L2) * .998)
            ma = sp + d.normalized() * D; giu = Vector((-.35, y * .75, -.6)); ax = d.normalized(); pe = (giu - ax * giu.dot(ax)).normalized()
            go = sp + ax * (D / 2) + pe * math.sqrt(max(0, L1 * L1 - D * D / 4)); u, f, m = s.br[k_]
            stendi(u, sp, go); stendi(f, go, ma); m.location = ma + (ma - go).normalized() * .03; m.rotation_mode = 'QUATERNION'; m.rotation_quaternion = (ma - go).to_track_quat('X', 'Z')
            setattr(s, 'mano_' + k_, ma.copy())
        # sciarpa: catena mossa dal vento
        P, p, L = [], Vector((-.10, .09, .50)), .052; vx, vy = vento; for_ = min(1.5, math.hypot(vx, vy) * 1.6)
        for i in range(s.nk):
            P.append(p.copy()); w = i / s.nk; os = math.sin(t * 7.5 - i * .85) * (.10 + .32 * for_) * w
            dv = Vector((vx * 1.5 - .12, vy * 1.5 + .05 + os * .6, -(1.05 - .8 * min(1, for_)) + os * .55 * min(1, for_))); p = p + dv.normalized() * L
            rr = .25 - .25 * clamp(p.z / .5) + .03 if p.x > -.3 and p.z < .46 else 0
            if rr and math.hypot(p.x, p.y) < rr: q_ = Vector((p.x, p.y, 0)).normalized() * rr; p.x, p.y = q_.x, q_.y
        co = []
        for i, q_ in enumerate(P): b = Vector((.35, .75, .1)).normalized() * .048 * (1 + .25 * i / s.nk); co += [*(q_ - b), *(q_ + b)]
        s.coda.data.vertices.foreach_set('co', co); s.coda.data.update()

    def nascondi(s, si=True):
        def giu(o):
            o.hide_render = si
            for c in o.children: giu(c)
        giu(s.root)

class Pertica:
    """L'asta dell'accenditore, con uno stoppino ardente in cima."""
    L = 1.5
    def __init__(s):
        s.o = Geo().tube((0, 0, 0), (0, 0, s.L), .017, .012, pittura('asta', '#7a5230', .7, .3, .4, 10), 10).lathe([(.02, s.L - .06), (.026, s.L), (.012, s.L + .03)], pittura('ottone', '#c8923e', .35, metal=.9), 10).obj('pertica')
        s.f = fiamma('stoppino', s.o, (0, 0, s.L + .02), .34); s.l = punto('stoppinol', AMBRA, .02, s.o, (0, 0, s.L + .05))
    def set(s, mano, punta, presa=.45, acceso=1., t=0., nascosta=False):
        """Passa per la mano e punta verso `punta`."""
        mano, punta = Vector(mano), Vector(punta); d = (punta - mano).normalized(); s.o.rotation_mode = 'QUATERNION'
        s.o.rotation_quaternion = d.to_track_quat('Z', 'Y'); s.o.location = mano - d * presa; s.o.hide_render = nascosta
        k = acceso * (1 + .3 * (h01('st', round(t * 12)) - .5)); s.f.hide_render = nascosta or acceso < .02; s.f.color = (k, 0, 0, 1); s.f.scale = (.34, .34, .34 * k + .01); s.l.data.energy = 0 if nascosta else 1.6 * k

class Anima:
    """Una fiamma libera, fuori dal vetro: passa di mano in mano."""
    def __init__(s): s.f = fiamma('anima', None, (0, 0, 0), 1.15); s.l = punto('animal', AMBRA, .06); s.set(None)
    def set(s, p, k=1., t=0., scala=1.15, forza=26):
        s.f.hide_render = p is None or k < .01
        if p is None: s.l.data.energy = 0; return
        fl = 1 + .08 * math.sin(t * 13) + .1 * (h01('an', round(t * 12)) - .5); p = Vector(p)
        s.f.location = p; s.l.location = p + Vector((0, 0, .1)); s.f.scale = (scala, scala, scala * fl); s.f.color = (min(1.2, k * fl), 0, 0, 1); s.l.data.energy = forza * k * fl
