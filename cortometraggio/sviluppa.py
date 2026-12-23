"""Sviluppo della pellicola: bagliore, curva filmica, grana, vignettatura."""
import cv2, OpenEXR, numpy as np
def leggi(p):
    c = OpenEXR.File(p).channels(); k = next(iter(c))
    return (c[k].pixels[..., :3] if k in ('RGB', 'RGBA') else np.stack([c[i].pixels for i in 'RGB'], -1)).astype(np.float32)
def curva(x):   # AgX-like semplificata: spalla morbida e desaturazione delle alte luci
    lum = (x * [.2126, .7152, .0722]).sum(-1, keepdims=True); mx = x.max(-1, keepdims=True)
    k = np.clip((mx - 1.4) / 9, 0, 1) ** .8 * .7; x = x * (1 - k) + (lum * .4 + mx * .6) * np.array([1.06, .96, .74]) * k
    a, b, c, d, e = 2.51, .03, 2.43, .59, .14; x = x * .72
    return np.clip(x * (a * x + b) / (x * (c * x + d) + e), 0, 1)
def bagliore(x, forza=.16):
    H, W = x.shape[:2]; lum = x.max(-1, keepdims=True); br = np.minimum(x * np.clip((lum - .55) / .8, 0, 1), 14).astype(np.float32)
    out = np.zeros_like(br); s = br
    for i, w in enumerate((.9, .9, .8, .7, .55, .4)):
        s = cv2.resize(s, (max(2, s.shape[1] // 2), max(2, s.shape[0] // 2)), interpolation=cv2.INTER_AREA); g = cv2.GaussianBlur(s, (0, 0), 1.6)
        out += w * cv2.resize(g, (W, H), interpolation=cv2.INTER_CUBIC)
    return x + np.maximum(out, 0) * forza * np.array([1.1, .92, .7], np.float32)
def ammorbidisci(x):
    """Nei primi piani i fiocchi fuori fuoco escono a puntini: li fonde in dischi morbidi senza toccare i contorni."""
    G = lambda a, r: cv2.GaussianBlur(a, (0, 0), r)
    L = np.log(x.max(-1) + .01); fine = G(np.abs(L - G(L, 1.)), 1.8)                     # quanta grana ad alta frequenza
    B = G(L, 2.2); bordo = G(np.hypot(cv2.Sobel(B, -1, 1, 0), cv2.Sobel(B, -1, 0, 1)) / 8, 1.5)   # contorni veri: gradiente coerente
    k = np.clip((fine - .035) / .05, 0, 1) * np.clip((.16 - bordo) / .06, 0, 1) * np.clip((.9 - G(x.max(-1), 2.)) / .3, 0, 1)
    k = G(k.astype(np.float32), 1.2)[..., None]; return x * (1 - k) + G(x, 1.9) * k
def sviluppa(exr, n=0, size=None, esp=1., grana=.018, bagl=.11, pulisci=False):
    x = leggi(exr)
    x = np.nan_to_num(x, posinf=50).clip(0, 60)
    if pulisci: x = ammorbidisci(x)
    if size and (x.shape[1], x.shape[0]) != size: x = cv2.resize(x, size, interpolation=cv2.INTER_LANCZOS4).clip(0)
    H, W = x.shape[:2]; r = np.random.default_rng(n + 1); x = bagliore(x * esp * (1 + .012 * (r.random() - .5)), bagl)
    y, xx = np.mgrid[0:H, 0:W]; rr = ((xx / W - .5) ** 2 * 1.5 + (y / H - .5) ** 2 * .9); x = x * (1 - .85 * rr)[..., None]
    v = curva(x) ** (1 / 2.2); L = v.mean(-1, keepdims=True)
    v = v + (np.array([-.012, .002, .02]) * (1 - L) ** 3 + np.array([.012, .002, -.014]) * L)         # ombre fredde, luci calde
    v = L + (v - L) * 1.06
    g = cv2.GaussianBlur(r.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .75) * 1.9
    v = v + (g * grana * (1 - .55 * L[..., 0]))[..., None]
    return (v.clip(0, 1) * 255 + .5).astype(np.uint8)
if __name__ == '__main__':
    import sys
    from PIL import Image
    for p in sys.argv[1:]: Image.fromarray(sviluppa(p)).save(p.replace('.exr', '.png'))
