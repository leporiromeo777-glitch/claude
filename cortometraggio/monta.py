"""monta.py CARTELLA_POSE MUSICA.wav USCITA.mp4 [--font F.ttf] — sviluppa, titola e monta il film (12 pose/s su 24 fps)."""
import os, sys, subprocess, argparse, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from sviluppa import sviluppa
W, H = 1920, 816; BATT = 24
SCENE = [('s01', 4), ('s02', 4), ('s03', 3), ('s04', 2), ('s05', 2), ('s06', 2), ('s07', 3), ('s08', 2), ('s09', 3), ('s10', 2), ('s11', 3), ('s12', 3), ('s13', 3), ('s14', 3), ('s15', 2), ('s16', 4), ('s17', 5)]
CODA = 3 * BATT; PRIMI = {'s05', 's10', 's11', 's14', 's16'}      # primi piani con molto fuori fuoco
def sm(a, b, t): u = min(1, max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u)
def testo(righe, font, alfa, sfoca=0.):
    """righe: (x, y, testo, corpo, ancora). Restituisce lo strato alfa."""
    L = Image.new('L', (W, H)); d = ImageDraw.Draw(L)
    for x, y, s, c, a in righe: d.text((x, y), s, font=ImageFont.truetype(font, c), fill=255, anchor=a)
    if sfoca > .3: L = L.filter(ImageFilter.GaussianBlur(sfoca))
    return np.asarray(L, np.float32)[..., None] / 255 * alfa
def stampa(im, strato, col=(255, 232, 196), alone=.35):
    g = np.asarray(Image.fromarray((strato[..., 0] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(18)), np.float32)[..., None] / 255
    x = im.astype(np.float32) * (1 - .25 * g) + g * alone * np.array([255, 170, 80], np.float32) * .35
    return (x * (1 - strato) + np.array(col, np.float32) * strato).clip(0, 255).astype(np.uint8)
TITOLO = [(1392, 398, 'L’ultimo', 100, 'ls'), (1392, 496, 'lampione', 100, 'ls')]
def posa(a):
    n, cart, font = a[:3]; grana = a[3] if len(a) > 3 else .018; tot = sum(b for _, b in SCENE) * BATT; k = n
    if n >= tot:
        t = (n - tot) / 12; im = np.zeros((H, W, 3), np.uint8)
        g = np.random.default_rng(n).normal(0, 1.6, (H, W, 1)); im = (im + 7 + g).clip(0, 255).astype(np.uint8) + np.array([0, 1, 5], np.uint8)
        f = 1 - sm(5.0, 5.9, t)
        im = stampa(im, testo([(W // 2, 372, 'L’ultimo lampione', 84, 'ms')], font, sm(.3, 1.2, t) * f))
        im = stampa(im, testo([(W // 2, 446, 'Immagini, animazione, musica e rumori: tutto in codice', 33, 'ms'), (W // 2, 496, '1200 pose, calcolate una alla volta', 33, 'ms')], font, sm(1.2, 2.1, t) * f * .82), alone=0.)
        return im
    for nome, b in SCENE:
        if k < b * BATT: break
        k -= b * BATT
    im = sviluppa(f'{cart}/{nome}_{k:04d}.exr', n, (W, H), pulisci=nome in PRIMI, grana=grana); t = n / 12
    if nome == 's01': a_ = sm(2.4, 3.6, t) * (1 - sm(6.4, 7.4, t)); im = stampa(im, testo(TITOLO, font, a_, 5 * (1 - sm(2.4, 3.6, t)))) if a_ > 0 else im
    f = sm(0, 1.3, t) * (1 - sm(tot / 12 - 1.3, tot / 12 - .05, t))
    return im if f >= 1 else (im * f).astype(np.uint8)
if __name__ == '__main__':
    P = argparse.ArgumentParser(); P.add_argument('cart'); P.add_argument('wav'); P.add_argument('out'); P.add_argument('--font', required=True); P.add_argument('--da', type=int, default=0); P.add_argument('--a', type=int); P.add_argument('--grana', type=float, default=.018); P.add_argument('--enc', default='-crf 15 -preset medium'); A = P.parse_args()
    fine = A.a or sum(b for _, b in SCENE) * BATT + CODA
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '12', '-i', '-', '-ss', str(A.da / 12), '-i', A.wav, '-r', '24', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709', *A.enc.split(), '-c:a', 'aac', '-b:a', '256k', '-t', str((fine - A.da) / 12), '-movflags', '+faststart', A.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with ProcessPoolExecutor(4) as E:
        for im in E.map(posa, ((n, A.cart, A.font, A.grana) for n in range(A.da, fine)), chunksize=4): p.stdin.write(im.tobytes())
    p.stdin.close(); sys.exit(p.wait())
