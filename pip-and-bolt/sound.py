# A small cartoon orchestra that follows every move, plus real CC0 effects. python3 sound.py s1 out.wav
import sys, os, subprocess, importlib.util as U; import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sp = U.spec_from_file_location('old', HERE+'/../special-delivery/sound.py'); O = U.module_from_spec(sp); sp.loader.exec_module(O)
SR, T, band, noise, fades, whoosh, Mix = O.SR, O.T, O.band, O.noise, O.fades, O.whoosh, O.Mix; rng = np.random.default_rng(3)
def rec(n, a=0, b=99, rate=1.0): r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{HERE}/sfx/{n}.mp3', '-af', f'atrim={a}:{b},asetpts=N/SR/TB,asetrate=44100*{rate}' if 0 else f'aresample=48000,atrim={a}:{b},asetpts=N/SR/TB,asetrate={int(48000*rate)},aresample=48000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; x = np.frombuffer(r, '<f4').astype(float); return fades(x/(np.abs(x).max()+1e-9), .002, .03)
N = {n: i for i, n in enumerate(['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'])}; hz = lambda s: 440*2**((N[s[:-1]]+12*int(s[-1])-57)/12)
def pizz(s, d=.7): # plucked string
    f = hz(s); n = int(SR/f); b = band(rng.standard_normal(n), 60, 3800); y = np.zeros(int(d*SR)); y[:n] = b/np.abs(b).max()
    for i in range(n, len(y), n): k = y[i-n:i]; m = min(n, len(y)-i); y[i:i+m] = (.497*k+.497*np.roll(k, 1))[:m]
    return fades(y*np.exp(-T(d)/.28), .001, .05)
def xylo(s, d=.35): t = T(d); f = hz(s); return np.sin(2*np.pi*f*t)*np.exp(-t/.09)+.45*np.sin(2*np.pi*3.93*f*t)*np.exp(-t/.03)+.2*noise(d, 1500, 6000)*np.exp(-t/.004)
def bell(s, d=1.4): t = T(d); f = hz(s); return np.sin(2*np.pi*f*t)*np.exp(-t/.5)+.3*np.sin(2*np.pi*4*f*t)*np.exp(-t/.15)
def reed(notes, vib=5.5, dep=.006, bright=1600, odd=False, a=.02): # notes: (name or (from, to), seconds); a smooth line for clarinet, horns or violins
    fr = np.concatenate([np.full(int(d*SR), hz(s)) if isinstance(s, str) else np.geomspace(hz(s[0]), hz(s[1]), int(d*SR)) for s, d in notes]); t = np.arange(len(fr))/SR; k = int(.018*SR); fr = np.convolve(np.pad(fr, k, mode='edge'), np.ones(k)/k, 'same')[k:-k]; ph = 2*np.pi*np.cumsum(fr*(1+dep*np.sin(2*np.pi*vib*t)))/SR
    x = sum(np.sin(h*ph)/h for h in (range(1, 14, 2) if odd else range(1, 16))); return fades(band(x, 60, bright)*.6, a, .05)
def brass(ns, d, bright=1300): t = T(d); return sum(reed([(s, d)], 5, .004, bright) for s in ns)*np.minimum(1, t/.025)*np.exp(-t/(d*.8))
def trem(s, d, up=True): t = T(d); return reed([(s, d)], 6, .004, 1900)*(.55+.45*np.sin(2*np.pi*13*t))*(t/d if up else 1)
def snare(d): t = T(d); return noise(d, 900, 7000)*(.4+.6*(np.sin(2*np.pi*17*t) > .2))*(t/d)**1.4
def block(f=900): t = T(.12); return np.sin(2*np.pi*f*t)*np.exp(-t/.018)+.4*np.sin(2*np.pi*f*2.7*t)*np.exp(-t/.008)
def pop(): t = T(.14); return np.sin(2*np.pi*np.cumsum(300+1100*np.minimum(1, t/.05))/SR)*np.exp(-t/.03)
def boingoing(d=2.2, f=150): t = T(d); w = np.exp(-t/.75); x = np.sin(2*np.pi*np.cumsum(f*(1+.38*w*np.sin(2*np.pi*4.8*t)))/SR); return fades((x+.5*np.sin(2*np.pi*np.cumsum(2.01*f*(1+.38*w*np.sin(2*np.pi*4.8*t)))/SR))*np.exp(-t/.7), .002, .1)
def slurp(): return O.slurp()
def run(m, ns, at, step, fn, g, pan=0): [m.add(fn(n), at+i*step, g, pan) for i, n in enumerate(ns)]
def s1():
    H = 5.45; m = Mix(12.25); m.add(fades(noise(12.25, 200, 900), .3, .3), 0, .012); m.add(rec('birds', 0, 8), 5.9, .10, .4)
    # wanting it: sneaky plucked bass, a woozy clarinet, plates spinning
    for i, n in enumerate(['C3', 'G3', 'Eb3', 'G3', 'C3', 'G3']): m.add(pizz(n), .02+i*.215, .55, -.2)
    m.add(reed([(('G3', 'Eb4'), .28), ('Eb4', .14), ('D4', .14), ('C4', .14), (('Gb3', 'G3'), .5)], odd=True, bright=1300), .05, .16, .2); [m.add(xylo('C6' if i % 2 else 'Eb6'), .04+i*.085, .07, .4) for i in range(15)]
    m.add(whoosh(.36, 300, 3500), 1.27, .5); run(m, ['C5', 'E5', 'G5', 'C6', 'E6', 'G6'], 1.36, .035, bell, .10); [m.add(bell(n), 1.72+i*.05, .16, .3*(-1)**i) for i, n in enumerate(['C6', 'E6', 'G6', 'B6', 'E7'])]; m.add(reed([('E5', .85)], bright=2600, a=.2), 1.65, .07); m.add(reed([('G4', .85)], bright=2000, a=.2), 1.65, .08)
    m.add(whoosh(.34, 250, 2500), 2.44, .5); m.add(slurp(), 2.62, .34)
    for i, h in enumerate([3.15, 3.45, 3.75]): m.add(pizz(['G3', 'Eb3', 'C3'][i]), h+.02, .6); m.add(block(700-90*i), h+.24, .32); m.add(xylo(['G5', 'Eb5', 'C5'][i]), h+.02, .2); m.add(rec('thud', 0, .3, 1.5), h+.22, .3)
    for i in range(3): m.add(fades(noise(.2, 500, 3500)*np.hanning(int(.2*SR)), .005, .02), 4.17+i*.2, .3)
    m.add(snare(.95), 4.05, .22); m.add(trem('G3', .97), 4.05, .26, -.3); m.add(trem('Ab3', .97), 4.05, .2, .3); m.add(O.creak(.3, 70), 4.73, .35)
    m.add(rec('gallop', 2, 2.5, 1.5), 5.0, .6); run(m, ['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4', 'B4'], 5.02, .06, lambda n: brass([n], .1, 2200), .28); m.add(whoosh(.43, 200, 3000), 5.02, .5)
    # THUD, then the tree rings and the music shuts up
    m.add(rec('timp', 0, 2.5), H-.01, .9); m.add(rec('smack'), H, .9); m.add(rec('thud', 0, 1, .8), H, .8); m.add(brass(['C3', 'Gb3', 'C4'], .3, 1800), H, .28); m.add(boingoing(), H+.05, .55); m.add(rec('leaves', 0, 2.6), H+.1, .3, .3)
    for i in range(4): m.add(rec('chirp', 0, .3, 1.35+.1*(i % 2)), 5.75+i*.13, .10, -.4+.3*i)
    # Pip
    m.add(pop(), 6.2, .6); m.add(rec('whistdn', 0, 1.1, 2.6), 6.24, .22); m.add(pizz('G4'), 6.64, .5); m.add(block(520), 6.64, .3); m.add(reed([(('E4', 'Bb4'), .2), (('Bb4', 'Db4'), .22), (('Db4', 'G4'), .2), (('G4', 'Gb3'), .2)], 7, .05, 1400, True), 6.68, .15)
    [m.add(block(1500 if i % 2 else 1200), 7.43+i*.05, .16) for i in range(8)]; m.add(xylo('G6'), 7.85, .2); m.add(xylo('G6'), 7.99, .2); [m.add(bell(n), 8.13, .2) for n in ('E6', 'B6')]; m.add(rec('love'), 8.16, .34); m.add(trem('B4', .6), 8.16, .10)
    m.add(rec('whistup', 0, 1.1, 2.2), 8.62, .3); m.add(whoosh(.26, 500, 5000), 8.74, .55); m.add(pop(), 8.98, .25); m.add(O.boing()[:int(.35*SR)], 8.99, .12)
    m.add(reed([('G4', .12), ('E5', .40), ('D5', .12), ('C5', .12), ('G5', .42)], 6, .011, 3000, a=.05), 9.0, .17, .2); [m.add(reed([(n, 1.1)], 5, .006, 1500, a=.12), 9.03, .06, -.2) for n in ('C4', 'E4', 'G4')]; m.add(rec('chirp', 0, .4, 1.15), 9.45, .16)
    # Bolt has seen enough
    m.add(whoosh(.36, 200, 2200), 10.0, .5); m.add(brass(['C2', 'C3'], .2), 10.24, .34); m.add(brass(['C2', 'Gb2', 'C3'], .5), 10.42, .42); m.add(rec('timp', 0, 1), 10.42, .35); m.add(rec('goat1'), 10.84, .75)
    run(m, ['C3', 'Db3', 'C3', 'Db3', 'D3', 'Eb3'], 11.48, .12, pizz, .5); m.add(trem('C3', .75), 11.48, .3); m.add(snare(.75), 11.48, .2); [m.add(block(420), 11.5+i*.09, .16) for i in range(8)]
    return m
def cm():
    m = Mix(6.4); H = 3.22; P = 4.35; st = np.pi/25; lick = ['C4', 'E4', 'G4', 'A4', 'Bb4', 'A4', 'G4', 'E4', 'D4', 'F4', 'A4', 'C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'G4', 'C5', 'E5']
    run(m, lick, .02, st, xylo, .30, .3); run(m, ['C3', 'G2']*5, .02, 2*st, pizz, .62, -.2)
    for i in range(20): m.add(rec('thud', 0, .2, 1.9), i*st, .22, -.2); m.add(block(1500+200*(i % 2)), i*st+.06, .10, .4)
    for i, c in enumerate([['E4', 'G4', 'C5'], ['F4', 'A4', 'D5'], ['F4', 'B4', 'D5'], ['G4', 'C5', 'E5']]): m.add(brass(c, .16, 2000), .27+i*.503, .10)
    m.add(rec('whistup', 0, 1.1, 1.9), 2.38, .30); m.add(whoosh(.5, 300, 4000), 2.4, .4); m.add(xylo('C6'), 3.05, .3); m.add(reed([(('C5', 'C6'), .5)], 9, .03, 2600), 2.68, .20); m.add(O.creak(.5, 150), 2.7, .22); m.add(snare(.5), 2.7, .25)
    m.add(rec('timp', 0, 2), H, .9); m.add(rec('smack'), H, .9); m.add(rec('thud', 0, 1, .8), H, .8); m.add(O.clang(), H, .30); m.add(brass(['C3', 'Gb3', 'C4'], .28, 1900), H, .3); m.add(boingoing(.8, 170), H+.42, .45); [m.add(block(1100+90*i), H+.36+i*.05, .10) for i in range(9)]
    m.add(rec('whistdn', 0, 1.1, 1.7), 3.70, .26); m.add(O.clang(), P, .85); m.add(rec('smack'), P, .6); m.add(bell('G5', 1.8), P, .30); [m.add(rec('chirp', 0, .3, 1.35+.1*(i % 2)), P+.35+i*.16, .13, -.4+.2*i) for i in range(5)]
    run(m, ['C4', 'G3', 'G3', 'A3', 'G3'], 5.02, .13, pizz, .55); m.add(pizz('B3'), 5.82, .6); m.add(xylo('B5'), 5.82, .2); m.add(pizz('C4'), 6.0, .7); m.add(xylo('C6'), 6.0, .3); m.add(brass(['C4', 'E4', 'G4'], .3, 2200), 6.0, .22)
    return m
if __name__ == '__main__': globals()[sys.argv[1]]().save(sys.argv[2])
