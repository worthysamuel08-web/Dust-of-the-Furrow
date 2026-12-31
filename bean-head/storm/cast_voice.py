# cast_voice.py <out dir> [who...]: the three speaking parts of the smuggler film.
import json, sys, os, time, base64, urllib.request, urllib.error
CAST = {'mate': ('Puck', 'young, wiry, terrified sailor, cracking voice, comedic panic, very fast, ', [('panicked, angry shouting at his captain', "They're about to blow us out of the water, and you're dumping our cargo of whale oil down the deck drains?!")]), 'captain': ('Algieba', 'weathered old smuggler captain, deep, dry, completely unbothered, ', [('calm and matter of fact, a tiny pause in the middle', 'Hold your course... trust the oil.')]), 'admiral': ('Iapetus', 'pompous upper-class English admiral, booming, theatrical, brisk, ', [('smug, laughing first, then mocking', "Ha ha ha! Why waste a single cannonball when those jagged breakers will snap their hull in half for free?")])}
def walk(o, a):
    if isinstance(o, dict) and isinstance(o.get('data'), str): a.append(o['data'])
    for v in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []): walk(v, a)
    return a
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for n, k in enumerate(sys.argv[2:] or CAST):
    f = f'{out}/{k}.wav'; voice, base, lines = CAST[k]
    if os.path.exists(f): continue
    if n: time.sleep(21)
    body = dict(model='gemini-3.8-flash-tts', input=[dict(type='user_input', content=[dict(type='text', text=t + (' <long pause>' if i < len(lines) - 1 else ''), annotations=[dict(type='speech_metadata', style=base + s)]) for i, (s, t) in enumerate(lines)])], response_format=dict(type='audio'), generation_config=dict(speech_config=[dict(voice=voice)]))
    try: a = walk(json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(body).encode(), {'Content-Type': 'application/json'}), timeout=100)), [])
    except urllib.error.HTTPError as e: print(k, e.code, e.read().decode()[:250], flush=True); break
    if a: open(f, 'wb').write(base64.b64decode(a[0]))
    print(k, voice, len(a[0]) if a else 'no audio', flush=True)
