# join.py <out.wav> <gap s> <wav>...: trim quiet ends, join with a fixed gap
import sys, numpy as np, soundfile as sf
o, g, fs = sys.argv[1], float(sys.argv[2]), sys.argv[3:]; P = []
for f in fs:
    x, r = sf.read(f); e = np.sqrt(np.convolve(x**2, np.ones(480)/480, 'same')); k = np.where(e > 10**(-42/20))[0]; a, b = max(0, k[0]-480), min(len(x), k[-1]+1900); y = x[a:b].copy(); n = 240; y[:n] *= np.linspace(0,1,n); y[-n:] *= np.linspace(1,0,n); P += [y, np.zeros(int(g*r))]
sf.write(o, np.concatenate(P[:-1]), r)
