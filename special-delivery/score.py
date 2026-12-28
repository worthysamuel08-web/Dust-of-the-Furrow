# The music for the whole episode (49.7 s), played by the little cartoon orchestra in ../pip-and-bolt/sound.py. python3 score.py out.wav
import sys, os, importlib.util as U; import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); s = U.spec_from_file_location('orch', H+'/../pip-and-bolt/sound.py'); Q = U.module_from_spec(s); s.loader.exec_module(Q)
from types import SimpleNamespace as _; pizz, xylo, bell, reed, brass, trem, snare, block, rec, whoosh, boingoing, O = (getattr(Q, n) for n in 'pizz xylo bell reed brass trem snare block rec whoosh boingoing O'.split())
m = Q.Mix(49.75); A = m.add
def seq(at, step, ns, fn, g, pan=0):
    for i, n in enumerate(ns.split()):
        if n != '-': A(fn(n), at+i*step, g, pan)
def mel(at, ns, g, pan=0, **k): A(reed([(a, float(d)) for a, d in (x.split(':') for x in ns.split())], **k), at, g, pan)
def oom(at, step, bars, g=.5, hi=.10):
    for i, b in enumerate(bars.split()): lo, *ch = b.split(','); A(pizz(lo), at+2*i*step, g, -.2); [A(pizz(c), at+(2*i+1)*step, g*.45, .25) for c in ch]
CL, FI = dict(odd=True, bright=1500), dict(bright=2600, vib=6, dep=.007)
S2, S3, S4 = 14.583, 23.0, 37.0
# 1. falling: a gallop that runs out of breath
oom(0, .125, 'A2,C4,E4 E2,C4,E4 '*6+'F2,B3,D4 E2,B3,D4 '*2, .62); seq(0, .0625, 'A5 Ab5 G5 Gb5 F5 E5 Eb5 D5 '*4, xylo, .15, .35); [A(snare(.24), .25*i, .16) for i in range(12)]; mel(.0, 'A4:.25 C5:.25 E5:.25 A5:.25 Ab5:.5 E5:.25 D5:.25 A5:.25 G5:.25 F5:.5', .10, -.1, **FI)
# Bolt has not a care in the world
oom(3.15, .24, 'F2,A3,C4 C3,A3,C4 D3,F3,A3 A2,F3,A3 G2,Bb3,D4 C3,Bb3,E4 F2,A3,C4', .55); mel(3.15, 'C5:.36 D5:.12 C5:.24 A4:.24 F4:.48 G4:.24 A4:.24 F4:.36 E4:.12 F4:.24 D4:.24 G4:.36', .13, .2, **CL)
A(brass(['D4', 'Ab4'], .3), 6.62, .12)
# very sure of himself
seq(8.42, .2, 'C3 G2 C3 G2 C3 G2', lambda n: brass([n], .16), .24, -.1); seq(8.52, .2, 'E4 E4 F4 F4 E4 E4', lambda n: brass([n, 'G4'], .1), .10, .2); A(rec('timp', 0, .5), 8.42, .22); A(rec('timp', 0, .5), 9.22, .22); mel(8.42, 'C5:.3 C5:.1 E5:.2 G5:.4 E5:.2', .10, .1, bright=2300)
A(trem('Ab4', .34), 9.7, .22); A(trem('D5', .34), 9.7, .20); A(rec('smack'), 10.05, .7); A(rec('thud', 0, 1), 10.05, .45)
A(pizz('G4'), 10.95, .4); A(pizz('Gb4'), 11.2, .4); A(trem('B4', .55), 11.33, .10); A(rec('timp', 0, 1.5), 11.90, .6); mel(12.45, 'Eb4:.17 D4:.17 Db4:.2', .15, .1, bright=1000, vib=5, dep=.02)
A(rec('smack'), 13.9, .5); A(rec('timp', 0, 1), 13.9, .45); seq(14.05, .07, 'C6 E6 G6 C7 G6 E6 C6', bell, .08, .3)
# 2. something is behind the glass
for i in range(9): A(reed([('E2' if i % 2 == 0 else 'F2', .14)], bright=700), S2+.3+i*(.21-.008*i), .22+.03*i)
A(trem('E4', 1.5), S2+.35, .09); A(trem('Bb4', 1.5), S2+.35, .08); A(brass(['E3', 'Bb3', 'E4', 'Bb4'], .9, 2200), S2+1.82, .16); A(rec('timp', 0, 2), S2+1.82, .6)
A(rec('smack'), S2+2.78, .8); A(rec('thud', 0, 1, .8), S2+2.78, .8)
# the tug of war is a tango that keeps speeding up
t, st, k = S2+3.2, .40, 0
while t < S2+6.25: b = ['A2', 'E3', 'F2', 'E2'][k % 4]; A(pizz(b), t, .65, -.2); [A(brass([c], .1), t+st/2, .07, .2) for c in (['C4', 'E4', 'A4'] if k % 4 < 2 else ['B3', 'E4', 'Ab4'])]; A(block(700+300*(k % 2)), t+st*.75, .12, .3); t += st; st *= .93; k += 1
mel(S2+3.25, 'E5:.36 Eb5:.1 E5:.3 C5:.3 A4:.3 B4:.28 Bb4:.1 B4:.25 Ab4:.25 E4:.25 A4:.12 B4:.12 C5:.12 D5:.12', .12, -.1, **FI); A(snare(.6), S2+5.8, .3)
A(rec('whistup', 0, 1, 1.4), S2+6.38, .3); A(pizz('E3'), S2+6.9, .6); A(pizz('Eb3'), S2+7.05, .6); A(rec('whistdn', 0, 1.1, 1.3), S2+7.2, .25)
# 3. the drop: everything tumbles down the scale
seq(S3, .055, 'C7 B6 A6 G6 F6 E6 D6 C6 B5 A5 G5 F5 E5 D5 C5 B4', xylo, .2, .3); mel(S3+.05, 'G5:.2 F5:.2 E5:.2 D5:.2 C5:.5', .10, 0, **FI); oom(S3+.2, .14, 'C3,E4,G4 G2,E4,G4 '*2+'F2,A3,C4 G2,B3,F4', .5)
A(rec('whistdn', 0, 1.2, .9), S3+2.0, .32); A(rec('timp', 0, 1), S3+2.8, .5)
oom(S3+2.9, .125, 'A2,C4,E4 E2,C4,E4 F2,A3,D4 E2,B3,D4 '*3, .5); seq(S3+4.4, .0625, 'E5 F5 '*11, xylo, .10, .3); A(trem('E5', 1.3), S3+4.45, .12); A(trem('Ab4', 1.3), S3+4.45, .10)
A(pizz('D3'), S3+6.0, .5); A(brass(['C4', 'F4', 'A4', 'C5'], .5, 2300), S3+7.12, .13); A(rec('timp', 0, 1.2), S3+7.12, .5)
seq(S3+7.8, .2, 'C3 - G3 - C3 - G3 - C3', pizz, .5, -.2); A(reed([(('G4', 'C5'), .22)], **CL), S3+8.02, .16, -.4); A(reed([(('A4', 'D5'), .22)], **CL), S3+8.64, .16, .4); seq(S3+9.35, .04, 'C5 E5 G5 C6 E6 G6 C7', bell, .13); A(snare(.7), S3+10.0, .25); A(trem('G4', .7), S3+10.0, .14)
# she can fly: the big tune
A(rec('timp', 0, 2), S3+10.75, .7); mel(S3+10.8, 'G4:.18 C5:.40 E5:.20 G5:.62 F5:.10 E5:.10 D5:.18 E5:.35', .17, -.1, **FI); mel(S3+10.8, 'E4:.18 G4:.40 C5:.20 E5:.62 D5:.10 C5:.10 B4:.18 C5:.35', .12, .2, bright=2000)
for at, ch in ((10.98, 'C3 G3 E4'), (11.58, 'F3 C4 A4'), (12.18, 'G3 D4 B4')): A(brass(ch.split(), .55), S3+at, .12)
seq(S3+10.98, .1, 'C5 E5 G5 C6 G5 E5 F5 A5 C6 F6 C6 A5 G5 B5 D6 G6 D6', bell, .05, .4)
A(rec('thud', 0, 1.2), S3+13.08, .9); A(rec('smack'), S3+13.08, .5); seq(S3+13.3, .08, 'E6 C6 G6 E6 C7 G6', bell, .07, .3)
# 4. evening on the hill
oom(S4+.05, .2, 'F2,A3,C4 C3,A3,C4 D3,F3,A3', .42); mel(S4+.1, 'A4:.3 C5:.3 F5:.5 E5:.2', .08, .2, **CL); A(bell('C6'), S4+1.95, .2); A(snare(.42), S4+2.52, .28)
A(brass(['F3', 'C4', 'A4', 'C5', 'F5'], .7, 2600), S4+2.98, .13); A(rec('timp', 0, 1.5), S4+2.98, .5); seq(S4+3.0, .035, 'F5 A5 C6 F6 A6 C7', bell, .14, .3); oom(S4+3.4, .17, 'F2,A3,C4 C3,A3,C4 F2,A3,C4', .5); mel(S4+3.4, 'F5:.17 A5:.17 G5:.17 E5:.17 F5:.3', .10, 0, **FI); A(brass(['B3', 'F4', 'Ab4'], .5), S4+4.56, .12)
mel(S4+5.9, 'E3:.2 Eb3:.2 D3:.2 Db3:.25', .22, 0, bright=800); A(rec('thud', 0, 1.3, .7), S4+6.75, .9); A(rec('timp', 0, 2), S4+6.75, .8); A(trem('B4', .7, False), S4+6.9, .06)
seq(S4+7.62, .16, 'G5 E6 D6 C6 B5 D6 G5 A5 C6 -', bell, .15, .1); seq(S4+7.62, .48, 'C4 G3 C4', pizz, .3)  # ...a music box?
A(rec('smack', 0, 9, .8), S4+9.08, .6); A(rec('whistup', 0, 1, 1.6), S4+9.5, .24); A(rec('thud', 0, 1.2, .75), S4+9.92, .9); A(rec('timp', 0, 2), S4+9.92, .7)
A(trem('C3', 1.0, False), S4+10.2, .16); A(trem('Gb3', 1.0, False), S4+10.2, .13); A(pizz('C3'), S4+11.4, .6); seq(S4+11.75, .085, 'G4 A4 B4', pizz, .5); A(brass(['C3', 'G3', 'E4', 'C5'], .3, 2300), S4+12.0, .13); A(rec('timp', 0, .6), S4+12.0, .5); A(reed([('C2', .45)], bright=600), S4+12.2, .3); A(reed([('Gb2', .45)], bright=600), S4+12.2, .22)
m.save(sys.argv[1])
