# python assemble.py <framesDir> <sound.wav> <out.mp4>   Checks the frames, blends the scene joins over 3 frames, encodes 1080x1920 (FPS=24 sets the rate, default 30; SIZE=2160:3840 keeps a 4K render).  FILM=golf picks another film folder.
import json, os, subprocess, sys, shutil, tempfile
d, wav, out = map(os.path.abspath, sys.argv[1:4]); C = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", os.environ.get("FILM", "rail-fire"), "clock.json"))); R = int(os.environ.get("FPS", 30)); SZ = os.environ.get("SIZE", "1080:1920"); N = round(C[-1]["end"] * R)
f = lambda i: os.path.join(d, f"f{i:04d}.jpg"); miss = [i for i in range(N) if not os.path.exists(f(i))]; assert not miss, f"missing {len(miss)} frames: {miss[:10]}"
t = tempfile.mkdtemp()
for i in range(N): os.symlink(f(i), f"{t}/f{i:04d}.jpg")
for c in C[1:]:
    a = next(i for i in range(N) if i / R >= c["start"] - 1e-6)
    for k in range(3):
        os.unlink(f"{t}/f{a + k:04d}.jpg"); w = (k + 1) / 4
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f(a + k), "-i", f(a - 1), "-filter_complex", f"blend=all_expr=A*{w}+B*{1 - w}", "-q:v", "2", f"{t}/f{a + k:04d}.jpg"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(R), "-i", f"{t}/f%04d.jpg", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", os.environ.get("CRF", "17"), "-vf", f"scale={SZ}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", out], check=True); shutil.rmtree(t); print(N, "frames ->", out)
