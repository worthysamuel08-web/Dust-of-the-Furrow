# The same moment as still.js, built and lit in Blender. python look3d.py <out.png> <percent> <samples>
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *; import cast3d as C
OUT, PCT, SPP = sys.argv[-3], int(sys.argv[-2]), int(sys.argv[-1]); HERE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; R = C.rndm
M = C.shared(); M.update(spark=mat('spark', '#ffffff', .2, emit=2.5), white2=mat('white2', '#fff4e2', .8), browfur=furmat('browfur', None, '#4a2a1e'), brow2=mat('brow2', '#24143f', .8), hoof=mat('hoof', '#4b343c', .3, coat=.4, bump=.3, bscale=40, vary=.2), coat=mat('coat', '#ffb30f', .3, coat=.55, sss=.04, bump=.12, bscale=9), button=mat('button', '#2f9d96', .2, coat=1), leather=mat('leather', '#8a4a26', .5, coat=.15, bump=.6, bscale=70, vary=.2), leather2=mat('leather2', '#a35c31', .48, coat=.15, bump=.6, bscale=70, vary=.2), brass=mat('brass', '#d9a441', .25, 1), wheel=mat('wheel', '#c22f22', .25, coat=1), steel=mat('steel', '#b9c0c8', .25, 1), cream=mat('cream', '#eadcc0', .3, coat=.6), bookred=mat('bookred', '#c9322d', .5), paper=mat('paper', '#fbf0d8', .8, sss=.1), inkline=mat('inkline', '#5a4a66', .9), cap=mat('cap', '#1f8a93', .75, sheen=.8, bump=.5, bscale=160), capband=mat('capband', '#123f55', .35, coat=.3), wire0=mat('w0', '#2fae9c', .35), wire1=mat('w1', '#ea4a70', .35), wire2=mat('w2', '#ffc62e', .35))
# striped knit
k = mat('scarf', '#cf2f2b', .85, sheen=.8); N, L = k.node_tree.nodes, k.node_tree.links; tc = N.new('ShaderNodeTexCoord'); w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 1.9; w.bands_direction = 'X'; r = N.new('ShaderNodeValToRGB'); r.color_ramp.interpolation = 'CONSTANT'; r.color_ramp.elements[0].color = COL('#cf2f2b'); r.color_ramp.elements[1].position = .68; r.color_ramp.elements[1].color = COL('#fbe9cc'); L.new(tc.outputs['Object'], w.inputs['Vector']); L.new(w.outputs['Fac'], r.inputs['Fac']); L.new(r.outputs['Color'], N['Principled BSDF'].inputs['Base Color']); w2 = N.new('ShaderNodeTexWave'); w2.inputs['Scale'].default_value = 26; w2.inputs['Distortion'].default_value = 1.5; w2.bands_direction = 'DIAGONAL'; u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .7; u.inputs['Distance'].default_value = .012; L.new(tc.outputs['Object'], w2.inputs['Vector']); L.new(w2.outputs['Fac'], u.inputs['Height']); L.new(u.outputs['Normal'], N['Principled BSDF'].inputs['Normal']); M['scarf'] = k
# ---- Bolt
B = empty('Bolt', (.14, 0, 1.02), (0, .05, -.05)); C.bolt_body(M, B); H = empty('Head', (-.02, -.05, .70), (-.10, .09, -.03), 1, B); C.bolt_head(M, H)
sl = tube('sleeveL', [(-.2, 0, -.1), (-.36, -.03, -.27), (-.52, -.1, -.36), (-.66, -.19, -.27), (-.74, -.24, -.12)], [.12, .115, .1, .095, .098], M['coat'], B, 110, 40, .03, seed=1); C.cuff(M, (-.755, -.25, -.09), (.25, -.42, 0), B); C.hoof(M, (-.775, -.26, -.05), (.2, -.42, 0), B)
sr = tube('sleeveR', [(.2, 0, -.1), (.4, -.02, -.2), (.6, -.04, -.08), (.68, -.05, .2), (.6, -.08, .5), (.5, -.12, .75), (.47, -.14, .87)], [.12, .118, .105, .1, .096, .092, .095], M['coat'], B, 170, 40, .03, seed=4); C.cuff(M, (.465, -.145, .89), (.12, -.18, 0), B); C.hoof(M, (.46, -.15, .93), (.1, -.15, 0), B); C.wheel(M, (.475, -.2, 1.24), (.1, .12, -.12), B, .225)
# ---- Pip, floating
P = empty('Pip', (-.52, -.3, 1.56), (-.05, -.24, .2), .93); C.pip(M, P); C.cap(M, (-.58, -.28, 2.33), (.7, -.4, .25))
# ---- the van
blue = mat('vanblue', '#2e5fa6', .42, .0, coat=.3, bump=.15, bscale=14, wear='#7d8ea3'); ribm = mat('rib', '#3d5f9c', .35, .6, bump=.2, bscale=30); wood = mat('wood', '#7a4e30', .55, coat=.15, bump=.7, bscale=9, vary=.35)
def arch(a, y, s=1): e = 3.4; c, q = math.cos(a), math.sin(a); f = (abs(c) ** e + abs(q) ** e) ** (-1 / e); return (c * f * 1.3 * s, y, 1.6 + q * f * 1.72 * s)
n = 96; Y = [-2.6, -1.8, -1.0, -.2, .8, 1.9]; V = [arch(2 * math.pi * i / n, y) for y in Y for i in range(n)]; F = [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(len(Y) - 1) for i in range(n)]; van = mesh('Van', V, F, blue); s = van.modifiers.new('s', 'SOLIDIFY'); s.thickness = .05; s.offset = 1
for y in (-.9, -.2, .5, 1.2, 1.88):
    A = [2 * math.pi * i / 60 for i in range(61)]; tube('rib', [arch(a, y, .985) for a in A], [.04] * 61, ribm, None, 240, 12)
    for i in range(44): q = arch(2 * math.pi * i / 44, y - .03, .958); ell('rivet', q, (.011,) * 3, M['steel'], nu=10, nv=6)
for i in range(11): box('plank', (-1.1 + i * .22, .6, -.03 + .004 * R(i)), (.212, 2.6, .03), wood, bevel=.006)
cards = [mat('card%d' % i, c, .8, bump=.25, bscale=50, vary=.12) for i, c in enumerate(('#c28a52', '#b0743f', '#3f9b96', '#c94a3d', '#dba23f'))]; tapes = [mat('tp%d' % i, c, .35, coat=.4) for i, c in enumerate(('#e8cf9d', '#e8cf9d', '#fff0cf', '#ffd98a', '#c23a36'))]; label = mat('label', '#fdf4e0', .7)
def parcel(c, s, rot, i, par=None):
    e = empty('parcel', c, rot, 1, par); x, y, z = s; box('b', (0, 0, 0), s, cards[i], (0, 0, 0), .01, e); box('t', (0, 0, 0), (x * .16, y + .006, z + .006), tapes[i], (0, 0, 0), .003, e); box('l', (x * .29, -y / 2 - .002, -z * .18), (x * .3, .004, z * .3), label, (0, 0, 0), .001, e); return e
for k in (-1, 1):
    for zi, z in enumerate((.72, 1.42, 2.12)):
        box('shelf', (k * 1.06, .55, z), (.42, 2.6, .035), wood, bevel=.008); box('lip', (k * .86, .55, z + .04), (.02, 2.6, .07), M['brass'], bevel=.005); y = -.6; i = 0
        while y < 1.6: a, b, h = .24 + .14 * R(i, zi + k), .26 + .2 * R(i, zi * 3 + k + 5), .2 + .26 * R(i, zi + k + 9); parcel((k * (1.06 + .03 * R(i, 7)), y + b / 2, z + .02 + h / 2), (a, b, h), (0, 0, .12 * (R(i, 3) - .5)), int(R(i, zi + k + 2) * 5)); y += b + .03; i += 1
for c, s, r, i in (((-.86, -.35, .86), (.28, .27, .25), (.4, .5, .5), 4), ((.40, .9, 2.55), (.28, .24, .24), (.6, -.4, .5), 3), ((-.75, 1.3, 2.2), (.3, .26, .24), (-.3, .6, .9), 2), ((.75, .5, 1.55), (.22, .2, .2), (.5, .3, -.5), 0)): parcel(c, s, r, i)
for i in range(15):
    e = empty('letter', (-.8 + 1.7 * R(i, 1), -.5 + 3.2 * R(i, 2), 1.0 + 1.55 * R(i, 3)), (1.2 + .9 * (R(i, 4) - .5), 1.6 * (R(i, 5) - .5), 1.6 * (R(i, 6) - .5)), .8 + .3 * R(i, 7))
    if abs(e.location.x - .15) < .42 and e.location.y < .1 or (e.location.x < -.2 and e.location.y < 0): e.location.y += 1.3
    box('env', (0, 0, 0), (.17, .11, .004), M['paper'], bevel=.0015, parent=e); lathe('seal', [(0, .006), (.012, .005), (.015, 0)], M['bookred'], e, (0, -.004, .001))
    for k in (-1, 1): box('fold', (k * .0425, .026, .0026), (.1, .0025, .001), M['inkline'], (0, 0, k * -.0 + k * .57), 0, e)
# back doors, open
for k in (-1, 1): d = empty('door', (k * 1.28, 1.96, 1.6), (0, 0, k * -.95 if k > 0 else 1.05)); box('dp', (k * -.0 + k * .0 - k * -.6, 0, 0), (1.2, .06, 3.1), mat('doorred', '#b8382f', .35, coat=.5, wear='#8d95a0'), bevel=.05, parent=d)
# lamp on a cord
lp = empty('lamp', (.62, .35, 2.86), (.3, -.9, 0)); tube('cord', [(.35, .4, 3.3), (.42, .38, 3.1), (.56, .355, 2.95), (.62, .35, 2.86)], [.009] * 4, M['black'], None, 30, 8); lathe('shade', [(.02, .07), (.035, .06), (.05, .02), (.13, -.07), (.126, -.072), (.045, .01), (.0, .05)], M['button'], lp); ell('bulb', (0, 0, -.045), (.045, .045, .05), mat('bulb', '#ffd38a', .3, emit=14), lp)
# ---- storm-bird outside
bf = [mat('bird%d' % i, c, .5, sheen=.5, bump=.4, bscale=40, vary=.2) for i, c in enumerate(('#1b1a3a', '#262453', '#12122a'))]; SB = empty('Bird', (-.12, 5.6, 3.15), (.22, .05, 0), 1.0); ell('bb', (0, .2, -.2), (.42, .6, .5), bf[0], SB); hd = fuse('bh', [ell_data((0, -.15, .2), (.33, .33, .33)), ell_data((0, .1, .0), (.36, .4, .4))], bf[0], SB, .03, 8); gl = mat('glow', '#ffd21f', .3, emit=9)
for k in (-1, 1):
    ell('be', (k * .14, -.43, .24), (.1, .05, .05), gl, SB, rot=(0, k * .42, 0)); ell('bp', (k * .125, -.485, .235), (.018, .02, .036), M['black'], SB); tube('bbrow', [(k * .03, -.5, .235), (k * .14, -.51, .315), (k * .27, -.38, .40)], [.03, .04, .012], bf[2], SB, 24, 12)
    for i in range(11): t = i / 10; leaf('bw', 1.0 + .75 * math.sin(t * 2.4), .17, bf[i % 3], SB, (k * (.3 + .95 * t), .15 + .02 * i, .1 + .42 * math.sin(t * 2.2)), (.1, k * (2.75 - 1.45 * t), 0), .12, .2, .02)
    for i in range(9): t = i / 8; leaf('bc', .55, .14, bf[(i + 1) % 3], SB, (k * (.25 + 1.0 * t), .06, .16 + .42 * math.sin(t * 2.2)), (.1, k * (2.6 - 1.3 * t), 0), .1, .2, .02)
for i in range(5): leaf('crest', .42 - .05 * abs(i - 2), .07, bf[i % 3], SB, ((i - 2) * .09, -.1, .46), (-.2, (i - 2) * .28, 0), .15, .2, .015)
ell('beak', (0, -.52, .1), (.12, .2, .1), mat('bbeak', '#e08a22', .3, coat=.5), SB, f=lambda v: (v[0] * (1 - .6 * max(0, -v[1] / .2)), v[1], v[2] - .14 * max(0, -v[1] / .2) ** 2))
# lightning
lt = mat('bolt', '#bfe0ff', .5, emit=40); zz = [(1.15, 11, 5.6), (.85, 11, 5.0), (1.15, 11, 4.85), (.75, 11, 4.3), (1.05, 11, 4.15), (.6, 11, 3.3)]; me = [zz[i // 6] if False else tuple(zz[i][j] + (zz[i + 1][j] - zz[i][j]) * u / 6 + (.06 * (R(i * 6 + u, j) - .5) if j != 1 else 0) for j in range(3)) for i in range(5) for u in range(6)]; tube('light', me, [.045 * (1 - i / 34) for i in range(30)], lt, None, 200, 8)
# ---- dashboard
dash = mat('dash', '#23508f', .32, coat=.6, bump=.12, bscale=12, wear='#7f92a8'); d = box('dash', (0, -1.12, .55), (2.8, .5, .62), dash, (-.5, 0, 0), .09, None, 8); face = empty('face', (0, -1.342, .672), (-.5, 0, 0))
def dial(x, z, r, a, c):
    e = empty('dial', (x, 0, z), (0, 0, 0), 1, face); lathe('bez', [(r * .92, -.0), (r * .98, .03), (r * 1.12, .034), (r * 1.2, .015), (r * 1.22, -.03)], M['brass'], e, rot=(1.571, 0, 0)); lathe('fc', [(0, .006), (r * .95, .006)], M['cream'], e, rot=(1.571, 0, 0))
    for i in range(11): q = -2.3 + i * .46; box('tk', (math.sin(q) * r * .78, -.009, math.cos(q) * r * .78), (.006, .003, r * .16), c if i > 8 else M['inkline'], (0, q, 0), 0, e)
    box('nd', (math.sin(a) * r * .34, -.015, math.cos(a) * r * .34), (.009, .004, r * .85), M['bookred'], (0, a, 0), .001, e); ell('nb', (0, -.016, 0), (.013, .008, .013), M['black'], e)
dial(-.42, .02, .105, 2.1, M['bookred']); dial(-.13, .05, .075, 1.8, M['bookred']); dial(.68, .02, .09, 2.2, M['wheel'])
lathe('socket', [(.05, -.06), (.058, .02), (.085, .03), (.11, .02), (.12, -.02)], M['steel'], face, (.27, 0, .04), (1.571, 0, 0)); lathe('hole', [(0, .0), (.06, .0)], M['black'], face, (.27, -.004, .04), (1.571, 0, 0))
for i, a in enumerate((-.9, .5, -.1)): tube('w', [(.27 + a * .03, 0, .04), (.27 + a * .06, -.07, .1), (.27 + a * .15, -.09, .14), (.27 + a * .2, -.10, .07 + .05 * i)], [.007] * 4, M['wire%d' % i], face, 36, 8)
sp = mat('spk', '#ffd76a', .5, emit=30)
for i in range(16): a = R(i, 1) * 3.1; q = .1 + .16 * R(i, 2); tube('s', [(.27 + math.cos(a) * q, -.08, .06 + math.sin(a) * q), (.27 + math.cos(a) * (q + .03), -.085, .06 + math.sin(a) * (q + .03))], [.0026, .001], sp, face, 3, 6)
tp = mat('duct', '#aeb6bf', .38, .35, bump=.5, bscale=90)
for x, z, r, l in ((-.3, -.05, .6, .24), (-.3, -.05, -.7, .24), (.5, .08, -.2, .2)): box('tape', (x, -.012, z), (l, .004, .055), tp, (0, r, 0), .001, face)
for i in range(4): ell('btn', (.13 + i * .085, -.005, -.13), (.024, .02, .024), [M['wheel'], M['wire2'], M['button'], M['wire1']][i], face)
for x, c in ((-.68, M['wire2']), (.88, M['wheel'])): tube('lev', [(x, .0, .0), (x + .02, -.04, .1), (x + .05, -.06, .2)], [.012] * 3, M['steel'], face, 20, 12); ell('knob', (x + .055, -.062, .225), (.04, .04, .04), c, face)
# ---- light
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; N, L = W.node_tree.nodes, W.node_tree.links; e = N.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(HERE + '/tex/sky.hdr'); t = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (.42, .12, float(os.environ.get('SKY', 0))); L.new(t.outputs['Generated'], mp.inputs['Vector']); L.new(mp.outputs['Vector'], e.inputs['Vector']); sx = N.new('ShaderNodeSeparateXYZ'); L.new(mp.outputs['Vector'], sx.inputs['Vector']); rp = N.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .02; rp.color_ramp.elements[0].color = (2.2, .85, .30, 1); rp.color_ramp.elements[1].position = .75; rp.color_ramp.elements[1].color = (.50, .34, .95, 1); q = rp.color_ramp.elements.new(.32); q.color = (1.9, .62, .55, 1); L.new(sx.outputs['Z'], rp.inputs['Fac']); mu = N.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = 1; L.new(e.outputs['Color'], mu.inputs[6]); L.new(rp.outputs['Color'], mu.inputs[7]); L.new(mu.outputs[2], N['Background'].inputs['Color']); N['Background'].inputs['Strength'].default_value = .8
def area(loc, at, size, p, col): l = bpy.data.lights.new('a', 'AREA'); l.energy = p; l.color = COL(col)[:3]; l.size = size; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); link(o); o.visible_camera = False; return o
area((-1.0, -2.3, 2.9), (0, 0, 1.6), .9, 95, '#ffe9cf'); area((1.0, 2.5, 2.7), (0, 0, 1.6), 1.0, 60, '#ff9a4d'); area((-1.0, 2.3, 2.6), (-.3, 0, 1.6), .7, 60, '#ff7a5a'); area((.9, -2.2, .9), (.2, 0, 1.3), 1.0, 16, '#5a86ff'); area((0, 2.8, 2.2), (0, .8, .8), 1.4, 25, '#ffa565')
pl = bpy.data.lights.new('p', 'POINT'); pl.energy = 9; pl.color = COL('#ffc073')[:3]; pl.shadow_soft_size = .05; o = link(bpy.data.objects.new('p', pl)); o.location = (.54, .3, 2.8)
# ---- camera
cam = bpy.data.cameras.new('c'); co = link(bpy.data.objects.new('c', cam)); S.camera = co; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36; cam.lens = 38; co.location = (-.04, -3.85, 1.95); tgt = Vector((-.01, 0, 1.56)); co.rotation_euler = ((tgt - co.location).to_track_quat('-Z', 'Y') @ Euler((0, 0, -.13)).to_quaternion()).to_euler(); cam.dof.use_dof = True; cam.dof.focus_distance = 3.45; cam.dof.aperture_fstop = 1.6
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .03; S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.max_bounces = 6; S.cycles.transparent_max_bounces = 6; S.cycles.sample_clamp_indirect = 4; S.cycles_curves.shape = 'RIBBONS'; S.render.resolution_x = 1080; S.render.resolution_y = 1920; S.render.resolution_percentage = PCT; S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.exposure = .42; S.render.filepath = OUT; S.render.image_settings.file_format = 'PNG'
import time; q = time.time(); bpy.ops.render.render(write_still=True); print('render s', round(time.time() - q))
