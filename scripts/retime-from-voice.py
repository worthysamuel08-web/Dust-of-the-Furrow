#!/usr/bin/env python3
"""Re-time a short to an external voice-over (e.g. an ElevenLabs take).

Takes a finished narration file, measures every word with faster-whisper, matches the words
to the short's script (the NARRATION list in its build script), and rewrites the short's
timing.json so scenes, captions and sound effects follow the new voice. The voice file is
loudness-normalised and copied to public/<short>/voice.mp3 (the old Piper track is kept as voice-piper.mp3).

Usage:
  HF_HUB_DISABLE_XET=1 /home/user/tts/venv/bin/python3 scripts/retime-from-voice.py nyos path/to/voice.mp3 [--lead 0.3] [--tail 0.9]
"""
import argparse
import difflib
import importlib.util
import json
import pathlib
import re
import shutil
import subprocess

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 16000


def load_script(short):
    spec = importlib.util.spec_from_file_location("b", ROOT / "scripts" / f"build-{short}-audio.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m.NARRATION


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("short")
    ap.add_argument("voice")
    ap.add_argument("--lead", type=float, default=0.3, help="silence added before the first word")
    ap.add_argument("--tail", type=float, default=0.9, help="seconds kept after the last word")
    a = ap.parse_args()
    out_dir = ROOT / "public" / a.short
    timing_path = ROOT / "src" / "shorts" / a.short / "timing.json"
    narration = load_script(a.short)

    # 1. normalise: trim leading silence, add the lead, loudness to -15 LUFS, 48 kHz stereo
    voice = out_dir / "voice.mp3"
    if voice.exists() and not (out_dir / "voice-piper.mp3").exists():
        shutil.copy(voice, out_dir / "voice-piper.mp3")
    tmp = out_dir / ".voice-new.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.voice, "-af",
                    f"silenceremove=start_periods=1:start_threshold=-50dB,adelay={int(a.lead * 1000)}:all=1,"
                    "loudnorm=I=-15:TP=-1.5:LRA=8,aresample=48000", "-ac", "2", "-b:a", "192k", str(tmp)], check=True)

    # 2. measure the words
    from faster_whisper import WhisperModel
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(tmp), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    segs, _ = model.transcribe(audio, word_timestamps=True, beam_size=5, language="en")
    clean = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
    heard = [(clean(w.word), w.start, w.end) for s in segs for w in s.words if clean(w.word)]

    # 3. match to the script; words the recogniser wrote differently (1,746 → "1746") are interpolated
    script = [(w, bi, pi) for bi, (_, parts) in enumerate(narration) for pi, (text, _) in enumerate(parts) for w in text.split()]
    sa, ha = [clean(w) for w, _, _ in script], [h[0] for h in heard]
    real = [None] * len(script)
    blocks = difflib.SequenceMatcher(None, sa, ha, autojunk=False).get_matching_blocks()
    for blk in blocks:
        for k in range(blk.size):
            real[blk.a + k] = heard[blk.b + k][1:]
    for i in range(len(real)):
        if real[i]:
            continue
        prev = next((real[j][1] for j in range(i - 1, -1, -1) if real[j]), a.lead)
        nxt_i = next((j for j in range(i + 1, len(real)) if real[j]), None)
        nxt = real[nxt_i][0] if nxt_i is not None else prev + 0.5
        span = [j for j in range(i, len(real)) if not real[j]]
        n = len([j for j in span if nxt_i is None or j < nxt_i])
        step = max(0.05, (nxt - prev) / (n + 1))
        real[i] = (prev + step * 0.5, prev + step)
    for i in range(1, len(real)):  # in order, never zero length
        s0 = max(real[i][0], real[i - 1][0] + 0.02)
        real[i] = (s0, max(real[i][1], s0 + 0.08))
    matched = sum(b.size for b in blocks)
    print(f"aligned: {matched}/{len(script)} script words heard")

    # 4. rebuild beats: each scene starts at its first word, ends where the next one starts
    beats, k = [], 0
    for bi, (bid, parts) in enumerate(narration):
        beat = {"id": bid, "parts": [], "words": []}
        for pi, (text, _) in enumerate(parts):
            ws = text.split()
            times = real[k:k + len(ws)]
            beat["parts"].append({"text": text, "start": round(times[0][0], 3), "end": round(times[-1][1], 3)})
            beat["words"] += [{"text": w, "start": round(s, 3), "end": round(e, 3)} for w, (s, e) in zip(ws, times)]
            k += len(ws)
        beat["start"] = beat["parts"][0]["start"]
        beats.append(beat)
    total = real[-1][1] + a.tail
    for i, b in enumerate(beats):
        b["end"] = beats[i + 1]["start"] if i + 1 < len(beats) else round(total, 3)
    # trim the voice file to the new total
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-t", f"{total:.3f}", "-c", "copy", str(voice)], check=True)
    tmp.unlink()
    timing_path.write_text(json.dumps({"total": round(total, 3), "beats": beats}, indent=1) + "\n")
    for b in beats:
        print(f"{b['id']:6s} {b['start']:6.2f}–{b['end']:6.2f}  {' '.join(p['text'] for p in b['parts'])}")
    print(f"TOTAL {total:.1f}s")


if __name__ == "__main__":
    main()
