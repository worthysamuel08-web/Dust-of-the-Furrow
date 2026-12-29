# own_voice.py <jobs.json> <outdir> <part/of>: narration in the channel owner's own voice (Chatterbox, MIT), from ref.wav and v24.wav in the current folder. Never commit those clips: this repository is public.
# jobs = {name: {text, ex, cfg, temp, seed}}
import sys, json, os, time, torch, numpy as np, soundfile as sf, librosa
torch.set_num_threads(int(os.environ.get('TH','4'))); from pathlib import Path; from chatterbox.tts import ChatterboxTTS
import perth
if perth.PerthImplicitWatermarker is None: print('no watermarker')
m = ChatterboxTTS.from_local(Path('/home/user/tts/cbm'), 'cpu'); J = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True); a, n = map(int, sys.argv[3].split('/'))
full = librosa.load('v24.wav', sr=16000)[0]; E = lambda w: m.ve.embeds_from_wavs([w], sample_rate=16000)[0]; R = E(full)
print('you vs you', [round(float(np.dot(a,b)/np.linalg.norm(a)/np.linalg.norm(b)),2) for a,b in [(E(full[:len(full)//2]),E(full[len(full)//2:]))]], flush=True)
for q in ['scene_2','scene_3']:
    c = E(librosa.load(f'/home/user/Dust-of-the-Furrow/bean-head/chips/voice/takes/{q}.wav', sr=16000)[0]); print('Charon vs you', round(float(np.dot(c,R)/np.linalg.norm(c)/np.linalg.norm(R)),2), flush=True)
for k, j in list(J.items())[a::n]:
    f = f'{out}/{k}.wav'
    if os.path.exists(f): continue
    t = time.time(); torch.manual_seed(j.get('seed', 1)); w = m.generate(j['text'], audio_prompt_path='ref.wav', exaggeration=j.get('ex', .6), cfg_weight=j.get('cfg', .4), temperature=j.get('temp', .8)).squeeze().numpy(); sf.write(f, w, m.sr); e = E(librosa.resample(w, orig_sr=m.sr, target_sr=16000)); print(k, f'{len(w)/m.sr:.1f}s audio, {time.time()-t:.0f}s work, likeness {float(np.dot(e, R)/np.linalg.norm(e)/np.linalg.norm(R)):.2f}', flush=True)
