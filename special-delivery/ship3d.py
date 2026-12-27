# The mail ship, falling, built and lit in Blender. python ship3d.py <out.png> <percent> <samples>
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *; import cast3d as C
OUT, PCT, SPP = sys.argv[-3], int(sys.argv[-2]), int(sys.argv[-1]); HERE = os.path.dirname(os.path.abspath(__file__)); PH, UI = HERE + '/tex/ph/', HERE + '/tex/ui/'
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; R = C.rndm; screen = C.screen; kit.FUR.update(len=.72, rad=.62, kids=2.2, down=.95)
from mats import scan, picture, mats
M = mats()
hull = scan('hull', 'metal_plate', 1.1, '#c9ced2', .25, 1.1, .55, .5); hull2 = scan('hull2', 'metal_plate', .9, '#8d99a6', .3, 1.1, .55, .5); dark = scan('dark', 'metal_plate_02' if os.path.exists(PH + 'metal_plate_02') else 'metal_plate', .7, '#343a42', .6, .9, .5, .5); frame = scan('frame', 'blue_metal_plate', .8, '#59636e', .7, .8, .5, .4); black = mat('blk', '#0c0e11', .5); strip = mat('strip', '#dcecff', .4, emit=16); amberl = mat('amberl', '#ff9a2a', .4, emit=7); redl = mat('redl', '#ff2415', .4, emit=12)
scr = {k: picture(k, 2.4) for k in ('warn', 'radar', 'alt', 'cargo', 'bars')}; lab = [picture('l%d' % i) for i in (1, 2, 3, 4, 5)]
LIB = {}
def imp(name, only=None):
    if name not in LIB:
        b = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=PH + f'{name}/{name}.gltf'); bpy.context.view_layer.update(); LIB[name] = [(o.name, o.data, o.matrix_world.copy()) for o in bpy.data.objects if o not in b and o.type == 'MESH']; [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o not in b]
    return [q for q in LIB[name] if only is None or q[0] in only]
def put(name, loc, rot=(0, 0, 0), s=1, par=None, only=None, off=(0, 0, 0)):
    e = empty(name, loc, rot, s, par)
    for n, me, mw in imp(name, only): o = bpy.data.objects.new(n, me); link(o, e); o.matrix_local = Matrix.Translation(off) @ mw
    return e
# ---- Bolt, suited
import bolt, suit, pip
ROOT = empty('BoltRoot', (.17, .0, 1.72)); HB = empty('HeadRoot', (0, .10, -.30), (0, 0, 0), 1, ROOT); HO = empty('HeadIn', (0, -.10, .30), (0, 0, 0), 1, HB); HD = bolt.head(M, HO); suit.body(M, ROOT); WH = C.wheel(M, (0, 0, 0), (0, 0, 0), ROOT, .215); PR = empty('PipRoot', (-.55, -.32, 1.62), (0, 0, 0), .88); PH_ = pip.build(M, PR); CAP = C.cap(M, (-.74, -.25, 2.38), (.6, -.4, .25))
BK = empty('Manual', (-.36, -.62, 1.36), (-.5, .3, .35), .95)
for k in (-1, 1): box('cover', (k * .083, .012, 0), (.17, .008, .23), M['bookred'], (0, 0, k * .22), .004, BK); box('pages', (k * .078, -.006, 0), (.15, .022, .212), M['paper'], (0, 0, k * .22), .005, BK); [box('line', (k * .08, -.0185, .07 - i * .027), (.105 - .03 * (i == 5), .001, .006), M['inkline'], (0, 0, k * .22), 0, BK) for i in range(6)]
TMP = []
ss = lambda x: (lambda q: q * q * (3 - 2 * q))(max(0, min(1, x))); mixf = lambda a, b, u: tuple(x + (y - x) * u for x, y in zip(a, b))
def act(t):
    # Bolt laughs at the fall, notices the wheel in his hand, and stops laughing; Pip panics all the way
    for o in TMP: me = o.data; bpy.data.objects.remove(o); me and me.users == 0 and bpy.data.meshes.remove(me)
    TMP.clear(); old = set(bpy.data.objects); F = bolt.FACES; u, v = ss((t - 1.25) / .35), ss((t - 1.95) / .16); f = list(mixf(F['happy'], F['shocked'], v)); f[0] = (.62 + .30 * math.sin(t * 21)) * (1 - max(u, v)) + .30 * u * (1 - v) + (.95 * v) * (1 + .06 * math.sin(t * 30) * (1 - v)); f[5] += .42 * u * (1 - v * .75); f[6] += .40 * u * (1 - v * .6); f[8] += .03 * u; f[3] = f[3] + .06 * math.sin(t * 3); bolt.pose(HD, f)
    HB.rotation_euler = (-.13 + .07 * math.sin(t * 21) * (1 - u) - .10 * u + .12 * v, .07 * math.sin(t * 4), -.46 + .72 * u - .34 * v); ROOT.location = (.17 + .012 * math.sin(t * 9), 0, 1.72 + .018 * math.sin(t * 10.5) + .03 * v)
    w = .05 * math.sin(t * 7); p, q = suit.arm(M, ROOT, 1, ((.27, .12, -.62), (.49, .05, -.70), (.61 + w * .5, -.05, -.44), (.59 + w, -.16, -.08)), 2); WH.location = (.59 + w * 1.15, -.21, .26); WH.rotation_euler = (.08, .1 + w * 1.6, -.1); z = .10 * math.sin(t * 13) * (1 - v); suit.arm(M, ROOT, -1, ((.27, .12, -.64), (.46, .06, -.76), (.60, -.10, -.66 + z * .4), (.66, -.26, -.42 + z)), 5); suit.scarf(M, ROOT, t, .8)
    g = list(pip.FACES['scared']); fl = math.sin(t * 27); g[8] = .75 + .62 * fl; g[7] = .62 - .15 * fl; g[0] = .95 + .12 * math.sin(t * 33); g[3] = .18 * math.sin(t * 5) - .1; pip.pose(PH_, g); PR.location = (-.55 + .03 * math.sin(t * 5), -.32, 1.62 - .035 * fl + .03 * math.sin(t * 3)); PR.rotation_euler = (-.05, -.16 + .08 * math.sin(t * 6), .22 + .06 * math.sin(t * 4)); [setattr(e, 'rotation_euler', (.5 * math.sin(t * 19 + i * 3.1), 0, 0)) for i, e in enumerate(PH_['legs'])]
    CAP.location = (-.74 + .02 * math.sin(t * 2), -.25, 2.36 + .04 * t); CAP.rotation_euler = (.6 + .5 * t, -.4 + .3 * t, .25); BK.location = (-.36 + .03 * t, -.62, 1.33 + .035 * t); BK.rotation_euler = (-.5 + .25 * t, .3 - .3 * t, .35)
    TMP.extend(o for o in bpy.data.objects if o not in old)
# ---- the hull: eight sides, frames, panels with equipment on them
HX, HZ, CZ, Y0, Y1 = 1.32, 1.7, 1.62, -2.2, 1.9; cx, cz = .62, .8; OCT = [(HX, -cz), (HX, cz), (cx, HZ), (-cx, HZ), (-HX, cz), (-HX, -cz), (-cx, -HZ), (cx, -HZ)]
def octring(y, d, inn, m, bev=.012):
    V = [(x * s, yy, CZ + z * s) for yy in (y - d / 2, y + d / 2) for s in (1.05, inn) for x, z in OCT]; F = []
    for i in range(8): j = (i + 1) % 8; F += [(8 + i, 8 + j, j, i), (16 + i, 16 + j, 24 + j, 24 + i), (8 + i, 24 + i, 24 + j, 8 + j)]
    o = mesh('frame', V, F, m, False); b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 2; b.limit_method = 'ANGLE'; return o
SEG = [-1.55, -.9, -.25, .4, 1.05, 1.7]
for y in SEG: octring(y, .085, .925, frame); octring(y, .03, .905, M['steel'], .006)
for s in range(8):
    a, b = OCT[s], OCT[(s + 1) % 8]; A, Bb = Vector((a[0], 0, a[1])), Vector((b[0], 0, b[1])); mid = (A + Bb) / 2; t = (Bb - A); L_ = t.length; t.normalize(); nrm = -mid.normalized(); nrm = (nrm - t * nrm.dot(t)).normalized(); t = nrm.cross(Vector((0, 1, 0))); mw = Matrix((( 0, t.x, nrm.x), (1, 0, 0), (0, t.z, nrm.z)))
    for q in range(len(SEG) - 1):
        yc = (SEG[q] + SEG[q + 1]) / 2; w = .65 - .10; e = empty('panel', Vector((mid.x, yc, CZ + mid.z))); e.rotation_euler = mw.to_euler(); k = R(s * 7 + q, 2); box('back', (0, 0, -.05), (w + .1, L_, .02), black, bevel=0, parent=e); rows = 2 if L_ > 1.3 else 1; h = (L_ - .06) / rows
        for r in range(rows):
            yy = (r - (rows - 1) / 2) * h; box('plate', (0, yy, 0), (w, h - .03, .03), hull if (s + q + r) % 3 else hull2, bevel=.008, parent=e); kk = int(R(s * 11 + q * 3 + r, 5) * 6)
            for sx in (-1, 1):
                for sy in (-1, 1): lathe('screw', [(0, .02), (.009, .019), (.011, .013)], M['steel'], e, (sx * (w / 2 - .025), yy + sy * (h / 2 - .04), 0), n=12)
            if kk == 0: [box('slat', (0, yy - h * .28 + i * .034, .02), (w * .62, .018, .014), dark, (.5, 0, 0), .003, e) for i in range(int(h * .55 / .034))]
            elif kk == 1: box('hatch', (0, yy, .02), (w * .7, h * .62, .02), hull2, bevel=.012, parent=e); tube('handle', [(-.07, yy, .03), (-.06, yy, .07), (.06, yy, .07), (.07, yy, .03)], [.009] * 4, M['steel'], e, 30, 10)
            elif kk == 2: [tube('pipe', [(-.34, yy - .08 + i * .045, .035), (0, yy - .08 + i * .045, .035), (.34, yy - .08 + i * .045, .035)], [.014 - .003 * (i % 2)] * 3, [M['steel'], M['hose'], M['hose2'], M['steel'], M['wire2']][i], e, 8, 12) for i in range(5)]; [box('clamp', (x, yy + .01, .04), (.02, .24, .03), dark, bevel=.004, parent=e) for x in (-.17, .17)]
            elif kk == 3: box('unit', (0, yy, .04), (w * .66, min(.3, h * .6), .07), dark, bevel=.012, parent=e); [ell('led', (-.12 + i * .04, yy - .06, .078), (.007,) * 3, [amberl, strip, redl][i % 3], e, nu=10, nv=6) for i in range(6)]; [lathe('kn', [(0, .02), (.014, .018), (.016, 0)], M['steel'], e, (-.12 + i * .06, yy + .05, .075), n=16) for i in range(5)]
            else: box('rec', (.05, yy, .018), (w * .5, h * .4, .012), hull2, bevel=.006, parent=e)
for sx in (-1, 1): # light strips along the upper corners, conduits beneath
    x, z = sx * (HX + cx) / 2 * .955, CZ + (cz + HZ) / 2 * .955
    for q in range(len(SEG) - 1): yc = (SEG[q] + SEG[q + 1]) / 2; box('tubeh', (x, yc, z), (.09, .5, .03), dark, (0, sx * .86, 0), .008); box('tubel', (x - sx * .018, yc, z - .016), (.045, .46, .02), strip, (0, sx * .86, 0), .008)
    for i in range(4): tube('conduit', [(sx * (1.22 - .0 * i), -2.2, 2.32 + .04 * i), (sx * 1.215, -.6, 2.33 + .04 * i), (sx * 1.22, .8, 2.31 + .04 * i), (sx * 1.21, 1.9, 2.33 + .04 * i)], [.015] * 4, [M['hose'], M['hose2'], M['steel'], M['hose']][i], None, 60, 12)
fl = scan('floor', 'metal_grate_rusty', .5, '#6b7076', .7, .8, .7, 1.2); box('floor', (0, 0, .02), (1.9, 4.4, .03), fl, bevel=0)
# round window at the back
def ringy(name, prof, m, y): o = lathe(name, prof, m, None, (0, y, 2.12), (1.571, 0, 0), 120); return o
ringy('bulk', [(1.06, .03), (1.10, .06), (1.9, .06)], hull2, 1.84); ringy('rim', [(1.0, -.05), (1.0, .10), (1.03, .13), (1.12, .13), (1.15, .10), (1.15, .0)], frame, 1.82); ringy('seal', [(.985, .02), (1.0, .05), (1.015, .1)], black, 1.82)
for i in range(32): a = i / 32 * 6.283; lathe('nut', [(0, .03), (.02, .03), (.024, .022), (.024, 0)], M['steel'], None, (math.cos(a) * 1.075, 1.69, 2.12 + math.sin(a) * 1.075), (1.571, 0, 0), 6)
# equipment on the walls
put('power_box_01', (-1.06, .72, 1.98), (0, 0, 1.571), .95); put('korean_fire_extinguisher_01', (1.07, .15, 1.28), (0, 0, -1.2), .8); put('utility_box_01', (1.12, 1.25, .2), (0, 0, -1.571), 1.1)
for k, y, z, i in ((-1, -.25, 2.62, 1), (1, .72, 2.55, 0), (1, -.55, 1.95, 2), (-1, .1, 1.62, 4)): screen('label', (k * (1.255 if z < 2.4 else 1.2), y, z), .3, .075, lab[i], None, (0, 0, k * -1.571 if k > 0 else 1.571))
mon = empty('monitor', (1.02, .55, 2.12), (.1, 0, -1.0)); box('mb', (0, .03, 0), (.46, .06, .32), dark, bevel=.015, parent=mon); screen('ms', (0, -.003, 0), .42, .28, scr['cargo'], mon)
# strapped mail
def mail(x, y, z, r, s): e = put('cardboard_box_01', (x, y, z), r, s); return e
for k in (-1, 1):
    for z in (.55, 1.15): box('rack', (k * 1.05, .5, z), (.42, 2.3, .025), dark, bevel=.005); tube('rail', [(k * .85, -.7, z + .1), (k * .85, .5, z + .1), (k * .85, 1.65, z + .1)], [.012] * 3, M['steel'], None, 10, 12)
    for i in range(5): y = -.45 + i * .43; mail(k * 1.05, y, .575, (0, 0, 1.571 * int(R(i, k) * 4)), .95); (k < 0 or i > 2 or i < 1) and mail(k * 1.05, y + .05, 1.175, (0, 0, 1.571 * int(R(i, k + 4) * 4)), .82 + .15 * R(i, 6))
    for i in range(5): tube('strap', [(k * .84, -.4 + i * .45, .5), (k * .832, -.4 + i * .45, .95), (k * .84, -.4 + i * .45, 1.55)], [.02] * 3, M['wire2'], None, 12, 8, flat=.12)
for c, s, r in (((-.84, -.42, .93), .8, (.4, .5, .5)), ((.55, 1.2, 2.78), .5, (-.3, .6, .9))): mail(*c, r, s)
for i in range(13):
    e = empty('letter', (-.8 + 1.7 * R(i, 1), -.3 + 1.8 * R(i, 2), 1.3 + 1.5 * R(i, 3)), (1.2 + .9 * (R(i, 4) - .5), 1.6 * (R(i, 5) - .5), 1.6 * (R(i, 6) - .5)), .8 + .3 * R(i, 7)); box('env', (0, 0, 0), (.17, .11, .003), M['paper'], bevel=.001, parent=e); lathe('seal', [(0, .005), (.012, .004), (.015, 0)], M['bookred'], e, (0, -.004, .001)); [box('fold', (k * .0425, .026, .002), (.1, .0018, .001), M['inkline'], (0, 0, k * .57), 0, e) for k in (-1, 1)]
# ---- dashboard
box('desk', (0, -1.12, .55), (2.9, .5, .62), dark, (-.5, 0, 0), .03, None, 4); box('lip', (0, -.99, .86), (2.9, .09, .05), M['hose'], (-.5, 0, 0), .02, None, 5); face = empty('face', (0, -1.342, .672), (-.5, 0, 0)); [box('sub', (x, -.004, z), (w, .012, h), m, bevel=.006, parent=face) for x, z, w, h, m in ((-.62, .0, .5, .5, frame), (-.12, .0, .44, .5, hull2), (.34, .0, .42, .5, frame), (.82, .0, .48, .5, hull2))]
put('vintage_spacecraft_instrument', (-.60, -.0, .10), (0, 0, 0), .98, face, off=(0, -.03, 0))
def mfd(x, z, w, h, m): box('bz', (x, -.02, z), (w + .04, .035, h + .04), black, bevel=.008, parent=face); screen('sc', (x, -.0385, z), w, h, m, face); [box('bk', (x - w / 2 + .02 + i * (w - .04) / 4, -.036, z - h / 2 - .012), (.022, .01, .011), M['steel'], bevel=.002, parent=face) for i in range(5)]
mfd(-.13, .105, .30, .19, scr['warn']); mfd(.80, .10, .28, .185, scr['radar']); mfd(-.62, -.15, .24, .15, scr['alt'])
def dial(x, z, r, a):
    e = empty('dial', (x, -.012, z), (0, 0, 0), 1, face); lathe('bez', [(r * .92, 0), (r * .98, .03), (r * 1.1, .034), (r * 1.18, .015), (r * 1.2, -.02)], M['steel'], e, rot=(1.571, 0, 0)); lathe('fc', [(0, .006), (r * .95, .006)], black, e, rot=(1.571, 0, 0))
    for i in range(21): q = -2.3 + i * .23; box('tk', (math.sin(q) * r * .8, -.009, math.cos(q) * r * .8), (.004, .002, r * (.17 if i % 2 == 0 else .09)), redl if i > 16 else M['cream'], (0, q, 0), 0, e)
    box('nd', (math.sin(a) * r * .34, -.015, math.cos(a) * r * .34), (.007, .003, r * .85), amberl, (0, a, 0), .001, e)
dial(-.23, -.11, .06, 2.0); dial(-.05, -.11, .06, 1.7); dial(.70, -.14, .055, 2.2)
lathe('socket', [(.05, -.06), (.058, .02), (.085, .03), (.11, .02), (.12, -.02)], M['steel'], face, (.34, 0, .06), (1.571, 0, 0)); lathe('hole', [(0, 0), (.06, 0)], black, face, (.34, -.014, .06), (1.571, 0, 0))
for i, a in enumerate((-.9, .5, -.1)): tube('w', [(.34 + a * .03, 0, .06), (.34 + a * .06, -.07, .12), (.34 + a * .15, -.09, .16), (.34 + a * .2, -.10, .09 + .05 * i)], [.006] * 4, M['wire%d' % i], face, 36, 8)
sp = mat('spk', '#ffc65a', .5, emit=45); SPK = []
for i in range(26): a = R(i, 1) * 3.4 - .1; q = .06 + .22 * R(i, 2) ** 1.5; l = .012 + .03 * R(i, 4); tube('s', [(.34 + math.cos(a) * q, -.09, .08 + math.sin(a) * q), (.34 + math.cos(a) * (q + l), -.095, .08 + math.sin(a) * (q + l) - .004)], [.0017, .0006], sp, face, 3, 6); SPK.append(bpy.context.scene.collection.objects[-1])
for i in range(9): # toggle switches
    x, z = .19 + (i % 9) * .038, -.165; lathe('tb', [(0, .012), (.008, .012), (.012, .006), (.012, 0)], M['steel'], face, (x, -.008, z), (1.571, 0, 0), 12); u = .5 if R(i, 8) > .4 else -.5; tube('tg', [(x, -.018, z), (x, -.034, z + u * .02), (x, -.046, z + u * .04)], [.0035, .004, .0052], M['steel'], face, 8, 10); ell('tl', (x, -.012, z + .034), (.005, .004, .005), [redl, amberl, strip][i % 3], face, nu=10, nv=6)
for i in range(6): box('pb', (.80 + (i % 3) * .06 - .0, -.02, -.10 - (i // 3) * .055), (.044, .022, .036), [redl, M['cream'], amberl, M['cream'], strip, M['cream']][i], bevel=.005, parent=face)
tp = mat('duct', '#9aa1a8', .42, .3, bump=.6, bscale=90)
for x, z, r, l in ((-.40, -.03, .6, .26), (-.40, -.03, -.7, .26), (.55, .14, -.25, .2)): box('tape', (x, -.05 if x < 0 else -.03, z), (l, .003, .05), tp, (0, r, 0), .001, face)
screen('dl', (.34, -.012, -.095), .24, .05, lab[3], face); screen('dl2', (-.14, -.012, -.215), .3, .05, lab[2], face)
# ---- outside: a planet, rocks, and the black ship behind them
pm = bpy.data.materials.new('planet'); pm.use_nodes = True; N, L = pm.node_tree.nodes, pm.node_tree.links; b = N['Principled BSDF']; tc = N.new('ShaderNodeTexCoord')
def noise(sc, det, dist, vec=None): n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = det; n.inputs['Distortion'].default_value = dist; L.new(vec or tc.outputs['Object'], n.inputs['Vector']); return n.outputs['Fac']
def ramp(f, *st): r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position, e[0].color = st[0][0], COL(st[0][1]); e[1].position, e[1].color = st[-1][0], COL(st[-1][1]); [setattr(e.new(p), 'color', COL(c)) for p, c in st[1:-1]]; L.new(f, r.inputs['Fac']); return r.outputs['Color']
land = ramp(noise(.09, 14, .3), (.44, '#06254a'), (.505, '#0f4f73'), (.515, '#a5814f'), (.56, '#5d7440'), (.64, '#8a6a45'), (.72, '#d9cdb8')); cl = ramp(noise(.13, 15, 1.6), (.5, '#000000'), (.66, '#ffffff')); mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(cl, mx.inputs[0]); L.new(land, mx.inputs[6]); mx.inputs[7].default_value = (.9, .92, .95, 1); L.new(mx.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .7; L.new(mx.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .16
pc = (15, 62, 6); ell('planet', (0, 0, 0), (20,) * 3, pm, nu=160, nv=90).location = pc
at_ = bpy.data.materials.new('air'); at_.use_nodes = True; N, L = at_.node_tree.nodes, at_.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); em = N.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (.12, .42, 1, 1); em.inputs['Strength'].default_value = 1.8; tr = N.new('ShaderNodeBsdfTransparent'); ms = N.new('ShaderNodeMixShader'); lw = N.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .5; r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .55; e[0].color = (0, 0, 0, 1); e[1].position = 1; e[1].color = (0, 0, 0, 1); e.new(.78).color = (.75,) * 3 + (1,); L.new(lw.outputs['Facing'], r.inputs['Fac']); L.new(r.outputs['Color'], ms.inputs['Fac']); L.new(tr.outputs[0], ms.inputs[1]); L.new(em.outputs[0], ms.inputs[2]); L.new(ms.outputs[0], o.inputs['Surface']); ell('air', (0, 0, 0), (20.9,) * 3, at_, nu=160, nv=90).location = pc
for i in range(11): put(('moon_rock_01', 'moon_rock_03', 'moon_rock_05')[i % 3], ((-1.9 - 2.2 * R(i, 1)) if i % 2 else (1.2 + 2.5 * R(i, 1)), 16 + 12 * R(i, 2), 3.2 + 4.6 * R(i, 3)), (R(i, 4) * 6, R(i, 5) * 6, R(i, 6) * 6), 1.5 + 5 * R(i, 7) ** 2, only={'moon_rock_01_LOD0', 'moon_rock_03_LOD0', 'moon_rock_05_LOD0'})
K = empty('BlackShip', (-.42, 8.2, 3.62), (.30, .10, .10), .72); km = scan('kship', 'metal_plate', .8, '#4a505c', .55, .75, .6, .8); km2 = scan('kship2', 'blue_metal_plate', .7, '#2b2f3a', .6, .6, .5, .6); eyeg = mat('eyeg', '#ffb81c', .3, emit=26); eng = mat('eng', '#5ab8ff', .4, emit=16)
def slab(poly, y, th, m, par, loc=(0, 0, 0), rot=(0, 0, 0)):
    n = len(poly); V = [(x, y - th / 2, z) for x, z in poly] + [(x * .97, y + th / 2, z) for x, z in poly]; o = mesh('slab', V, [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], m, False, par); o.location = loc; o.rotation_euler = rot; bv = o.modifiers.new('b', 'BEVEL'); bv.width = .02; bv.segments = 2; return o
hb = ell('hullb', (0, .5, 0), (.42, 1.3, .36), km, K, p=.62, nu=28, nv=14); ell('neck', (0, -.7, .02), (.30, .55, .25), km2, K, p=.6, nu=24, nv=12); ell('beak', (0, -1.25, -.08), (.13, .45, .12), km, K, p=.75, nu=20, nv=10, f=lambda v: (v[0] * (1 + .8 * v[1]), v[1], v[2] + .25 * min(0, v[1])))
for k in (-1, 1):
    slab([(k * .06, .03), (k * .30, .13), (k * .27, .035), (k * .1, -.02)], -1.15, .05, eyeg, K); slab([(k * .02, .07), (k * .36, .23), (k * .4, .17), (k * .06, .0 + .04)], -1.2, .16, km2, K)
    for i in range(6): t = i / 5; slab([(0, 0), (k * .32, .16), (k * (1.5 + .55 * math.sin(t * 2.6)), .38 - .1 * i), (k * (1.42 + .5 * math.sin(t * 2.6)), .22 - .1 * i), (k * .2, -.12)], .3 + .13 * i, .05, km if i % 2 else km2, K, (k * .32, 0, .16 - .055 * i), (0, k * (-.42 + .17 * i), 0))
    ell('pod', (k * .62, .45, -.12), (.14, .6, .14), km2, K, p=.8, nu=20, nv=10); lathe('intake', [(.07, 0), (.12, .03), (.14, 0)], M['steel'], K, (k * .62, -.13, -.12), (1.571, 0, 0)); ell('il', (k * .62, -.08, -.12), (.075, .02, .075), eng, K); ell('nav', (k * 2.1, .3, .75), (.035,) * 3, redl, K); [tube('ant', [(k * .2, .0 + i * .2, .3), (k * (.24 + .05 * i), .1 + i * .2, .75 - .12 * i)], [.014, .003], M['steel'], K, 6, 8) for i in range(3)]
# ---- light
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; N, L = W.node_tree.nodes, W.node_tree.links; tc = N.new('ShaderNodeTexCoord'); v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 130; L.new(tc.outputs['Generated'], v.inputs['Vector']); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .0; r.inputs['From Max'].default_value = .085; r.inputs['To Min'].default_value = 9; r.inputs['To Max'].default_value = 0; L.new(v.outputs['Distance'], r.inputs['Value']); sc = N.new('ShaderNodeSeparateColor'); L.new(v.outputs['Color'], sc.inputs['Color']); pw = N.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 5; L.new(sc.outputs['Red'], pw.inputs[0]); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L.new(r.outputs['Result'], mu.inputs[0]); L.new(pw.outputs[0], mu.inputs[1]); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.4; n.inputs['Detail'].default_value = 9; n.inputs['Distortion'].default_value = .8; L.new(tc.outputs['Generated'], n.inputs['Vector']); nr = N.new('ShaderNodeValToRGB'); nr.color_ramp.elements[0].position = .42; nr.color_ramp.elements[0].color = (.0015, .002, .006, 1); nr.color_ramp.elements[1].position = .75; nr.color_ramp.elements[1].color = (.16, .05, .17, 1); L.new(n.outputs['Fac'], nr.inputs['Fac']); ad = N.new('ShaderNodeMix'); ad.data_type = 'RGBA'; ad.blend_type = 'ADD'; ad.inputs[0].default_value = 1; L.new(nr.outputs['Color'], ad.inputs[6]); L.new(mu.outputs[0], ad.inputs[7]); L.new(ad.outputs[2], N['Background'].inputs['Color'])
def area(loc, at, size, p, col): l = bpy.data.lights.new('a', 'AREA'); l.energy = p; l.color = COL(col)[:3]; l.size = size; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); link(o); o.visible_camera = False; return o
sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 5; sun.angle = .01; sun.color = COL('#fff0dc')[:3]; so = link(bpy.data.objects.new('sun', sun)); so.rotation_euler = Vector((.62, -.62, -.42)).to_track_quat('-Z', 'Y').to_euler()
area((-1.0, -2.2, 2.9), (0, 0, 1.6), .7, 60, '#fff1e0'); area((1.1, 1.5, 2.7), (.1, 0, 1.7), .7, 55, '#8fc4ff'); area((-1.0, 1.4, 2.5), (-.2, 0, 1.7), .6, 42, '#ff5a38'); area((.95, -2.1, 1.0), (.2, 0, 1.3), .9, 12, '#5f8cff'); area((0, .75, 2.35), (0, .3, 3.3), .9, 14, '#dbe8ff'); area((-3, 4.5, 6), (-.28, 8.2, 4.0), 2, 1100, '#a9ccff'); area((3, 6, 1), (-.28, 8.2, 4.0), 2, 420, '#ff8a5a')
cam = bpy.data.cameras.new('c'); co = link(bpy.data.objects.new('c', cam)); S.camera = co; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36; cam.lens = 38; co.location = (-.04, -3.85, 1.95); tgt = Vector((-.01, 0, 1.56)); co.rotation_euler = ((tgt - co.location).to_track_quat('-Z', 'Y') @ Euler((0, 0, -.13)).to_quaternion()).to_euler(); cam.dof.use_dof = True; cam.dof.focus_distance = 3.5; cam.dof.aperture_fstop = 2.0; cam.clip_end = 400
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .03; S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.max_bounces = 5; S.cycles.transparent_max_bounces = 8; S.cycles.sample_clamp_indirect = 4; S.cycles_curves.shape = 'RIBBONS'; S.render.resolution_x = 1080; S.render.resolution_y = 1920; S.render.resolution_percentage = PCT; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - High Contrast'; S.view_settings.exposure = float(os.environ.get('EXP', .6)); S.render.filepath = OUT; S.render.image_settings.file_format = 'PNG'
for o in list(bpy.data.objects):
    if o.name.startswith(('letter', 'cardboard_box_01')) and not o.parent and not (abs(o.location.x) > 1.0): o['f'] = 1; o['l0'] = tuple(o.location); o['r0'] = tuple(o.rotation_euler)
CL0, CR0 = co.location.copy(), co.rotation_euler.copy(); KL = K.location.copy()
def world(t):
    act(t)
    for i, o in enumerate([o for o in bpy.data.objects if o.get('f')]): a, b, c = R(i, 21) - .5, R(i, 22) - .5, R(i, 23) - .5; l, r = o['l0'], o['r0']; o.location = (l[0] + .10 * a * t, l[1] + .10 * b * t, l[2] + .10 * c * t); o.rotation_euler = (r[0] + a * t * 1.1, r[1] + b * t * 1.1, r[2] + c * t * 1.1)
    for i, o in enumerate(SPK): o.scale = (1,) * 3 if R(i, int(t * 12)) > .45 else (0,) * 3
    K.location = KL + Vector((.18 * math.sin(t * 1.3), -.42 * t, -.03 * t)); K.rotation_euler = (.30, .10 + .10 * math.sin(t * 1.6), .10); sh = .0035; co.location = CL0 + Vector((sh * math.sin(t * 41) + .02 * t, .10 * t, sh * math.sin(t * 53))); co.rotation_euler = (CR0[0] + .0018 * math.sin(t * 47), CR0[1], CR0[2] + .003 * math.sin(t * 37)); cam.dof.focus_distance = 3.45 - .1 * t
import time
FR = os.environ.get('FRAMES')
if FR:
    for i in range(*map(int, FR.split(':'))):
        p = f'{OUT}/f{i:04d}.png'
        if os.path.exists(p): continue
        q = time.time(); world(i / 24); S.render.filepath = p; S.cycles.seed = i; bpy.ops.render.render(write_still=True); print('frame', i, round(time.time() - q), flush=True)
else: world(float(os.environ.get('T', .5))); q = time.time(); bpy.ops.render.render(write_still=True); print('render s', round(time.time() - q))
