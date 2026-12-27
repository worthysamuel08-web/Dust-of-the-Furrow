# Sound effects, all synthesised (no credits needed). python3 sound.py <scene> out.wav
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
if __name__ == '__main__': globals()['scene' + sys.argv[1]]().save(sys.argv[2])
