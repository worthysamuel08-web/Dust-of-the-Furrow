# python build.py <seconds>   Cuts the takes into lines, sets the pauses, evens the loudness and writes full.mp3 + lines.json (needs faster-whisper for the check).
import json, re, subprocess, sys, numpy as np
from faster_whisper import WhisperModel
SR = 48000
def load(f, sr=SR): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
src = {k: load(k + ".mp3") for k in ("charon", "boss1", "man1")}; N, R, M = "charon", "boss1", "man1"
# scene, take, start, end, pause after (film time), text
E = [(1, N, .0, 1.98, .08, "A man beats his golf ball with a hammer."), (1, N, 2.42, 4.78, .10, "In one minute, he'll bet everything on it."), (1, R, .0, 1.24, .85, "You're ruining it!"), (1, N, 5.37, 6.32, .16, "The man hits it again."),
 (2, N, 6.95, 9.36, .07, "The rich man's ball cost a thousand dollars."), (2, N, 9.48, 10.63, .12, "It's smooth as a mirror."), (2, N, 11.18, 12.62, .07, "The other is from the clearance bin."), (2, N, 12.98, 13.94, .10, "It came with one dent."), (2, N, 14.32, 15.57, .22, "He wants three hundred more."),
 (3, R, 2.45, 4.35, .55, "Longest shot wins my car."), (3, R, 5.3, 7.85, .24, "Lose, and I get your house."), (3, N, 16.22, 17.07, .10, "He swings first."), (3, N, 17.44, 18.61, .14, "A perfect hit!"), (3, N, 19.24, 21.4, .18, "Then his ball gives up, and drops."),
 (4, N, 22.06, 24.81, .10, "You see, air lets go of a smooth ball early."), (4, N, 25.16, 26.65, .08, "That leaves a big hole behind it,"), (4, N, 26.97, 28.55, .16, "and the hole drags it back."),
 (5, N, 29.15, 31.15, .08, "But dents make the air hug the ball."), (5, N, 31.66, 32.34, .12, "Tiny hole."), (5, N, 32.86, 33.55, .24, "Long flight."),
 (6, N, 34.36, 35.28, .10, "The man swings."), (6, N, 35.56, 37.62, .10, "His ugly ball goes twice as far."), (6, N, 38.02, 41.0, .16, "It flies past the flag and smacks into his new car."), (6, R, 9.0, 10.3, .70, "You dented it!"), (6, N, 41.66, 42.79, .16, "The man picks up his hammer."), (6, M, .0, 1.67, .08, "Now it'll go faster.")]
gaps = sum(e[4] for e in E); sp = sum(e[3] - e[2] for e in E); T = float(sys.argv[1]); k = sp / (T - gaps); print("speech %.2f gaps %.2f tempo %.3f" % (sp, gaps, k)); out = []; t = 0; L = []
for sc, f, a, b, g, txt in E:
    x = src[f][int(a * SR):int(b * SR)].copy(); x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={k}", "-f", "f32le", "-"], input=x.tobytes(), capture_output=True).stdout, np.float32).copy()
    n = len(x) // 480; e = np.sqrt((x[:n * 480].reshape(n, 480) ** 2).mean(1)); x *= (.125 if f == N else .14) / np.sqrt((e[e > e.max() * .1] ** 2).mean()); r = int(.006 * SR); x[:r] *= np.linspace(0, 1, r); x[-2 * r:] *= np.linspace(1, 0, 2 * r)
    L.append(dict(scene=sc, take=f, src=[a, b], tempo=round(k, 5), start=round(t, 3), end=round(t + len(x) / SR, 3), text=txt)); out += [x, np.zeros(int(g * SR), np.float32)]; t += len(x) / SR + g
y = np.concatenate(out); subprocess.run("ffmpeg -v error -y -f f32le -ar 48000 -ac 1 -i - -af loudnorm=I=-16:TP=-2,aresample=48000 -b:a 192k full.mp3".split(), input=y.tobytes(), check=True)
print("total %.2f" % t); z = load("full.mp3", 16000); m = WhisperModel("base.en", device="cpu", compute_type="int8"); W = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("$1,000", "a thousand dollars").replace("300", "three hundred")).split()
for l in L:
    c = np.concatenate([np.zeros(4000, np.float32), z[int(l["start"] * 16000):int((l["end"] + .03) * 16000)], np.zeros(8000, np.float32)]); w = [w for s in m.transcribe(c, language="en", word_timestamps=True)[0] for w in s.words]; l["heard"] = [[q.word.strip(), round(max(l["start"], l["start"] + float(q.start) - .25), 2)] for q in w]; h = ' '.join(q.word.strip() for q in w)
    print("%d %6.2f-%5.2f %s%s" % (l["scene"], l["start"], l["end"], l["text"], "" if W(h) == W(l["text"]) else "   <- HEARD: " + h))
json.dump(dict(total=round(t, 3), lines=L), open("lines.json", "w"), indent=1)
