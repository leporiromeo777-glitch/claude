"""Gli oggetti da raccogliere, zona per zona. Misure relative: il gioco li scala secondo il raggio del tipo."""
from forme import *
import forme
R = random.Random
def corolla(n, f): giro(n, f)
def ruota(x, y, z, r, w=.16, c='#d8dbe4'):
    cil(r, w, x, y, z, '#23212b', OPACO, b=.05, r=(0, 0, 90)); cil(r * .56, w * 1.06, x, y, z, c, METALLO, b=.02, r=(0, 0, 90)); 
    if S.hi: cil(r * .2, w * 1.2, x, y, z, '#8d92a3', METALLO, b=.01, r=(0, 0, 90))
def ruote(x, z1, z2, r, w=.16):
    for a in (-x, x):
        for z in (z1, z2): ruota(a, r, z, r, w)
# ---- salotto
def briciola(): sasso(1, .74, .9, 0, .4, 0, '#d99a4e', OPACO, 1, .26, 2.6, sub=q(3, 1)); sasso(.4, .34, .4, .5, .18, .2, '#c37f35', OPACO, 2, .5); sasso(.26, .2, .24, -.5, .12, .28, '#e8b36a', OPACO, 3, .4); occhi(.5, .36, .27, .16)
def mattoncino():
    cub(1.2, .52, .62, 0, .27, 0, '#ffffff', TINTA, .08)
    for x in (-.3, .3):
        for z in (-.15, .15): cil(.11, .13, x, .58, z, '#ffffff', TINTA, b=.025)
    occhi(.3, .3, .24, .15)
def matita(): cil(.13, 1.15, 0, .14, 0, '#ffffff', TINTA, b=.01, r=(0, 0, 90), seg=6); tor([(.13, 0), (.045, .26), (0, .34)], -.57, .14, 0, '#eec690', LEGNO, (0, 0, 90)); sf(.12, .1, .1, -.86, .14, 0, '#2a2530', OPACO); cil(.135, .12, .62, .14, 0, '#c8ccd8', METALLO, b=.02, r=(0, 0, 90)); cil(.13, .16, .75, .14, 0, '#f08a9a', OPACO, b=.05, r=(0, 0, 90)); occhi(.27, .09, .2, .12, .1)
def gomitolo():
    sf(.94, .94, .94, 0, .48, 0, '#ffffff', STOFFA + TINTA); g = R(3)
    if S.hi:
        for i in range(9): ane(.468, .03, 0, .48, 0, '#ffffff' if i % 2 else '#e6dfe6', STOFFA + TINTA, (g.uniform(0, 180), g.uniform(0, 180), 0))
    tubo([(.3, .12, .3), (.6, .04, .45), (.85, .04, .25), (1.05, .04, .4)], .035, '#ffffff', STOFFA + TINTA); occhi(.58, .42, .27, .17)
def calzino():
    blob(capsula((0, 1, -.2), (0, .36, -.2), .24, .25) + capsula((0, .3, -.18), (0, .22, .42), .25, .21), '#ffffff', STOFFA + TINTA, .055, 7, 800); cil(.265, .2, 0, 1.13, -.2, '#fff6ea', STOFFA, b=.06); sf(.4, .36, .3, 0, .22, .5, '#fff6ea', STOFFA); sf(.44, .4, .3, 0, .24, -.32, '#fff6ea', STOFFA)
    for y in (.72, .88): ane(.243, .025, 0, y, -.2, '#fff6ea', STOFFA, (90, 0, 0))
    occhi(.56, .06, .22, .12)
def libro():
    cub(1, .08, .76, 0, .05, 0, '#ffffff', OPACO + TINTA, .3); cub(.92, .2, .68, .02, .19, 0, '#fbf3dc', OPACO, .05); cub(1, .08, .76, 0, .33, 0, '#ffffff', OPACO + TINTA, .3); cil(.18, .76, -.48, .19, 0, '#ffffff', OPACO + TINTA, b=.03, r=(90, 0, 0), s=(.5, 1, 1)); cub(.56, .02, .14, .05, .375, .1, '#ffd878', METALLO, .2)
    if S.hi:
        for y in (.13, .19, .25): cub(.925, .008, .685, .021, y, 0, '#d9cba6', OPACO, 0)
    tubo([(.2, .3, .3), (.22, .25, .42), (.24, .06, .46)], .025, '#d63b46', STOFFA); occhi(.48, .26, .26, .16)
def cuscino():
    blob([(x * .36, .34, z * .34, .27) for x in (-1, 0, 1) for z in (-1, 0, 1)] + [(0, .38, 0, .4)] + [(x * .52, .32, z * .5, .11) for x in (-1, 1) for z in (-1, 1)], '#ffffff', STOFFA + TINTA, .07, 10, 900)
    for x in (-1, 1):
        for z in (-1, 1): sf(.15, .15, .15, x * .6, .32, z * .58, '#ffe08a', STOFFA)
    sf(.13, .07, .13, 0, .68, 0, '#ffe08a', STOFFA); occhi(.47, .5, .26, .17)
def vaso():
    tor([(0, 0), (.26, 0), (.29, .04), (.41, .56), (.4, .6), (.47, .62), (.48, .76), (.42, .78), (.39, .72), (0, .7)], 0, 0, 0, '#c8623a', PIETRA); g = R(5)
    for i in range(q(11, 7)):
        a = i * 2.4; h = .75 + .4 * g.random(); L = .3 + .25 * g.random(); c = ['#3f9a47', '#5bb554', '#2f7f3f'][i % 3]
        estr([(0, 0), (.1, .22 * h * 2), (.085, .4 * h * 2), (0, .52 * h * 2), (-.085, .4 * h * 2), (-.1, .22 * h * 2)], .03, math.sin(a) * .1, .7, math.cos(a) * .1, c, FOGLIA, .01, (18 + 22 * L, math.degrees(a), 0), curva=.12)
    occhi(.42, .36, .27, .16)
def sedia():
    W = '#a9683a'; cub(.94, .1, .9, 0, .78, 0, W, LEGNO, .3); blob([(x * .22, .87, z * .22, .15) for x in (-1, 0, 1) for z in (-1, 0, 1)], '#ffffff', STOFFA + TINTA, .06, 8, 500)
    for x in (-1, 1):
        tor([(.045, 0), (.07, .1), (.05, .22), (.075, .5), (.06, .72)], x * .37, 0, .35, W, LEGNO); tubo([(x * .4, 0, -.46), (x * .37, .75, -.37), (x * .39, 1.75, -.5)], .06, W, LEGNO)
    for y, h in ((1.1, .1), (1.62, .26)): cub(.8, h, .07, 0, y, -.42 - (y - 1) * .08, W, LEGNO, .3)
    for x in (-.2, 0, .2): cil(.03, .42, x, 1.32, -.44, W, LEGNO, b=.01)
    for z in (-.36, .35): cil(.032, .72, 0, .32, z, W, LEGNO, b=.01, r=(0, 0, 90))
    occhi(1.62, -.37, .27, .17)
def lampada():
    cil(.34, .1, 0, .05, 0, '#d8a640', METALLO, b=.04); tor([(.05, .1), (.045, .3), (.1, .4), (.045, .5), (.04, 1.3)], 0, 0, 0, '#d8a640', METALLO); tor([(.56, 0), (.58, .03), (.36, .66), (.34, .66), (.54, .03)], 0, 1.12, 0, '#ffffff', STOFFA + TINTA); sf(.3, .34, .3, 0, 1.3, 0, '#fff1b0', LUCE); ane(.57, .025, 0, 1.13, 0, '#ffe08a', STOFFA, (90, 0, 0)); ane(.35, .025, 0, 1.78, 0, '#ffe08a', STOFFA, (90, 0, 0)); occhi(1.44, .46, .3, .18)
def poltrona():
    C = '#ffffff'; T_ = STOFFA + TINTA; cub(1.5, .42, 1.2, 0, .42, 0, C, T_, .25); blob([(x * .5, .85 + y * .55, -.45, .27) for x in (-1, 0, 1) for y in (0, .7, 1.35)], C, T_, .08, 9, 1100)
    for x in (-1, 1): blob(capsula((x * .73, .82, -.42), (x * .73, .82, .5), .23, .23, 5) + capsula((x * .73, .45, -.42), (x * .73, .45, .48), .2, .2, 5), C, T_, .08, 7, 700); cil(.13, .03, x * .73, .84, .73, '#f0d9b8', LEGNO, b=.01, r=(90, 0, 0))
    blob([(x * .28, .74, .1 + z * .25, .24) for x in (-1, 0, 1) for z in (-1, 0, 1, 1.4)], '#fff3df', STOFFA, .08, 9, 700)
    for x in (-.6, .6):
        for z in (-.45, .45): tor([(.05, 0), (.09, .22)], x, 0, z, '#6d4023', LEGNO)
    if S.hi:
        for x in (-.4, 0, .4): sf(.08, .08, .05, x, 1.1, -.2, '#6d4023', LEGNO)
    occhi(1.5, -.22, .38, .24)
# ---- giardino
def ghianda(): sf(.74, .96, .74, 0, .46, 0, '#b8752f', LUCIDO); tor([(0, .3), (.2, .28), (.38, .14), (.41, 0), (.36, -.04), (0, -.02)], 0, .66, 0, '#6f4a2a', PIETRA); tubo([(0, .95, 0), (.03, 1.08, 0), (.1, 1.16, 0)], .045, '#6f4a2a', LEGNO); occhi(.44, .33, .24, .15)
def foglia():
    P = [(0, -.6), (.2, -.5), (.18, -.35), (.45, -.38), (.4, -.1), (.55, .05), (.32, .15), (.3, .4), (.12, .35), (0, .65), (-.12, .35), (-.3, .4), (-.32, .15), (-.55, .05), (-.4, -.1), (-.45, -.38), (-.18, -.35), (-.2, -.5)]
    estr(P, .06, 0, .12, 0, '#ffffff', FOGLIA + TINTA, .015, (-78, 0, 0), curva=.18); tubo([(0, .14, .75), (0, .12, .3), (0, .16, -.4)], .03, '#8a4a1c', FOGLIA); occhi(.32, .1, .26, .16)
def margherita():
    tubo([(0, 0, 0), (.06, .4, 0), (0, .95, 0)], .045, '#4c9a3e', FOGLIA); giro(13, lambda a, i: sf(.17, .46, .06, math.sin(a) * .36, 1.05 + math.cos(a) * .36, .0 + .02 * (i % 2), '#ffffff', FOGLIA, (8 * math.cos(a), 0, -math.degrees(a))))
    sf(.44, .44, .22, 0, 1.05, .05, '#f7b718', OPACO); estr([(0, 0), (.14, .2), (.1, .45), (0, .55), (-.12, .4), (-.12, .15)], .03, 0, .2, 0, '#4c9a3e', FOGLIA, .01, (30, 50, -60), curva=.2); estr([(0, 0), (.14, .2), (.1, .45), (0, .55), (-.12, .4), (-.12, .15)], .03, 0, .3, 0, '#5bb04a', FOGLIA, .01, (30, -40, 60), curva=.2); occhi(1.09, .15, .18, .1)
def carota():
    tor([(0, 0), (.05, .05), (.13, .3), (.2, .55), (.26, .85), (.24, .98), (.1, 1.03), (0, 1.02)], 0, 0, 0, '#f08020', FOGLIA)
    if S.hi:
        for y, a in ((.35, 20), (.55, 140), (.5, 250)): ane(.14 + y * .13, .012, 0, y, 0, '#c9610f', FOGLIA, (90, 0, a), arco=90)
    for a in range(6): tubo([(0, 1, 0), (math.sin(a) * .1, 1.25, math.cos(a) * .1), (math.sin(a) * .26, 1.45 + .06 * (a % 3), math.cos(a) * .26)], .045, '#4ea43f', FOGLIA, .02)
    occhi(.76, .19, .2, .12)
def fungo():
    tor([(0, 0), (.24, .02), (.28, .12), (.2, .35), (.18, .6), (0, .6)], 0, 0, 0, '#f4ead4', OPACO); tor([(.15, .5), (.5, .48), (.56, .54), (.55, .66), (.45, .86), (.27, 1.0), (0, 1.05)], 0, 0, 0, '#ffffff', LUCIDO + TINTA, l=3); tor([(.17, .54), (.5, .5)], 0, -.015, 0, '#e8d8b4', OPACO)
    for a, y, r in ((.5, .8, .2), (1.9, .86, .16), (3.1, .78, .19), (4.2, .88, .15), (5.4, .76, .18), (0, 1.04, .17)): R_ = .02 if y > 1 else .5 - (y - .66) * .5; sf(r, .06, r, math.sin(a) * R_, y, math.cos(a) * R_, '#fffaf0', OPACO, (math.cos(a) * 48 * (y < 1), 0, -math.sin(a) * 48 * (y < 1)))
    occhi(.33, .17, .2, .11)
def mela(): tor([(0, .06), (.16, .01), (.34, .08), (.47, .32), (.5, .54), (.43, .78), (.25, .88), (.08, .84), (0, .76)], 0, 0, 0, '#ffffff', LUCIDO + TINTA, l=3); tubo([(0, .78, 0), (.02, .95, 0), (.08, 1.07, 0)], .035, '#6a4426', LEGNO); estr([(0, 0), (.1, .1), (.11, .25), (0, .42), (-.09, .26), (-.09, .1)], .025, .03, .95, 0, '#57ab46', FOGLIA, .01, (0, 20, -70), curva=.3); occhi(.5, .41, .27, .17)
def annaffiatoio():
    C = '#3fa796'; tor([(0, 0), (.42, 0), (.44, .04), (.38, .7), (.36, .74), (.33, .7), (0, .68)], 0, 0, 0, C, METALLO)
    for y in (.12, .6): ane(.43 - y * .09, .025, 0, y, 0, '#2c7d70', METALLO, (90, 0, 0))
    tubo([(.36, .2, 0), (.65, .4, 0), (.92, .85, 0)], .075, C, METALLO, .055); tor([(.05, 0), (.17, .14), (.17, .17), (0, .19)], .9, .82, 0, '#e0b24c', METALLO, (0, 0, -35)); tubo([(-.3, .7, 0), (-.5, .95, 0), (-.78, .7, 0), (-.66, .32, 0), (-.4, .2, 0)], .045, '#2c7d70', METALLO); occhi(.46, .34, .27, .16)
def nano():
    blob([(0, .42, 0, .36), (0, .66, 0, .3)], '#ffffff', TINTA, .06, 6, 500); cil(.375, .11, 0, .4, 0, '#3a2a22', OPACO, b=.03); cub(.18, .15, .08, 0, .4, .36, '#e8bb45', METALLO, .2)
    for x in (-1, 1): sf(.28, .2, .44, x * .17, .1, .1, '#3a2a22', LUCIDO); tubo([(x * .28, .72, .02), (x * .45, .55, .12), (x * .3, .45, .32)], .1, '#ffffff', TINTA, .08); sf(.18, .17, .18, x * .27, .45, .36, '#f3b98f', OPACO)
    sf(.52, .5, .48, 0, .98, 0, '#f3b98f', OPACO); blob([(x * .13, .82 - abs(x) * .0, .16, .13) for x in (-1.4, -.7, 0, .7, 1.4)] + [(-.09, .68, .22, .12), (.09, .68, .22, .12), (0, .55, .24, .09)], '#fdf8f0', STOFFA, .045, 5, 500); sf(.15, .13, .14, 0, .97, .27, '#ee8f78', LUCIDO); tor([(.31, 0), (.32, .05), (.25, .3), (.14, .62), (.05, .88), (0, .92)], 0, 1.12, 0, '#d8322e', STOFFA, (-6, 0, 0)); ane(.3, .05, 0, 1.14, 0, '#b32622', STOFFA, (84, 0, 0)); occhi(1.08, .2, .16, .1)
def cespuglio():
    g = R(8); blob([(g.uniform(-.55, .55), .35 + g.uniform(0, .45), g.uniform(-.45, .45), g.uniform(.28, .4)) for _ in range(12)], '#3f8f3c', FOGLIA, .08, 2, 700)
    for i in range(q(70, 10)):
        a, b = g.uniform(0, 6.28), g.uniform(-.1, 1.4); sf(.2, .08, .15, math.cos(a) * math.cos(b) * .82, .5 + math.sin(b) * .52, math.sin(a) * math.cos(b) * .74, g.choice(['#57ab46', '#6cc255', '#479a3f']), FOGLIA, (g.uniform(-50, 50), g.uniform(0, 360), g.uniform(-50, 50)))
    for i in range(8): a = i * .8; sf(.13, .13, .13, math.sin(a) * .72, .4 + .3 * (i % 3) / 2, math.cos(a) * .68, '#d8322e', LUCIDO)
    occhi(.62, .74, .32, .2)
def albero(occ=True):
    g = R(2); tor([(.3, 0), (.2, .15), (.16, .5), (.14, 1), (.12, 1.5)], 0, 0, 0, '#7f5230', LEGNO)
    for a in (0, 2.1, 4.2): tubo([(math.sin(a) * .1, .12, math.cos(a) * .1), (math.sin(a) * .3, .05, math.cos(a) * .3)], .08, '#7f5230', LEGNO, .03); tubo([(0, 1.1, 0), (math.sin(a) * .35, 1.6, math.cos(a) * .35)], .07, '#7f5230', LEGNO)
    blob([(math.sin(i * 1.26) * .5, 1.8 + .25 * (i % 2), math.cos(i * 1.26) * .5, .48) for i in range(5)] + [(0, 2.5, 0, .5), (.2, 2.2, 0, .5)], '#4a9a3f', FOGLIA, .13, 2, 700)
    for i in range(q(110, 14)):
        a, b = g.uniform(0, 6.28), g.uniform(-.7, 1.5); k = math.cos(b); sf(.32, .14, .24, math.cos(a) * k * .95, 2.05 + math.sin(b) * .88, math.sin(a) * k * .95, g.choice(['#57ab46', '#6cc255', '#3f8f3c', '#7fce60']), FOGLIA, (g.uniform(-50, 50), g.uniform(0, 360), g.uniform(-50, 50)))
    for i in range(7): a = i * .9; sf(.19, .18, .19, math.sin(a) * .92, 1.65 + .35 * (i % 3), math.cos(a) * .92, '#d8322e', LUCIDO)
    if occ: occhi(1, .15, .27, .15)
# ---- piazza
def tappo(): tor([(0, .2), (.38, .2), (.45, .14), (.5, 0)], 0, .04, 0, '#ffffff', METALLO + TINTA); giro(q(18, 8), lambda a, i: sf(.12, .16, .12, math.cos(a) * .47, .1, math.sin(a) * .47, '#ffffff', METALLO + TINTA)); occhi(.34, .16, .26, .16)
def lattina():
    tor([(0, .03), (.2, 0), (.24, .02), (.31, .1), (.31, .88), (.26, .97), (.265, 1), (.24, 1), (.23, .97), (0, .97)], 0, 0, 0, '#d3d7e0', METALLO); tor([(.312, .12), (.313, .86)], 0, 0, 0, '#ffffff', METALLO + TINTA); tor([(.316, .2), (.316, .32)], 0, 0, 0, '#ffffff', OPACO); cub(.1, .015, .18, 0, .99, .03, '#aeb4c4', METALLO, .1); occhi(.64, .26, .24, .14)
def bottiglia(): tor([(0, .02), (.24, 0), (.27, .05), (.27, .6), (.22, .75), (.1, .92), (.09, 1.15), (.11, 1.16), (.11, 1.22), (0, 1.22)], 0, 0, 0, '#ffffff', LUCIDO + TINTA); tor([(.275, .16), (.275, .5)], 0, 0, 0, '#fbf1d8', OPACO); cil(.1, .1, 0, 1.25, 0, '#c99a5a', LEGNO, b=.03); occhi(.62, .23, .22, .13)
def giornale():
    for i in range(3): cub(1.02 - .02 * i, .05, .74, .01 * i, .05 + .06 * i, 0, '#f3eee0', OPACO, .4)
    cil(.09, .74, -.5, .11, 0, '#e8e2d0', OPACO, b=.01, r=(90, 0, 0)); cub(.8, .01, .12, 0, .202, -.24, '#2b2a33', OPACO, 0); cub(.36, .01, .3, -.2, .202, .06, '#9aa3b5', OPACO, 0)
    for i in range(4): cub(.36, .01, .03, .22, .202, -.06 + i * .08, '#8b8a92', OPACO, 0)
    occhi(.32, .3, .25, .15)
def gelato():
    tor([(0, 0), (.04, .02), (.3, .84), (.33, .86), (.33, .93), (.28, .93)], 0, 0, 0, '#d99c4f', OPACO)
    if S.hi:
        for i in range(4): ane(.075 + i * .065, .012, 0, .2 + i * .18, 0, '#b87a32', OPACO, (90 + 14, 0, i * 40)); ane(.075 + i * .065, .012, 0, .2 + i * .18, 0, '#b87a32', OPACO, (90 - 14, 0, i * 40))
    sasso(.74, .66, .74, 0, 1.06, 0, '#ffffff', LUCIDO + TINTA, 4, .09, 3); giro(8, lambda a, i: sf(.2, .15, .2, math.sin(a) * .29, .86, math.cos(a) * .29, '#ffffff', LUCIDO + TINTA)); sasso(.58, .52, .58, 0, 1.48, 0, '#fff4d6', LUCIDO, 6, .09, 3); sf(.17, .17, .17, .02, 1.8, 0, '#d8263a', LUCIDO); tubo([(.02, 1.86, 0), (.06, 2, .02), (.14, 2.08, 0)], .012, '#5a7a32', FOGLIA); cil(.045, .7, .2, 1.7, -.1, '#c98a45', OPACO, b=.01, r=(-14, 0, -20)); occhi(1.14, .33, .24, .15)
def piccione():
    blob([(0, .56, .05, .32), (0, .6, -.25, .24), (0, .75, .25, .22), (0, .95, .32, .2), (0, 1.04, .34, .2)], '#7f879f', STOFFA, .05, 6, 900); ane(.2, .07, 0, .82, .29, '#4fa58a', LUCIDO, (72, 0, 0)); tor([(.075, 0), (.05, .12), (0, .22)], 0, 1.0, .5, '#e9a33a', LUCIDO, (95, 0, 0)); sf(.12, .08, .08, 0, 1.06, .53, '#f6f1ea', OPACO)
    for x in (-1, 1): sf(.13, .42, .78, x * .31, .62, -.12, '#656c85', STOFFA, (12, x * 6, 0)); sf(.06, .1, .6, x * .37, .55, -.2, '#3d4256', STOFFA, (12, x * 6, 0)); tubo([(x * .13, .32, 0), (x * .13, .05, .02)], .03, '#e0705a', OPACO); [tubo([(x * .13, .04, .02), (x * .13 + k * .1, .03, .18)], .025, '#e0705a', OPACO) for k in (-1, 0, 1)]
    cub(.34, .06, .55, 0, .58, -.68, '#565d75', STOFFA, .3, (14, 0, 0), topz=1); occhi(1.1, .46, .18, .12, iride='#e08a2a')
def cono(): cub(.95, .1, .95, 0, .05, 0, '#e8641c', PLASTICA, .3); tor([(.36, .1), (.33, .13), (.1, 1.28), (.08, 1.3), (0, 1.29)], 0, 0, 0, '#f0721f', PLASTICA); tor([(.281, .42), (.215, .72)], 0, 0, 0, '#ffffff', LUCIDO); tor([(.183, .88), (.155, 1.01)], 0, 0, 0, '#ffffff', LUCIDO); occhi(.8, .19, .22, .13)
def bidone():
    tor([(0, 0), (.34, 0), (.36, .04), (.44, 1.08), (.42, 1.1)], 0, 0, 0, '#ffffff', METALLO + TINTA); tor([(.49, 0), (.5, .06), (.42, .14), (.2, .24), (0, .26)], 0, 1.08, 0, '#ffffff', METALLO + TINTA); tubo([(-.13, 1.32, 0), (-.1, 1.46, 0), (.1, 1.46, 0), (.13, 1.32, 0)], .03, '#5c6272', METALLO); giro(q(14, 0), lambda a, i: cil(.02, .96, math.cos(a) * .403, .56, math.sin(a) * .403, '#ffffff', METALLO + TINTA, b=.005, r=(-4.4 * math.sin(a) * -1, 0, -4.4 * math.cos(a))))
    for y in (.1, .98): ane(.362 + y * .078, .025, 0, y, 0, '#5c6272', METALLO, (90, 0, 0))
    occhi(.78, .41, .28, .17)
def panchina():
    for z in (-.12, .06, .24): cub(1.95, .07, .15, 0, .55, z, '#a9683a', LEGNO, .2)
    for y in (.82, 1.0, 1.18): cub(1.95, .14, .06, 0, y, -.27 - (y - .8) * .2, '#a9683a', LEGNO, .25)
    for x in (-.78, .78): tubo([(x, 0, .3), (x, .3, .24), (x, .5, .3)], .045, '#2f3a38', METALLO); tubo([(x, 0, -.35), (x, .45, -.2), (x, 1.28, -.38)], .045, '#2f3a38', METALLO); tubo([(x, .5, .3), (x, .8, .3), (x, .82, -.2)], .035, '#2f3a38', METALLO); tubo([(x, .5, -.2), (x, .5, .3)], .04, '#2f3a38', METALLO)
    occhi(1.12, -.28, .28, .18)
def motorino():
    T_ = LUCIDO + TINTA; ruota(0, .26, .74, .26, .14); ruota(0, .26, -.62, .26, .14); blob([(0, .62, -.62, .25), (0, .58, -.35, .25), (0, .5, -.8, .16), (0, .72, -.75, .16)], '#ffffff', T_, .06, 7, 700); cub(.4, .07, .62, 0, .34, .12, '#ffffff', T_, .3); estr([(-.2, 0), (.2, 0), (.27, .5), (.15, .78), (-.15, .78), (-.27, .5)], .07, 0, .33, .46, '#ffffff', T_, .02, (-14, 0, 0), curva=.6)
    blob([(0, .5, .74, .15), (0, .47, .88, .1), (0, .48, .58, .12)], '#ffffff', T_, .05, 5, 300); tubo([(0, .3, .74), (0, 1.12, .44)], .045, '#9aa0b0', METALLO); tubo([(-.36, 1.16, .32), (-.15, 1.2, .42), (.15, 1.2, .42), (.36, 1.16, .32)], .03, '#9aa0b0', METALLO)
    for x in (-1, 1): cil(.045, .15, x * .38, 1.15, .3, '#2b2a33', OPACO, b=.02, r=(0, 30 * x, 90)); tubo([(x * .24, 1.2, .42), (x * .3, 1.42, .4)], .014, '#9aa0b0', METALLO); sf(.16, .13, .04, x * .31, 1.45, .4, '#c9d3de', METALLO)
    blob([(0, .88, -.35, .14), (0, .89, -.55, .16), (0, .88, -.75, .13)], '#7a4a2c', OPACO, .05, 5, 300); sf(.24, .24, .18, 0, 1.17, .49, '#fff4c4', LUCE); ane(.12, .02, 0, 1.17, .54, '#9aa0b0', METALLO); occhi(.86, .5, .22, .12)
def auto(c='#ffffff', T_=LUCIDO + TINTA, occ=True):
    blob([(x * .36, .52, z * .32, .27) for x in (-1, 0, 1) for z in range(-3, 4)] + [(x * .3, .82, -.12 + z * .28, .3) for x in (-1, 0, 1) for z in (-1.4, 0, 1)], c, T_, .085, 7, 1500)
    cub(.86, .34, .05, 0, .93, .5, '#26364a', LUCIDO, .3, (-38, 0, 0), top=.86); cub(.82, .3, .05, 0, .93, -.8, '#26364a', LUCIDO, .3, (30, 0, 0), top=.86)
    for x in (-1, 1): cub(.04, .26, .42, x * .53, .94, .1, '#26364a', LUCIDO, .3, (0, 0, x * 8), topz=.8); cub(.04, .26, .36, x * .53, .94, -.38, '#26364a', LUCIDO, .3, (0, 0, x * 8), topz=.8); sf(.08, .1, .12, x * .66, .84, .42, c, T_); cub(.02, .03, .1, x * .645, .66, -.1, '#cfd4de', METALLO, .2)
    for z in (1.22, -1.24): cub(1.0, .1, .1, 0, .36, z, '#cfd4de', METALLO, .4)
    ruote(.54, .72, -.72, .25, .2); cub(.32, .1, .02, 0, .36, 1.28, '#ffffff', OPACO, .1)
    for x in (-.45, .45): sf(.14, .1, .05, x, .6, -1.22, '#d8322e', LUCE)
    if occ: occhi(.62, 1.14, .32, .34)
# ---- spiaggia
def conchiglia():
    n = 9
    for i in range(n): a = (i - 4) * 17; L = 1.0 - abs(i - 4) * .035; sf(.19, L, .24, math.sin(math.radians(a)) * L * .45, .1 + math.cos(math.radians(a)) * L * .45, 0, '#ffffff' if i % 2 else '#f7e3dc', LUCIDO + TINTA, (-8, 0, -a))
    cub(.36, .14, .2, 0, .08, 0, '#ffffff', LUCIDO + TINTA, .4); occhi(.52, .14, .22, .14)
def stellamarina():
    P = [(math.sin(i * math.pi / 5) * (.62 if i % 2 == 0 else .25), math.cos(i * math.pi / 5) * (.62 if i % 2 == 0 else .25)) for i in range(10)]; blob([p for i in range(5) for p in capsula((0, .14, 0), (math.sin(i * 1.2566) * .56, .08, -math.cos(i * 1.2566) * .56), .17, .08, 5)], '#ffffff', PIETRA + TINTA, .05, 4, 600)
    if S.hi:
        for i in range(5):
            for k in (.2, .34, .48): sf(.06, .05, .06, math.sin(i * 1.2566) * k, .25 - k * .23, -math.cos(i * 1.2566) * k, '#ffe6cf', OPACO)
    occhi(.32, .1, .24, .14)
def papera():
    blob([(0, .3, -.1, .36), (0, .28, .2, .34), (0, .42, -.45, .17), (0, .52, -.55, .08), (0, .6, .22, .2)], '#ffd12e', LUCIDO, .06, 6, 800); sf(.62, .6, .6, 0, .92, .24, '#ffd12e', LUCIDO); sf(.34, .09, .32, 0, .84, .55, '#f08020', LUCIDO); sf(.28, .08, .26, 0, .78, .53, '#d96a14', LUCIDO)
    for x in (-1, 1): sf(.14, .32, .54, x * .36, .42, -.06, '#f7bd16', LUCIDO, (14, x * 8, 0))
    sf(.12, .16, .1, 0, 1.24, .18, '#ffd12e', LUCIDO, (-30, 0, 0)); occhi(1.02, .46, .19, .13)
def pallone():
    for i in range(6):
        a0, a1 = i * math.pi / 3, (i + 1) * math.pi / 3; n = q(12, 5); m = q(5, 2); bm = bmesh.new(); G_ = [[bm.verts.new((.5 * math.sin(math.pi * j / n) * math.cos(a0 + (a1 - a0) * k / m), .5 - .5 * math.cos(math.pi * j / n), .5 * math.sin(math.pi * j / n) * math.sin(a0 + (a1 - a0) * k / m))) for k in range(m + 1)] for j in range(n + 1)]
        for j in range(n):
            for k in range(m): bm.faces.new((G_[j][k], G_[j+1][k], G_[j+1][k+1], G_[j][k+1]))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        c = bm.faces[0] if hasattr(bm.faces, 'ensure_lookup_table') and not bm.faces.ensure_lookup_table() else None
        if c and c.normal.dot(c.calc_center_median() - Vector((0, .5, 0))) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        _agg_(bm, ['#e23d36', '#ffffff', '#ffc928', '#ffffff', '#2f86d8', '#ffffff'][i])
    cil(.07, .03, 0, 1.0, 0, '#ffffff', PLASTICA, b=.01); occhi(.6, .43, .27, .17)
def _agg_(bm, c):
    import forme; forme._agg(bm, Matrix(), c, LUCIDO)
def granchio():
    C = '#e2492f'; blob([(x * .22, .38, 0, .26) for x in (-1.2, -.5, 0, .5, 1.2)] + [(0, .42, -.12, .28)], C, LUCIDO, .06, 7, 600)
    for x in (-1, 1):
        for k in range(3): tubo([(x * .4, .34, -.18 + k * .16), (x * .68, .42, -.24 + k * .2), (x * .82, .03, -.28 + k * .24)], .05, C, LUCIDO, .025)
        tubo([(x * .38, .4, .16), (x * .62, .42, .36), (x * .6, .56, .48)], .07, C, LUCIDO); blob([(x * .6, .66, .5, .15), (x * .6, .74, .5, .15)], C, LUCIDO, .05, 4, 260); tor([(.09, 0), (.07, .16), (0, .3)], x * .53, .78, .5, C, LUCIDO, (0, 0, x * 8)); tor([(.06, 0), (.05, .13), (0, .24)], x * .7, .78, .5, C, LUCIDO, (0, 0, -x * 18)); cil(.045, .24, x * .17, .68, .18, C, LUCIDO, b=.01)
    occhi(.85, .2, .24, .17)
def secchiello():
    tor([(0, .02), (.3, 0), (.32, .03), (.42, .8), (.45, .82), (.45, .87), (.4, .87)], 0, 0, 0, '#ffffff', PLASTICA + TINTA); sasso(.8, .3, .8, 0, .83, 0, '#e6c78a', PIETRA, 3, .15, 4); tubo([(-.43, .82, 0), (-.36, 1.2, .06), (0, 1.36, .1), (.36, 1.2, .06), (.43, .82, 0)], .03, '#ffffff', PLASTICA); cil(.035, .6, .16, 1.12, -.12, '#e23d36', PLASTICA, b=.01, r=(0, 0, -16)); ane(.07, .03, .25, 1.45, -.12, '#e23d36', PLASTICA); occhi(.5, .36, .27, .16)
def sdraio():
    for x in (-.42, .42): tubo([(x, .05, .82), (x, 1.25, -.72)], .04, '#b47a42', LEGNO); tubo([(x * .92, .05, -.62), (x * .92, .62, .32)], .04, '#b47a42', LEGNO)
    for y, z in ((.05, .82), (1.25, -.72), (.05, -.62), (.62, .32)): cil(.035, .9, 0, y, z, '#b47a42', LEGNO, b=.01, r=(0, 0, 90))
    for i in range(5): P = [(0, 1.2, -.68), (0, .72, -.28), (0, .44, .1), (0, .4, .42), (0, .62, .34)][:4] + [(0, .3, .56)]; x = (i - 2) * .152; [cub(.15, .03, (Vector(b) - Vector(a)).length * 1.08, x, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, '#ffffff' if i % 2 else '#fff7e8', STOFFA + (TINTA if i % 2 == 0 else 0), .2, (math.degrees(math.atan2(a[1] - b[1], b[2] - a[2])), 0, 0)) for a, b in zip(P, P[1:])]
    occhi(1.0, -.42, .28, .17)
def ombrellone():
    cil(.05, 2.3, 0, 1.15, 0, '#f4ead4', LEGNO, b=.01); n = 8
    for i in range(n):
        bm = bmesh.new(); m = 3; a0, a1 = i / n * math.tau, (i + 1) / n * math.tau; pr = [(0, 2.62), (.4, 2.52), (.78, 2.3), (1.06, 1.98)]; G_ = [[bm.verts.new((r * math.cos(a0 + (a1 - a0) * k / m) * (1 - .05 * math.sin(k / m * math.pi)), h + (.06 * math.sin(k / m * math.pi) if r > 1 else 0), r * math.sin(a0 + (a1 - a0) * k / m) * (1 - .05 * math.sin(k / m * math.pi)))) for k in range(m + 1)] for r, h in pr]
        for A, B in zip(G_, G_[1:]):
            for k in range(m): bm.faces.new((A[k], A[k+1], B[k+1], B[k]))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); g2 = bmesh.ops.duplicate(bm, geom=bm.faces[:] + bm.verts[:] + bm.edges[:]); f2 = [f for f in g2['geom'] if isinstance(f, bmesh.types.BMFace)]; bmesh.ops.reverse_faces(bm, faces=f2); bmesh.ops.translate(bm, verts=[v for v in g2['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, -.03, 0))
        import forme; forme._agg(bm, Matrix(), '#ffffff', STOFFA + (TINTA if i % 2 else 0))
    sf(.14, .18, .14, 0, 2.68, 0, '#ffd12e', LUCIDO); sasso(.9, .34, .9, 0, .03, 0, '#e6c78a', PIETRA, 5, .2, 3); occhi(2.12, .98, .28, .18)
def pedalo():
    for x in (-.5, .5): blob(capsula((x, .24, -.95), (x, .24, .8), .23, .22, 7) + [(x, .34, 1.05, .14)], '#ffffff', LUCIDO + TINTA, .08, 6, 700)
    cub(1.2, .1, 1.5, 0, .47, 0, '#fdfaf4', PLASTICA, .3)
    for x in (-.3, .3): blob([(x + a * .1, .66, -.3 + b * .1, .12) for a in (-1, 1) for b in (-1, 1)] + [(x + a * .1, .8 + b * .2, -.5 - b * .06, .11) for a in (-1, 1) for b in (0, 1)], '#e2492f', PLASTICA, .05, 6, 350); cil(.03, .34, x, .72, .35, '#8d92a3', METALLO, b=.01, r=(0, 0, 90))
    tubo([(.0, .5, .3), (0, .9, .42)], .03, '#8d92a3', METALLO); ane(.16, .03, 0, .92, .42, '#2b2a33', PLASTICA, (-30, 0, 0)); blob([(x * .22, .62, -.95, .24) for x in (-1, 0, 1)] + [(x * .2, .74, -.98, .2) for x in (-1, 0, 1)], '#fdfaf4', PLASTICA, .07, 6, 400); occhi(.78, .72, .3, .2)
def cabina():
    n = 8
    for i in range(n):
        x = (i - 3.5) * .16
        for z in (-.6, .6): cub(.155, 1.85, .06, x, .98, z, '#ffffff', LEGNO + (TINTA if i % 2 else 0), .1)
        for s in (-.61, .61): cub(.06, 1.85, .145, s, .98, x * .94, '#ffffff', LEGNO + (TINTA if i % 2 else 0), .1)
    for s in (-1, 1): cub(.86, .07, 1.5, s * .37, 2.17, 0, '#c4522f', LEGNO, .3, (0, 0, -s * 34))
    estr([(-.6, 0), (.6, 0), (0, .42)], .06, 0, 1.9, .59, '#ffffff', LEGNO); estr([(-.6, 0), (.6, 0), (0, .42)], .06, 0, 1.9, -.59, '#ffffff', LEGNO); cub(.56, 1.2, .05, 0, .66, .64, '#fdfaf4', LEGNO, .2); sf(.08, .08, .08, .2, .66, .69, '#e0b24c', METALLO); cub(1.4, .08, 1.4, 0, .04, 0, '#b47a42', LEGNO, .2); occhi(1.58, .64, .34, .22)
# ---- città
def idrante(): tor([(.3, 0), (.32, .02), (.32, .1), (.22, .13), (.21, .7), (.28, .72), (.28, .8), (.22, .84), (.16, .96), (.07, 1.02), (.07, 1.1), (0, 1.1)], 0, 0, 0, '#ffffff', LUCIDO + TINTA); [cil(.1, .16, x * .27, .55, 0, '#d8dbe4', METALLO, b=.03, r=(0, 0, 90), seg=6) for x in (-1, 1)]; cil(.12, .1, 0, .42, .24, '#d8dbe4', METALLO, b=.03, r=(90, 0, 0)); occhi(.66, .22, .22, .13)
def semaforo():
    tor([(.28, 0), (.28, .08), (.1, .16), (.07, .24), (.06, 1.3)], 0, 0, 0, '#4a5064', METALLO); cub(.5, 1.2, .36, 0, 1.78, 0, '#2c2f3d', PLASTICA, .2)
    for y, c in ((2.14, '#ff4436'), (1.78, '#ffc21a'), (1.42, '#3fd65c')): sf(.28, .28, .1, 0, y, .18, c, LUCE); ane(.165, .025, 0, y, .19, '#1c1e28', PLASTICA); ane(.17, .03, 0, y + .02, .25, '#1c1e28', PLASTICA, (0, 0, 0), arco=180)
    occhi(2.5, .08, .28, .16)
def taxi():
    auto('#f7b718', LUCIDO, False); cub(.42, .16, .2, 0, 1.2, -.15, '#ffffff', LUCE, .2)
    for x in (-1, 1): [cub(.02, .06, .1, x * .635, .56 + (i % 2) * .06, -.5 + i * .1, '#2b2a33', OPACO, 0) for i in range(11)]
    occhi(.62, 1.14, .32, .34)
def camion():
    cub(1.1, 1.3, 1.9, 0, 1.02, -.5, '#ffffff', PLASTICA + TINTA, .06); cub(1.0, .9, .72, 0, .8, .95, '#f4f4f8', LUCIDO, .2, topz=.8); cub(.86, .36, .05, 0, 1.02, 1.29, '#26364a', LUCIDO, .3, (-9, 0, 0)); cub(.9, .12, 2.9, 0, .32, -.1, '#3a3f50', METALLO, .2); ruote(.48, .95, -.95, .25, .2); [ruota(x, .25, -.45, .25, .2) for x in (-.48, .48)]; cub(1.0, .14, .1, 0, .36, 1.34, '#cfd4de', METALLO, .4); [cub(.03, 1.12, .03, x * .555, 1.02, -1.3 + i * .32, '#dfe2ea', PLASTICA, 0) for x in (-1, 1) for i in range(6)]; occhi(.66, 1.3, .3, .27)
def autobus():
    cub(1, 1.02, 2.7, 0, .78, 0, '#ffffff', LUCIDO + TINTA, .16); cub(1.02, .1, 2.66, 0, .56, 0, '#ffffff', LUCIDO, .1); cub(.84, .46, .05, 0, .98, 1.335, '#26364a', LUCIDO, .2); cub(.6, .13, .05, 0, 1.24, 1.33, '#ffe27a', LUCE, .2)
    for x in (-1, 1): [cub(.03, .36, .42, x * .495, .98, -1.02 + i * .5, '#26364a', LUCIDO, .25) for i in range(5)]
    ruote(.44, .85, -.85, .24, .18); cub(.94, .1, .08, 0, .34, 1.36, '#cfd4de', METALLO, .4); cub(.5, .1, .8, 0, 1.33, -.3, '#dfe2ea', PLASTICA, .3); occhi(.62, 1.34, .3, .26)
def fin(x, y, z, w=.26, h=.32, r=0, luce=False): cub(w + .07, h + .07, .03, x, y, z, '#fbf3e2', OPACO, .1, (0, r, 0)); cub(w, h, .05, x + (.01 if r else 0), y, z, '#ffe9a0' if luce else '#3d5a78', LUCE if luce else LUCIDO, .1, (0, r, 0))
def tetto(w, d, h, y, c='#b9492c', z=0, x=0):
    L = math.hypot(w / 2, h); a = math.degrees(math.atan2(h, w / 2))
    for s in (-1, 1):
        cub(L, .07, d, x + s * w / 4, y + h / 2, z, c, PIETRA, .3, (0, 0, -s * a)); n = q(int(d / .16), 0)
        for i in range(n): cil(.045, L, x + s * w / 4 + s * .02, y + h / 2 + .045, z - d / 2 + (i + .5) * d / n, c, PIETRA, b=.01, r=(0, 0, 90 - s * a), seg=6)
    for zz in (-1, 1): estr([(-w * .45, 0), (w * .45, 0), (0, h * .9)], .05, x, y, z + zz * d * .43, '#f4e3bf', OPACO, 0)
def casetta(): cub(1.3, 1, 1.2, 0, .5, 0, '#ffffff', OPACO + TINTA, .03); tetto(1.65, 1.45, .62, 1); cub(.2, .5, .2, .4, 1.5, -.2, '#a5583c', PIETRA, .1); cub(.32, .56, .06, 0, .3, .61, '#7a4526', LEGNO, .15); sf(.05, .05, .05, .1, .3, .66, '#e0b24c', METALLO); fin(-.42, .62, .61); fin(.42, .62, .61); [fin(x, .55, 0, .26, .32, 90) for x in (-.65, .65)]; [cub(.34, .1, .1, x, .4, .66, '#4c9a3e', FOGLIA, .4) for x in (-.42, .42)]; occhi(1.28, .62, .28, .17)
def treno():
    for i, z in enumerate((-1.2, 0, 1.2)):
        cub(.9, .84, 1.12, 0, .68, z, '#f6f6fa', LUCIDO, .14); cub(.92, .2, 1.1, 0, .44, z, '#ffffff', LUCIDO + TINTA, .1); [cub(.03, .26, .24, x * .445, .84, z - .33 + k * .33, '#26364a', LUCIDO, .25) for x in (-1, 1) for k in range(3)]; [ruota(x, .16, z + k * .32, .16, .1) for x in (-.36, .36) for k in (-1, 1)]; cub(.4, .08, .6, 0, 1.12, z, '#b9bdcb', METALLO, .3)
    blob([(x * .24, .5 + y * .28, 1.82, .23) for x in (-1, 0, 1) for y in (0, 1)] + [(x * .2, .46, 2.0, .18) for x in (-1, 0, 1)], '#ffffff', LUCIDO + TINTA, .08, 7, 500); cub(.62, .26, .05, 0, .92, 1.99, '#26364a', LUCIDO, .3, (-30, 0, 0)); tubo([(0, 1.14, -.2), (.0, 1.4, 0), (0, 1.45, .3)], .025, '#4a5064', METALLO); occhi(.62, 2.1, .26, .2)
def chiesa():
    W = '#f3e6c8'; cub(1.1, 1.2, 1.75, 0, .6, 0, W, PIETRA, .02); tetto(1.4, 2, .55, 1.2); cub(.58, 2.1, .58, -.86, 1.05, .5, W, PIETRA, .03)
    for y in (1.35, 2.08): cub(.68, .07, .68, -.86, y, .5, '#e2cf9f', PIETRA, .3)
    tor([(.44, 0), (.02, .72), (0, .72)], -.86, 2.1, .5, '#b9492c', PIETRA, seg=4, r=(0, 45, 0)); cub(.05, .4, .05, -.86, 2.95, .5, '#e0b24c', METALLO, .1); cub(.22, .05, .05, -.86, 3.0, .5, '#e0b24c', METALLO, .1)
    for r_ in (0, 90, 180, 270): a = math.radians(r_); cub(.24, .4, .04, -.86 + math.sin(a) * .285, 1.72, .5 + math.cos(a) * .285, '#4a3a32', OPACO, .1, (0, r_, 0))
    cil(.2, .06, 0, 1.2, .88, '#7a5bd0', LUCE, b=.02, r=(90, 0, 0)); ane(.22, .035, 0, 1.2, .9, '#e2cf9f', PIETRA); estr([(-.17, 0), (.17, 0), (.17, .4), (.1, .52), (0, .57), (-.1, .52), (-.17, .4)], .06, 0, .02, .89, '#7a4526', LEGNO); occhi(.78, .9, .27, .34)
def palazzo():
    cub(1.5, 2.6, 1.3, 0, 1.3, 0, '#ffffff', OPACO + TINTA, .02); cub(1.64, .12, 1.44, 0, 2.64, 0, '#f4e3bf', PIETRA, .3); cub(1.54, .08, 1.34, 0, .5, 0, '#f4e3bf', PIETRA, .2)
    for j in range(4):
        for i in range(3):
            x, y = (i - 1) * .46, .82 + j * .47
            if j < 3: fin(x, y, .655, luce=(i + j) % 4 == 0)
            fin(x, y, -.655, luce=(i * 2 + j) % 5 == 0)
        for z in (-.36, .1, .42): [fin(x, .82 + j * .47, z, .22, .3, 90, (j + int(z * 9)) % 4 == 0) for x in (-.755, .755)]
    for y in (.62, 1.09, 1.56): cub(1.3, .04, .18, 0, y, .74, '#d9cba6', PIETRA, .2); [cil(.012, .17, -.6 + i * .15, y + .1, .81, '#3a3f50', METALLO, b=.002, seg=4) for i in range(q(9, 0))]; cub(1.3, .025, .025, 0, y + .19, .81, '#3a3f50', METALLO, 0)
    cub(.36, .42, .05, 0, .23, .66, '#7a4526', LEGNO, .15); cub(.4, .3, .4, -.35, 2.84, -.2, '#c9b896', PIETRA, .1); tubo([(.4, 2.7, 0), (.4, 3.3, 0)], .02, '#4a5064', METALLO); [cil(.012, .4, .4, 3.0 + i * .12, 0, '#4a5064', METALLO, b=.002, r=(0, 0, 90)) for i in range(3)]; occhi(2.3, .68, .38, .27)
def grattacielo(occ=True):
    cub(1.5, 3.2, 1.5, 0, 1.6, 0, '#ffffff', LUCIDO + TINTA, .03); cub(1.12, 1.4, 1.12, 0, 3.9, 0, '#ffffff', LUCIDO + TINTA, .04); cub(.72, .8, .72, 0, 5, 0, '#ffffff', LUCIDO + TINTA, .06); [cub(w, .08, w, 0, y, 0, '#e8edf5', METALLO, .2) for w, y in ((1.6, 3.22), (1.2, 4.62), (.8, 5.42), (1.6, .3))]; tor([(.1, 0), (.03, .5), (.01, 1.2), (0, 1.2)], 0, 5.45, 0, '#cfd4de', METALLO); sf(.09, .09, .09, 0, 6.68, 0, '#ff4436', LUCE); g = R(6)
    for r_ in (0, 90, 180, 270):
        a = math.radians(r_); sn, cs = math.sin(a), math.cos(a)
        for j in range(9):
            if r_ == 0 and j in (6, 7) and occ: continue
            for i in range(4): x, y = (i - 1.5) * .34, .55 + j * .3; cub(.24, .19, .03, x * cs + .755 * sn, y, -x * sn + .755 * cs, '#ffe9a0' if g.random() < .4 else '#27435f', LUCE if g.random() < .4 else LUCIDO, 0, (0, r_, 0))
        for j in range(4):
            for i in range(3): x, y = (i - 1) * .33, 3.45 + j * .3; cub(.23, .19, .03, x * cs + .565 * sn, y, -x * sn + .565 * cs, '#27435f', LUCIDO, 0, (0, r_, 0))
    cub(.5, .4, .1, 0, .2, .76, '#26364a', LUCIDO, .1)
    if occ: occhi(2.52, .78, .5, .34)
# ---- stivale
def cannolo():
    tor([(.27, -.5), (.3, -.48), (.25, -.2), (.24, .2), (.3, .48), (.27, .5), (.2, .4), (.2, -.4), (.27, -.5)], 0, .28, 0, '#c98436', OPACO, (0, 0, 90)); [sasso(.5, .5, .46, x, .29, 0, '#fff6e4', LUCIDO, i, .12, 4) for i, x in enumerate((-.45, .45))]; g = R(3); [sf(.07, .07, .07, s * (.62 + g.random() * .05), .29 + g.uniform(-.15, .15), g.uniform(-.15, .15), g.choice(['#6fae4a', '#d8263a', '#5a3420']), OPACO) for s in (-1, 1) for _ in range(q(7, 0))]; occhi(.42, .22, .25, .15)
def pizza():
    tor([(0, 0), (.6, 0), (.68, .05), (.68, .13), (.6, .18), (.54, .12), (0, .11)], 0, .02, 0, '#dca052', OPACO); cil(.56, .05, 0, .14, 0, '#d4401f', LUCIDO, b=.02); g = R(4)
    for i in range(7): a = i * 2.4; k = .12 + .055 * i; sasso(.26, .07, .22, math.sin(a) * k, .18, math.cos(a) * k, '#fff8e6', LUCIDO, i, .2, 3)
    for i in range(5): a = i * 1.3 + .5; estr([(0, -.1), (.06, 0), (0, .11), (-.06, 0)], .02, math.sin(a) * .32, .21, math.cos(a) * .32, '#3f9a3c', FOGLIA, .005, (-85, a * 60, 0), curva=1)
    occhi(.4, .1, .3, .18)
def anfora(): tor([(0, 0), (.13, 0), (.15, .04), (.1, .1), (.3, .4), (.38, .7), (.3, .95), (.13, 1.1), (.11, 1.25), (.18, 1.32), (.18, 1.36), (.12, 1.36), (.08, 1.2), (0, 1.1)], 0, 0, 0, '#c8713e', PIETRA); [tubo([(x * .12, 1.24, 0), (x * .36, 1.22, 0), (x * .33, .88, 0)], .035, '#b05d2e', PIETRA) for x in (-1, 1)]; [ane(r, .018, 0, y, 0, '#3a2620', PIETRA, (90, 0, 0)) for r, y in ((.32, .46), (.355, .54), (.31, .92))]; occhi(.73, .33, .23, .14)
def gondola():
    n = 9; bm = bmesh.new(); A = []
    for i in range(n):
        t = i / (n - 1) * 2 - 1; w = .3 * (1 - abs(t) ** 2.4) + .015; y = .5 * abs(t) ** 3; A.append([bm.verts.new((x * w, yy, t * 1.35)) for x, yy in ((-1, .42 + y), (-.7, .14 + y * .8), (0, .04 + y * .7), (.7, .14 + y * .8), (1, .42 + y), (.8, .4 + y), (0, .3 + y * .8), (-.8, .4 + y))])
    for a, b in zip(A, A[1:]):
        for k in range(8): bm.faces.new((a[k], a[(k+1) % 8], b[(k+1) % 8], b[k]))
    bm.faces.new(A[0][::-1]); bm.faces.new(A[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); import forme; forme._agg(bm, Matrix(), '#23212b', LUCIDO)
    estr([(0, 0), (.1, .02), (.13, .2), (.05, .28), (.2, .3), (.2, .36), (.05, .37), (.18, .42), (.16, .48), (.04, .46), (.02, .6), (-.08, .55), (-.05, .2)], .04, 0, .85, 1.33, '#cfd4de', METALLO, .008, (0, -90, 0)); blob([(x * .12, .48, -.25 + z * .1, .12) for x in (-1, 1) for z in (-1, 0, 1)] + [(x * .12, .6, -.42, .1) for x in (-1, 1)], '#b3202c', STOFFA, .05, 6, 300); tubo([(.3, .5, -.7), (.62, .06, -1.5)], .025, '#a9683a', LEGNO); [cub(.5, .05, .1, 0, .43, z, '#a9683a', LEGNO, .2) for z in (.4, -.75)]; ane(.15, .03, 0, .44, .75, '#e0b24c', METALLO, (90, 0, 0)); occhi(.66, .5, .27, .17)
def trullo():
    cil(.66, .78, 0, .39, 0, '#fdf8ec', OPACO, b=.04); n = q(7, 3)
    for i in range(n): k = 1 - i / n; h = 1.15 / n; cil(.76 * k + .06, h * 1.1, 0, .8 + h * (i + .5), 0, ['#8d8799', '#9c96a6', '#7f798c'][i % 3], PIETRA, r2=.76 * k - .03, b=.03)
    cil(.05, .16, 0, 2, 0, '#fdf8ec', OPACO, b=.01); sf(.2, .2, .2, 0, 2.12, 0, '#fdf8ec', OPACO); estr([(-.17, 0), (.17, 0), (.17, .36), (.1, .48), (0, .52), (-.1, .48), (-.17, .36)], .06, 0, .02, .64, '#4a86a8', LEGNO); [cub(.16, .18, .06, x, .5, .55, '#3d5a78', LUCIDO, .1, (0, x * 90, 0)) for x in (-.36, .36)]; occhi(1.12, .55, .3, .19)
def pisa():
    M0 = len(S.pezzi); cil(.52, .6, 0, .3, 0, '#f3ead6', PIETRA, b=.03)
    for i in range(6): y = .62 + i * .42; cil(.55, .06, 0, y, 0, '#e2d3ad', PIETRA, b=.02); cil(.38, .36, 0, y + .21, 0, '#f3ead6', PIETRA, b=.01); giro(q(14, 7), lambda a, k: cil(.028, .36, math.cos(a) * .48, y + .21, math.sin(a) * .48, '#fffaf0', PIETRA, b=.005, seg=q(6, 4)))
    cil(.55, .06, 0, 3.14, 0, '#e2d3ad', PIETRA, b=.02); cil(.34, .42, 0, 3.38, 0, '#f3ead6', PIETRA, b=.02); cil(.39, .06, 0, 3.6, 0, '#e2d3ad', PIETRA, b=.02); cil(.013, .4, 0, 3.8, 0, '#8d92a3', METALLO, b=.002); [cub(.09, .2, .02, .05 + i * .09, 3.88, 0, c, STOFFA, 0) for i, c in enumerate(('#2f9a4a', '#ffffff', '#d8322e'))]; occhi(2.15, .5, .32, .19)
    T = Matrix.Rotation(math.radians(-9), 4, 'Z'); S.pezzi[M0:] = [([T @ v for v in p[0]], *p[1:]) for p in S.pezzi[M0:]]
def cupola():
    cil(.78, .16, 0, .08, 0, '#e2d3ad', PIETRA, b=.03); cil(.62, .7, 0, .5, 0, '#f3ead6', PIETRA, b=.02); giro(16, lambda a, i: cil(.05, .64, math.cos(a) * .7, .48, math.sin(a) * .7, '#fffaf0', PIETRA, b=.01, seg=q(8, 4))); cil(.8, .1, 0, .86, 0, '#e2d3ad', PIETRA, b=.03); pr = [(.72 * math.cos(t * 1.4), .92 + 1.1 * math.sin(t * 1.4)) for t in [i / 8 for i in range(9)]]; tor(pr, 0, 0, 0, '#7fa8a0', METALLO); giro(q(16, 8), lambda a, i: tubo([(math.cos(a) * r, y, math.sin(a) * r) for r, y in pr[::2]], .025, '#d8e4dc', METALLO, seg=4)); cil(.2, .32, 0, 2.12, 0, '#fffaf0', PIETRA, b=.02); tor([(.22, 0), (.1, .22), (0, .34)], 0, 2.27, 0, '#7fa8a0', METALLO); sf(.1, .1, .1, 0, 2.64, 0, '#e0b24c', METALLO); cub(.03, .22, .03, 0, 2.76, 0, '#e0b24c', METALLO, 0); cub(.13, .03, .03, 0, 2.78, 0, '#e0b24c', METALLO, 0); occhi(1.35, .62, .36, .23)
def colosseo():
    n = q(22, 12)
    for l, (R_, y, h) in enumerate(((.95, 0, .46), (.91, .46, .42), (.87, .88, .36))):
        for i in range(n):
            a = i / n * math.tau; 
            if l == 2 and .6 < a < 2.6: continue
            x, z = math.cos(a) * R_, math.sin(a) * R_ * .84; r_ = 90 - math.degrees(a); w = math.tau * R_ / n; cub(w * .4, h, .14, math.cos(a + math.pi / n) * R_, y + h / 2, math.sin(a + math.pi / n) * R_ * .84, '#ddbb84', PIETRA, .06, (0, r_ - 180 / n, 0)); cub(w * 1.02, h * .3, .16, x, y + h * .87, z, '#e9cd9a', PIETRA, .1, (0, r_, 0))
    tor([(.8, 0), (.8, .8), (.62, .55), (.42, .22), (.4, .1), (0, .1)], 0, 0, 0, '#b98f58', PIETRA, s=(1, 1, .84)); occhi(.94, .86, .34, .23)
def crociera():
    n = 9; bm = bmesh.new(); A = []
    for i in range(n): t = i / (n - 1) * 2 - 1; w = .5 * (1 - max(0, t) ** 3 * .95) * (1 if t > -.95 else .85); A.append([bm.verts.new((x * w * k, y + max(0, t) ** 3 * .12, t * 1.7 + (y - .4) * max(0, t) * .5)) for x, y, k in ((-1, .74, 1), (-1, .3, .92), (-.6, 0, .8), (.6, 0, .8), (1, .3, .92), (1, .74, 1))])
    for a, b in zip(A, A[1:]):
        for k in range(6): bm.faces.new((a[k], a[(k+1) % 6], b[(k+1) % 6], b[k]))
    bm.faces.new(A[0][::-1]); bm.faces.new(A[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); import forme; forme._agg(bm, Matrix(), '#f8f8fc', LUCIDO)
    cub(.98, .05, 2.4, 0, .2, -.35, '#1f5aa8', LUCIDO, .2)
    for w, h, d, y, z in ((.84, .24, 2.4, .86, -.25), (.76, .22, 2.0, 1.09, -.3), (.66, .2, 1.5, 1.3, -.35)):
        cub(w, h, d, 0, y, z, '#ffffff', LUCIDO, .15); k = q(int(d / .16), int(d / .4)); [cub(.02, h * .42, d / k * .55, x * w / 2, y, z - d / 2 + (i + .5) * d / k, '#27435f', LUCIDO, 0) for x in (-1, 1) for i in range(k)]
    [cil(.17, .5, 0, 1.6, z, '#ffffff', LUCIDO + TINTA, r2=.13, b=.03, r=(-10, 0, 0), s=(1, 1, 1.5)) for z in (-.2, -.75)]; [cil(.15, .1, 0, 1.86, z, '#23212b', OPACO, b=.02, r=(-10, 0, 0), s=(1, 1, 1.5)) for z in (-.245, -.795)]; [sf(.1, .1, .3, x * .47, .84, -1 + i * .4, '#f08020', PLASTICA) for x in (-1, 1) for i in range(5)]; occhi(1.05, .98, .32, .22)
def monte(occ=True):
    def cima(x, z, R_, h, s):
        n = q(20, 11); m = q(8, 5); bm = bmesh.new(); A = []
        for j in range(m): t = j / m; A.append([bm.verts.new((x + math.cos(i / n * math.tau) * R_ * (1 - t) ** 1.15 * (1 + .22 * noise.noise(Vector((i * .9, j * .7, s)))), h * t + h * .06 * noise.noise(Vector((i * .7, s, j))) * (j > 0), z + math.sin(i / n * math.tau) * R_ * (1 - t) ** 1.15 * (1 + .22 * noise.noise(Vector((i * .9, j * .7, s)))))) for i in range(n)])
        top = bm.verts.new((x, h, z)); f1 = []
        for a, b in zip(A, A[1:]):
            for i in range(n): f1.append(bm.faces.new((a[i], b[i], b[(i+1) % n], a[(i+1) % n])))
        for i in range(n): bm.faces.new((A[-1][i], top, A[-1][(i+1) % n]))
        import forme
        for lo, hi, c, mt in ((-1, .2, '#5c8a4a', FOGLIA), (.2, .62, '#7d7488', PIETRA), (.62, 9, '#ffffff', OPACO)):
            b2 = bm.copy(); bmesh.ops.delete(b2, geom=[f for f in b2.faces if not lo * h <= f.calc_center_median().y < hi * h], context='FACES'); 
            if len(b2.faces): forme._agg(b2, Matrix(), c, mt)
            else: b2.free()
        bm.free()
    cima(0, 0, 1, 2.2, 1); cima(.75, .25, .62, 1.4, 4); cima(-.7, -.1, .55, 1.15, 7); g = R(3)
    for i in range(q(12, 5)): a = g.uniform(0, 6.28); tor([(.12, 0), (0, .36)], math.cos(a) * 1.02, .05, math.sin(a) * 1.02, '#2f6f3c', FOGLIA, seg=6)
    if occ: occhi(1.0, .66, .36, .23)
# ---- spazio
def cometa(): sasso(.7, .7, .7, .3, .5, 0, '#ffe27a', LUCE, 2, .3); [tor([(.27 - i * .05, 0), (0, .8 + .2 * i)], .2, .5 + (i - 1) * .14, (i % 2) * .1, c, LUCE, (0, 0, 90)) for i, c in enumerate(('#ff8a3a', '#ffb84a', '#ff6a5a'))]; occhi(.58, .28, .24, .15, .32)
def stellina():
    P = [(math.sin(i * math.pi / 5) * (.66 if i % 2 == 0 else .33), math.cos(i * math.pi / 5) * (.66 if i % 2 == 0 else .33)) for i in range(10)]; blob([p for i in range(5) for p in capsula((0, .7, 0), (math.sin(i * 1.2566) * .52, .7 + math.cos(i * 1.2566) * .52, 0), .26, .12, 5)], '#ffc928', LUCIDO, .06, 5, 700); occhi(.76, .2, .24, .14)
def astronauta():
    W = '#f6f6fa'; blob([(0, .55, 0, .26), (0, .72, 0, .25)] + [p for x in (-1, 1) for p in capsula((x * .13, .42, 0), (x * .16, .12, .03), .13, .12) + capsula((x * .24, .75, 0), (x * .52, .6, .12), .1, .1)], W, STOFFA, .055, 5, 900); sf(.6, .58, .58, 0, 1.15, 0, W, LUCIDO); sf(.48, .4, .3, 0, 1.15, .2, '#2a3c66', LUCIDO); ane(.21, .035, 0, 1.15, .24, '#e8a53a', METALLO, s=(1.15, 1, 1)); cub(.42, .5, .2, 0, .72, -.3, '#d3d7e0', PLASTICA, .2); cub(.24, .16, .06, 0, .68, .25, '#8d92a3', PLASTICA, .2); [sf(.05, .05, .03, -.06 + i * .06, .7, .285, c, LUCE) for i, c in enumerate(('#ff4436', '#3fd65c', '#ffc21a'))]; [sf(.2, .16, .3, x * .16, .08, .06, '#8d92a3', PLASTICA) for x in (-1, 1)]; occhi(1.17, .3, .17, .1)
def satellite():
    cub(.6, .8, .6, 0, .85, 0, '#e0b24c', METALLO, .12); [cub(.92, .52, .04, x * .92, .85, 0, '#1f3f8a', LUCIDO, .1) for x in (-1, 1)]; [cub(.02, .52, .05, x * (.5 + i * .21), .85, 0, '#cfd4de', METALLO, 0) for x in (-1, 1) for i in range(5)]; [cub(.92, .02, .05, x * .92, .85, 0, '#cfd4de', METALLO, 0) for x in (-1, 1)]; cil(.04, .5, 0, .85, 0, '#cfd4de', METALLO, b=.01, r=(0, 0, 90), s=(1, 2.2, 1)); tor([(0, 0), (.2, .05), (.36, .18), (.38, .2), (.35, .2), (.18, .08), (0, .04)], 0, 1.32, 0, '#f6f6fa', PLASTICA, (-20, 0, 0)); cil(.02, .3, 0, 1.5, -.05, '#cfd4de', METALLO, b=.005); sf(.09, .09, .09, 0, 1.66, -.1, '#ff4436', LUCE); occhi(.95, .27, .26, .15)
def asteroide(): sasso(1.3, 1.1, 1.2, 0, .62, 0, '#8d7466', PIETRA, 5, .4, 1.4); sasso(.5, .4, .5, .6, .3, .2, '#7a6254', PIETRA, 8, .3); [ane(r, r * .3, x, y, z, '#a48b7a', PIETRA, rr) for x, y, z, r, rr in ((-.3, 1.02, .28, .13, (-60, -15, 0)), (.32, .95, -.05, .16, (-70, 40, 0)), (-.55, .55, .12, .11, (0, -80, 0)))]; occhi(.78, .72, .3, .19)
def razzo():
    tor([(0, .3), (.24, .3), (.3, .4), (.37, .9), (.35, 1.5), (.24, 1.95), (.1, 2.25), (0, 2.32)], 0, 0, 0, '#f8f8fc', LUCIDO); tor([(.252, 1.9), (.19, 2.07), (.11, 2.24), (.03, 2.33), (0, 2.34)], 0, .01, 0, '#ffffff', LUCIDO + TINTA); tor([(.355, .62), (.372, .82)], 0, 0, 0, '#ffffff', LUCIDO + TINTA); [estr([(0, 0), (.36, -.38), (.4, -.1), (.3, .3), (0, .55)], .08, math.sin(a) * .28, .42, math.cos(a) * .28, '#ffffff', LUCIDO + TINTA, .025, (0, math.degrees(a) - 90, 0)) for a in (math.pi, math.pi / 3 * 5.0, math.pi / 3)]; tor([(.14, .32), (.25, .12), (.22, .12)], 0, 0, 0, '#5c6272', METALLO); tor([(.18, .14), (.1, 0), (0, -.02)], 0, .02, 0, '#ff9a3a', LUCE); occhi(1.28, .32, .3, .17)
def ufo():
    tor([(0, .4), (.4, .42), (.95, .62), (1, .68), (.95, .74), (.55, .88), (.5, .9), (0, .9)], 0, 0, 0, '#c3c9da', METALLO); tor([(.5, .88), (.47, 1.12), (.32, 1.32), (0, 1.4)], 0, 0, 0, '#8fe8cf', LUCIDO); giro(10, lambda a, i: sf(.15, .12, .15, math.cos(a) * .84, .78, math.sin(a) * .84, '#ffc928' if i % 2 else '#ff5fa8', LUCE)); cil(.38, .1, 0, .38, 0, '#7fe0ff', LUCE, b=.03); ane(.53, .04, 0, .9, 0, '#8d92a3', METALLO, (90, 0, 0)); occhi(1.1, .42, .3, .18)
def luna(): sasso(1.8, 1.8, 1.8, 0, .92, 0, '#e8e2cc', PIETRA, 9, .05, 2); [(ane(r, r * .22, .9 * x / (x*x+y*y+z*z) ** .5, .92 + .9 * y / (x*x+y*y+z*z) ** .5, .9 * z / (x*x+y*y+z*z) ** .5, '#f6f1de', PIETRA, (-math.degrees(math.asin(y / (x*x+y*y+z*z) ** .5)), math.degrees(math.atan2(x, z)), 0)), sf(r * 1.8, r * 1.8, .06, .885 * x / (x*x+y*y+z*z) ** .5, .92 + .885 * y / (x*x+y*y+z*z) ** .5, .885 * z / (x*x+y*y+z*z) ** .5, '#c4bca0', PIETRA, (-math.degrees(math.asin(y / (x*x+y*y+z*z) ** .5)), math.degrees(math.atan2(x, z)), 0))) for x, y, z, r in ((.6, .7, .6, .2), (-.8, .5, .5, .15), (.7, -.4, .6, .17), (-.5, -.5, .75, .2), (0, 1, .1, .16), (-1, 0, -.3, .24), (1, .1, -.4, .22), (0, .3, -1, .3))]; occhi(1.04, .84, .37, .24)
def marte():
    n = q(56, 12); m = q(36, 8); bm = bmesh.new(); cc = ['#e0683a', '#c9532a', '#ef8a55', '#d85e33', '#b8451f']; bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=m, radius=1); bm.transform(Matrix.Rotation(math.radians(90), 4, 'X')); col = []
    for f in bm.faces: p = f.calc_center_median(); k = p.y * 3.2 + noise.noise(p * 1.7) * 1.5; col.append('#fff6ee' if p.y > .86 + noise.noise(p * 3) * .08 else cc[int(math.floor(k)) % 5])
    forme._agg(bm, Matrix.Translation((0, 1.02, 0)), col, PIETRA); occhi(1.18, .97, .42, .27)
def saturno(occ=True):
    [tor([(.8 * math.cos(a), 1.2 + .8 * math.sin(a)) for a in [(-90 + (i + k / 4) * 22.5) / 57.2958 for k in range(5)]], 0, 0, 0, c, LUCIDO, seg=q(26, 12)) for i, c in enumerate(('#d99a4e', '#efc078', '#e2a95e', '#f6d495', '#e8b368', '#f2c983', '#dca055', '#ecc07a'))]; [tor([(a, .015), (b, .02), (b, -.02), (a, -.015), (a, .015)], 0, 1.2, 0, c, OPACO, (17, 0, 8), seg=q(36, 16)) for a, b, c in ((1.0, 1.16, '#cdb0e8'), (1.19, 1.38, '#a884d8'), (1.41, 1.54, '#e0c4f0'))]
    if occ: occhi(1.45, .7, .37, .23)
# ---- creaturine
def coniglio(c, c2, mt=STOFFA, seme=1):
    g = R(seme); blob([(0, .42, 0, .36), (0, .4, -.18, .34), (0, .62, .16, .28)] + [(math.cos(a) * .32, .3 + .25 * g.random(), math.sin(a) * .34 - .08, .14) for a in range(7)], c, mt, .055, 9, 1200)
    for x in (-1, 1): sf(.17, .62, .12, x * .16, 1.12, .06, c, mt, (-10, 0, -x * 10)); sf(.09, .44, .06, x * .165, 1.12, .12, c2, mt, (-10, 0, -x * 10)); sf(.2, .14, .32, x * .17, .08, .22, c, mt)
    sasso(.24, .24, .24, 0, .42, -.52, '#ffffff', mt, 2, .3); sf(.1, .07, .07, 0, .62, .44, c2, LUCIDO); occhi(.74, .36, .22, .13)
    if S.hi: [cub(.05, .09, .02, x * .03, .5, .44, '#ffffff', LUCIDO, .2) for x in (-1, 1)]
CON = [('#b3a6bf', '#f29bb0', STOFFA), ('#8a5a34', '#e0a77a', PIETRA), ('#70788c', '#c0c6d6', STOFFA), ('#e2bd78', '#fff0c8', PIETRA), ('#a9acb8', '#747987', PIETRA), ('#fbf6ec', '#f29bb0', STOFFA), ('#7a5ad0', '#ffd84a', LUCIDO)]
ZONE = [['briciola', 'mattoncino', 'matita', 'gomitolo', 'calzino', 'libro', 'cuscino', 'vaso', 'sedia', 'lampada', 'poltrona'], ['ghianda', 'foglia', 'margherita', 'carota', 'fungo', 'mela', 'annaffiatoio', 'nano', 'cespuglio', 'albero'], ['tappo', 'lattina', 'bottiglia', 'giornale', 'gelato', 'piccione', 'cono', 'bidone', 'panchina', 'motorino', 'auto'], ['conchiglia', 'stellamarina', 'papera', 'pallone', 'granchio', 'secchiello', 'sdraio', 'ombrellone', 'pedalo', 'cabina'], ['idrante', 'semaforo', 'taxi', 'camion', 'autobus', 'casetta', 'treno', 'chiesa', 'palazzo', 'grattacielo'], ['cannolo', 'pizza', 'anfora', 'gondola', 'trullo', 'pisa', 'cupola', 'colosseo', 'crociera', 'monte'], ['cometa', 'stellina', 'astronauta', 'satellite', 'asteroide', 'razzo', 'ufo', 'luna', 'marte', 'saturno']]
MOD = {n: globals()[n] for z in ZONE for n in z}; MOD.update({f'coniglio{i}': (lambda a=a, i=i: coniglio(*a, i + 1)) for i, a in enumerate(CON)})
