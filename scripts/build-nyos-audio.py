#!/usr/bin/env python3
"""Build all audio for the short "TRUE STORY: The Lake That Killed a Village in One Night" (Lake Nyos, 1986).

1. Speaks every beat of NARRATION with Piper, lays the parts out with their pauses
   -> public/nyos/voice.mp3 (one track for the whole short).
2. Measures every spoken word with faster-whisper (for the word-by-word captions).
3. Synthesises the music bed and the sound effects with ffmpeg (no downloads)
   -> public/nyos/*.mp3
4. Writes src/shorts/nyos/timing.json: per beat its start/end (seconds) and
   words [{text, start, end}], plus the total length.

Usage:  HF_HUB_DISABLE_XET=1 /home/user/tts/venv/bin/python3 scripts/build-nyos-audio.py
"""
import difflib
import json
import math
import os
import pathlib
import re
import subprocess
import tempfile
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "nyos"
TIMING = ROOT / "src" / "shorts" / "nyos" / "timing.json"
PIPER = os.environ.get("PIPER_BIN", "/home/user/tts/venv/bin/piper")
VOICES = pathlib.Path(os.environ.get("VOICES_DIR", "/home/user/tts/voices"))
MODEL = VOICES / "en_US-ryan-high.onnx"
SR = 48000
LEAD = 0.3   # silence before the first word
TAIL = 0.9   # the last scene cuts straight back into Scene 1 (loop)

# One entry per beat (= one picture). Each part: (text shown in captions, pause after it in seconds).
# Optional "say" overrides how a part is pronounced.
# The narration exactly as written in the brief, one entry per scene. Pauses follow the "…" in the script.
NARRATION = [
    ("s01", [("In one night, a lake killed 1,746 people…", 0.35), ("and nobody saw it coming.", 0.45)]),
    ("s02", [("It was 1986, in Cameroon.", 0.15), ("A busy market day.", 0.15), ("Everyone went to bed early.", 0.4)]),
    ("s03", [("Then, at 9:30 at night…", 0.35), ("a strange boom.", 0.6)]),
    ("s04", [("People and animals fell to the ground.", 0.6)]),
    ("s05", [("The next morning, the village was silent.", 0.6)]),
    ("s06", [("No fire.", 0.2), ("No flood.", 0.2), ("No wounds.", 0.3), ("So what happened?", 0.5)]),
    ("s07", [("The killer was hiding…", 0.35), ("in the lake.", 0.5)]),
    ("s08", [("Under the lake sits a sleeping volcano.", 0.15), ("It leaks gas into the water.", 0.4)]),
    ("s09", [("Like a soda bottle, filling up with fizz…", 0.3), ("for hundreds of years.", 0.45)]),
    ("s10", [("Then one night…", 0.35), ("the bottle popped.", 0.6)]),
    ("s11", [("The gas poured out.", 0.15), ("It's heavier than air, so it rolled down into the villages.", 0.45)]),
    ("s12", [("People breathed it…", 0.35), ("and had no air left.", 0.6)]),
    ("s13", [("Today, pipes slowly let the gas out, so it can't happen again.", 0.45)]),
    ("s14", [("And from the shore, it still looks…", 0.35), ("so calm.", 0.0)]),
]
SAY = {
    "In one night, a lake killed 1,746 people…": "In one night, a lake killed one thousand, seven hundred and forty-six people,",
    "It was 1986, in Cameroon.": "It was nineteen eighty-six, in Cameroon.",
    "Then, at 9:30 at night…": "Then, at nine thirty at night,",
}
LENGTH = 0.85  # "Speed: Fast"
PAUSE_SCALE = 0.7  # tighten every pause for the 45–48 s target


def sh(*args):
    subprocess.run(args, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def read_wav(path):
    with wave.open(str(path)) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if w.getnchannels() == 2:
            a = a.reshape(-1, 2).mean(axis=1)
    return a


def speak(text, tmp):
    spoken = SAY.get(text, text).replace("…", ",").replace("—", ",")
    raw, out = tmp / "raw.wav", tmp / "part.wav"
    subprocess.run([PIPER, "-m", str(MODEL), "-f", str(raw), "--length-scale", str(LENGTH), "--sentence-silence", "0.15"],
                   input=spoken, text=True, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    sh("ffmpeg", "-y", "-i", str(raw), "-af",
       "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
       f"equalizer=f=140:t=q:w=1:g=3,aecho=0.8:0.5:40:0.12,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=6,aresample={SR}",
       "-ac", "1", str(out))
    a = read_wav(out)
    fade = int(0.012 * SR)  # no clicks at the joins
    a[:fade] *= np.linspace(0, 1, fade)
    a[-fade:] *= np.linspace(1, 0, fade)
    return a


def write_mp3(a, path, kbps="160k"):
    with tempfile.TemporaryDirectory() as t:
        wav = pathlib.Path(t) / "s.wav"
        with wave.open(str(wav), "w") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
        sh("ffmpeg", "-y", "-i", str(wav), "-ac", "2", "-b:a", kbps, str(path))


def synth(path, expr, seconds, filters=""):
    cmd = ["ffmpeg", "-y", "-f", "lavfi", "-i", f"aevalsrc={expr}:s=48000:d={seconds}"]
    if filters:
        cmd += ["-af", filters]
    sh(*cmd, "-ac", "2", "-b:a", "128k", str(path))


def noise(path, color, seconds, filters, seed):
    sh("ffmpeg", "-y", "-f", "lavfi", "-i", f"anoisesrc=color={color}:sample_rate=48000:duration={seconds}:seed={seed}:amplitude=0.6",
       "-af", filters, "-ac", "2", "-b:a", "128k", str(path))


def pluck(f, s, d=0.9, a=0.3):
    """one marimba/piano-like note at time s (for aevalsrc expressions)"""
    return f"{a}*sin(2*PI*{f}*(t-{s}))*exp(-{1 / d * 3:.2f}*(t-{s}))*gte(t,{s})+{a * 0.3}*sin(2*PI*{f * 2}*(t-{s}))*exp(-{1 / d * 5:.2f}*(t-{s}))*gte(t,{s})"


def build_sfx(total):
    # eerie hum (scenes 1 + 14): two close low tones beating + a faint high whine
    synth(OUT / "hum.mp3", "'0.35*sin(2*PI*55*t)+0.3*sin(2*PI*55.7*t)+0.06*sin(2*PI*880*t+3*sin(2*PI*0.3*t))*(0.5+0.5*sin(2*PI*0.2*t))'", 8,
          "lowpass=f=2000,afade=t=in:d=1,afade=t=out:st=6.5:d=1.5")
    # deep drone (scene 7)
    synth(OUT / "drone.mp3", "'0.5*sin(2*PI*36.7*t)+0.25*sin(2*PI*73.4*t+0.5*sin(2*PI*0.25*t))+0.1*sin(2*PI*110*t)'", 6, "lowpass=f=500,afade=t=in:d=0.6,afade=t=out:st=4.8:d=1.2")
    # market: light music (pentatonic marimba loop) — chatter is built from voices in build_chatter()
    notes = [(523.25, 0.0), (659.25, 0.25), (783.99, 0.5), (659.25, 0.75), (880.0, 1.0), (783.99, 1.5), (659.25, 1.75), (587.33, 2.0), (523.25, 2.5), (440.0, 3.0), (523.25, 3.5)]
    marimba = "+".join(pluck(f, s + k * 4, 0.5, 0.22) for k in range(2) for f, s in notes)
    synth(OUT / "market_music.mp3", f"'{marimba}'", 8, "afade=t=out:st=7:d=1")
    # distant deep boom (scene 3)
    synth(OUT / "boom.mp3", "'0.95*sin(2*PI*(30*t+(55/6)*(1-exp(-6*t))))*exp(-1.6*t)'", 3.5, "lowpass=f=260,aecho=0.6:0.5:300:0.4")
    # wind: faint (scene 5) and rushing (scene 11)
    noise(OUT / "wind_soft.mp3", "pink", 6, "highpass=f=200,lowpass=f=1500,volume='0.25+0.1*sin(2*PI*t/2.5)':eval=frame,afade=t=in:d=1,afade=t=out:st=5:d=1", 5)
    noise(OUT / "wind_rush.mp3", "brown", 7, "lowpass=f=900,volume='0.9+0.3*sin(2*PI*t/1.6)':eval=frame,afade=t=in:d=0.8,afade=t=out:st=6:d=1", 9)
    # stamp (scene 6, x3)
    synth(OUT / "stamp.mp3", "'0.9*sin(2*PI*(70*t+(90/25)*(1-exp(-25*t))))*exp(-14*t)'", 0.5, "lowpass=f=900")
    noise(OUT / "stamp_snap.mp3", "white", 0.15, "highpass=f=1500,volume='0.8*exp(-40*t)':eval=frame", 11)
    # bubbling (scene 8): low random gloops
    gl = "+".join(f"0.3*sin(2*PI*({f}*(t-{s})+{f * 2}*(t-{s})*(t-{s})))*exp(-22*(t-{s}))*gte(t,{s})"
                  for f, s in [(180, 0.1), (240, 0.45), (150, 0.8), (210, 1.2), (170, 1.5), (260, 1.9), (190, 2.3), (230, 2.7), (160, 3.1), (220, 3.5), (200, 3.9)])
    synth(OUT / "bubbling.mp3", f"'{gl}'", 4.5, "lowpass=f=900,aecho=0.6:0.4:60:0.3")
    # fizz (scene 9): crackling high noise
    noise(OUT / "fizz.mp3", "white", 4.5, "highpass=f=3500,volume='0.35*(0.5+0.5*sin(2*PI*31*t)*sin(2*PI*7*t))':eval=frame,afade=t=in:d=0.4,afade=t=out:st=3.6:d=0.9", 13)
    # POP then whoosh (scene 10)
    synth(OUT / "pop.mp3", "'0.95*sin(2*PI*(90*t-200*t*t))*exp(-18*t)+0.4*sin(2*PI*45*t)*exp(-6*t)'", 0.8, "lowpass=f=1200")
    noise(OUT / "whoosh.mp3", "pink", 1.8, "highpass=f=200,lowpass=f=3000,volume='1.0*sin(PI*t/1.8)^2':eval=frame", 17)
    # lights clicking off (scene 12)
    synth(OUT / "click.mp3", "'0.6*sin(2*PI*2200*t)*exp(-80*t)+0.4*sin(2*PI*900*t)*exp(-60*t)'", 0.25, "")
    # soft piano (scene 12): slow minor arpeggio
    piano = "+".join(pluck(f, s, 1.6, 0.2) for f, s in [(220.0, 0.0), (261.63, 0.6), (329.63, 1.2), (261.63, 1.8), (196.0, 2.4), (246.94, 3.0), (293.66, 3.6), (246.94, 4.2)])
    synth(OUT / "piano.mp3", f"'{piano}'", 6, "lowpass=f=3000,aecho=0.7:0.6:220:0.3,afade=t=out:st=5:d=1")
    # gentle fountain + hopeful music (scene 13)
    noise(OUT / "fountain.mp3", "white", 6, "bandpass=f=2500:w=2500,volume='0.25+0.05*sin(2*PI*3*t)':eval=frame,afade=t=in:d=0.5,afade=t=out:st=5:d=1", 19)
    hope = "+".join(pluck(f, s, 1.2, 0.2) for f, s in [(392.0, 0.0), (493.88, 0.4), (587.33, 0.8), (783.99, 1.2), (587.33, 1.6), (659.25, 2.0), (783.99, 2.4), (987.77, 2.8), (783.99, 3.6)])
    synth(OUT / "hopeful.mp3", f"'{hope}'", 6, "aecho=0.6:0.5:180:0.25,afade=t=out:st=5:d=1")


def build_chatter():
    """Market chatter: several voices saying market phrases, overlapped, muffled and far away."""
    lines = [("en_US-joe-medium.onnx", "Fresh mangoes! Fresh mangoes here!"), ("en_GB-alan-medium.onnx", "How much for the cloth? That one, the blue one."),
             ("en_US-ryan-high.onnx", "Good morning, my friend! Come and see!"), ("en_GB-northern_english_male-medium.onnx", "Bring the cows down after the market."),
             ("en_US-joe-medium.onnx", "Yes, yes, two of them, thank you!"), ("en_GB-alan-medium.onnx", "Ha! Not today, maybe tomorrow.")]
    with tempfile.TemporaryDirectory() as t:
        tmp = pathlib.Path(t)
        buf = np.zeros(int(7 * SR), np.float32)
        for k, (model, text) in enumerate(lines):
            raw = tmp / "c.wav"
            subprocess.run([PIPER, "-m", str(VOICES / model), "-f", str(raw)], input=text, text=True, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            out = tmp / "c2.wav"
            sh("ffmpeg", "-y", "-i", str(raw), "-af", f"aresample={SR}", "-ac", "1", str(out))
            a = read_wav(out) * (0.35 + 0.1 * (k % 3))
            i = int((k * 0.9) * SR)
            buf[i:i + len(a)] += a[: max(0, len(buf) - i)]
        wav = tmp / "mix.wav"
        with wave.open(str(wav), "w") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
        sh("ffmpeg", "-y", "-i", str(wav), "-af", "lowpass=f=2200,aecho=0.8:0.7:70|140:0.4|0.3,afade=t=in:d=0.4,afade=t=out:st=6:d=1,volume=0.8",
           "-ac", "2", "-b:a", "128k", str(OUT / "chatter.mp3"))


def align(track, beats):
    """Word start/end from faster-whisper, matched back to the script words."""
    from faster_whisper import WhisperModel
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(track), "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    segs, _ = model.transcribe(audio, word_timestamps=True, beam_size=5, language="en")
    clean = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
    heard = [(clean(w.word), w.start, w.end) for s in segs for w in s.words if clean(w.word)]
    script = [(w, part) for b in beats for part in b["parts"] for w in part["text"].split()]
    a, h = [clean(w) for w, _ in script], [x[0] for x in heard]
    real = [None] * len(script)
    blocks = difflib.SequenceMatcher(None, a, h, autojunk=False).get_matching_blocks()
    for blk in blocks:
        for k in range(blk.size):
            real[blk.a + k] = heard[blk.b + k][1:]
    for i, r in enumerate(real):  # words the recogniser missed: spread inside their own part
        if r:
            continue
        p = script[i][1]
        prev = next((real[j][1] for j in range(i - 1, -1, -1) if real[j] and script[j][1] is p), p["start"])
        nxt = next((real[j][0] for j in range(i + 1, len(script)) if real[j] and script[j][1] is p), p["end"])
        span = [j for j in range(i, len(script)) if not real[j] and script[j][1] is p]
        step = (nxt - prev) / (len(span) + 1)
        real[i] = (prev + step * 0.5, prev + step)
    for i in range(len(real)):  # inside the part's audio, in order, never zero length
        p = script[i][1]
        s0 = min(max(real[i][0], p["start"], real[i - 1][0] if i else 0.0), p["end"] - 0.05)
        real[i] = (s0, min(max(real[i][1], s0 + 0.08), p["end"] + 0.05))
    matched = sum(b.size for b in blocks)
    print(f"aligned: {matched}/{len(script)} words heard")
    k = 0
    for b in beats:
        b["words"] = []
        for part in b["parts"]:
            for w in part["text"].split():
                b["words"].append({"text": w, "start": round(real[k][0], 3), "end": round(real[k][1], 3)})
                k += 1


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    TIMING.parent.mkdir(parents=True, exist_ok=True)
    clips, beats, t0 = [], [], LEAD
    with tempfile.TemporaryDirectory() as t:
        tmp = pathlib.Path(t)
        for beat_id, parts in NARRATION:
            beat = {"id": beat_id, "start": round(t0, 3), "parts": []}
            for text, pause in parts:
                a = speak(text, tmp)
                clips.append((t0, a))
                beat["parts"].append({"text": text, "start": round(t0, 3), "end": round(t0 + len(a) / SR, 3)})
                t0 += len(a) / SR + pause * PAUSE_SCALE
            beats.append(beat)
    speech_end = beats[-1]["parts"][-1]["end"]
    total = speech_end + TAIL
    buf = np.zeros(int(total * SR) + SR, dtype=np.float32)
    for start, a in clips:
        i = int(start * SR)
        buf[i:i + len(a)] += a
    write_mp3(buf[: int(total * SR)], OUT / "voice.mp3")
    for i, b in enumerate(beats):  # each picture lasts until the next beat starts
        b["end"] = beats[i + 1]["start"] if i + 1 < len(beats) else round(total, 3)
    align(OUT / "voice.mp3", beats)
    build_sfx(total)
    build_chatter()
    TIMING.write_text(json.dumps({"total": round(total, 3), "beats": beats}, indent=1) + "\n")
    for b in beats:
        print(f"{b['id']:10s} {b['start']:6.2f}–{b['end']:6.2f}  {' '.join(p['text'] for p in b['parts'])}")
    print(f"TOTAL {total:.1f}s")


if __name__ == "__main__":
    main()
