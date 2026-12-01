#!/usr/bin/env python3
"""Funny sound kit for the chicken-scream ranking edit (all synthesised, royalty-free).
-> public/chicken/sfx/*.wav

Usage: /home/user/tts/venv/bin/python3 scripts/build-chicken-sfx.py
"""
import pathlib
import subprocess
import wave

import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "chicken" / "sfx"
SR = 48000
rng = np.random.default_rng(11)


def t(d):
    return np.arange(int(d * SR)) / SR


def env(x, a=0.005, d=0.2):
    return np.minimum(1, x / max(a, 1e-4)) * np.exp(-x / d)


def chirp(f0, f1, d, shape="sin"):
    x = t(d)
    f = f0 + (f1 - f0) * x / d
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if shape == "sin" else np.sign(np.sin(ph)) * 0.6


def lowpass(s, k=20):
    return np.convolve(s, np.ones(k) / k, "same")


def save(name, s, gain=0.9):
    s = s / max(1e-9, np.abs(s).max()) * gain
    OUT.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUT / f"{name}.wav"), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((s * 32767).astype(np.int16).tobytes())


def main():
    # boing: a spring — pitch wobbling around 180 Hz, decaying
    x = t(0.9)
    save("boing", np.sin(2 * np.pi * (180 * x + 60 * np.sin(2 * np.pi * 9 * x) / (2 * np.pi * 9) * 2 * np.pi * 9 * 0.05)) * env(x, 0.003, 0.35)
         + 0.3 * np.sin(2 * np.pi * 360 * x) * env(x, 0.003, 0.2), 0.8)
    # bonk: wooden knock, two partials
    x = t(0.35)
    save("bonk", (np.sin(2 * np.pi * 520 * x) + 0.6 * np.sin(2 * np.pi * 1310 * x)) * env(x, 0.001, 0.05)
         + 0.5 * np.sin(2 * np.pi * (140 - 80 * x) * x) * env(x, 0.001, 0.08), 0.85)
    # splat: wet noise burst
    x = t(0.45)
    n = rng.normal(0, 1, len(x))
    save("splat", lowpass(n, 8) * env(x, 0.002, 0.07) + 0.4 * np.sin(2 * np.pi * (220 - 300 * x) * x) * env(x, 0.002, 0.05), 0.8)
    # belly-flop slap: sharp crack + low thump
    x = t(0.5)
    save("slap", rng.normal(0, 1, len(x)) * env(x, 0.0005, 0.02) + 0.8 * np.sin(2 * np.pi * (90 - 60 * x) * x) * env(x, 0.002, 0.12), 0.9)
    # slide whistle down / up
    save("whistle_down", chirp(1600, 450, 0.8) * np.sin(np.pi * t(0.8) / 0.8) ** 0.5 * (1 + 0.15 * np.sin(2 * np.pi * 6 * t(0.8))), 0.55)
    save("whistle_up", chirp(450, 1700, 0.7) * np.sin(np.pi * t(0.7) / 0.7) ** 0.5, 0.55)
    # vine-boom style hit
    x = t(2.0)
    save("boom", np.sin(2 * np.pi * (40 * x + (95 / 7) * (1 - np.exp(-7 * x)))) * np.exp(-2.4 * x) + 0.25 * np.sin(2 * np.pi * 80 * x) * np.exp(-4 * x), 0.95)
    # record scratch: noisy back-and-forth pitch sweep
    x = t(0.45)
    sweep = np.sin(2 * np.pi * np.cumsum(600 + 500 * np.sin(2 * np.pi * 5 * x)) / SR)
    save("scratch", (sweep * 0.5 + lowpass(rng.normal(0, 1, len(x)), 3) * 0.5) * np.sin(np.pi * x / 0.45), 0.6)
    # ding (point scored)
    x = t(0.9)
    save("ding", (np.sin(2 * np.pi * 1760 * x) + 0.5 * np.sin(2 * np.pi * 4400 * x)) * env(x, 0.002, 0.25), 0.5)
    # whoosh for transitions
    x = t(0.45)
    save("whoosh", lowpass(rng.normal(0, 1, len(x)), 30) * np.sin(np.pi * x / 0.45) ** 2, 0.7)
    # pop
    x = t(0.15)
    save("pop", np.sin(2 * np.pi * (900 - 3200 * x) * x) * env(x, 0.001, 0.03), 0.6)
    # creature reveals, escalating: cluck, warble, rhino grunt, lion roar, giant roar
    x = t(0.5)
    cl = sum(np.sin(2 * np.pi * f * (x - s)) * env(np.maximum(0, x - s), 0.002, 0.04) * (x >= s) for f, s in [(820, 0.0), (900, 0.12), (760, 0.24)])
    save("cluck", cl, 0.6)
    x = t(0.7)
    save("warble", np.sin(2 * np.pi * np.cumsum(1200 + 500 * np.sin(2 * np.pi * 14 * x)) / SR) * env(x, 0.01, 0.3), 0.45)

    def roar(d, f0, f1, rough, seed):
        x = t(d)
        r = np.random.default_rng(seed)
        f = f0 + (f1 - f0) * np.sin(np.pi * x / d)
        saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
        noise = lowpass(r.normal(0, 1, len(x)), 6)
        am = 0.7 + 0.3 * np.sin(2 * np.pi * rough * x)
        s = (0.7 * saw + 0.5 * noise) * am * np.minimum(1, x / 0.08) * np.minimum(1, (d - x) / 0.4)
        return lowpass(s, 4)

    save("grunt", roar(0.8, 70, 90, 23, 1), 0.7)
    save("roar", roar(1.3, 110, 160, 31, 2), 0.75)
    save("giant_roar", roar(2.0, 60, 95, 17, 3) + 0.4 * roar(2.0, 180, 260, 29, 4), 0.85)
    # "bruh" (deep spoken, pitched down a little)
    raw = OUT / "_bruh_raw.wav"
    subprocess.run(["/home/user/tts/venv/bin/piper", "-m", "/home/user/tts/voices/en_US-joe-medium.onnx", "-f", str(raw), "--length-scale", "1.3"],
                   input="Bruh.", text=True, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                    "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,"
                    "asetrate=22050*0.82,aresample=48000,loudnorm=I=-14:TP=-1", "-ac", "1", str(OUT / "bruh.wav")], check=True)
    raw.unlink()
    print("sfx:", sorted(p.name for p in OUT.glob("*.wav")))


if __name__ == "__main__":
    main()
