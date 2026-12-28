# say.py <out dir> [scenes]: narration by Google's text-to-speech (Charon). The key is added by the network, never stored here. Free plan: 3 requests a minute.
import json, sys, base64, urllib.request, os
from concurrent.futures import ThreadPoolExecutor
S = 'male documentary storyteller for a short video, brisk, '
LINES = {
 '1': [('curious, storytelling, intrigued', 'In 1968, a small-town snack maker named Arthur filled every chip bag halfway with chips... <short pause> and pumped the rest full of gas.'), ('sarcastic', 'Customers felt cheated, calling him a scammer who was selling expensive air.')],
 '2': [('confident, upbeat', 'Across town, a giant snack company packed their bags to the absolute brim with crunchy chips.'), ('matter-of-fact, quoting a boastful poster', "No wasted space, no fake air, their posters boasted, stealing almost all of Arthur's customers overnight.")],
 '3': [('faster pace, rising tension', 'Then both brands loaded thousands of boxes onto delivery trucks bound for bumpy mountain roads. <short pause>'), ('urgent', "Inside the rival's overstuffed bags, the tightly packed chips slammed together with every single bump.")],
 '4': [('dramatic, low voice', "Worse yet, trapped air turned the rival's chips soggy and stale before they even hit the shelves. <long pause>"), ('shocked, amazed', "When stores opened Arthur's half-empty bags, every single chip came out crisp and unbroken.")],
 '5': [('warm, assured', "Arthur's air was actually pure nitrogen, acting like a protective pillow that blocked oxygen and cushioned every bump. <short pause>"), ('triumphant', 'Today, snack companies all over the world use the same trick.')]}
def say(k, out):
    f = f'{out}/scene_{k}.wav'
    if os.path.exists(f): return k, 'have'
    body = dict(model='gemini-3.8-flash-tts', input=[dict(type='user_input', content=[dict(type='text', text=t, annotations=[dict(type='speech_metadata', style=S + s)]) for s, t in LINES[k]])], response_format=dict(type='audio'), generation_config=dict(speech_config=[dict(voice='Charon')]))
    r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(body).encode(), {'Content-Type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(r, timeout=100))
    except urllib.error.HTTPError as e: return k, f'{e.code} ' + e.read().decode()[:500]
    a = []
    def walk(o):
        if isinstance(o, dict) and isinstance(o.get('data'), str): a.append(o['data'])
        for v in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []): walk(v)
    walk(d)
    if not a: return k, 'no audio ' + json.dumps(d)[:400]
    open(f, 'wb').write(base64.b64decode(a[0])); return k, len(a[0])
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    with ThreadPoolExecutor(3) as e:
        for r in e.map(lambda k: say(k, out), sys.argv[2:] or LINES): print(*r, flush=True)
