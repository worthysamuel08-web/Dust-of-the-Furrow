# python mix-film.py <voices.wav> <out.wav>   Whole-film sound: quiet music (sfx/music.mp3) dipping under final voices on top, every scene's effect rows (mix1-5.sh) moved to film time by clock.json.
import json, re, subprocess, sys, os, bisect
voice, out = map(os.path.abspath, sys.argv[1:3]); os.chdir(os.path.dirname(os.path.abspath(__file__))); C = {c["scene"]: c for c in json.load(open("clock.json"))}
def film(s, t): c = C[s]; i = min(bisect.bisect_left(c["t"], t), len(c["t"]) - 1); return c["start"] + i * c["step"] + max(0, t - c["t"][-1])
R = {n: re.findall(r'"([a-z0-9-]+ [\d. ]+)"', ''.join(l for l in open(f"mix{n}.sh") if l.startswith("rows"))) for n in range(1, 6)}
E = C[5]["end"]; a = ["-i", voice]; f = m = ""; i = 1
for s, rows in R.items():
    for r in rows:
        n, v, d, fi, l = r.split(); d, l = float(d) / 1000, float(l); x = film(s, d)
        if x >= C[s]["end"] - .02: continue
        if l > 1.8: l = film(s, min(d + l, C[s]["t"][-1])) - x + .12  # beds follow the clock and overlap the next scene slightly
        fo = min(.12, l / 3); a += ["-stream_loop", "-1"] if l > 5 else []; a += ["-i", f"sfx/{n}.mp3"]
        f += f"[{i}]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{l:.3f},volume={v},afade=t=in:d={fi},afade=t=out:st={l - fo:.3f}:d={fo:.3f},adelay={x * 1000:.0f}:all=1[x{i}];"; m += f"[x{i}]"; i += 1
a += ["-i", "sfx/music.mp3"]; mus = f"[{i}]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-29:TP=-6,aresample=48000,apad=whole_dur={E},atrim=0:{E}[mu0];[k2]apad=whole_dur={E}[k3];[mu0][k3]sidechaincompress=threshold=0.02:ratio=3:attack=20:release=350[mu];"
G = f + mus + f"{m}amix=inputs={i - 1}:normalize=0[fx0];[0]aformat=sample_rates=48000:channel_layouts=stereo,apad=pad_dur=1,asplit=3[v][k][k2];[fx0][k]sidechaincompress=threshold=0.025:ratio=5:attack=8:release=160[fx];[v][fx][mu]amix=inputs=3:duration=longest:normalize=0,atrim=0:{E},afade=t=out:st={E - .06}:d=0.06"
raw = subprocess.run(["ffmpeg", "-hide_banner", "-y", *a, "-filter_complex", G + ",loudnorm=I=-14:TP=-1.5:print_format=json[o]", "-map", "[o]", "-f", "null", "-"], capture_output=True, text=True); assert raw.returncode == 0, raw.stderr[-2000:]
q = json.loads(raw.stderr[raw.stderr.rindex("{"):raw.stderr.rindex("}") + 1])
subprocess.run(["ffmpeg", "-v", "error", "-y", *a, "-filter_complex", G + f",loudnorm=I=-14:TP=-1.5:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']},aresample=48000[o]", "-map", "[o]", out], check=True); print(i - 1, "effects")
