"""Download the scanned equipment, rocks and materials (Poly Haven, CC0) into tex/ph/. Skips files already there."""
import json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex', 'ph')
NAMES = ['vintage_spacecraft_instrument', 'moon_rock_01', 'moon_rock_03', 'moon_rock_05', 'korean_fire_extinguisher_01', 'modular_electric_cables', 'modular_airduct_circular_01', 'security_camera_01', 'power_box_01', 'utility_box_01', 'vintage_radio_transceiver', 'industrial_caged_sconce', 'cardboard_box_01', 'plastic_crate_01', 'circuit_board', 'metal_plate', 'blue_metal_plate', 'metal_grate_rusty', 'polar_fleece', 'rough_linen', 'fabric_leather_01', 'leather_red_03', 'knitted_fleece']
def get(url, path=None):
    if path:
        if os.path.exists(path): return
        os.makedirs(os.path.dirname(path), exist_ok=True)
    r = subprocess.run(['curl', '-sSf', '--retry', '3', '-m', '120', '-A', 'asset-fetch/1.0', url] + (['-o', path + '.part'] if path else []), capture_output=True, check=True)
    if path: os.replace(path + '.part', path)
    return r.stdout
def jobs(n):
    g = json.loads(get('https://api.polyhaven.com/files/' + n))['gltf']['2k' if n in ('metal_plate', 'blue_metal_plate', 'rough_linen', 'vintage_spacecraft_instrument') else '1k']['gltf']; assert all('..' not in p and not p.startswith('/') for p in g['include']); return [(g['url'], f'{OUT}/{n}/{n}.gltf')] + [(i['url'], f'{OUT}/{n}/{p}') for p, i in g['include'].items()]
with ThreadPoolExecutor(8) as ex: todo = [j for js in ex.map(jobs, NAMES) for j in js]; list(ex.map(lambda j: get(*j), todo))
print(len(todo), 'files ready')
