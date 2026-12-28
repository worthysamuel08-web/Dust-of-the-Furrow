# place.py <takes dir> <sfx dir> <out.wav>: puts every line on its joke, writes cel/voice.js (mouths and captions) and the final sound mix.
import sys, os, json, wave, subprocess, numpy as np
D, S, OUT = sys.argv[1:4]; SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); BO, PI_ = '08+09+10+12+16+19', '07+11+13+14+15+17+20'
LEN = {1: 14 + 14/24, 2: 202/24, 3: 14.0, 4: 305/24}; OFF = {1: 0, 2: LEN[1], 3: LEN[1]+LEN[2], 4: LEN[1]+LEN[2]+LEN[3]}
# scene, who, take, from, to, at (scene time), speed, level, captions [(source time, words)]
CUES = [
 (1, 'pip', '01', .0, 1.16, .06, 1, 1, [(.45, "WE'RE"), (.62, 'FALLING!')]), (1, 'pip', '01', 1.40, 2.34, 1.28, 1, 1, [(1.42, "WE'RE"), (1.62, 'FALLING!')]),
 (1, 'bolt', '02', 0, 1.42, 3.12, 1.05, 1, [(0, "WE'RE NOT"), (.42, 'FALLING,'), (1.04, 'PIP.')]), (1, 'bolt', '02', 1.78, 3.12, 4.52, 1.14, 1, [(1.8, "WE'RE"), (2.36, 'DELIVERING.')]), (1, 'bolt', '02', 3.86, 4.63, 5.78, 1, 1, [(3.88, 'DOWNWARDS.')]),
 (1, 'pip', '03', .2, 1.34, 7.04, 1.05, 1.1, [(.22, 'THEN'), (.52, 'STEER!')]), (1, 'bolt', '04', .16, 2.44, 8.42, 1.36, 1, [(.18, 'I'), (.56, 'AM'), (1.14, 'STEERING!')]), (1, 'bolt', '05', .04, .61, 14.42, 1, 1.5, [(.06, '...HUH.')]),
 (2, 'pip', '06', 0, .56, .42, 1, .9, [(0, 'BOLT?')]), (2, 'pip', '06', 1.06, 2.29, 1.02, 1.2, .95, [(1.1, 'WHY DID'), (1.52, 'IT GET DARK?')]), (2, 'pip', PI_, 0, 1.58, 2.90, 1.38, 1.1, [(0, 'IT WANTS'), (.54, 'THE PARCEL!')]),
 (2, 'bolt', BO, 0, 3.2, 4.06, 1.32, 1.1, [(0, 'NOBODY'), (.74, 'TOUCHES'), (1.26, 'THE MAIL'), (1.82, 'BUT THE'), (2.46, 'CUSTOMER!')]),
 (3, 'bolt', BO, 4.32, 4.88, .45, 1, 1, [(4.36, 'GOT IT!')]), (3, 'bolt', BO, 5.9, 6.26, 3.0, 1, 1, [(5.94, 'PIP!')]), (3, 'bolt', BO, 6.44, 7.88, 3.36, 1.16, 1.1, [(6.48, 'YOU HAVE'), (6.86, 'TO FLY!')]),
 (3, 'pip', PI_, 3.06, 4.6, 4.60, 1.12, 1.1, [(3.1, "I'M SCARED"), (3.56, 'OF'), (3.76, 'FLYING!')]), (3, 'bolt', BO, 8.92, 9.52, 6.02, 1, .9, [(8.96, 'PIP...')]), (3, 'bolt', BO, 9.76, 11.08, 6.68, 1.16, 1.1, [(9.8, "YOU'RE AN"), (10.24, 'OWL!')]),
 (3, 'pip', PI_, 5.76, 6.24, 9.33, .9, .8, [(5.8, '...OH.')]), (3, 'pip', PI_, 7.22, 8.26, 11.48, .92, 1.1, [(7.26, "I'M"), (7.48, 'FLYING!')]),
 (4, 'pip', PI_, 9.06, 10.0, .42, 1, .95, [(9.1, 'SO WHO IS'), (9.5, 'IT FOR?')]), (4, 'bolt', BO, 11.84, 12.32, 2.58, 1, 1, [(11.88, 'OH!')]), (4, 'bolt', BO, 12.56, 14.3, 3.0, 1.14, 1, [(12.6, 'MY NEW'), (13.1, 'STEERING WHEEL!')]),
 (4, 'pip', PI_, 10.72, 12.3, 4.56, 1.12, 1.1, [(10.76, 'YOU'), (11.2, 'ORDERED IT?!')]), (4, 'ship', '18', .02, .6, 7.68, 1.12, .95, [(.04, 'SIR,')]), (4, 'ship', '18', .94, 2.18, 8.22, 1.16, .95, [(.96, 'YOU FORGOT'), (1.4, 'TO SIGN.')]),
 (4, 'bolt', BO, 15.28, 16.3, 10.64, 1.45, 1, [(15.3, 'OOH!')]), (4, 'pip', PI_, 12.88, 13.36, 11.38, 1, .9, [(12.9, 'NO.')])]
PITCH = dict(bolt=1, pip=1.04, ship=1.32)
total = sum(LEN.values()); N = int(total*SR)+1; V = np.zeros(N); env = {s: {} for s in LEN}; cap = {s: [] for s in LEN}
for sc, who, take, a, b, at, sp, g, caps in CUES:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{D}/{take}.wav', '-af', f'atrim={a}:{b},asetpts=N/SR/TB,aresample={SR},highpass=f=75,rubberband=tempo={sp}:pitch={PITCH[who]}:formant=preserved:pitchq=quality', '-f', 'f32le', '-ac', '1', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, '<f4').astype(float); x = np.tanh(1.6*x/np.abs(x).max()); n = SR//100; x[:n//2] *= np.linspace(0, 1, n//2); x[-4*n:] *= np.linspace(1, 0, 4*n)
    r = np.sqrt((x[np.abs(x) > .05]**2).mean()); x *= .20*g/r; real = OFF[sc]+at-(1.4 if sc == 1 and at > 10.6 else 0); i = int(real*SR); x = x[:N-i]; V[i:i+len(x)] += x
    e = env[sc].setdefault(who, {}); m = len(x)/SR; ee = [np.sqrt((x[int(q*SR/24):int((q+1.4)*SR/24)]**2).mean()) for q in range(int(m*24))]; top = max(ee)
    f0 = at*24
    for q, v in enumerate(ee): e[round(f0+q)] = round(float((v/top)**.75), 2) if v > .07*top else 0
    for j, (t0, w) in enumerate(caps): t1 = caps[j+1][0] if j+1 < len(caps) else None; cap[sc].append([round(at+(t0-a)/sp, 2), round(at+(t1-a)/sp, 2) if t1 else round(at+m+.22, 2), w, who])
for s in cap:
    for p, q in zip(cap[s], cap[s][1:]): p[1] = min(p[1], q[0])
open(f'{HERE}/../cel/voice.js', 'w').write('// made by voice/place.py: how open each mouth is, frame by frame, and when each word is spoken\nconst VOX = '+json.dumps(env, separators=(',', ':'))+';\nconst WORDS = '+json.dumps(cap, separators=(',', ':'))+';\nconst vox = s => (w, t) => { const e = VOX[s][w] || {}, k = t*24, i = Math.floor(k), a = e[i] || 0, b = e[i+1] || 0; return a+(b-a)*(k-i); };\n')
def rd(f): w = wave.open(f); return np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2)/32768
F = np.zeros((N, 2))
for s in LEN:
    x = rd(f'{S}/cel{s}.wav')
    if s == 1: x = np.concatenate([x[:int(10.6*SR)], x[int(12*SR):]])
    x = x[:int(LEN[s]*SR)].copy(); k = SR//50; x[-k:] *= np.linspace(1, 0, k)[:, None]; i = int(OFF[s]*SR); F[i:i+len(x)] += x[:N-i]
mu = rd(f'{S}/score.wav')[:N]; mu = np.pad(mu, ((0, N-len(mu)), (0, 0)))
# effects step back while somebody speaks
k = SR//100; lev = np.array([np.sqrt((V[i:i+k]**2).mean()) for i in range(0, N, k)]); tgt = np.where(lev > .02, .30, 1.0); g = np.ones(len(tgt)); c = 1.0; g2 = np.ones(len(tgt)); c2 = 1.0
for i, t in enumerate(tgt): c += (t-c)*(.45 if t < c else .06); g[i] = c; c2 += ((.5 if t < 1 else 1)-c2)*(.25 if t < 1 else .035); g2[i] = c2
F *= np.interp(np.arange(N), np.arange(len(g))*k, g)[:, None]*.62; F += mu*np.interp(np.arange(N), np.arange(len(g2))*k, g2)[:, None]*.60; M_ = V[:, None]*1.25+F; M_ = np.tanh(M_*1.1)
print('voice vs effects while speaking (dB):', round(20*np.log10(np.sqrt((V[np.abs(V) > .02]**2).mean())*1.25/np.sqrt((F[np.abs(V) > .02]**2).mean())), 1)); M_ *= .85/np.abs(M_).max()
w = wave.open(OUT, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((M_*32767).astype('<i2').tobytes()); w.close()
v = wave.open(OUT.replace('.wav', '-voice.wav'), 'wb'); v.setnchannels(1); v.setsampwidth(2); v.setframerate(SR); v.writeframes((np.clip(V*2, -1, 1)*32767).astype('<i2').tobytes()); v.close()
