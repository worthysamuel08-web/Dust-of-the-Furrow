"""Download the scanned models and sky used by the realistic golf scenes (Poly Haven, CC0) into real/ph/."""
import json, os, subprocess
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ph')
MODELS = {'wine_barrel_01': '2k', 'leafy_grass': '2k', 'cross_pein_hammer': '2k', 'grass_medium_01': '1k', 'vintage_pocket_watch': '2k', 'outdoor_table_chair_set_01': '1k', 'brown_leather': '1k', 'wine_bottles_01': '1k', 'tea_set_01': '1k'}
SKIES = {'limpopo_golf_course': '4k'}
def get(url, path=None):
    if path: os.makedirs(os.path.dirname(path), exist_ok=True)
    r = subprocess.run(['curl', '-sSf', '-m', '120', '-A', 'asset-fetch/1.0', url] + (['-o', path] if path else []), capture_output=True, check=True)
    return r.stdout
info = lambda n: json.loads(get('https://api.polyhaven.com/files/' + n))
for n, r in MODELS.items():
    g = info(n)['gltf'][r]['gltf']; get(g['url'], f'{OUT}/{n}/{n}.gltf')
    for p, i in g['include'].items():
        assert '..' not in p and not p.startswith('/'); get(i['url'], f'{OUT}/{n}/{p}')
for n, r in SKIES.items(): get(info(n)['hdri'][r]['hdr']['url'], f'{OUT}/{n}_{r}.hdr')
print('done')
