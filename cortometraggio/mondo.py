"""Il mondo: terreno, villaggio, lampioni, bosco, montagne, cielo, neve che cade."""
from base import *

COLLE = (34., 10.); ALT = 11.
AMBRA = (1., .50, .16)

def strada(x): return .8 * math.sin(x * .16)
def _n(x, y, s, k=0.): return noise.noise(Vector((x * s, y * s, k)))
def quota(x, y):
    r = math.hypot(x - COLLE[0], y - COLLE[1])
    h = ALT * math.exp(-(r / 15.) ** 2.4)
    d = abs(y - strada(x)); fuori = smooth((d - 1.6) / 5)
    h += fuori * (.45 * _n(x, y, .11) + .14 * _n(x, y, .4, 3)) + .025 * _n(x, y, 1.6, 7)
    nord = max(0, y - 17); h += (nord ** 1.3) * .062 * (1 - math.exp(-r / 14))
    lon = smooth((y - 40) / 26); h += lon * (7.5 * _n(x, y, .045, 21) + 2.2 * _n(x, y, .13, 5))
    sud = max(0, -14 - y); h += sud * .16
    est = smooth((x - 52) / 12); h += est * (.8 * _n(x, y, .13, 11))
    return h

def terreno():
    # griglia a passo variabile: fitta attorno a strada e colle
    def asse(a, b, fa, fb, fine, grosso):
        out, p = [], a
        while p < b:
            out.append(p); d = max(fa - p, p - fb, 0); p += fine + (grosso - fine) * clamp(d / 25)
        return out + [b]
    X, Y = asse(-70, 120, -18, 46, .28, 1.6), asse(-60, 80, -8, 18, .28, 1.6)
    v = [(x, y, quota(x, y)) for y in Y for x in X]; n = len(X)
    f = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(len(Y) - 1) for i in range(n - 1)]
    return Geo().poly(v, f, neve(), True).obj('terreno')

# ---------- case ----------
INTONACI = ['#c8553d', '#d9a441', '#4f7a78', '#b9b2a0', '#7d4a57', '#5d7391', '#c98a5b', '#8a9a6b']
def casa(i, x, y, yaw, w=3., d=2.6, h=2.2, col=None):
    r = random.Random(100 + i); col = col or INTONACI[i % len(INTONACI)]
    muro = pittura('muro' + col, col, .8, .18, .35, 3)
    legno = pittura('legno', '#4a2f22', .75, .3, .5, 9); bianco = pittura('telaio', '#d8d2c2', .7, .1, .2)
    pietra = pittura('pietra', '#6d6a6b', .85, .3, .6, 5); sc = pittura('scuro' + str(i % 3), ['#2f5147', '#6b2b2b', '#2d3f5e'][i % 3], .7, .2, .3)
    e = vuoto(f'casa{i}', (x, y, quota(x, y) - .05)); e.rotation_euler = (0, 0, yaw)
    G, W = Geo(), Geo(); p = r.uniform(.75, .95); top = h + w / 2 * p     # colmo
    G.box((0, 0, .15), (w + .12, d + .12, .5), pietra)
    a = w / 2
    G.poly([(-a, -d / 2, .3), (a, -d / 2, .3), (a, -d / 2, h), (0, -d / 2, top), (-a, -d / 2, h), (-a, d / 2, .3), (a, d / 2, .3), (a, d / 2, h), (0, d / 2, top), (-a, d / 2, h)],
           [(0, 1, 2, 3, 4), (6, 5, 9, 8, 7), (1, 6, 7, 2), (5, 0, 4, 9), (2, 7, 8, 3), (9, 4, 3, 8)], muro)
    # falde in legno, manto di neve sopra
    S = Geo(); ov = .32; ang = math.atan(p); L = math.hypot(a + ov, (a + ov) * p)
    for s in (-1, 1):
        c = Vector((s * (a + ov) / 2, 0, top - (a + ov) * p / 2))
        nrm = Vector((s * math.sin(ang), 0, math.cos(ang)))
        G.box(c + nrm * .05, (L, d + 2 * ov, .09), legno, (0, s * ang, 0))
        S.box(c + nrm * .19 - Vector((s * .03, 0, 0)), (L * .97, d + 2 * ov - .06, .2), neve(), (0, s * ang, 0))
    # camino
    cx = r.choice((-1, 1)) * w * .24; cz = top - abs(cx) * p
    G.box((cx, .3, cz + .3), (.34, .34, .8), pietra); S.box((cx, .3, cz + .76), (.42, .42, .16), neve())
    # facciata (verso -y locale)
    def fin(px, pz, fw=.46, fh=.58, imposte=True):
        y0 = -d / 2; W.box((px, y0 - .005, pz), (fw, .03, fh), finestra())
        for q in ((px - fw / 2, pz, .05, fh + .05), (px + fw / 2, pz, .05, fh + .05), (px, pz, .03, fh), (px, pz + fh / 2, fw + .05, .05), (px, pz - fh / 2, fw + .1, .06), (px, pz + .06, fw, .03)):
            G.box((q[0], y0 - .03, q[1]), (q[2], .06, q[3]), bianco)
        S.box((px, y0 - .06, pz - fh / 2 + .055), (fw + .06, .1, .05), neve())
        if imposte:
            for s in (-1, 1): G.box((px + s * (fw / 2 + .16), y0 - .03, pz), (.24, .05, fh + .04), sc, (0, 0, s * .12))
    porta = r.choice((-1, 1)) * w * .24
    G.box((porta, -d / 2 - .02, .78), (.56, .08, 1.12), sc); G.box((porta, -d / 2 - .12, .24), (.8, .34, .12), pietra)
    G.ball((porta + .18, -d / 2 - .08, .78), .03, pittura('ottone', '#c8923e', .35, .15, .1, metal=.9), 8)
    G.box((porta, -d / 2 - .16, 1.44), (.8, .36, .06), legno, (.25, 0, 0)); S.box((porta, -d / 2 - .16, 1.52), (.8, .38, .1), neve(), (.25, 0, 0))
    fin(-porta, .98, .62, .62); fin(-w * .23, h + .02 - .1, .4, .5); fin(w * .23, h + .02 - .1, .4, .5)
    fin(0, h + w * .24 * p, .3, .34, False)
    # finestre laterali
    for s in (-1, 1):
        for yy in (-.62, .62):
            W.box((s * (a + .005), yy, 1.2), (.03, .5, .55), finestra())
            for q in ((.3, .6, .05), (-.3, .6, .05), (0, .04, .55)): G.box((s * (a + .03), yy, 1.2 + q[0]), (.05, q[1], q[2]), bianco)
    G.obj(f'c{i}', parent=e, bevel=.018, jitter=.02); S.obj(f'cn{i}', parent=e, bevel=.085, seg=3)
    w_ = W.obj(f'cf{i}', parent=e); w_.color = (0, 0, 0, 1)
    return e, w_

def chiesa(x, y):
    e = vuoto('chiesa', (x, y, quota(x, y) - .1)); m = pittura('murochiesa', '#cfc6b4', .85, .12, .3, 2); le = pittura('legno', '#4a2f22'); ot = pittura('ottone', '#c8923e', .35, .15, .1, metal=.9)
    G, S, W = Geo(), Geo(), Geo()
    G.box((0, 0, 3), (1.9, 1.9, 6), m); G.box((0, 0, 6.05), (2.15, 2.15, .18), le)
    G.lathe([(1.5, 6.1), (.75, 7.6), (.03, 10.2)], pittura('guglia', '#35505a', .6, .2, .3), 4, Matrix.Rotation(math.pi / 4, 4, 'Z'), False)
    S.lathe([(1.2, 6.85), (.79, 7.7), (.06, 10.1), (.001, 10.3)], neve(), 4, Matrix.Rotation(math.pi / 4, 4, 'Z') @ Matrix.Translation((.05, .05, .02)), False)
    G.ball((0, 0, 10.35), .12, ot); G.box((3.0, .2, 1.6), (4.4, 2.6, 3.2), m)
    ang = .75
    for s in (-1, 1):
        G.box((3.0, .2 + s * .78, 3.65), (4.7, 2.15, .1), le, (-s * ang, 0, 0)); S.box((3.0, .2 + s * .84, 3.8), (4.6, 2.1, .22), neve(), (-s * ang, 0, 0))
    W.lathe([(.52, 0), (.52, .05)], finestra(), 28, Matrix.Translation((0, -.95, 4.9)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    G.torus((0, 0, 0), .54, .05, ot, M=Matrix.Translation((0, -.99, 4.9)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    G.box((0, -1.03, 5.08), (.05, .03, .38), le); G.box((.13, -1.03, 4.9), (.28, .03, .05), le)
    for px in (1.7, 3., 4.3): W.box((px, -1.11, 1.7), (.36, .04, 1.1), finestra()); G.box((px, -1.13, 1.7), (.04, .05, 1.1), le)
    G.obj('ch', parent=e, bevel=.02, jitter=.015); S.obj('chn', parent=e, bevel=.07, seg=3); w = W.obj('chf', parent=e); w.color = (0, 0, 0, 1)
    return e, w

# ---------- lampioni ----------
class Lampione:
    def __init__(s, nome, x, y, yaw=0., scala=1., storto=0., vecchio=False, potenza=170):
        s.pot = potenza; s.base = Vector((x, y, quota(x, y) - .04)); s.scala = scala
        ferro = pittura('ferrov' if vecchio else 'ferro', '#4c3a31' if vecchio else '#20262b', .55, .35, .4, 8, metal=.5)
        s.e = vuoto(nome, s.base); s.e.rotation_euler = (storto, storto * .5, yaw); s.e.scale = (scala,) * 3
        G, S = Geo(), Geo()
        G.lathe([(.17, 0), (.17, .07), (.12, .1), (.11, .26), (.065, .32), (.05, .5), (.038, 1.7), (.055, 1.74), (.035, 1.78), (.035, 1.9), (.1, 1.96), (.11, 2.)], ferro, 14)
        G.tube((-.17, 0, 1.68), (.17, 0, 1.68), .014, .014, ferro, 8)
        H = 2.
        for a in range(4):
            c, q = math.cos(a * TAU / 4 + TAU / 8), math.sin(a * TAU / 4 + TAU / 8); G.tube((c * .13, q * .13, H), (c * .19, q * .19, H + .4), .012, .012, ferro, 6)
        G.lathe([(.29, H + .4), (.25, H + .44), (.1, H + .58), (.035, H + .62), (.045, H + .67), (.001, H + .72)], ferro, 4, Matrix.Rotation(TAU / 8, 4, 'Z'), False)
        S.lathe([(.285, H + .455), (.24, H + .52), (.12, H + .64), (.001, H + .74)], neve(), 12)
        g = G.obj(nome + 'f', parent=s.e, bevel=.006); g.visible_shadow = True; S.obj(nome + 'n', parent=s.e, bevel=.03)
        s.v = Geo().lathe([(.125, 0), (.18, .4)], vetro(), 4, Matrix.Rotation(TAU / 8, 4, 'Z'), False).obj(nome + 'v', (0, 0, H), parent=s.e); s.v.visible_shadow = False
        s.f = fiamma(nome + 'fi', s.e, (0, 0, H + .06), 1.25)
        s.l = punto(nome + 'l', AMBRA, .07, s.e, (0, 0, H + .2)); s.fuoco = Vector((0, 0, H + .16)); g.visible_shadow = False
        s.set(0)
    def pos(s): return s.e.matrix_basis @ s.fuoco
    def set(s, k, t=0.):
        fl = 1 + .06 * math.sin(t * 11 + s.base.x) + .05 * (h01(s.base.x, round(t * 12)) - .5) if k > 0 else 1
        s.v.color = (k * fl * 1.1, 0, 0, 1); s.f.color = (k * fl, 0, 0, 1); s.f.hide_render = k < .01
        s.f.scale = (1.25 * (.55 + .45 * k), 1.25 * (.55 + .45 * k), 1.25 * k * fl + .001); s.l.data.energy = s.pot * k * fl * s.scala ** 2

def fiamma(nome, parent, loc, sc=1.):
    pr = [(1e-4, 0), (.03, .008), (.048, .035), (.052, .065), (.044, .1), (.028, .14), (.012, .18), (1e-4, .215)]
    o = Geo().lathe(pr, luce('fiamma', (1., .62, .20), (1., .27, .03), 6.5, .02, .20), 16).obj(nome, loc, parent=parent)
    o.scale = (sc,) * 3; o.visible_shadow = False; o.color = (0, 0, 0, 1); return o

# ---------- alberi ----------
def abeti():
    out = []; tr = pittura('tronco', '#3a2519', .9, .3, .5)
    for k in range(4):
        r = random.Random(k); G = Geo(); v = pittura(f'abete{k%2}', ['#1f4a44', '#27504a'][k % 2], .85, .35, .6, 5); n = 4 + k % 2; H = 3.0 + .5 * k
        G.lathe([(.14, -.3), (.1, .7)], tr, 8)
        for j in range(n):
            z = .45 + j * (H - .7) / n; R = (1.15 - .1 * k) * (1 - j / n) ** .85 + .16; hh = (H - .5) / n * 1.75; ph = r.random() * 6
            wob = lambda a, i, ph=ph: 1 + (.10 * math.cos(9 * a + ph) + .06 * math.sin(4 * a + ph)) * (i < 2)
            G.lathe([(R * .35, z + .12), (R, z), (R * .62, z + hh * .36), (R * .3, z + hh * .7), (.01, z + hh)], v, 22, wob=wob)
            G.lathe([(R * .80, z + hh * .17), (R * .84, z + hh * .24), (R * .52, z + hh * .52), (R * .24, z + hh * .82), (.01, z + hh * 1.05)], neve(), 22, Matrix.Translation((.05, -.03, .0)), wob=lambda a, i, ph=ph: 1 + .17 * math.cos(5 * a + ph * 2) * (i < 3))
        out.append(G.mesh(f'abete{k}'))
    return out

def bosco():
    M = abeti(); r = random.Random(7); P = []
    def prova(x, y, dmin=1.5):
        if any((x - a) ** 2 + (y - b) ** 2 < dmin ** 2 for a, b in P): return
        rc = math.hypot(x - COLLE[0], y - COLLE[1])
        if rc < 9 or (-22 < x < 27 and -13.5 < y < 16): return
        if abs(y - 10) < 2.6 and 40 < x < 80: return                 # sentiero nel bosco
        if x < 34 and rc < 17: return                               # il fianco della salita resta nudo
        if -20 < x < 12 and -34 < y < -13: return                   # visuale libera per i campi lunghi
        P.append((x, y)); s = r.uniform(.75, 1.35)
        o = metti('ab', M[r.randrange(4)], (x, y, quota(x, y) - .1), (r.uniform(-.04, .04), r.uniform(-.04, .04), r.random() * 6)); o.scale = (s, s, s * r.uniform(.9, 1.15))
    for _ in range(900): prova(r.uniform(50, 88), r.uniform(-14, 34), 1.7)
    for _ in range(760): prova(r.uniform(-55, 58), r.uniform(17, 66), 2.0)
    for _ in range(160): prova(r.uniform(-50, 40), r.uniform(-40, -14), 2.6)
    for _ in range(80): prova(r.uniform(-45, -23), r.uniform(-14, 20), 2.2)
    for x, y in ((-14.5, 13.5), (-9, 15), (9.5, 14.5), (15.8, 8.8), (17.2, 10.4), (-17.5, 6), (13.6, -6.8)):
        o = metti('ab', M[r.randrange(4)], (x, y, quota(x, y) - .1), (0, 0, r.random() * 6)); o.scale = (.8,) * 3
    return P

# ---------- montagne di carta ----------
def montagne():
    M = Mat('monte'); geo = M.n('NewGeometry'); z = M.n('SeparateXYZ', {0: geo.outputs['Position']}).outputs[2]; nz = M.n('SeparateXYZ', {0: geo.outputs['Normal']}).outputs[2]
    k = M.math('ADD', M.math('MULTIPLY', z, .022), M.math('MULTIPLY', nz, .9)); k = M.n('MapRange', {0: k, 1: .75, 2: 1.05}).outputs[0]
    d = M.n('BsdfDiffuse', {0: M.mixc(k, rgba(hexc('#2b4468')), rgba(hexc('#c9d8ee')))}); mat = M.end(d.outputs[0])
    def giro(R, H, seme, n=150, m=9, a0=0, a1=TAU):
        v, f = [], []
        for i in range(n + 1):
            a = a0 + (a1 - a0) * i / n
            c = Vector((math.cos(a) * 2.2, math.sin(a) * 2.2, seme)); pk = .42 + .75 * abs(noise.noise(c * 1.7)) + .34 * noise.noise(c * 4.3) + .16 * noise.noise(c * 11)
            for j in range(m + 1):
                u = j / m; rr = R + 34 * u + 5 * noise.noise(Vector((i * .55, j * .8, seme))) * (j < m)
                h = H * max(.12, pk) * u ** 1.15 + 3.2 * noise.noise(Vector((i * .7, j * .9, seme + 5))) * (0 < j)
                v.append((8 + rr * math.cos(a), 8 + rr * math.sin(a), h - 3))
        for i in range(n):
            for j in range(m): q = i * (m + 1) + j; f += [(q, q + m + 1, q + 1), (q + 1, q + m + 1, q + m + 2)]
        Geo().poly(v, f, mat).obj(f'monti{seme}')
    giro(76, 34, 1.3); giro(120, 66, 4.1, 120)

# ---------- cielo ----------
class Cielo:
    def __init__(s):
        w = bpy.data.worlds.new('cielo'); bpy.context.scene.world = w
        try: w.use_nodes = True
        except Exception: pass
        N, L = w.node_tree.nodes, w.node_tree.links; N.clear()
        tc, sp, rm = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeValToRGB')
        L.new(tc.outputs['Generated'], sp.inputs[0]); L.new(sp.outputs[2], rm.inputs[0]); s.r = rm.color_ramp
        s.r.elements[0].position = 0.; s.r.elements[1].position = .75; e = s.r.elements.new(.22); s.r.interpolation = 'EASE'
        lp, amb, vis, mx, o = (N.new('ShaderNode' + k) for k in ('LightPath', 'Background', 'Background', 'MixShader', 'OutputWorld'))
        L.new(rm.outputs[0], vis.inputs[0]); amb.inputs[0].default_value = (.16, .27, .62, 1); s.amb = amb; s.vis = vis
        L.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); L.new(amb.outputs[0], mx.inputs[1]); L.new(vis.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0])
        sun = bpy.data.lights.new('luna', 'SUN'); sun.color = (.52, .70, 1.); sun.angle = math.radians(3); s.sun = metti('luna', sun)
        r = random.Random(3); G = Geo(); st = luce('stella', (.75, .86, 1.), (1, .95, .85), 1.6, -200, 200)
        for _ in range(520):
            a, z = r.random() * TAU, r.uniform(.06, .95); q = math.sqrt(1 - z * z); d = 230; k = r.choice((.16, .2, .26, .34, .5)) * .85
            G.ball((d * q * math.cos(a), d * q * math.sin(a), d * z), k, st, 6)
        s.st = G.obj('stelle'); s.st.color = (1, 0, 0, 1); s.st.visible_diffuse = s.st.visible_glossy = False
        M = Mat('lunam'); n = M.noise(1.1, 4, rough=.6)
        c = M.mixc(M.n('MapRange', {0: n, 1: .4, 2: .62}).outputs[0], rgba((.62, .72, .86)), rgba((1., .97, .88)))
        m = M.end(M.n('Emission', {0: c, 1: 1.25}).outputs[0], False); m.cycles.emission_sampling = 'NONE'
        s.lu = Geo().ball((0, 0, 0), 1., m, 48).obj('lunas'); s.lu.visible_diffuse = s.lu.visible_glossy = False; s.lu.visible_shadow = False
        s.set()
    def set(s, orizz=(.052, .105, .215), medio=(.020, .046, .125), zenit=(.005, .012, .045), amb=.32, luna=.55, dir=(-.5, .55, -.7), disco=None, raggio=9):
        for e, c in zip(s.r.elements, (orizz, medio, zenit)): e.color = rgba(c)
        s.amb.inputs[1].default_value = amb; s.sun.data.energy = luna; s.sun.rotation_euler = Vector(dir).to_track_quat('-Z', 'Y').to_euler()
        s.lu.hide_render = disco is None
        if disco: s.lu.location = disco; s.lu.scale = (raggio,) * 3
        set_nebbia(col=orizz)

# ---------- neve che cade ----------
class Fiocchi:
    def __init__(s, n=2600):
        M = Mat('fiocco'); a = M.n('BsdfDiffuse', {0: (.95, .97, 1, 1)}); b = M.n('Emission', {0: (.50, .66, 1, 1), 1: .22})
        m = M.end(M.n('AddShader', {0: a.outputs[0], 1: b.outputs[0]}).outputs[0]); m.cycles.emission_sampling = 'NONE'
        g_ = (1 + 5 ** .5) / 2; oc = np.array([(-1, g_, 0), (1, g_, 0), (-1, -g_, 0), (1, -g_, 0), (0, -1, g_), (0, 1, g_), (0, -1, -g_), (0, 1, -g_), (g_, 0, -1), (g_, 0, 1), (-g_, 0, -1), (-g_, 0, 1)]) / math.hypot(1, g_) * [1, 1, .8]
        fc = np.array([(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]); nv = len(oc)
        g = np.random.default_rng(5); s.n = n; s.p = g.random((n, 3)); s.sz = g.uniform(.006, .017, n) * (1 + 1.1 * (g.random(n) < .12)); s.ph = g.random((n, 3)) * TAU; s.oc = oc; s.vz = g.uniform(.75, 1.25, n)
        me = bpy.data.meshes.new('fiocchi'); me.from_pydata(np.zeros((n * nv, 3)).tolist(), [], (fc[None] + np.arange(n)[:, None, None] * nv).reshape(-1, 3).tolist())
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(m); s.me = me; s.o = metti('fiocchi', me); s.o.visible_shadow = False
    def set(s, t, centro, dim=(16, 16, 9), vento=(.25, .05), caduta=.75, scala=1., turb=.25, vic=1.):
        dim = np.array(dim, float); v = np.stack([np.full(s.n, vento[0]) * s.vz, np.full(s.n, vento[1]) * s.vz, -caduta * s.vz], 1)
        p = s.p * dim + v * t + turb * np.sin(s.ph + t * np.array([1.1, .9, .6])); o = np.array(centro) - dim / 2
        p = (p - o) % dim + o                           # scatola che segue la camera, senza salti
        cam = np.array(bpy.context.scene.camera.location); vicino = np.clip((np.linalg.norm(p - cam, axis=1) - vic) / (.8 * vic), 0, 1)   # niente fiocchi sull'obiettivo
        co = p[:, None] + s.oc[None] * (s.sz * scala * vicino)[:, None, None]
        s.me.vertices.foreach_set('co', co.reshape(-1).astype(np.float32)); s.me.update()

# ---------- insieme ----------
class Mondo:
    def __init__(s):
        nebbia_group(); s.cielo = Cielo(); terreno(); montagne(); bosco()
        s.case, s.fronte = [], []; r = random.Random(11)
        for i, x in enumerate((-16.2, -11.8, -7.6, -3.2, 1.4, 5.8, 10.2)): s.case.append((x, casa(i, x, strada(x) + 3.9 + r.uniform(-.2, .5), r.uniform(-.1, .1), r.uniform(2.8, 3.4), 2.6, r.uniform(2., 2.7))))
        for i, (x, y) in enumerate(((-13.5, 9.6), (-8.6, 10.2), (-4.2, 9.2), (9.8, 9.6), (13.6, 6.4), (6.6, 13.2), (-11, 13.8))): s.case.append((x, casa(20 + i, x, y, r.uniform(-.25, .25), 2.9, 2.6, r.uniform(1.9, 2.5))))
        for i, x in enumerate((-13.8, -8.6, -2.6, 3.2, 8.4)):
            q = casa(40 + i, x, strada(x) - 5.6 + r.uniform(-.4, .2), math.pi + r.uniform(-.1, .1), r.uniform(2.8, 3.3), 2.6, r.uniform(1.9, 2.4)); s.case.append((x, q)); s.fronte.append(q[0])
        s.chiesa = chiesa(.6, 11.2); s.case.append((.6, s.chiesa))
        s.lamp = [Lampione(f'L{i}', x, strada(x) + 1.55) for i, x in enumerate((-13.6, -9.2, -4.8, -.4, 4., 8.4, 12.8))]
        s.ultimo = Lampione('ultimo', COLLE[0], COLLE[1], .5, 1.12, .075, True, 820)
        # colline lontane con altri lampioni spenti: si accenderanno solo alla fine
        s.lontani = []
        for i, (x, y) in enumerate(((-34, 9), (-46, 24), (-40, -9), (-29, 33), (-56, 6), (-52, -24), (-60, 38), (-64, 18), (-24, -22), (-66, -8), (-44, 50), (-38, -34), (-50, 15), (-28, 20), (-58, -16))):
            o = Geo().ball((0, 0, 0), .36, luce('faro', (1, .55, .2), (1, .55, .2), 11.), 10).tube((0, 0, -5), (0, 0, 0), .07, .05, pittura('ferro', '#20262b')).obj(f'far{i}', (x, y, quota(x, y) + 4.6)); o.color = (0, 0, 0, 1); s.lontani.append(o)
        s.neve = Fiocchi()
    def lampade(s, livelli, t):
        for l, k in zip(s.lamp, livelli): l.set(k, t)
    def finestre(s, f):
        """f(x) -> livello 0..1 per ogni casa."""
        for i, (x, (_, w)) in enumerate(s.case): w.color = (f(x) * (.75 + .5 * h01('fin', i)), 0, 0, 1)
    def fronte_visibile(s, si):
        for e in s.fronte:
            for c in e.children: c.hide_render = not si
