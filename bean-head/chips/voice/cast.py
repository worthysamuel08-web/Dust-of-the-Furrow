# cast.py <out dir> [names]: the characters' own lines (the narrator is the channel owner's voice). One request per character; free plan: 3 a minute, 10 a day.
import json, sys, os, time, base64, urllib.request, urllib.error
CAST = {
 'boss': ('Fenrir', 'booming, smug, theatrical salesman, rich cartoon tycoon, ', [('proud boast', 'No wasted space! No fake air!'), ('impatient shout to his driver', 'Faster! Faster!'), ('horrified gulp', 'Oh no. My chips!')]),
 'lady': ('Kore', 'outraged customer, funny, sharp, ', [('holding up the bag, offended', "Hey! This bag's half empty!")]),
 'man': ('Orus', 'grumpy older customer, deadpan funny, ', [('furious', "He's selling us air!"), ('disgusted', "Ugh. It's all crumbs!")]),
 'teen': ('Puck', 'excited teenager, ', [('amazed, breathless', 'Whoa! Not one broken chip!')]),
 'arthur': ('Achird', 'warm, humble, friendly small-town man, quietly pleased with himself, ', [('a playful wink', "Told you it wasn't just air.")])}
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
