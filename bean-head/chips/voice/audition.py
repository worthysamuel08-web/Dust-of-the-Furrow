# audition.py <out dir>: four readings of the opening, to choose the film's delivery. Uses 4 of the free plan's 10 requests a day (3 a minute).
import json, sys, os, time, base64, urllib.request, urllib.error
SCRIPT = [('intrigued', 'In 1968, a small-town snack maker named Arthur filled every chip bag halfway with chips... <short pause> and pumped the rest full of gas.'), ('amused, mocking the angry crowd', 'Customers felt cheated, calling him a scammer who was selling expensive air.')]
SPOKEN = [('leaning in, sharing a secret', 'Nineteen sixty-eight. A small-town snack maker named Arthur fills his chip bags... <short pause> only halfway.'), ('mischievous', 'The rest? He pumps full of gas. <short pause>'), ('imitating an outraged customer', "People are furious. He's a scammer! He's selling us air!")]
FRIEND = 'talking to one friend across a table, natural everyday speech, not an announcer, uneven rhythm, small breaths, '
A = {'A': ('Charon', FRIEND, SCRIPT), 'B': ('Charon', FRIEND, SPOKEN), 'C': ('Charon', 'low, close to the microphone, slow burning suspense, not an announcer, ', SPOKEN), 'D': ('Puck', FRIEND + 'lively, ', SPOKEN)}
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for n, (k, (voice, base, lines)) in enumerate(A.items()):
    f = f'{out}/{k}.wav'
    if os.path.exists(f): continue
    if n: time.sleep(21)
    body = dict(model='gemini-3.8-flash-tts', input=[dict(type='user_input', content=[dict(type='text', text=t, annotations=[dict(type='speech_metadata', style=base + s)]) for s, t in lines])], response_format=dict(type='audio'), generation_config=dict(speech_config=[dict(voice=voice)]))
    try: d = json.load(urllib.request.urlopen(urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(body).encode(), {'Content-Type': 'application/json'}), timeout=100))
    except urllib.error.HTTPError as e: print(k, e.code, e.read().decode()[:250], flush=True); break
    a = []
    def walk(o):
        if isinstance(o, dict) and isinstance(o.get('data'), str): a.append(o['data'])
        for v in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []): walk(v)
    walk(d)
    if a: open(f, 'wb').write(base64.b64decode(a[0]))
    print(k, voice, len(a[0]) if a else 'no audio', flush=True)
