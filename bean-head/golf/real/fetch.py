"""Download the scanned models, materials and skies used by the realistic scenes (Poly Haven, CC0; the car is CC BY 4.0, see CREDITS.md) into real/ph/. Skips files already there."""
import json, os, subprocess
from concurrent.futures import ThreadPoolExecutor
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ph')
MODELS = {  # models and materials, with texture size
    'wine_barrel_01': '2k', 'leafy_grass': '2k', 'cross_pein_hammer': '2k', 'grass_medium_01': '1k', 'vintage_pocket_watch': '2k', 'outdoor_table_chair_set_01': '1k', 'brown_leather': '1k', 'wine_bottles_01': '1k', 'tea_set_01': '1k',
    'fancy_picture_frame_01': '1k', 'Chandelier_01': '1k', 'GothicCabinet_01': '1k', 'brass_goblets': '1k', 'brass_vase_01': '1k', 'ArmChair_01': '1k', 'steel_frame_shelves_01': '1k', 'cardboard_box_01': '1k', 'garden_gloves_01': '1k', 'mounted_fluorescent_lights': '1k', 'plastic_crate_01': '1k', 'metal_trash_can': '1k',
    'herringbone_parquet': '2k', 'dark_paneled_wood': '2k', 'velour_velvet': '1k', 'worn_plaster_wall': '2k', 'wood_floor_worn': '2k', 'brown_planks_09': '1k', 'natural_walnut_veneer': '1k',
    'island_tree_01': '1k', 'tree_small_02': '1k', 'shrub_03': '1k',
    'red_brick_03': '1k', 'grey_roof_tiles_02': '1k', 'rough_pine_door': '1k',
    # the windshield film (../../racer)
    'caged_hanging_light': '1k', 'hanging_industrial_lamp': '1k', 'vintage_oil_lamp': '1k', 'metal_tool_chest': '1k', 'wooden_table_02': '1k', 'bench_vice_01': '1k', 'old_tyre': '1k', 'rusted_wheel_rim_01': '1k', 'oil_tin': '1k', 'metal_jerrycan': '1k', 'wooden_bucket_01': '2k', 'small_oil_can_01': '1k', 'can_rusted': '1k', 'wooden_crate_01': '1k', 'wooden_ladder_02': '1k', 'Barrel_01': '1k', 'adjustable_wrench': '1k',
    'concrete_floor_worn_001': '2k', 'gravel_road': '2k', 'sandy_gravel_02': '2k', 'gravelly_sand': '2k', 'wood_planks_grey': '1k', 'clean_asphalt': '2k', 'worn_brick_wall': '2k', 'worn_corrugated_iron': '1k', 'wood_planks_dirt': '1k', 'metal_plate_02': '1k',
    # the chip bag film (../../chips)
    'CashRegister_01': '1k', 'wall_clock': '1k', 'sweet_potato': '1k', 'modular_industrial_pipes_01': '1k', 'propane_tank': '1k', 'wicker_basket_01': '1k', 'industrial_storage_cart': '1k', 'ceiling_fan': '1k', 'electric_stove': '1k', 'painted_wooden_shelves': '1k', 'wooden_display_shelves_01': '1k', 'metal_stool_01': '1k', 'brass_pot_01': '1k', 'hand_truck': '1k', 'fir_sapling_medium': '1k', 'rock_face_01': '1k',
    'square_tiled_wall': '2k', 'interior_tiles': '2k', 'checkered_pavement_tiles': '2k', 'worn_tile_floor': '2k', 'yellow_plaster': '1k', 'rock_face_03': '2k', 'asphalt_02': '2k', 'rocky_terrain_02': '2k',
    # the blue tunnel film (../../blue)
    'Lantern_01': '1k', 'wooden_barrels_01': '1k', 'wooden_bucket_02': '1k', 'cobblestone_floor_08': '2k', 'medieval_red_brick': '2k', 'dark_brick_wall': '2k', 'rusty_metal_04': '1k', 'stone_wall_04': '1k',
    # the bank vault film (../../vault)
    'vintage_hand_drill': '1k', 'mantel_clock_01': '1k', 'vintage_cabinet_01': '1k', 'marble_01': '2k', 'Chandelier_02': '1k', 'desk_lamp_arm_01': '1k', 'metal_toolbox': '1k',
    # the castle staircase film (../../stairs)
    'antique_estoc': '1k', 'kite_shield': '1k', 'large_castle_door': '1k', 'wooden_lantern_01': '1k', 'brass_goblets': '1k', 'ornate_medieval_mace': '1k', 'treasure_chest': '1k', 'castle_brick_01': '1k', 'castle_brick_07': '1k', 'medieval_blocks_02': '1k', 'castle_wall_slates': '1k', 'medieval_blocks_05': '1k', 'cobblestone_floor_04': '1k', 'medieval_wood': '1k',
    # the skyscraper film (../../tower)
    'fire_hydrant': '1k', 'street_lamp_01': '1k', 'covered_car': '1k', 'trashbag': '1k', 'portable_welding_cart': '1k', 'asphalt_02': '1k', 'concrete_pavement_02': '1k', 'church_bricks_02': '1k', 'roof_slates_02': '1k', 'concrete_panels': '1k', 'granite_tile_03': '1k',
    # the fluted-chamber film (../../rifle)
    'old_military_crate': '1k', 'wooden_military_crate': '1k', 'ammo_box': '1k', 'metal_jerrycan_green': '1k', 'dead_tree_trunk': '1k', 'dead_tree_trunk_02': '1k', 'concrete_road_barrier': '1k', 'brown_mud_leaves_01': '2k', 'rough_linen': '1k',
    # the storm-oil film (../../oil)
    'dutch_ship_large_01': '2k', 'dutch_ship_large_02': '2k', 'dutch_ship_medium': '1k', 'ship_pinnace': '1k', 'cannon_01': '1k', 'wooden_handle_saber': '1k', 'wooden_spoon': '1k', 'seadogs_compass': '1k', 'dark_wooden_planks': '2k', 'old_planks_02': '2k', 'brown_planks_03': '2k', 'dark_planks': '1k', 'hessian_230': '1k'}
SKIES = {'limpopo_golf_course': '4k', 'old_hall': '1k', 'small_workshop': '1k', 'dirt_bike_track_01': '4k', 'rural_asphalt_road': '4k', 'abandoned_factory_canteen_01': '1k', 'fouriesburg_mountain_midday': '4k', 'golden_gate_hills': '4k', 'kloofendal_misty_morning_puresky': '2k', 'kloofendal_overcast_puresky': '4k', 'approaching_storm': '4k'}
def get(url, path=None):
    if path:
        if os.path.exists(path): return
        os.makedirs(os.path.dirname(path), exist_ok=True)
    r = subprocess.run(['curl', '-sSf', '--retry', '3', '-m', '120', '-A', 'asset-fetch/1.0', url] + (['-o', path + '.part'] if path else []), capture_output=True, check=True)
    if path: os.replace(path + '.part', path)
    return r.stdout
def jobs(item):
    n, r, sky = item; d = json.loads(get('https://api.polyhaven.com/files/' + n))
    if sky: return [(d['hdri'][r]['hdr']['url'], f'{OUT}/{n}_{r}.hdr')]
    g = d['gltf'][r]['gltf']; assert all('..' not in p and not p.startswith('/') for p in g['include'])
    return [(g['url'], f'{OUT}/{n}/{n}.gltf')] + [(i['url'], f'{OUT}/{n}/{p}') for p, i in g['include'].items()]
CAR = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CarConcept/glTF-Binary/CarConcept.glb'  # CC BY 4.0
get(CAR, f'{OUT}/car/CarConcept.glb')
with ThreadPoolExecutor(6) as ex:
    todo = [j for js in ex.map(jobs, [(n, r, 0) for n, r in MODELS.items()] + [(n, r, 1) for n, r in SKIES.items()]) for j in js]
    list(ex.map(lambda j: get(*j), todo))
print(len(todo), 'files ready')
