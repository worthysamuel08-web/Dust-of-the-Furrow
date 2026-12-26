# python mix-film.py <out.wav>   Whole-film sound: final voices on top, every scene's effect rows (mix2-5.sh) moved to film time by clock.json.
import json, re, subprocess, sys, os, bisect
out = os.path.abspath(sys.argv[1]); os.chdir(os.path.dirname(os.path.abspath(__file__))); C = {c["scene"]: c for c in json.load(open("clock.json"))}
def film(s, t): c = C[s]; i = min(bisect.bisect_left(c["t"], t), len(c["t"]) - 1); return c["start"] + i * c["step"] + max(0, t - c["t"][-1])
R = {1: ["wind 0.3 0 0.05 9.7", "pour 0.55 0 0.01 1.9", "can-drop 0.22 2190 0.005 0.6", "match 1.2 3560 0.01 0.9", "ignite 1.0 4440 0.01 1.4", "swoosh 0.25 4960 0.02 0.5", "snow-steps 2.2 2030 0.01 1.2", "snow-steps 1.1 4920 0.01 0.6", "campfire 0.15 4600 0.25 5.1"]}
for n in range(2, 6): R[n] = re.findall(r'"([a-z-]+ [\d. ]+)"', re.search(r"rows=\((.*?)\)\n", open(f"mix{n}.sh").read(), re.S)[1])
for n in range(-2, 6):
    for b in (9928.6, 9833.3): t = b + n * 357.143; R[3] += [f"knock {.35 if t < 9500 else 1.25 if t > 10700 else .85} {t} 0.002 0.12", f"pipe {.04 if t < 9500 else .1} {t} 0.002 0.14"]
E = C[5]["end"]; a = ["-i", "voice/full.mp3"]; f = m = ""; i = 1
for s, rows in R.items():
    for r in rows:
        n, v, d, fi, l = r.split(); d, l = float(d) / 1000, float(l); x = film(s, d)
        if x >= C[s]["end"] - .02: continue
        if l > 1.8: l = film(s, min(d + l, C[s]["t"][-1])) - x + .12  # beds follow the clock and overlap the next scene slightly
        fo = min(.12, l / 3); a += ["-stream_loop", "-1"] if l > 5 else []; a += ["-i", f"sfx/{n}.mp3"]
        f += f"[{i}]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{l:.3f},volume={v},afade=t=in:d={fi},afade=t=out:st={l - fo:.3f}:d={fo:.3f},adelay={x * 1000:.0f}:all=1[x{i}];"; m += f"[x{i}]"; i += 1
G = f + f"{m}amix=inputs={i - 1}:normalize=0[fx0];[0]aformat=sample_rates=48000:channel_layouts=stereo,volume=1.5:enable='between(t,37.16,37.72)',apad=pad_dur=1,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.025:ratio=5:attack=8:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:{E},afade=t=out:st={E - .06}:d=0.06"
raw = subprocess.run(["ffmpeg", "-hide_banner", "-y", *a, "-filter_complex", G + ",loudnorm=I=-14:TP=-1.5:print_format=json[o]", "-map", "[o]", "-f", "null", "-"], capture_output=True, text=True); assert raw.returncode == 0, raw.stderr[-2000:]
q = json.loads(raw.stderr[raw.stderr.rindex("{"):raw.stderr.rindex("}") + 1])
subprocess.run(["ffmpeg", "-v", "error", "-y", *a, "-filter_complex", G + f",loudnorm=I=-14:TP=-1.5:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']},aresample=48000[o]", "-map", "[o]", out], check=True); print(i - 1, "effects")
