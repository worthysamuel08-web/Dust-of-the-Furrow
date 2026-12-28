# Sound effects, all synthesised (no credits needed). python3 sound.py <function, e.g. cel1> out.wav
import sys, wave
import numpy as np
SR = 48000; rng = np.random.default_rng(7)
def T(d): return np.arange(int(d * SR)) / SR
def band(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F / (1 + (f / hi) ** 4) * (1 - 1 / (1 + (f / max(lo, 1)) ** 4)), len(x))
def noise(d, lo, hi): x = band(rng.standard_normal(int(d * SR)), lo, hi); return x / (np.abs(x).max() + 1e-9)
def ad(t, a, d): return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) / d)
def sweep(d, f0, f1): t = T(d); return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def fades(x, a=.02, b=.05): n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
class Mix:
    def __init__(s, d): s.b = np.zeros((int(d * SR), 2)); s.d = d
    def add(s, x, at, g=1, pan=0): i = int(at * SR); x = x[:max(0, len(s.b) - i)]; s.b[i:i + len(x), 0] += x * g * min(1, 1 - pan); s.b[i:i + len(x), 1] += x * g * min(1, 1 + pan)
    def save(s, p):
        w = np.tanh(s.b * 1.1); w *= .8 / np.abs(w).max(); f = wave.open(p, 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((w * 32767).astype('<i2').tobytes()); f.close()
def rumble(d): t = T(d); return noise(d, 28, 130) * (.75 + .25 * np.sin(2 * np.pi * 1.7 * t)) + .25 * noise(d, 130, 420) * (.6 + .4 * np.sin(2 * np.pi * 7 * t))
def roar(d): t = T(d); return .8 * noise(d, 40, 260) + .6 * noise(d, 260, 2600) * (.7 + .3 * noise(d, 2, 14))
def beep(f=880): t = T(.34); return fades((np.sin(2 * np.pi * f * t) + .35 * np.sin(6 * np.pi * f * t)) * .5, .006, .06)
def spark(): d = .05 + .12 * rng.random(); t = T(d); return noise(d, 2500, 11000) * (rng.random(len(t)) > .6) * np.exp(-t / (d * .35))
def flap(): t = T(.09); return noise(.09, 300, 1600) * ad(t, .02, .02)
def whoosh(d, lo=250, hi=2600): t = T(d); return noise(d, lo, hi) * np.sin(np.pi * t / d) ** 2
def creak(d, f): t = T(d); ph = np.cumsum(f * (1 + .25 * np.sin(2 * np.pi * 2.3 * t))) / SR; return fades(band(((ph % 1) < .08).astype(float), 300, 2400) * 1.6, .03, .1)
def clunk(f=110): t = T(.35); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .06) + .5 * noise(.35, 500, 3000) * np.exp(-t / .015) + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / .10))
def boing(): t = T(.8); return np.sin(2 * np.pi * np.cumsum(190 + 70 * np.exp(-t * 3) * np.sin(2 * np.pi * 9 * t)) / SR) * np.exp(-t / .22)
def scene1():
    m = Mix(16); m.add(fades(roar(2.1), .01, .12), 0, .75); m.add(whoosh(2.0, 200, 1800), .1, .5, .3); m.add(fades(sweep(2.0, 900, 260), .1, .1), 0, .05)
    m.add(fades(rumble(14), .05, .4), 2, .42); m.add(fades(noise(14, 500, 1300), .1, .4), 2, .025)
    # alarm: loud when we cut in, then sits under the talking; muffled during the silent look at the wheel-less post
    for i in range(int(13.9 / .9)):
        at = 2.05 + i * .9; g = .20 if at < 2.9 or 10.6 < at < 12 else (.045 if 12.6 < at < 14.6 else .085); m.add(beep(880 if i % 2 else 660), at, g)
    for i in range(46): at = 2.1 + 13.6 * rng.random(); near = 10.7 < at < 12; m.add(spark(), at, .5 if near else .11, .35)
    for i in range(12): m.add(spark(), 10.75 + 1.15 * rng.random(), .5, .3)
    for i in range(int(4.3 / .137)): m.add(flap(), 6.9 + i * .137 if i * .137 < 1.5 else 99, .45, -.3) if i * .137 < 1.5 else None
    m.add(whoosh(.45), 6.72, .4); m.add(creak(1.5, 34), 8.6, .16, .3); m.add(whoosh(.4), 10.5, .4); m.add(clunk(90), 10.7, .5)
    m.add(boing(), 13.12, .32, .1); m.add(fades(sweep(.7, 520, 190), .02, .2), 13.1, .10); m.add(whoosh(.7, 200, 1200), 14.2, .22, -.3); m.add(clunk(70), 15.55, .35)
    return m
def ding(): t = T(1.6); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in ((1568, .6, .45), (3136, .25, .25), (4710, .12, .12)))
def slurp(): t = T(.55); return noise(.55, 700, 3800) * (.5 + .5 * np.sin(2 * np.pi * (16 + 14 * t) * t)) * np.sin(np.pi * t / .55)
def clang(): t = T(1.4); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in ((140, .7, .10), (417, .45, .35), (733, .35, .30), (1190, .22, .22), (1931, .14, .12))) + noise(1.4, 200, 5000) * np.exp(-t / .03)
def scene2():
    m = Mix(18); hit = 14.25; m.add(fades(rumble(15.2), .02, .05), 0, .40)
    for i in range(16):
        at = i * .9 + .1
        if at < hit - .1: m.add(beep(880 if i % 2 else 660), at, .05 if 5.6 < at < 7.6 else .08)
    for i in range(16): m.add(flap(), .05 + i * .11, .55 * (1 - i / 20), .2 * (-1) ** i)  # pages flying off
    for i in range(24): m.add(spark(), .3 + 13.6 * rng.random(), .09, .35)
    m.add(creak(.35, 60), 5.45, .3, -.4); m.add(clunk(120), 5.77, .7, -.4)
    m.add(ding(), 7.65, .42); m.add(whoosh(.2, 600, 3000), 7.75, .3); m.add(clunk(260), 7.9, .25); m.add(fades(noise(.6, 300, 1200), .05, .1), 8.3, .16); m.add(clunk(340), 8.9, .22); m.add(fades(noise(1.2, 3000, 9000), .3, .6), 8.4, .035)
    m.add(slurp(), 9.75, .40); m.add(whoosh(.3), 12.4, .4); m.add(whoosh(.35, 200, 1800), hit - .33, .5); m.add(clang(), hit, .85); m.add(fades(sweep(.8, 420, 60), .01, .2), hit + .05, .12)
    for i in range(10): m.add(spark(), hit + .5 * rng.random(), .3)
    # outside: three coughs, then the engines catch
    m.add(fades(noise(2.8, 150, 900), .02, .3), 15.2, .10)
    for a, d in ((15.32, .13), (15.62, .11), (15.94, .15)): m.add(fades(roar(d + .1), .01, .09), a, .9); m.add(clunk(55), a, .5)
    r = roar(1.8); t = T(1.8); m.add(fades(r[:len(t)] * np.minimum(1, t / .3) * (1 - .35 * t / 1.8), .01, .35), 16.2, 1.25); m.add(fades(sweep(1.4, 70, 210), .1, .6), 16.2, .2); m.add(whoosh(1.4, 200, 2200), 16.4, .5, .3)
    return m
# ---- the 2D cartoon: slapstick sounds that land on the poses
def slide(d, f0, f1, w=0): t = T(d); f = f0 * (f1 / f0) ** (t / d) * (1 + w * np.sin(2 * np.pi * 7 * t)); p = 2 * np.pi * np.cumsum(f) / SR; return fades(np.sin(p) + .18 * np.sin(2 * p) + .04 * noise(d, 1500, 6000), .02, .05)
def twang(f, d=.7): t = T(d); return sum(np.sin(2 * np.pi * f * k * t * (1 + .03 * np.sin(2 * np.pi * 11 * t))) * np.exp(-t * (4 + 2 * k)) / k for k in range(1, 7))
def pop_(): t = T(.09); return np.sin(2 * np.pi * np.cumsum(300 + 1500 * t / .09) / SR) * np.exp(-t / .03)
def pluck(f, d=.22): t = T(d); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (12 + 7 * k)) / k for k in (1, 2, 3, 4))
def brass(f, d): t = T(d); return fades(sum(np.sin(2 * np.pi * f * k * t) / k * min(1, 1.4 - k * .1) for k in range(1, 9)) * (.8 + .2 * np.sin(2 * np.pi * 6 * t)), .02, .08)
def tune(m, at, notes, step=.143, g=.26):
    for i, k in enumerate(notes):
        if k: m.add(pluck(nt(k)), at + i * step, g); m.add(pluck(nt(k + 12), .15), at + i * step + step / 2, g * .42)
def nt(k): return 440 * 2 ** ((k - 69) / 12)
def bonk(): t = T(1.4); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, d in ((523, .5), (1244, .35), (2093, .2))) * .4
def cel1():
    m = Mix(16); t = T(2.2)  # outside: engines, a long falling whistle, tumbling
    m.add(fades(roar(2.2), .01, .05), 0, .50); m.add(slide(2.2, 1900, 420, .012), 0, .13); m.add(whoosh(.55), 1.02, .7); m.add(slide(.45, 500, 1400), 1.05, .10)
    for i in range(16): m.add(flap(), .1 + i * .13, .22, .3 * (-1) ** i)
    m.add(fades(rumble(13.8), .02, .3), 2.2, .17); tune(m, 2.2, (57, 64, 60, 64, 56, 64), g=.32)  # the panic tune
    for i in range(4): m.add(creak(.2, 70 + 25 * (i % 2)), 2.22 + i * .22, .14)
    for a, u, v in ((2.25, 500, 1500), (2.62, 1500, 500), (2.96, 600, 1000)): m.add(slide(.24, u, v), a, .13); m.add(whoosh(.28), a, .5)
    m.add(pop_(), 3.12, .5); tune(m, 3.35, (45, 0, 52, 0, 45, 0, 52, 0, 44, 0, 52, 0, 44, 0, 50, 0), g=.17)  # strolling, not a care in the world
    m.add(slide(.12, 500, 900), 5.62, .12); m.add(pluck(nt(88)), 5.68, .30); m.add(slide(.7, 900, 220), 5.85, .10); m.add(clunk(150), 5.88, .4); m.add(clunk(150), 6.23, .3)
    m.add(brass(nt(44), .45), 6.55, .13)
    for i in range(5): m.add(whoosh(.10, 600, 3000), 3.25 + i * .21, .20)
    m.add(slide(.25, 420, 1100), 4.58, .09); m.add(whoosh(.3), 4.6, .4); m.add(pluck(nt(93)), 5.04, .3)
    for i in range(4): m.add(creak(.22, 60 + 30 * (i % 2)), 8.45 + i * .3, .22)
    m.add(slide(.10, 420, 240), 7.27, .16); m.add(whoosh(.2, 400, 4000), 7.33, .8); [m.add(brass(nt(k), .5), 7.38, .10) for k in (64, 70, 76)]; m.add(twang(150, .5), 7.38, .3); m.add(slide(.25, 500, 260), 8.05, .10)
    tune(m, 8.4, (57, 64, 60, 64, 56, 64, 59, 64, 57), g=.28); m.add(brass(nt(76), .14), 8.62, .08); m.add(brass(nt(76), .14), 9.12, .08)
    m.add(creak(.3, 45), 9.72, .5); m.add(slide(.32, 220, 460), 9.72, .17); m.add(pop_(), 10.05, 1.1); m.add(clang(), 10.05, .5); m.add(twang(110), 10.07, .55); m.add(whoosh(.25), 10.02, .7); [m.add(brass(nt(k), .45), 10.16, .055) for k in (72, 76, 79)]
    for i in range(22): m.add(spark(), 10.1 + 5.7 * rng.random(), .15)
    for i in range(10): m.add(spark(), 10.7 + .8 * rng.random(), .32)
    for i in range(3): m.add(beep(880 if i % 2 else 660), 10.62 + i * .4, .13)
    m.add(slide(.18, 300, 900), 10.92, .13); m.add(pluck(nt(81)), 11.27, .28); z = T(.24); m.add(fades(((z * 118 % 1) * 2 - 1) * (.6 + .4 * rng.random(len(z))) * .6 + .5 * noise(.24, 2000, 9000)), 11.52, .55); m.add(slide(.3, 900, 200), 11.78, .13)
    m.add(pluck(nt(88)), 12.42, .32); m.add(slide(.2, 700, 900), 12.6, .07); m.add(slide(.18, 500, 150), 13.12, .22)  # looks... looks again...
    m.add(twang(196, .9), 13.30, .55); m.add(clang(), 13.32, .35); [m.add(brass(nt(k), .42), 13.30, .11) for k in (59, 65, 68, 74)]; m.add(noise(.2, 200, 1200) * np.exp(-T(.2) / .05), 13.30, .8)
    m.add(slide(.6, 640, 210), 13.90, .15); m.add(clunk(200), 14.30, .4, -.4); m.add(slide(.3, 260, 520), 15.0, .09); m.add(slide(.24, 1300, 420), 15.05, .22)
    m.add(bonk(), 15.30, .8); m.add(clunk(150), 15.30, 1)
    for i in range(5): m.add(pluck(nt(91 + (0, 3, 1, 4)[i % 4]), .12), 15.46 + i * .10, .10)
    m.add(brass(nt(50), .14), 15.62, .16); m.add(brass(nt(43), .2), 15.79, .18); return m
def motor(d, f): t = T(d); return band(((np.cumsum(f * (1 + .1 * np.sin(2 * np.pi * 9 * t))) / SR) % 1) * 2 - 1, 80, 1800) * .7
def doom(m, at, ks=(38, 41, 44), d=.9, g=.12): [m.add(brass(nt(k), d), at, g) for k in ks]
def cel2():
    m = Mix(8.4); m.add(fades(rumble(8.4), .02, .2), 0, .2); tune(m, .05, (45, 0, 52, 0), g=.18)
    m.add(fades(noise(2.6, 30, 95), .8, .2), .3, .8); [m.add(brass(nt(k), .34), at, .10) for at, k in ((1.0, 33), (1.42, 34))]; doom(m, 1.84, (33, 39, 45), .8, .13); m.add(pluck(nt(93), .4), 1.84, .3)
    m.add(whoosh(.2, 300, 4000), 2.6, .8); m.add(clang(), 2.76, .8); m.add(roar(.6) * np.exp(-T(.6) / .15), 2.76, .8); m.add(fades(noise(5.5, 200, 1500), .1, .3), 2.8, .10)
    m.add(pop_(), 2.92, .8); m.add(clunk(180), 3.13, .7)
    for i in range(8): m.add(creak(.3, 40 + 26 * (i % 2)), 3.25 + i * .39, .32, .3 * (-1) ** i); m.add(slide(.36, *((260, 430) if i % 2 else (430, 260))), 3.25 + i * .39, .09)
    m.add(fades(motor(3.1, 72), .05, .05), 3.25, .10, .4); tune(m, 3.3, (57, 64, 60, 64, 56, 64, 59, 64, 57, 64, 60, 64, 62, 65, 68, 71, 74, 77, 80, 83), g=.22)
    m.add(twang(120), 6.36, .6); m.add(whoosh(.3, 300, 5000), 6.38, 1); m.add(pop_(), 6.60, 1.2); m.add(slide(.28, 1300, 300), 6.78, .16); m.add(clang(), 7.05, .35)
    m.add(pluck(nt(88)), 6.88, .3); m.add(slide(.75, 300, 1500, .03), 7.2, .15); m.add(whoosh(.9, 200, 2400), 7.15, .5); m.add(pop_(), 8.1, 1.3); return m
def cel3():
    m = Mix(14); w = noise(10.8, 180, 1500) * (.8 + .2 * np.sin(2 * np.pi * .9 * T(10.8))); m.add(fades(w, .05, .1), 0, .26); [m.add(brass(nt(k), .3), .42, .08) for k in (72, 76, 79)]; m.add(whoosh(.5), 0, .7)
    m.add(slide(.3, 700, 300), 1.42, .12); m.add(pluck(nt(45)), 1.75, .5); m.add(slide(.85, 1500, 500, .01), 2.02, .16); m.add(whoosh(.85, 300, 4000), 2.02, .6)
    tune(m, 2.9, (57, 64, 60, 64, 56, 64, 59, 64, 57, 64), g=.2); [m.add(brass(nt(k), .4), 5.02, .07) for k in (64, 70, 76)]; m.add(twang(170, .5), 5.02, .2)
    m.add(brass(nt(52), .3), 6.05, .09); m.add(brass(nt(57), .3), 6.74, .09); [m.add(brass(nt(k), .5), 7.08, .08) for k in (60, 64, 69)]
    m.add(slide(.2, 400, 620), 8.0, .14); m.add(pluck(nt(76)), 8.1, .35); m.add(slide(.2, 400, 700), 8.62, .14); m.add(pluck(nt(79)), 8.72, .35); m.add(pluck(nt(88)), 9.07, .35); [m.add(pluck(nt(k), .5), 9.4 + i * .05, .3) for i, k in enumerate((72, 76, 79, 84))]
    for i in range(int(3.0 / .0625)): m.add(flap(), 9.95 + i * .0625, .38 if i < 14 else .22, .2 * (-1) ** i)
    m.add(slide(.8, 1800, 500), 9.95, .14); m.add(whoosh(.8, 300, 4000), 10.0, .7); m.add(twang(98, 1.0), 10.75, .7); m.add(boing(), 10.8, .35)
    for i, (k, d) in enumerate(((60, .2), (64, .2), (67, .2), (72, .5), (67, .2), (72, .9))): [m.add(brass(nt(k + o), d), 11.3 + (0, .2, .4, .6, 1.05, 1.22)[i], .07) for o in (0, 4, 7)]
    m.add(slide(.14, 900, 250), 12.93, .16); m.add(clunk(60), 13.08, 1.1); m.add(noise(.3, 60, 700) * np.exp(-T(.3) / .07), 13.08, 1)
    for i in range(7): m.add(pluck(nt(91 + (0, 3, 1, 4)[i % 4]), .12), 13.28 + i * .10, .10)
    return m
def cel4():
    m = Mix(12.7); m.add(fades(noise(12, 2200, 5200) * (.5 + .5 * np.sin(2 * np.pi * 3.1 * T(12))) ** 3, .1, .3), 0, .035); tune(m, .05, (60, 0, 67, 0, 64, 0, 67, 0), g=.16)
    m.add(whoosh(.3), 1.42, .5); m.add(slide(.3, 400, 800), 1.42, .09); m.add(ding(), 1.95, .3); m.add(creak(.3, 70), 2.66, .15); m.add(pop_(), 2.98, 1.3); m.add(slide(.25, 400, 1400), 2.98, .14); [m.add(brass(nt(k), .5), 3.0, .08) for k in (60, 64, 67, 72)]; m.add(clunk(200), 3.36, .5); m.add(clunk(120), 3.58, .5)
    [m.add(brass(nt(k), .22), 4.6, .07) for k in (64, 70)]; m.add(brass(nt(58), .5), 5.45, .08)
    m.add(fades(noise(1.1, 30, 200), .6, .1), 5.8, .9); m.add(slide(.8, 1200, 180), 5.95, .11); m.add(clunk(48), 6.75, 1.3); m.add(roar(.7) * np.exp(-T(.7) / .2), 6.75, .7); doom(m, 6.78, (33, 39, 45), .75, .13)
    for i in range(9): m.add(pluck(nt(40), .08), 6.95 + i * .07, .2)
    m.add(fades(motor(.42, 110), .03, .05), 7.15, .16, .4); m.add(ding(), 7.64, .55); [m.add(pluck(nt(k), .5), 7.66 + i * .07, .28) for i, k in enumerate((79, 84, 88))]
    m.add(pluck(nt(88)), 8.46, .3); m.add(slide(.14, 400, 900), 8.98, .1); m.add(clunk(170), 9.08, .9)
    m.add(whoosh(.5, 200, 3000), 9.45, .8); m.add(slide(.45, 300, 1500), 9.5, .1); m.add(slide(.2, 1500, 400), 9.72, .14); m.add(clunk(52), 9.92, 1.2); m.add(noise(.3, 60, 700) * np.exp(-T(.3) / .07), 9.92, .8)
    for at, d, g in ((10.1, .2, .5), (10.36, .95, .9)): z = T(d); m.add(fades(band((np.cumsum(58 + 14 * np.sin(2 * np.pi * 5 * z)) / SR % 1) * 2 - 1, 60, 900) * (.55 + .45 * np.sin(2 * np.pi * 27 * z)), .03, .15), at, g * .5)
    m.add(creak(.3, 50), 10.34, .4); [m.add(brass(nt(k), .3), 10.72, .07) for k in (72, 76, 79)]; m.add(brass(nt(46), .4), 11.36, .13)
    [m.add(brass(nt(k), .28), 11.92, .09) for k in (48, 60, 64, 67)]; [m.add(pluck(nt(k), .4), 12.12 + i * .03, .3) for i, k in enumerate((51, 57))]; doom(m, 12.12, (33, 39, 45), .5, .11); return m
if __name__ == '__main__': globals()[sys.argv[1]]().save(sys.argv[2])
