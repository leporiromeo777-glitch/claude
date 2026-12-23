"""Colonna sonora e rumori, sintetizzati da zero con numpy. 3/4, 90 bpm: una battuta = 2 s."""
import numpy as np, sys
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
SR = 44100; DUR = 107.; N = int(SR * DUR); BEAT = 2 / 3; TAU = 2 * np.pi; rng = np.random.default_rng(4)
NOTE = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def hz(n):
    if isinstance(n, (int, float)): return float(n)
    return 440 * 2 ** ((NOTE[n[0]] + n.count('b') * -1 + n.count('#') + 12 * (int(n[-1]) + 1) - 69) / 12)
dry, wet = np.zeros((N, 2)), np.zeros((N, 2))
def metti(x, t, g=1., pan=0., rev=.3):
    i = int(t * SR); x = x[:max(0, N - i)] if i >= 0 else x[-i:]; i = max(i, 0); a = (pan + 1) * np.pi / 4
    st = np.stack([x * np.cos(a), x * np.sin(a)], 1) * g if x.ndim == 1 else x * g
    dry[i:i + len(st)] += st * (1 - rev * .5); wet[i:i + len(st)] += st * rev
def tt(d): return np.arange(int(d * SR)) / SR
def filt(x, lo=None, hi=None, o=2):
    if lo and hi: s = butter(o, [lo, hi], 'band', fs=SR, output='sos')
    else: s = butter(o, lo or hi, 'high' if lo else 'low', fs=SR, output='sos')
    return sosfilt(s, x, axis=0)

# ---------- strumenti ----------
def carillon(f, d=2.6, br=1.):
    t = tt(d); x = sum(a * np.sin(TAU * f * r * t + p) * np.exp(-t * k) for r, a, k, p in ((1, 1, 1.7, 0), (2.003, .32 * br, 3.0, 1), (3.01, .10 * br, 5, 2), (4.17, .15 * br, 7.5, 0), (6.31, .07 * br, 14, 1)) if f * r < 16000)
    x += filt(rng.normal(0, 1, len(t)), 2500, 7000) * np.exp(-t * 260) * .10
    return x * np.minimum(1, t / .002) * np.minimum(1, (d - t) / .05)
def feltro(f, d=2.6):
    t = tt(d); B = 4e-4; x = 0
    for k in range(1, 12):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk < 9000: x = x + np.exp(-k * .62) * (np.sin(TAU * fk * t) + .6 * np.sin(TAU * fk * 1.0012 * t + k)) * np.exp(-t * (.9 + .55 * k))
    return x * np.minimum(1, t / .006) * np.minimum(1, (d - t) / .08) * 1.1
def pizz(f, d=.9):
    t = tt(d); x = sum(np.sin(TAU * f * k * t + k) / k ** 1.35 * np.exp(-t * (4.5 + 3.2 * k)) for k in range(1, 9))
    return x * np.minimum(1, t / .003)
def archi(f, d, att=.5, rel=.7, scuro=5., vib=.004):
    t = tt(d + rel); out = np.zeros((len(t), 2)); nyq = 9000
    for v in range(5):
        det = 2 ** ((v - 2) * 5.5 / 1200 + rng.normal(0, 1 / 1200)); ph = TAU * f * det * (t + vib / (TAU * 5.1) * np.sin(TAU * (4.8 + .25 * v) * t + v) * np.minimum(1, t / .8)); x = 0
        for k in range(1, 15):
            if f * k < nyq: x = x + np.sin(k * ph + rng.random() * 6) / k * np.exp(-(k - 1) / scuro)
        a = (v - 2) * .35; out += np.stack([x * np.cos((a + 1) * np.pi / 4), x * np.sin((a + 1) * np.pi / 4)], 1)
    env = np.minimum(1, t / att) ** 1.4 * np.clip((d + rel - t) / rel, 0, 1) ** 1.5
    return out * env[:, None] * .22
def coro(f, d, att=.8, rel=1.):
    t = tt(d + rel); out = np.zeros((len(t), 2))
    for v in range(4):
        ph = TAU * f * 2 ** (rng.normal(0, 5) / 1200) * (t + .0012 * np.sin(TAU * (4.6 + .3 * v) * t + v * 2)); x = np.sin(ph) + .38 * np.sin(2 * ph + 1) + .16 * np.sin(3 * ph) + .05 * np.sin(5 * ph); a = (v - 1.5) * .5
        out += np.stack([x * np.cos((a + 1) * np.pi / 4), x * np.sin((a + 1) * np.pi / 4)], 1)
    return out * (np.minimum(1, t / att) ** 1.5 * np.clip((d + rel - t) / rel, 0, 1) ** 1.5)[:, None] * .22
def campana(f, d=6):
    t = tt(d); return sum(a * np.sin(TAU * f * r * t) * np.exp(-t * k) for r, a, k in ((.5, .5, .5), (1, 1, .7), (1.19, .6, 1.), (1.5, .35, 1.3), (2, .5, 1.6), (2.52, .2, 2.5), (3.01, .15, 3.5))) * np.minimum(1, t / .004)

# ---------- partitura ----------
AC = {'F': 'F2 F3 A3 C4 F4', 'C/E': 'E2 G3 C4 E4 G4', 'Dm': 'D2 F3 A3 D4 F4', 'Bb': 'Bb1 F3 Bb3 D4 F4', 'Am': 'A1 E3 A3 C4 E4', 'C': 'C2 G3 Bb3 E4 G4', 'Gm': 'G1 G3 Bb3 D4 G4', 'A': 'A1 E3 A3 C#4 G4', 'F/A': 'A1 F3 A3 C4 F4', 'Csus': 'C2 G3 C4 F4 G4', 'F/C': 'C2 F3 A3 C4 F4', 'Bb/F': 'F2 F3 Bb3 D4 F4'}
GIRO = 'Dm Dm Bb C F C/E Dm Bb F Am Bb C F Bb Gm Dm A Dm Bb A Dm A Gm Dm A Bb F/A Gm C Dm Csus F Bb Dm C F Dm Gm A Bb C F Dm Bb C F C/E Dm Bb F/C F Bb/F F'.split()
assert len(GIRO) == 53, len(GIRO)
ac = lambda b: AC[GIRO[b]].split()
def B(b, q=0.): return b * 2 + q * BEAT
def melodia(b, s, strum, g, pan=.1, rev=.45, ott=0, **k):
    q = 0
    for tok in s.split():
        n, d = tok.split(':'); d = float(d)
        if n != '-': metti(strum(hz(n) * 2 ** ott, max(1.2, d * BEAT + 1.4), **k) if strum in (carillon, feltro) else strum(hz(n) * 2 ** ott, d * BEAT, **k), B(b, q) + rng.normal(0, .006), g, pan + rng.normal(0, .05), rev)
        q += d
def valzer(b0, b1, g=.16, strum=pizz):
    for b in range(b0, b1):
        c = ac(b); metti(strum(hz(c[0]) * 2, 1.3), B(b), g * 1.25, -.25, .3)
        for q in (1, 2):
            for n in c[2:4]: metti(strum(hz(n), .8), B(b, q) + rng.normal(0, .005), g * .55, .25, .35)
def tappeto(b0, b1, g=.10, voci=(1, 2, 3), strum=archi, **k):
    for b in range(b0, b1):
        for j in voci: metti(strum(hz(ac(b)[j]), 2.0, **k), B(b), g, rev=.5)
def basso(b0, b1, g=.16, **k):
    for b in range(b0, b1): metti(archi(hz(ac(b)[0]) * (2 if hz(ac(b)[0]) < 50 else 1), 2., scuro=3., **k), B(b), g, rev=.25)

# 1 villaggio al buio
tappeto(0, 4, .070, (1, 2, 3), scuro=2.4, att=1.4, rel=1.6); basso(0, 4, .10, att=1.2)
melodia(0, '-:2 A4:1 E5:2 -:1 F5:1 D5:1 C5:1 G4:2 -:1', carillon, .12)
# 2-4 l'accenditore al lavoro
valzer(4, 13); T = 'C5:1 F5:1 A5:1 G5:1.5 F5:.5 E5:1 F5:1 D5:1 A4:1 Bb4:1 D5:1 F5:1'
melodia(4, T, carillon, .19); melodia(8, 'C5:1 F5:1 A5:1 C6:1.5 Bb5:.5 A5:1 Bb5:1 A5:.5 G5:.5 D5:1', carillon, .20); melodia(8, 'C4:1 F4:1 A4:1 C5:1.5 Bb4:.5 A4:1 Bb4:1 A4:.5 G4:.5 D4:1', archi, .09, -.2)
tappeto(7, 13, .055, scuro=3.5); melodia(11, 'G5:1 Bb5:1 E6:1 F6:3', carillon, .20); basso(8, 13, .09)
# 5-6 qualcosa manca
tappeto(13, 17, .060, scuro=2.6, att=.9); melodia(13, 'D5:1 -:1 F5:1 -:1 G5:1 -:1', carillon, .13); basso(14, 17, .11, att=.8); melodia(15, 'A5:3 G5:1.5 E5:1.5', carillon, .12); melodia(15, 'D5:3 C#5:3', coro, .06)
# 7 la salita
for b in range(17, 20):
    c = ac(b); arp = [c[1], c[2], c[3], c[2], c[4], c[2]]
    for i, n in enumerate(arp): metti(archi(hz(n), .22, .03, .16, 6.), B(b, i * .5), .12 + .015 * (b - 17), rev=.3)
basso(17, 20, .19, att=.15); melodia(17, 'D4:1 A4:1 D5:1 F5:1.5 D5:.5 Bb4:1 A4:1 C#5:1 E5:1', archi, .13, 0, .45, 0, scuro=6., att=.18)
for q in (0, 3, 6): metti(filt(rng.normal(0, 1, int(SR * 1.2)), None, 90) * np.exp(-tt(1.2) * 5) * 3, B(17, q), .5, 0, .4)
# 8-9 in cima, non si accende
tappeto(20, 22, .055, scuro=2.6, att=1.); melodia(20, 'D5:1 F5:1 A5:1 G5:1 E5:2', carillon, .11); basso(20, 22, .09, att=.6)
for b in (22, 23, 24): metti(archi(hz(ac(b)[1]), 1.7, .9, 1.2, 2.2), B(b), .06, rev=.6)
melodia(24, '-:1.5 E5:.75 C#5:.75 ', feltro, .15)
# 10-11 la decisione, il dono
tappeto(25, 27, .045, (1, 2), scuro=2., att=1.2); melodia(25, 'D5:1 F5:1 Bb5:1 A5:2 C5:1', feltro, .20, -.05)
tappeto(27, 30, .045, (1, 2, 3), coro, att=1.2); melodia(27, 'D5:1 G5:1 Bb5:1 A5:1.5 G5:.5 E5:1 F5:2 C5:1', carillon, .17); melodia(27, 'G3:3 C4:3 D4:3', feltro, .15, -.2)
# 12 si accende
for j, n in enumerate(ac(30)[1:]): x = archi(hz(n), 1.95, 1.9, .12, 7.); metti(x, B(30), .115, rev=.4); metti(coro(hz(n) * 2, 1.95, 1.9, .12), B(30), .06, rev=.5)
for b in (31, 32):
    for n in ac(b): metti(archi(hz(n), 2., .05 if b == 31 else .3, 1., 8.), B(b), .125, rev=.45)
    for n in ac(b)[2:]: metti(coro(hz(n) * 2, 2., .12, 1.2), B(b), .085, rev=.6)
basso(31, 33, .22, att=.05); melodia(31, 'A5:2 C6:1 Bb5:1.5 A5:.5 G5:1', carillon, .24); melodia(31, 'A4:2 C5:1 Bb4:1.5 A4:.5 G4:1', archi, .15, 0, .5, 0, scuro=8., att=.12)
for i, n in enumerate('F4 A4 C5 F5 A5 C6 F6 A6 C7'.split()): metti(carillon(hz(n), 3.), B(31) + i * .055, .10, -.5 + i * .12, .6)
# 13 nel bosco
basso(33, 35, .17, att=.5); tappeto(33, 34, .055, (1, 2), scuro=2.); melodia(33, 'D5:.5 -:1 A4:.5 -:1', carillon, .11); melodia(35, 'C5:1 F5:1 A5:1', carillon, .14); tappeto(35, 36, .065, scuro=3.5); basso(35, 36, .12)
# 14 il buio dentro
melodia(36, 'A4:1 D5:1 F5:1.1 D5:1.3 Bb4:1.5 -:.3 A4:2', carillon, .13, br=.6); tappeto(36, 39, .034, (1, 2), scuro=1.6, att=1.3, rel=1.4)
# 15 arriva qualcuno
melodia(39, 'F5:.5 Bb5:.5 D6:1 -:1 G5:.5 C6:.5 E6:1 -:1', carillon, .14); valzer(39, 41, .10); tappeto(40, 41, .04)
# 16 la scintilla
tappeto(41, 43, .040, (1, 2, 3), coro, att=1.); melodia(41, 'C5:1 F5:1 A5:1 F5:3', feltro, .15)
for i, n in enumerate('Bb3 D4 F4 Bb4 D5 F5 A5 D6 F6'.split()): metti(carillon(hz(n), 3.2), B(43) + .38 + i * .14, .10 + .008 * i, -.4 + .1 * i, .55)
tappeto(43, 45, .085, (1, 2, 3, 4), scuro=5., att=1.); basso(43, 45, .15, att=.8); melodia(44, 'G5:1 Bb5:1 E6:1', carillon, .18); melodia(44, 'G4:1 Bb4:1 C5:1', archi, .12, 0, .5, 0, scuro=6., att=.2)
# 17 le altre luci
valzer(45, 50, .17); basso(45, 50, .17, att=.15); tappeto(45, 50, .080, (1, 2, 3, 4), scuro=6., att=.25); tappeto(45, 50, .045, (2, 3, 4), coro)
FIN = 'C5:1 F5:1 A5:1 G5:1.5 F5:.5 E5:1 F5:1 A5:1 C6:1 D6:1.5 C6:.5 Bb5:1 A5:1 G5:1 E5:1 F5:3'
melodia(45, FIN, carillon, .22); melodia(45, FIN, archi, .125, 0, .5, -1, scuro=8., att=.12); melodia(45, FIN, archi, .055, .3, .6, 0, scuro=5., att=.14)
for i, n in enumerate('C6 F6 A6 C7 G6 D6 A6 F6 D7 Bb6 F6 C7 G6 E6'.split()): metti(carillon(hz(n), 2.6, .5), 93.3 + i * .5, .055, np.sin(i * 2.3) * .7, .75)
# titoli di coda
tappeto(50, 53, .060, (1, 2, 3), scuro=3., att=.8, rel=2.); basso(50, 53, .11, att=.5, rel=2.); melodia(51, 'D5:1 F5:1 Bb5:1 A5:3', carillon, .13, br=.6)
for i, n in enumerate(('F3', 'C4', 'F4', 'A4')): metti(feltro(hz(n), 4.), B(52) + i * .09, .12, 0, .5)

# ---------- rumori ----------
def inviluppo(*kv): return np.interp(np.arange(N) / SR, [k for k, _ in kv], [v for _, v in kv])
liv = inviluppo((0, 0), (1.2, .34), (7.5, .30), (9, .12), (25, .12), (30, .34), (33.5, .45), (34.6, .95), (39, .9), (41, .50), (50, .30), (54, .15), (61, .12), (62, .30), (65, .20), (66.3, .80), (70, .62), (72.5, .26), (80, .2), (84, .08), (89, .10), (92, .16), (100, .14), (105, .0), (107, 0))
raff = np.interp(np.arange(N) / SR, np.arange(0, 109, .6), np.convolve(rng.random(186), np.ones(3) / 3, 'same')[:182]) * 1.5 + .35
for c in (0, 1):
    r = rng.normal(0, 1, N); a, b, d = filt(r, 140, 420), filt(r, 420, 900, 3), filt(r, 1100, 1700, 3); m = np.interp(np.arange(N) / SR, np.arange(0, 109, .9), rng.random(122))
    dry[:, c] += (a * .55 + b * .55 * m * raff + d * .28 * m ** 2 * raff) * liv * raff * .15
def passo(t, g=.2, pan=0., acuto=1.):
    n = int(.17 * SR); x = np.zeros(n)
    for _ in range(34): i = int(abs(rng.normal(.045, .035)) * SR) % (n - 400); L = rng.integers(60, 380); x[i:i + L] += rng.normal(0, 1, L) * np.hanning(L) * rng.uniform(.2, 1)
    x = filt(x, 900 * acuto, 5200) * 1.1 + filt(rng.normal(0, 1, n), None, 140) * np.exp(-tt(.17)[:n] * 32) * 1.5; metti(x, t, g, pan, .12)
def cammino(t0, t1, dt, g, p0=0., p1=0., acuto=1.):
    for i, t in enumerate(np.arange(t0, t1, dt)): passo(t + rng.normal(0, .008), g * (.85 + .3 * rng.random()), p0 + (p1 - p0) * (t - t0) / max(.1, t1 - t0), acuto)
cammino(.4, 7.6, .43, .025, -.4, -.3); cammino(8.1, 11.6, .375, .17, -.7, 0); cammino(16.1, 21.9, .336, .16, -.1, .1); cammino(34.1, 39.8, .577, .22, -.25, .1); cammino(40.1, 42.9, .444, .17, -.5, -.2); cammino(66.1, 68.7, .319, .12, .1, .1, 1.5); cammino(70.35, 71.9, .243, .10, .1, .05, 1.5); cammino(78.1, 81.7, .249, .13, .8, -.25, 1.5)
def fiammata(t, g=.3, pan=0., grande=False):
    d = 1.8 if grande else .7; x = tt(d); r = rng.normal(0, 1, len(x)); w = filt(r, 90, 700) * np.minimum(1, x / .03) * np.exp(-x * (2.2 if grande else 7)) + filt(r, 1500, 6000) * .35 * np.minimum(1, x / .015) * np.exp(-x * 16)
    metti(w, t - .02, g, pan, .35); s = np.sin(TAU * (62 * x + 9 * np.exp(-x * 14))) * np.exp(-x * (3 if grande else 9)); metti(s, t, g * (1.5 if grande else .7), pan, .2)
for t, p, ns in ((14., .15, 'F5 Bb5 D6'), (17., -.15, 'F5 A5 C6'), (20.5, 0, 'G5 Bb5 D6'), (22.05, -.2, 'G5'), (22.7, .1, 'Bb5'), (23.37, .4, 'E6')):
    fiammata(t, .30 if t < 21 else .10, p)
    for i, n in enumerate(ns.split()): metti(carillon(hz(n) * 2, 2.4), t + .03 + i * .05, .055, p, .6)
fiammata(62., .62, .1, True); fiammata(68.9, .10, 0); metti(carillon(hz('C6'), 3), 68.92, .09, 0, .8); metti(carillon(hz('F6'), 3), 69.02, .07, 0, .8)
def sfrigolio(t, d, g):
    x = tt(d); y = np.zeros(len(x))
    for _ in range(int(d * 60)): i = rng.integers(0, len(x) - 300); L = rng.integers(20, 200); y[i:i + L] += rng.normal(0, 1, L) * np.exp(-np.arange(L) / 25) * rng.random() ** 2 * 3
    metti((filt(y, 1200, 9000) + filt(rng.normal(0, 1, len(x)), 200, 800) * .5) * np.linspace(1, .15, len(x)), t, g, .2, .3)
sfrigolio(45.5, .85, .22); sfrigolio(47.5, .55, .16)
def soffio(t, g): x = tt(.5); metti(filt(rng.normal(0, 1, len(x)), 300, 1500) * np.exp(-x * 9) * np.minimum(1, x / .02), t, g, .2, .4)
soffio(46.35, .12); soffio(48.05, .10)
def tocco(t, f, g, pan=.2): x = tt(.35); metti(sum(np.sin(TAU * f * r * x) * np.exp(-x * k) * a for r, k, a in ((1, 16, 1), (2.76, 26, .5), (5.4, 40, .3))), t, g, pan, .35)
for t in (13.5, 16.8, 20.3, 45.25, 47.35): tocco(t, 2100, .035)
tocco(55.05, 880, .06, 0); tocco(55.13, 1270, .03, 0); tocco(57.85, 760, .07, 0)
# il volo della fiamma e la scintilla che passa
def scia(t0, t1, f0, f1, g):
    x = tt(t1 - t0); u = x / x[-1]; ph = TAU * np.cumsum(f0 * (f1 / f0) ** (u ** 1.3)) / SR; e = np.sin(np.pi * np.minimum(1, u * 1.02)) ** .7 * (.75 + .25 * np.sin(TAU * 7 * x)); metti(np.stack([(np.sin(ph) + .3 * np.sin(2.01 * ph)) * e, (np.sin(ph * 1.003) + .3 * np.sin(2.0 * ph)) * e], 1), t0, g, rev=.7)
scia(55.5, 57.9, hz('G5'), hz('C6'), .022); scia(60.1, 62.0, hz('C6'), hz('C7'), .035)
for i in range(14): metti(carillon(hz(['C6', 'F6', 'A6', 'C7', 'E6', 'G6'][i % 6]), 1.4), 60.2 + 1.7 * (i / 14) ** .8, .018 + .002 * i, np.sin(i) * .6, .7)
scia(85.55, 86.45, hz('F5'), hz('F6'), .03); fiammata(86.42, .14, .1)
for t, g in ((1.3, .075), (4.6, .06), (24.6, .05), (90.2, .05)): metti(filt(campana(hz('F3')), None, 2200), t, g, .25, .8)

# ---------- riverbero e master ----------
n = int(2.9 * SR); t = tt(2.9)[:n]; IR = rng.normal(0, 1, (n, 2)) * (np.exp(-t * 2.5) * np.minimum(1, t / .012))[:, None]; IR = filt(IR, None, 5200, 1); IR = filt(IR, 160, None, 1); IR /= np.sqrt((IR ** 2).sum(0))
mix = dry + np.stack([fftconvolve(wet[:, c], IR[:, c])[:N] for c in (0, 1)], 1) * .95
mix = filt(mix, 28, None); mix *= .80 / np.percentile(np.abs(mix), 99.95); mix = np.tanh(mix * 1.05) / 1.05
f = np.ones(N); k = int(2.5 * SR); f[-k:] = np.linspace(1, 0, k) ** 1.5; mix *= f[:, None]
if __name__ == '__main__':
    wavfile.write(sys.argv[1], SR, (mix.clip(-1, 1) * 32767).astype(np.int16))
    rms = [20 * np.log10(np.sqrt((mix[int(b * 2 * SR):int((b + 1) * 2 * SR)] ** 2).mean()) + 1e-6) for b in range(53)]; print('dB per battuta:', ' '.join(f'{x:.0f}' for x in rms)); print('picco', np.abs(mix).max())
