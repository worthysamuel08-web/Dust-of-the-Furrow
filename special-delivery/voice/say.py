# say.py <out dir> [line ids]: records lines with Google's text-to-speech. The key is added by the network, never stored here.
import json, sys, base64, urllib.request, os
from concurrent.futures import ThreadPoolExecutor
VOICE = dict(bolt='Algenib', pip='Leda', ship='Achernar')
B = 'big booming cheerful cartoon hero, relaxed, never worried'; P = 'tiny high-pitched cartoon owl, fast, panicking'
LINES = {
 '01': ('pip', "<gasp> We're falling! WE'RE FALLING!", P + ', screaming'), '02': ('bolt', "We're not falling, Pip. We're delivering. <short pause> Downwards.", B + ', smug on the last word'),
 '03': ('pip', 'Then STEER!', P + ', furious shout'), '04': ('bolt', 'I AM steering!', B + ', proud'), '05': ('bolt', 'Huh.', 'big deep cartoon voice, small, flat, puzzled'),
 '06': ('pip', 'Bolt? Why did it get dark?', 'tiny high-pitched cartoon owl, nervous, quick, almost whispering'), '07': ('pip', 'It wants the PARCEL!', P + ', screaming'),
 '08': ('bolt', 'NOBODY touches the mail but the CUSTOMER!', 'big booming cartoon hero, straining in a tug of war, heroic shout'), '09': ('bolt', 'Got it!', B + ', delighted'),
 '10': ('bolt', 'Pip! You have to FLY!', 'big booming cartoon hero, urgent shout, fast'), '11': ('pip', "I'm scared of FLYING!", P + ', screaming'),
 '12': ('bolt', "Pip... <short pause> you're an OWL!", 'big deep cartoon voice, patient, then exasperated'), '13': ('pip', 'Oh.', 'tiny high-pitched cartoon owl, small, slow, realising something'),
 '14': ('pip', "I'm FLYING!", 'tiny high-pitched cartoon owl, overjoyed, cheering'), '15': ('pip', 'So who is it for?', 'tiny high-pitched cartoon owl, curious, out of breath, quick'),
 '16': ('bolt', 'Oh! My new steering wheel!', B + ', delighted like a child'), '17': ('pip', 'You ORDERED it?!', 'tiny high-pitched cartoon owl, outraged, disbelief'),
 '18': ('ship', 'Sir, you forgot to sign.', 'tiny, soft, high, extremely polite and formal, slightly hurt'), '19': ('bolt', 'Ooh!', B + ', fascinated'), '20': ('pip', 'No.', 'tiny high-pitched cartoon owl, flat, deadpan, final')}
# a group such as 08+09+10 (one speaker) is one request, which matters on the free plan: 3 requests a minute
def say(k, out):
    ks = k.split('+'); who = LINES[ks[0]][0]; f = f'{out}/{k}.wav'
    if os.path.exists(f): return k, 'have'
    body = dict(model='gemini-3.8-flash-tts', input=[dict(type='user_input', content=[dict(type='text', text=LINES[q][1]+(' <long pause>' if q != ks[-1] else ''), annotations=[dict(type='speech_metadata', style=LINES[q][2])]) for q in ks])], response_format=dict(type='audio'), generation_config=dict(speech_config=[dict(voice=VOICE[who])]))
    r = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', json.dumps(body).encode(), {'Content-Type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(r, timeout=90))
    except urllib.error.HTTPError as e: return k, f'{e.code} ' + e.read().decode()[:700]
    a = []; (walk := lambda o: [walk(v) for v in (o.values() if isinstance(o, dict) else o)] and (a.append(o['data']) if isinstance(o, dict) and isinstance(o.get('data'), str) else None) if isinstance(o, (dict, list)) else None)(d)
    if not a: return k, 'no audio ' + json.dumps(d)[:400]
    open(f, 'wb').write(base64.b64decode(a[0])); return k, len(a[0])
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    with ThreadPoolExecutor(2) as e:
        for r in e.map(lambda k: say(k, out), sys.argv[2:] or LINES): print(*r, flush=True)
