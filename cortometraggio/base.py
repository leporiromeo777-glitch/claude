"""Attrezzi di base: geometria procedurale, materiali, matematica dell'animazione."""
import math, random
import bpy, numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion, noise

TAU = math.tau

# ---------- matematica ----------
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def lerp(a, b, t): return a + (b - a) * t
def smooth(t): t = clamp(t); return t * t * (3 - 2 * t)
def ease(t0, t1, t): return smooth((t - t0) / (t1 - t0)) if t1 != t0 else float(t >= t0)
def ease_out(t0, t1, t): u = clamp((t - t0) / (t1 - t0)); return 1 - (1 - u) ** 3
def ease_in(t0, t1, t): u = clamp((t - t0) / (t1 - t0)); return u ** 3
def pulse(t0, t1, t): u = clamp((t - t0) / (t1 - t0)); return math.sin(u * math.pi)
def back(t0, t1, t, s=1.4):
    u = clamp((t - t0) / (t1 - t0)) - 1
    return u * u * ((s + 1) * u + s) + 1
def vlerp(a, b, t): return Vector(a).lerp(Vector(b), t)
def keys(t, *kv):
    """Interpolazione morbida fra coppie (tempo, valore)."""
    if t <= kv[0][0]: return kv[0][1]
    for (a, va), (b, vb) in zip(kv, kv[1:]):
        if t <= b:
            u = smooth((t - a) / (b - a))
            return vlerp(va, vb, u) if isinstance(va, (tuple, Vector)) else lerp(va, vb, u)
    return kv[-1][1]
def h01(*a):
    r = random.Random(repr(a)); return r.random()

# ---------- colore ----------
def hexc(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)

# ---------- materiali ----------
NEBBIA = None
def nebbia_group():
    """Nebbia calcolata nello shader: sfuma ogni materiale verso il colore dell'aria."""
    global NEBBIA
    g = bpy.data.node_groups.new('Nebbia', 'ShaderNodeTree')
    g.interface.new_socket('Shader', in_out='INPUT', socket_type='NodeSocketShader')
    g.interface.new_socket('Shader', in_out='OUTPUT', socket_type='NodeSocketShader')
    N, L = g.nodes, g.links
    i, o = N.new('NodeGroupInput'), N.new('NodeGroupOutput')
    cam, lp, geo = N.new('ShaderNodeCameraData'), N.new('ShaderNodeLightPath'), N.new('ShaderNodeNewGeometry')
    dens = N.new('ShaderNodeValue'); dens.name = 'dens'; dens.outputs[0].default_value = .012
    start = N.new('ShaderNodeValue'); start.name = 'start'; start.outputs[0].default_value = 8
    hh = N.new('ShaderNodeValue'); hh.name = 'alt'; hh.outputs[0].default_value = 30
    def m(op, a, b=None):
        n = N.new('ShaderNodeMath'); n.operation = op
        for k, s in enumerate((a, b)):
            if s is None: continue
            if isinstance(s, (int, float)): n.inputs[k].default_value = s
            else: L.new(s, n.inputs[k])
        return n.outputs[0]
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], sep.inputs[0])
    d = m('MAXIMUM', m('SUBTRACT', cam.outputs['View Distance'], start.outputs[0]), 0)
    alt = m('EXPONENT', m('MULTIPLY', m('DIVIDE', m('MAXIMUM', sep.outputs[2], 0), hh.outputs[0]), -1))
    f = m('SUBTRACT', 1, m('EXPONENT', m('MULTIPLY', m('MULTIPLY', d, dens.outputs[0]), m('MULTIPLY', alt, -1))))
    f = m('MULTIPLY', f, lp.outputs['Is Camera Ray'])
    em = N.new('ShaderNodeEmission'); em.name = 'aria'; em.inputs[0].default_value = (.03, .06, .14, 1)
    mix = N.new('ShaderNodeMixShader')
    L.new(f, mix.inputs[0]); L.new(i.outputs[0], mix.inputs[1]); L.new(em.outputs[0], mix.inputs[2])
    L.new(mix.outputs[0], o.inputs[0]); NEBBIA = g
    return g

def set_nebbia(dens=None, start=None, col=None, alt=None):
    n = NEBBIA.nodes
    if dens is not None: n['dens'].outputs[0].default_value = dens
    if start is not None: n['start'].outputs[0].default_value = start
    if alt is not None: n['alt'].outputs[0].default_value = alt
    if col is not None: n['aria'].inputs[0].default_value = (*col, 1)

class Mat:
    """Costruttore compatto di materiali a nodi."""
    def __init__(s, name):
        s.m = bpy.data.materials.new(name)
        try: s.m.use_nodes = True
        except Exception: pass
        s.N, s.L = s.m.node_tree.nodes, s.m.node_tree.links
        s.N.clear(); s.out = s.N.new('ShaderNodeOutputMaterial')
    def n(s, t, inp=None, **kw):
        x = s.N.new('ShaderNode' + t)
        for k, v in kw.items(): setattr(x, k, v)
        for k, v in (inp or {}).items():
            if isinstance(v, bpy.types.NodeSocket): s.L.new(v, x.inputs[k])
            else: x.inputs[k].default_value = v
        return x
    def math(s, op, a, b=0.): return s.n('Math', {0: a, 1: b}, operation=op).outputs[0]
    def mixc(s, f, a, b):
        x = s.n('Mix', data_type='RGBA')
        for sock, v in ((x.inputs[0], f), (x.inputs[6], a), (x.inputs[7], b)):
            if isinstance(v, bpy.types.NodeSocket): s.L.new(v, sock)
            else: sock.default_value = v
        return x.outputs[2]
    def noise(s, scale, detail=2, coord='Object', rough=.5):
        c = s.n('TexCoord').outputs[coord]
        return s.n('TexNoise', {'Vector': c, 'Scale': scale, 'Detail': detail, 'Roughness': rough}).outputs[0]
    def end(s, shader, fog=True):
        if fog:
            g = s.N.new('ShaderNodeGroup'); g.node_tree = NEBBIA
            s.L.new(shader, g.inputs[0]); shader = g.outputs[0]
        s.L.new(shader, s.out.inputs[0]); return s.m

def rgba(c, a=1.): return (*c, a)
MATS = {}
def pittura(name, col, rough=.65, var=.25, bump=.25, scale=6, metal=0., sheen=0., bscale=None):
    """Superficie dipinta a mano: colore irregolare e pennellate in rilievo."""
    if name in MATS: return MATS[name]
    M = Mat(name); c = hexc(col) if isinstance(col, str) else col
    n = M.noise(scale, 3)
    dark = tuple(x * (1 - var) for x in c); lite = tuple(min(1, x * (1 + var)) for x in c)
    colr = M.mixc(M.n('MapRange', {0: n, 1: .3, 2: .7}).outputs[0], rgba(dark), rgba(lite))
    b = M.n('Bump', {'Strength': bump, 'Distance': .02, 'Height': M.noise(bscale or scale * 7, 2)})
    p = M.n('BsdfPrincipled', {'Base Color': colr, 'Roughness': rough, 'Metallic': metal, 'Normal': b.outputs[0], 'Sheen Weight': sheen})
    MATS[name] = M.end(p.outputs[0]); return MATS[name]

def neve():
    if 'neve' in MATS: return MATS['neve']
    M = Mat('neve')
    a, b = M.noise(1.3, 3, 'Object'), M.noise(38, 2, 'Object')
    h = M.math('ADD', M.math('MULTIPLY', a, 1.), M.math('MULTIPLY', b, .10))
    bump = M.n('Bump', {'Strength': .55, 'Distance': .12, 'Height': h})
    col = M.mixc(a, rgba((.70, .78, .92)), rgba((.90, .93, .98)))
    p = M.n('BsdfPrincipled', {'Base Color': col, 'Roughness': .8, 'Normal': bump.outputs[0], 'Specular IOR Level': .12, 'Sheen Weight': .15})
    MATS['neve'] = M.end(p.outputs[0]); return MATS['neve']

def luce(name, c0, c1, forza, z0=-.1, z1=.1, fog=False):
    """Emissivo la cui intensita' e' data dal canale rosso di obj.color."""
    if name in MATS: return MATS[name]
    M = Mat(name)
    lvl = M.n('SeparateColor', {0: M.n('ObjectInfo').outputs['Color']}).outputs[0]
    z = M.n('SeparateXYZ', {0: M.n('TexCoord').outputs['Object']}).outputs[2]
    g = M.n('MapRange', {0: z, 1: z0, 2: z1}).outputs[0]
    e = M.n('Emission', {0: M.mixc(g, rgba(c0), rgba(c1)), 1: M.math('MULTIPLY', lvl, forza)})
    m = M.end(e.outputs[0], fog); m.cycles.emission_sampling = 'NONE'
    MATS[name] = m; return m

def finestra():
    if 'finestra' in MATS: return MATS['finestra']
    M = Mat('finestra')
    lvl = M.n('SeparateColor', {0: M.n('ObjectInfo').outputs['Color']}).outputs[0]
    n = M.noise(2.2, 1)
    col = M.mixc(M.n('MapRange', {0: n, 1: .35, 2: .65}).outputs[0], rgba((1., .33, .07)), rgba((1., .56, .2)))
    e = M.n('Emission', {0: col, 1: M.math('MULTIPLY', lvl, 2.6)})
    d = M.n('BsdfPrincipled', {'Base Color': (.015, .025, .05, 1), 'Roughness': .15})
    a = M.n('AddShader', {0: e.outputs[0], 1: d.outputs[0]})
    m = M.end(a.outputs[0]); m.cycles.emission_sampling = 'NONE'
    MATS['finestra'] = m; return m

def vetro():
    """Vetro soffiato leggermente lattiginoso: si riempie di luce con obj.color[0]."""
    if 'vetro' in MATS: return MATS['vetro']
    M = Mat('vetro')
    lvl = M.n('SeparateColor', {0: M.n('ObjectInfo').outputs['Color']}).outputs[0]
    face = M.n('LayerWeight', {0: .45}).outputs[1]
    tr = M.n('BsdfTransparent', {0: (.96, .97, 1, 1)})
    gl = M.n('BsdfGlossy', {'Color': (.9, .95, 1, 1), 'Roughness': .12})
    df = M.n('BsdfDiffuse', {'Color': M.mixc(M.math('MINIMUM', M.math('MULTIPLY', lvl, 1.6), 1.), rgba((.42, .52, .66)), rgba((.012, .008, .004)))})
    a = M.n('MixShader', {0: M.math('ADD', M.math('MULTIPLY', face, .30), .16), 1: tr.outputs[0], 2: df.outputs[0]})
    b = M.n('MixShader', {0: M.math('ADD', M.math('MULTIPLY', face, .45), .04), 1: a.outputs[0], 2: gl.outputs[0]})
    glow = M.n('Emission', {0: (1., .40, .085, 1), 1: M.math('MULTIPLY', lvl, M.math('ADD', .13, M.math('MULTIPLY', face, .75)))})
    s = M.n('AddShader', {0: b.outputs[0], 1: glow.outputs[0]})
    m = M.end(s.outputs[0], False); m.cycles.emission_sampling = 'NONE'
    MATS['vetro'] = m; return m

# ---------- geometria ----------
class Geo:
    """Accumula primitive in un'unica mesh con piu' materiali."""
    def __init__(s): s.v, s.f, s.mi, s.sm, s.mats = [], [], [], [], []
    def _add(s, v, f, mat, sm, M=None):
        if mat not in s.mats: s.mats.append(mat)
        k, o = s.mats.index(mat), len(s.v)
        s.v += [tuple(M @ Vector(p)) if M else tuple(p) for p in v]
        s.f += [tuple(i + o for i in q) for q in f]; s.mi += [k] * len(f); s.sm += [sm] * len(f)
        return s
    def box(s, c, d, mat, rot=(0, 0, 0), taper=1., M=None):
        x, y, z = (k / 2 for k in d)
        v = [(sx * x * (taper if sz > 0 else 1), sy * y * (taper if sz > 0 else 1), sz * z) for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)]
        f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
        T = Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4()
        return s._add(v, f, mat, False, M @ T if M else T)
    def lathe(s, prof, mat, n=24, M=None, sm=True, wob=None):
        v, f = [], []
        for j, (r, z) in enumerate(prof):
            for i in range(n):
                a = TAU * i / n; rr = r * (wob(a, j) if wob else 1)
                v.append((rr * math.cos(a), rr * math.sin(a), z))
        for j in range(len(prof) - 1):
            for i in range(n):
                k = (i + 1) % n; f.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
        if prof[0][0] > 1e-4: f.append(tuple(reversed(range(n))))
        if prof[-1][0] > 1e-4: f.append(tuple((len(prof) - 1) * n + i for i in range(n)))
        return s._add(v, f, mat, sm, M)
    def ball(s, c, r, mat, n=16, M=None):
        r = (r, r, r) if isinstance(r, (int, float)) else r
        k = n // 2; pr = [(math.sin(math.pi * j / k) or 1e-5, -math.cos(math.pi * j / k)) for j in range(k + 1)]
        pr[-1] = (1e-5, 1.); T = Matrix.Translation(c) @ Matrix.Diagonal((*r, 1))
        return s.lathe(pr, mat, n, M @ T if M else T)
    def tube(s, a, b, r0, r1, mat, n=12, M=None):
        a, b = Vector(a), Vector(b); d = b - a
        T = Matrix.Translation(a) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
        return s.lathe([(r0, 0), (r1, d.length)], mat, n, M @ T if M else T)
    def torus(s, c, R, r, mat, n=28, k=10, M=None, sc=(1, 1, 1)):
        v = [((R + r * math.cos(TAU * j / k)) * math.cos(TAU * i / n) * sc[0], (R + r * math.cos(TAU * j / k)) * math.sin(TAU * i / n) * sc[1], r * math.sin(TAU * j / k) * sc[2]) for i in range(n) for j in range(k)]
        f = [(i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(n) for j in range(k)]
        T = Matrix.Translation(c); return s._add(v, f, mat, True, M @ T if M else T)
    def poly(s, v, f, mat, sm=False, M=None): return s._add(v, f, mat, sm, M)
    def mesh(s, name):
        me = bpy.data.meshes.new(name); me.from_pydata(s.v, [], s.f)
        for m in s.mats: me.materials.append(m)
        me.polygons.foreach_set('material_index', s.mi); me.polygons.foreach_set('use_smooth', s.sm)
        me.update(); return me
    def obj(s, name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, bevel=0., seg=2, jitter=0.):
        if jitter:
            s.v = [tuple(c + (h01(name, i, k) - .5) * jitter for k, c in enumerate(p)) for i, p in enumerate(s.v)]
        return metti(name, s.mesh(name), loc, rot, parent, bevel, seg)

def metti(name, data, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, bevel=0., seg=2):
    o = bpy.data.objects.new(name, data); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = rot
    if parent: o.parent = parent
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .7
    return o
def vuoto(name, loc=(0, 0, 0), parent=None): return metti(name, None, loc, parent=parent)
def punto(name, col, r=.05, parent=None, loc=(0, 0, 0)):
    l = bpy.data.lights.new(name, 'POINT'); l.color = col; l.shadow_soft_size = r; l.energy = 0
    return metti(name, l, loc, parent=parent)
