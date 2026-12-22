"""Forme di base per modellare in Blender (bpy) ed esportatore per il gioco.
Coordinate del gioco: x destra, y alto, z verso chi guarda. Ogni modello esce in due dettagli: h (vicino) e l (lontano)."""
import bpy, bmesh, math, random, numpy as np
from mathutils import Matrix, Vector, Euler, noise
from mathutils.bvhtree import BVHTree
PLASTICA, OPACO, LEGNO, STOFFA, METALLO, LUCIDO, FOGLIA, PIETRA, LUCE = range(9)
TINTA = 16  # sommato al materiale: il pezzo prende il colore della singola copia
class Stato: pezzi = []; hi = True
S = Stato()
def rgb(c): c = c.lstrip('#'); return tuple(int(c[i:i+2], 16) / 255 for i in (0, 2, 4))
def _M(p, r, s=(1, 1, 1)): return Matrix.Translation(p) @ Euler([math.radians(a) for a in r], 'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((*s, 1))
def _agg(bm, M, col, mat):
    bm.transform(M)
    if M.determinant() < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.verts.index_update(); S.pezzi.append(([v.co.copy() for v in bm.verts], [[v.index for v in f.verts] for f in bm.faces], [rgb(c) for c in col] if isinstance(col, list) else rgb(col), mat)); bm.free()
def q(h, l): return h if S.hi else l
def cub(w, h, d, x=0, y=0, z=0, col='#ffffff', mat=0, b=.12, r=(0, 0, 0), top=1, topz=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); tz = top if topz is None else topz
    for v in bm.verts:
        k = (top, tz) if v.co.y > 0 else (1, 1); v.co.x *= w * k[0]; v.co.z *= d * k[1]; v.co.y *= h
    m = min(w, h, d)
    if b and (S.hi or m > .3): bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(b, .49) * m, segments=q(2, 1), profile=.6, affect='EDGES')
    _agg(bm, _M((x, y, z), r), col, mat)
def sf(w, h, d, x=0, y=0, z=0, col='#ffffff', mat=0, r=(0, 0, 0), k=1):
    m = max(w, h, d); bm = bmesh.new(); n = q(max(8, min(20, int(9 + m * 9 * k))), 6 if m < .9 else 9); bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(4, int(n * .62)), radius=.5)
    bm.transform(Matrix.Rotation(math.radians(90), 4, 'X')); _agg(bm, _M((x, y, z), r, (w, h, d)), col, mat)
def tor(prof, x=0, y=0, z=0, col='#ffffff', mat=0, r=(0, 0, 0), s=(1, 1, 1), seg=None, l=0):
    """tornio: profilo (raggio, altezza) fatto girare intorno a y"""
    if l and S.hi: prof = [(max(p.x, 0), p.y) for p in _liscia([(a, h, 0) for a, h in prof], l)]
    R = max(a for a, _ in prof); n = seg or q(max(10, min(28, int(12 + R * 18))), 7 if R < .5 else 10); bm = bmesh.new(); an = []
    for a, h in prof: an.append([bm.verts.new((0, h, 0))] if a < 1e-4 else [bm.verts.new((a * math.cos(i / n * math.tau), h, a * math.sin(i / n * math.tau))) for i in range(n)])
    for A, B in zip(an, an[1:]):
        for i in range(n):
            j = (i + 1) % n
            if len(A) == 1 and len(B) == 1: continue
            if len(A) == 1: bm.faces.new((A[0], B[i], B[j]))
            elif len(B) == 1: bm.faces.new((A[i], B[0], A[j]))
            else: bm.faces.new((A[i], B[i], B[j], A[j]))
    if prof[0][1] > prof[-1][1] and prof[0] != prof[-1]: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    _agg(bm, _M((x, y, z), r, s), col, mat)
def cil(ra, h, x=0, y=0, z=0, col='#ffffff', mat=0, r2=None, b=.05, r=(0, 0, 0), s=(1, 1, 1), seg=None):
    t = ra if r2 is None else r2; e = min(b, h * .45); f = lambda a: max(a - e, a * .4)
    if not S.hi: tor([(0, -h/2), (ra, -h/2), (t, h/2), (0, h/2)], x, y, z, col, mat, r, s, seg); return
    tor([(0, -h/2), (f(ra), -h/2), (ra - e*.3, -h/2 + e*.3), (ra, -h/2 + e), (t, h/2 - e), (max(t - e*.3, 0), h/2 - e*.3), (f(t), h/2), (0, h/2)], x, y, z, col, mat, r, s, seg)
def _liscia(P, n):
    P = [Vector(p) for p in P]; o = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(i-1, 0)], P[i], P[i+1], P[min(i+2, len(P)-1)]
        for k in range(n): t = k / n; o.append(.5 * ((2*b) + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t**3))
    return o + [P[-1]]
def tubo(P, ra, col='#ffffff', mat=0, r2=None, seg=None, n=None):
    Q = _liscia(P, n or q(5, 2)) if len(P) > 2 else [Vector(p) for p in P]; n = seg or q(8, 4); bm = bmesh.new(); an = []; up = Vector((0, 1, .01)); t2 = ra if r2 is None else r2
    for i, p in enumerate(Q):
        t = (Q[min(i+1, len(Q)-1)] - Q[max(i-1, 0)]).normalized(); 
        if abs(t.dot(up)) > .97: up = Vector((1, 0, .01))
        u = t.cross(up).normalized(); v = t.cross(u); up = -v if v.dot(up) < 0 else v; R = ra + (t2 - ra) * i / (len(Q) - 1); an.append([bm.verts.new(p + (u * math.cos(k/n*math.tau) + v * math.sin(k/n*math.tau)) * R) for k in range(n)])
    for A, B in zip(an, an[1:]):
        for i in range(n): bm.faces.new((A[i], A[(i+1) % n], B[(i+1) % n], B[i]))
    bm.faces.new(an[0]); bm.faces.new(an[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); _agg(bm, Matrix(), col, mat)
def ane(R, ra, x=0, y=0, z=0, col='#ffffff', mat=0, r=(0, 0, 0), s=(1, 1, 1), arco=360):
    n = q(max(14, int(12 + R * 14)), 9); m = q(8, 4); bm = bmesh.new(); chiuso = arco == 360; N = n if chiuso else n + 1; A = [[bm.verts.new(((R + ra * math.cos(j/m*math.tau)) * math.cos(math.radians(arco) * i / n), (R + ra * math.cos(j/m*math.tau)) * math.sin(math.radians(arco) * i / n), ra * math.sin(j/m*math.tau))) for j in range(m)] for i in range(N)]
    for i in range(n):
        for j in range(m): k = (i+1) % N; bm.faces.new((A[i][j], A[k][j], A[k][(j+1) % m], A[i][(j+1) % m]))
    if not chiuso: bm.faces.new(A[0][::-1]); bm.faces.new(A[-1])
    _agg(bm, _M((x, y, z), r, s), col, mat)
def estr(pol, d, x=0, y=0, z=0, col='#ffffff', mat=0, b=.05, r=(0, 0, 0), s=(1, 1, 1), curva=0):
    """sagoma piatta (x, y) con spessore d lungo z"""
    bm = bmesh.new(); A = [bm.verts.new((a, c, -d/2)) for a, c in pol]; f = bm.faces.new(A); e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, d)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if S.hi and b: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .5], offset=b, segments=2, profile=.6, affect='EDGES')
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
    if curva:
        for v in bm.verts: v.co.z += curva * (v.co.x ** 2 + v.co.y ** 2)
    _agg(bm, _M((x, y, z), r, s), col, mat)
def sasso(w, h, d, x=0, y=0, z=0, col='#ffffff', mat=PIETRA, seme=0, amp=.25, k=1.6, r=(0, 0, 0), sub=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub or q(3 if max(w, h, d) > .7 else 2, 2 if max(w, h, d) > .7 else 1), radius=.5)
    for v in bm.verts: v.co *= 1 + amp * noise.noise(v.co * k * 2 + Vector((seme * 7.3, seme * 1.7, 3))) * 1.6
    _agg(bm, _M((x, y, z), r, (w, h, d)), col, mat)
def blob(sfere, col, mat=0, vox=.06, liscio=8, tri=1600, M=None):
    """sfere fuse insieme (x, y, z, raggio) con rimagliatura a voxel"""
    bm = bmesh.new()
    for x, y, z, ra in sfere: bmesh.ops.create_icosphere(bm, subdivisions=2, radius=ra, matrix=Matrix.Translation((x, y, z)))
    me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(o); m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox * q(1, 1.7); m = o.modifiers.new('s', 'SMOOTH'); m.iterations = liscio; m.factor = .5
    n = len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons) * 2; t = q(tri, max(90, tri // 7))
    if n > t: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = t / n
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; bm = bmesh.new(); bm.from_mesh(e); bpy.data.objects.remove(o); _agg(bm, M or Matrix(), col, mat)
def capsula(a, b, ra, r2=None, n=6): a, b = Vector(a), Vector(b); r2 = ra if r2 is None else r2; return [(*a.lerp(b, i/n), ra + (r2 - ra) * i / n) for i in range(n + 1)]
def giro(n, f):
    for i in range(n): f(i / n * math.tau, i)
def occhi(y, z, s, d, x=0, palp=None, iride='#4a86c8', mat=0, incl=0):
    for k in (-1, 1): occhio(x + k * d, y, z, s, palp, iride, mat, -k * .12, incl)
def occhio(x, y, z, s, palp=None, iride='#4a86c8', mat=0, dx=0, incl=0):
    sf(s, s * 1.08, s * .8, x, y, z, '#ffffff', LUCIDO, k=2.2); zz = z + s * .3
    if S.hi: sf(s * .6, s * .66, s * .26, x + dx * s, y, zz - s * .02, iride, LUCIDO, k=1.6)
    sf(s * .42, s * .48, s * .24, x + dx * s, y, zz + s * .035, '#120c18', LUCIDO, k=1.6)
    if S.hi: sf(s * .15, s * .17, s * .1, x + dx * s - s * .1, y + s * .12, zz + s * .13, '#ffffff', LUCE)
    if palp and S.hi: tor([(.535, 0), (.53, .12), (.47, .27), (.34, .42), (.17, .51), (0, .54)], x, y + s * .06, z, palp, mat, (12 + incl, 0, 0), (s, s * 1.08, s * .84), 14)

def chiudi(ao=True, nocchi=0):
    """unisce i pezzi, calcola normali e ombra ambientale, restituisce gli array"""
    V, F, C, Mt = [], [], [], []
    for v, f, c, m in S.pezzi:
        n = len(V); V += v; F += [[i + n for i in g] for g in f]; C += c if isinstance(c, list) else [c] * len(f); Mt += [m] * len(f)
    S.pezzi = []; me = bpy.data.meshes.new('m'); me.from_pydata(V, [], F); me.validate(); assert len(me.polygons) == len(F), 'facce doppie'
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(42)); o = bpy.data.objects.new('m', me); bpy.context.collection.objects.link(o)
    if S.hi: m = o.modifiers.new('w', 'WEIGHTED_NORMAL'); m.keep_sharp = True
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; e.calc_loop_triangles(); cn = np.empty(len(e.loops) * 3, 'f'); e.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3)
    co = np.array([v[:] for v in V]); alt = co[:, 1].max(); dim = max(np.ptp(co, axis=0).max(), 1e-3); vn = np.zeros((len(V), 3)); lv = np.array([l.vertex_index for l in e.loops]); np.add.at(vn, lv, cn); A = np.ones(len(V))
    if ao:
        t = BVHTree.FromPolygons(V, F); g = random.Random(4); dirs = []
        while len(dirs) < q(30, 16):
            d = Vector((g.uniform(-1, 1), g.uniform(-1, 1), g.uniform(-1, 1)))
            if .2 < d.length < 1: dirs.append(d.normalized())
        y0 = co[:, 1].min(); R = dim * .38
        for i, v in enumerate(V):
            n = Vector(vn[i]); 
            if n.length < 1e-6: continue
            n.normalize(); p = v + n * dim * .004; tot = oc = 0
            for d in dirs:
                k = d.dot(n)
                if k < 0: d = -d; k = -k
                tot += k; h = t.ray_cast(p, d, R)[3]
                if h is None and d.y < -.05: gd = (p.y - y0) / -d.y; h = gd if gd < R else None
                if h is not None: oc += k * (1 - (h / R) * .75)
            A[i] = 1 - oc / tot
    P, N, K, I, ind = [], [], [], [], {}
    for t in e.loop_triangles:
        c, m = C[t.polygon_index], Mt[t.polygon_index]
        for l in t.loops:
            vi = lv[l]; nn = tuple(np.round(cn[l] * 40).astype(int)); k = (vi, nn, c, m)
            if k not in ind:
                ind[k] = len(P); P.append(V[vi][:]); N.append(cn[l]); a = 1 if m % 16 == LUCE else .42 + .58 * min(1, A[vi] * 1.12); K.append((*[int(max(0, min(1, x * a)) * 255) for x in c], m))
            I.append(ind[k])
    bpy.data.objects.remove(o); return np.array(P), np.array(N), np.array(K, 'u1'), np.array(I)
