# python clock.py <voices.wav> <lines.json> <hear.txt>   Writes clock.json (film time -> scene and its own time), captions.json and talk.json (mouth openings of each character's line).
# K = per scene [film time > scene time] pairs, mostly word starts; smoothed so motion never jerks. Same method as ../golf/clock.py. hear.txt = word timings from special-delivery/voice/hear.py.
import json, os, sys, re, wave, numpy as np
V, J, HR = map(os.path.abspath, sys.argv[1:4]); os.chdir(os.path.dirname(os.path.abspath(__file__))); P = lambda s: [tuple(map(float, p.split('>'))) for p in s.split()]
K = {1: P("0>0 1.24>1.38 2.42>2.73 3.38>3.68 3.86>4.12 4.9>5.5 5.66>5.9 6.26>6.75 6.75>7.5 7.4>8.2 8.1>8.95 8.9>9.3 10.46>9.8 11.6>10.2 12.05>10.6 13.71>12.2"),
 2: P("13.71>0 14.3>.45 14.78>.95 15.58>1.96 16.26>2.6 16.54>3.0 16.96>3.55 17.3>4.55 17.84>5.7 19.18>6.65 19.4>6.88 20.3>7.9 20.75>8.5 21.6>9.1 22.7>9.95 23.66>11.3"),
 3: P("23.66>0 24.66>1.23 25.54>2.05 26.2>2.55 26.8>3.1 27.4>3.6 27.95>3.98 28.5>4.35 29.2>4.8 29.84>5.4 30.76>6.4 31.36>7.2 31.7>7.96 32.4>8.6 33.2>9.3 33.6>9.7 35.14>10.6"),
 4: P("35.14>0 35.4>.25 35.9>.85 36.2>1.5 36.75>2.2 37.2>2.8 37.7>3.4 38.2>3.85 38.7>4.2 39.2>4.55 40.3>5.3 40.72>5.95 41.2>6.5 41.5>6.95 42.3>7.8 43.06>8.8 43.9>10.1 44.4>10.85 45.1>11.4 47.35>13.6"),
 5: P("47.35>0 47.96>.5 48.36>.86 48.92>1.5 49.3>1.92 49.84>2.7 50.4>3.7 50.74>4.45 51.36>5.2 51.9>5.95 52.4>6.7 52.8>7.5 53.38>8.6 54.0>9.4 54.5>10.2 55.02>11.0 55.5>11.6 56.65>13.4")}
L = json.load(open(J)); w = [(a, float(s)) for a, s in re.findall(r'(\S+?)@([\d.]+)-[\d.]+', open(HR).read())]
SAID = """In|1968,|a small|town|snack|maker|named|Arthur|filled|every|chip|bag|only|halfway!||And|the rest?|He|pumped|it|full|of|gas.||Hey!|This|bag’s|half|empty!||Customers|felt|cheated.|They|called|him a|scammer,|selling|expensive|air.||He’s|selling|us|air!||Across|town,|a giant|snack|company|packed|their|bags|to the|absolute|brim.||No|wasted|space!|No|fake|air!||And|almost|overnight,|they|stole|nearly|all of|Arthur’s|customers!||Then|both|brands|loaded|thousands|of|boxes|onto|delivery|trucks,|bound|for|bumpy|mountain|roads.||Faster!|Faster!||But|inside|the|rival’s|overstuffed|bags,|the|chips|slammed|together|with|every|single|bump!||Oh|no.|My|chips!||Worse|yet,|trapped|air|turned|the|rival’s|chips|soggy|and|stale|before|they|even|hit|the|shelves.||It’s|all|crumbs!||But|when|stores|opened|Arthur’s|half-|empty|bags,|every|single|chip|came|out|crisp|and|unbroken!||Whoa!|Not|one|broken|chip!||See,|Arthur’s|air|was|actually|pure|nitrogen.|A|protective|pillow|that|blocked|oxygen|and|cushioned|every|bump.||Today,|snack|companies|all|over|the|world|use|the|same|trick.||Told|you|it|wasn’t|just|air."""
caps = []; i = 0; b = 0
for c in SAID.split('|'):
    if not c: b += 1; caps.append(["", round(L[b - 1]["end"] + .02, 3)]); continue
    t = w[i][1]
    if i and SAID and not caps[-1][0]: t = max(t if t > L[b]["start"] else 0, L[b]["start"] + .02)  # first word of a line starts with the line
    caps.append([c, round(max(t, caps[-1][1] + .04 if caps else 0), 3)]); i += len(c.split())
assert i == len(w), (i, len(w)); caps.append(["", L[-1]["end"]]); assert all(a[1] < q[1] for a, q in zip(caps, caps[1:])), [a for a, q in zip(caps, caps[1:]) if a[1] >= q[1]]
json.dump(caps, open("captions.json", "w"), ensure_ascii=False)
f = wave.open(V); R = f.getframerate(); x = np.frombuffer(f.readframes(f.getnframes()), '<i2') / 32768; T = []
for l in L:
    if l["name"][0].isdigit(): continue
    e = np.array([np.sqrt((x[int((l["start"] + k * .04) * R):int((l["start"] + k * .04 + .04) * R)] ** 2).mean()) for k in range(int((l["end"] - l["start"]) / .04))]); e /= np.percentile(e, 92); T.append(dict(name=l["name"], start=l["start"], end=l["end"], open=[.15 if v < .22 else .5 if v < .5 else .8 if v < .8 else 1 for v in e]))
json.dump(T, open("talk.json", "w")); H = .01; out = []
for s, k in K.items():
    a, b = k[0][0], k[-1][0]; n = round((b - a) / H) + 1; A = np.zeros((n, n)); r = np.zeros(n)
    for x0, y in k: i = (x0 - a) / H; j = min(int(i + 1e-9), n - 2); f = i - j; q = 1e6 if x0 in (a, b) else 1; v = np.zeros(n); v[j], v[j + 1] = 1 - f, f; A += q * np.outer(v, v); r += q * y * v
    D = np.diff(np.eye(n), 2, axis=0); A += 3000 * D.T @ D; y = np.linalg.solve(A, r); g = np.diff(y) / H; e = [abs(np.interp(x0, a + H * np.arange(n), y) - q) for x0, q in k]
    print(f"scene {s}: {a:.2f}-{b:.2f}s  speed {g.min():.2f}-{g.max():.2f}x  worst word error {max(e):.3f}s at {k[int(np.argmax(e))]}"); assert g.min() > .2; out.append(dict(scene=s, start=a, end=b, step=H, t=[round(max(0, float(v)), 4) for v in y]))
json.dump(out, open("clock.json", "w"))
