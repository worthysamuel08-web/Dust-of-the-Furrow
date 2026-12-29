# lines.py <narration dir> <character dir> <out dir>: cut every line, set them in story order, write full.wav, lines.json (start, end) and one guide file per character line.
import sys, os, json, numpy as np, soundfile as sf
N, C, O = sys.argv[1:4]; os.makedirs(O, exist_ok=True); R = 24000; g = os.path.join(O, 'guides'); os.makedirs(g, exist_ok=True)
CUT = {'boss1': ('boss', 0, 4.2), 'boss2': ('boss', 4.4, 6.7), 'boss3': ('boss', 6.8, 9.3), 'lady': ('lady', 0, 9), 'man1': ('man', 0, 2.6), 'man2': ('man', 4.1, 9), 'teen': ('teen', 0, 9), 'arthur': ('arthur', 0, 9)}
ORDER = [(1, '1a', .32), (1, '1b', .22), (1, 'lady', .22), (1, '1c', .2), (1, 'man1', .4), (2, '2a', .2), (2, 'boss1', .25), (2, '2b', .4), (3, '3a', .2), (3, 'boss2', .3), (3, '3b', .2), (3, 'boss3', .4), (4, '4a', .2), (4, 'man2', .35), (4, '4b', .2), (4, 'teen', .45), (5, '5a', .32), (5, '5b', .2), (5, 'arthur', .5)]
def trim(x):
    e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); k = np.where(e > max(e) * .03)[0]; x = x[max(0, k[0] - 480):k[-1] + 1900].copy(); x[:240] *= np.linspace(0, 1, 240); x[-240:] *= np.linspace(1, 0, 240); return x
def level(x, db): e = np.sqrt(np.convolve(x ** 2, np.ones(2400) / 2400, 'same')); return x * 10 ** (db / 20) / np.sqrt((e[e > max(e) * .25] ** 2).mean())
t = 0; P = []; J = []
for s, k, gap in ORDER:
    own = k in CUT; f = f'{O}/new/{k}.wav' if own and os.path.exists(f'{O}/new/{k}.wav') else None  # new/<name>.wav replaces a stand-in
    if own and not f: x, r = sf.read(f'{C}/m_{CUT[k][0]}.wav'); x = x[int(CUT[k][1] * r):int(CUT[k][2] * r)]
    else: x, r = sf.read(f or f'{N}/{k}_1.wav')
    assert r == R; x = level(trim(x), -19 if own else -20)
    if own and not f: sf.write(f'{g}/{k}.wav', x, R)
    J.append(dict(scene=s, name=k, start=round(t, 3), end=round(t + len(x) / R, 3))); P += [x, np.zeros(int(gap * R))]; t += (len(P[-2]) + len(P[-1])) / R
y = np.concatenate(P); y = np.tanh(y * 1.1) / 1.1; sf.write(f'{O}/full.wav', y, R); json.dump(J, open(f'{O}/lines.json', 'w'), indent=0)
for j in J: print(j['scene'], j['name'], j['start'], j['end'])
print('total', round(t, 2))
