"""python esporta.py parte totale cartella  -> costruisce una fetta dei modelli;  python esporta.py unisci cartella file.js"""
import sys, os, json, base64, time
if sys.argv[1] != 'unisci':
    from forme import *; import oggetti; M = dict(oggetti.MOD)
    try: import altri; M.update(altri.MOD)
    except ImportError: pass
    k, n, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; solo = sys.argv[4].split(',') if len(sys.argv) > 4 else None; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); err = []
    for i, nome in enumerate(sorted(M)):
        if i % n != k or (solo and nome not in solo): continue
        d = {}
        try:
            for lod in ('h', 'l'):
                S.hi = lod == 'h'; S.pezzi = []; M[nome](); P, N, K, I = chiudi(); d[lod] = (P, N, K, I)
        except Exception as e: import traceback; err.append(nome + ' ' + traceback.format_exc()[-400:]); continue
        for lod, (P, N, K, I) in d.items(): np.savez(f'{out}/{nome}.{lod}.npz', P=P, N=N, K=K, I=I)
    print('\n'.join(err) or f'fetta {k} ok')
else:
    import numpy as np, glob, zlib
    cart, js = sys.argv[2:4]; b = bytearray(); D = {}; tot = [0, 0]
    for f in sorted(glob.glob(cart + '/*.npz')):
        nome, lod = os.path.basename(f)[:-4].rsplit('.', 1); a = np.load(f); P, N, K, I = a['P'], a['N'], a['K'], a['I']; s = float(np.abs(P).max()); assert len(P) < 65536, nome
        o = len(b)
        for arr in ((P / s * 32767).round().astype('<i2'), (N * 127).round().clip(-127, 127).astype('i1'), K.astype('u1'), I.astype('<u2')):
            b += arr.tobytes(); b += b'\0' * (-len(b) % 4)
        D.setdefault(nome, {})[lod] = [o, len(P), len(I), round(s, 5)]; tot[lod == 'l'] += len(I) // 3
    open(js, 'w').write('// Generato da strumenti/blender/esporta.py: non modificare a mano.\n(function(G){G.D3=' + json.dumps(D, separators=(',', ':')) + ';G.D3B="' + base64.b64encode(zlib.compress(bytes(b), 9)).decode() + '";})(window.G=window.G||{});\n')
    print(len(D), 'modelli,', os.path.getsize(js) // 1024, 'KB, triangoli', tot); t = sorted(((D[n]['h'][2] // 3, D[n]['l'][2] // 3, n) for n in D), reverse=True); print(t[:14])
