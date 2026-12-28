# hear.py files...: words with times, pitch (Hz), loudness; to check takes without ears
import sys, wave, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('small.en', device='cpu', compute_type='int8')
for f in sys.argv[1:]:
    w = wave.open(f); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768; n = sr // 50; e = np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0, len(x)-n, n)]); on = e > .012; seg = []; s = None; gap = 0
    for i, v in enumerate(on):
        if v: s = i if s is None else s; gap = 0
        elif s is not None:
            gap += 1
            if gap > 12: seg.append((s, i-gap+1)); s = None
    if s is not None: seg.append((s, len(on)))
    def f0(a, b):
        r = []
        for i in range(a*n, b*n-1200, 600):
            q = x[i:i+1200]*np.hanning(1200)
            if np.sqrt((q**2).mean()) < .02: continue
            c = np.correlate(q, q, 'full')[1199:]; lo, hi = sr//700, sr//65; k = lo+c[lo:hi].argmax()
            if c[k] > .45*c[0]: r.append(sr/k)
        return int(np.median(r)) if r else 0
    print(f.split('/')[-1], f'{len(x)/sr:.2f}s', [(round(a/50, 2), round(b/50, 2), f0(a, b), round(float(e[a:b].max()), 2)) for a, b in seg])
    y = np.interp(np.arange(0, len(x), sr/16000), np.arange(len(x)), x).astype('float32'); S, _ = m.transcribe(y, word_timestamps=True); print('   ', ' '.join(f'{q.word.strip()}@{q.start:.2f}-{q.end:.2f}' for g in S for q in g.words), flush=True)
