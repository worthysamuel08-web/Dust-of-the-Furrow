# voice.py <out.wav> <file.wav[:tempo[:gap after, s]]> ...: trims each take, tightens its pauses, speeds it up at the same pitch, sets level, joins. Takes: ../chips/voice/own_voice.py. Never commit the recordings.
import sys, subprocess, numpy as np, soundfile as sf
R = 24000
def trim(x):
    e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); k = np.where(e > max(e) * .03)[0]; x = x[max(0, k[0] - 480):k[-1] + 1900].copy(); x[:240] *= np.linspace(0, 1, 240); x[-240:] *= np.linspace(1, 0, 240); return x
def tight(x, keep):  # shorten every quiet gap inside a line to `keep` seconds
    e = np.sqrt(np.convolve(x ** 2, np.ones(360) / 360, 'same')); q = e < max(e) * .045; out = []; i = 0; k = int(keep * R); f = 120
    while i < len(x):
        j = i
        while j < len(x) and q[j] == q[i]: j += 1
        seg = x[i:j]
        if q[i] and j - i > k:
            h = k // 2; a, b = seg[:h].copy(), seg[-h:].copy(); a[-f:] *= np.linspace(1, 0, f); b[:f] *= np.linspace(0, 1, f); seg = np.concatenate([a, b])
        out.append(seg); i = j
    return np.concatenate(out)
def faster(x, v):  # same pitch, quicker
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'rubberband=tempo={v}' if RB else f'atempo={v}', '-f', 'f32le', '-'], input=x.astype('f4').tobytes(), capture_output=True, check=True); return np.frombuffer(p.stdout, 'f4').astype(float)
RB = b' rubberband ' in __import__('subprocess').run(['ffmpeg', '-hide_banner', '-filters'], capture_output=True).stdout
def level(x, db): e = np.sqrt(np.convolve(x ** 2, np.ones(2400) / 2400, 'same')); return x * 10 ** (db / 20) / np.sqrt((e[e > max(e) * .25] ** 2).mean())
P = []; t = 0
for q in sys.argv[2:]:
    f, v, gap = (q.split(':') + ['1.3', '.1'])[:3] if q.count(':') < 2 else q.split(':'); x, r = sf.read(f); assert r == R
    x = level(faster(tight(trim(x), .09), float(v)), -20); print(f, round(t, 3), round(t + len(x) / R, 3)); P += [x, np.zeros(int(float(gap) * R))]; t += (len(P[-2]) + len(P[-1])) / R
y = np.concatenate(P); sf.write(sys.argv[1], np.tanh(y * 1.1) / 1.1, R)
