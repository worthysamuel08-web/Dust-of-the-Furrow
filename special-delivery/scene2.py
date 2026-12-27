# Scene 2, "The manual": 18 seconds, seven shots. Run like scene1.py; times start at 0 for this scene.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import PART, PLAY, RUN
FPS = 12; CUT = dict(a=(0, 4.2), b=(4.2, 7.0), c=(7.0, 9.6), d=(9.6, 12.5), e=(12.5, 13.4), f=(13.4, 15.2), g=(15.2, 18.0))
TALK = [('pip', .5, 1.25, 2), ('pip', 1.6, 2.6, 5), ('pip', 2.75, 3.95, 4), ('bolt', 10.0, 10.5, 1), ('bolt', 11.1, 12.2, 4), ('pip', 12.6, 13.25, 1)]
exec(PART['setup'])
SHOT = os.environ.get('SHOT', 'a'); IN = SHOT != 'g'
if IN: exec(PART['cast']); exec(PART['inside'])
exec(PART['outside']); exec(PART['light']); exec(PLAY); K.scale = (0,) * 3
if IN:
    import mailship
    FL = [o for o in bpy.data.objects if o.name.startswith(('letter', 'cardboard_box_01')) and not o.parent and abs(o.location.x) <= 1.0]; L0 = [(tuple(o.location), tuple(o.rotation_euler)) for o in FL]
    RED = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'AREA' and abs(o.data.energy - 42) < .1); GLOW = [o for o in bpy.data.objects if o.name.startswith('planet')][0]; GLOW.location = (11, 46, 1.5)
    pagem = M['paper']; tt = empty('title', (0, 0, 0), (0, 0, 0), 1, BK); screen('tit', (.083, .0175, 0), .15, .20, picture('manual'), tt, (0, 0, math.pi + .22)); PAGES = []
    for i in range(7): e = empty('page', (0, 0, 0)); V_ = [((u - .5) * .15, .035 * math.sin(v * 2.6 + i) + .018 * math.sin(u * 3 + i), (v - .5) * .21) for v in [q / 8 for q in range(9)] for u in [q / 5 for q in range(6)]]; mesh('pg', V_, [(r * 6 + c, r * 6 + c + 1, r * 6 + c + 7, r * 6 + c + 6) for r in range(8) for c in range(5)], pagem, True, e); [box('ln', (0, .035 * math.sin(v * 2.6 + i) + .018 * math.sin(1.5 + i) - .004, (v - .5) * .21), (.10, .001, .005), M['inkline'], bevel=0, parent=e) for v in (.25, .4, .55, .7, .85)]; PAGES.append(e)
    # the lever box, bolted to the top of the dashboard; it hides a coffee machine
    U = empty('lever box', (-.30, -.86, 1.06)); box('ub', (0, 0, 0), (.30, .20, .36), scan('ured', 'blue_metal_plate', .5, '#b52a20', .3, .8, .5, .5), bevel=.022, parent=U, seg=4); box('ub2', (0, 0, -.19), (.34, .24, .03), M['steel'], bevel=.01, parent=U); screen('ul', (0, -.1015, .115), .25, .08, picture('emerg'), U)
    for x in (-.13, .13):
        for z in (-.155, .158): lathe('us', [(0, .012), (.009, .011), (.011, 0)], M['steel'], U, (x, -.10, z), (1.571, 0, 0), 12)
    box('hole', (0, -.0935, -.045), (.165, .016, .185), black, bevel=.004, parent=U); DOOR = empty('door', (0, -.103, .048), (0, 0, 0), 1, U); box('dr', (0, 0, -.093), (.17, .010, .19), M['steel'], bevel=.006, parent=DOOR); box('drh', (0, -.010, -.165), (.07, .012, .012), M['hose'], bevel=.004, parent=DOOR)
    TRAY = empty('tray', (0, 0, -.125), (0, 0, 0), 1, U); box('ty', (0, 0, 0), (.14, .17, .010), M['steel'], bevel=.004, parent=TRAY); box('tyf', (0, -.088, .0), (.145, .008, .034), M['cream'], bevel=.003, parent=TRAY); screen('tyl', (0, -.0935, 0), .125, .028, picture('coffee'), TRAY); BULB = ell('bulb', (.105, -.10, .045), (.014,) * 3, mat('bulbg', '#5dff7a', .3, emit=0), U); BN = [n for n in BULB.data.materials[0].node_tree.nodes if n.type == 'BSDF_PRINCIPLED'][0]
    LEV = empty('lever', (0, 0, .165), (0, 0, 0), 1, U); tube('lv', [(0, 0, 0), (0, 0, .12), (0, 0, .25)], [.015, .013, .012], M['steel'], LEV, 12, 16); ell('knob', (0, 0, .285), (.046,) * 3, mat('knob', '#e01b12', .18, coat=1), LEV); lathe('boot', [(.05, 0), (.045, .02), (.025, .035), (.018, .05)], M['hose'], U, (0, 0, .178))
    CUP = empty('cup', (0, 0, 0)); en = mat('enamel', '#f4efe2', .2, coat=1, bump=.15, bscale=30); lathe('mug', [(.0, .0), (.040, .0), (.046, .006), (.049, .03), (.050, .095), (.0525, .099), (.0505, .102), (.047, .098), (.046, .03), (.0, .012)], en, CUP); lathe('band', [(.0502, .062), (.0506, .064), (.0506, .080), (.0502, .082)], M['bookred'], CUP); lathe('cof', [(0, .086), (.047, .086)], mat('coffee', '#2b1309', .08, coat=1), CUP); tube('hdl', [(.047, 0, .080), (.080, 0, .078), (.084, 0, .048), (.070, 0, .024), (.047, 0, .022)], [.007] * 5, en, CUP, 30, 12)
    STEAM = [mailship.flame('steam%d' % i, .26, .026, '#ffffff', '#cfd8e6', .7, CUP, (.012 * (i * 2 - 1), 0, .085), (0, 0, 0), i, .26, .5, 1.25) for i in range(2)]
    FIRE = bpy.data.lights.new('fire', 'AREA'); FIRE.size = 1.6; FIRE.color = COL('#ff7a2a')[:3]; fo = link(bpy.data.objects.new('fire', FIRE)); fo.location = (.2, 2.6, 2.1); fo.rotation_euler = (math.pi / 2 * -1, 0, 0); fo.visible_camera = False
    STRIPN = [n for n in strip.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'][0]; SE = STRIPN.inputs['Emission Strength'].default_value; LGT = [(o, o.data.energy) for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'AREA' and o not in (RED, fo)]
def world(T):
    if not IN: return outside(T, T - CUT['g'][0])
    s, t = SHOT, T - CUT[SHOT][0]; hit = 14.25; bang = math.exp(-max(0, T - hit) * 5) * (T >= hit); on = go(T, 14.55, .35); shake = lambda k: Vector((math.sin(T * 41), 0, math.sin(T * 53))) * (.0045 * k * (1 - .7 * on) + .035 * bang)
    clear(); old = set(bpy.data.objects); F, G = bolt.FACES, pip.FACES; tb, tp_ = talk('bolt', T), talk('pip', T)
    # the lever, the door, the coffee
    pull = go(T, 5.55, .22); lean = .06 * math.sin(max(0, T - 5.77) * 26) * math.exp(-max(0, T - 5.77) * 7) * (T > 5.77); al = -.62 + 1.35 * pull + lean; LEV.rotation_euler = (0, al, 0); knob = U.location + Vector((math.sin(al) * .285, 0, .165 + math.cos(al) * .285)); dr = go(T, 7.75, .18); DOOR.rotation_euler = (-1.75 * dr - .15 * math.sin(max(0, T - 7.9) * 20) * math.exp(-max(0, T - 7.9) * 6) * (T > 7.9), 0, 0); sl = go(T, 8.05, .75) if T < 9.6 else 1; TRAY.location = (0, .035 - .215 * sl, -.125); BN.inputs['Emission Strength'].default_value = 2.2 * (T > 7.65); taken = s in 'def'
    # Bolt
    f = list(F['happy']); hr = [-.08 + .03 * math.sin(T * 7), .05 * math.sin(T * 3), -.10]; root = [.17 + .012 * math.sin(T * 5), 0, 1.72 + .018 * math.sin(T * 6)]; cup = None
    if s == 'b':
        f[0] = .30 + .1 * math.sin(T * 9); f[5] = -.36; f[6] = -.30; hr = [.10, -.04, -.30]; wt = go(T, 5.95, .2); f = list(mixf(f, F['neutral'], wt)); f[0] = .28 * (1 - wt) - .10 * wt; f[1] = 1.0 - .8 * wt; f[3] = 1.1; f[5] = -.36 + (.72 * go(T, 6.35, .15)) * (T > 6.35); f[6] = -.30 + .5 * wt; f[7] = 1.05 - .25 * wt; f[8] = .01 + .03 * wt; hr = [.10 - .16 * wt, -.04 + .10 * wt, -.30 + .22 * wt]
    elif s in 'c': hr = [.18, 0, -.25]; f[6] = -.4
    elif s == 'd':
        up = 1 - go(T, 10.55, .3); lv = go(T, 11.0, .3); f = list(F['happy']); f[0] = .02 + .22 * tb * (T < 10.7) + .62 * tb * (T > 10.9); f[3] = .95 - .55 * lv * (T < 12.3); f[4] = .3 + .25 * lv; f[7] = 1.3; f[8] = .03; f[5] = -.12; f[6] = -.28 * up; hr = [.06 - .22 * lv, -.10 + .20 * lv + .05 * math.sin(T * 5), -.22 + .10 * lv]; cup = Vector((-.15 - .03 * lv, -.60, 1.36 + .05 * go(T, 9.7, .5) - .05 * lv))
    elif s in 'ef':
        cup = Vector((-.22, -.40, 1.42)); wind = go(T, 13.55, .4) * (1 - go(T, 14.05, .2)); d_ = go(T, 14.05, .2) * (1 - .55 * go(T, 14.55, .5)); f = list(mixf(F['happy'], F['angry'], go(T, 13.5, .2) * (1 - go(T, 14.6, .2)))); f[0] = .05 + .5 * go(T, 14.75, .25); f[3] = (.8 if T < 14.05 else -.02 if T < 14.65 else 1.05); hr = [-.42 * wind + 1.05 * d_ * (1 - go(T, 14.6, .4)) - .1, .12 * go(T, 14.7, .3) + .06 * math.sin(T * 9) * (T > 14.7), -.05]; root[1] = .14 * wind - .66 * d_ * (1 - go(T, 14.6, .45)); root[2] += .05 * wind - .33 * d_ * (1 - go(T, 14.6, .45)) - .025 * bang * math.sin(T * 60)
    if 1.4 < T < 1.5 or 11.4 < T < 11.5 or 9.72 < T < 9.85: f[3] = -.02; f[4] = .5
    bolt.pose(HD, f); HB.rotation_euler = hr; ROOT.location = root; wx = root[0] + .59; WH.parent = ROOT; WH.location = (.60, -.21, .26); WH.rotation_euler = (.08, .12 * math.sin(T * 4), -.1); suit.arm(M, ROOT, 1, ((.27, .12, -.62), (.49, .05, -.70), (.61, -.05, -.44), (.59, -.16, -.08)), 2)
    if s in 'bc': hand(-1, knob + Vector((-.01, .085, -.02)), out=.12, drop=.04)
    elif cup: hand(-1, cup + Vector((-.03, .10, .03)), out=.20, drop=.16)
    else: suit.arm(M, ROOT, -1, ((.27, .12, -.64), (.46, .06, -.76), (.60, -.10, -.66), (.66, -.26, -.42)), 5)
    suit.scarf(M, ROOT, T, .8)
    if cup: CUP.location = cup; CUP.rotation_euler = (0, 0, .5)
    else: CUP.location = U.location + TRAY.location + Vector((0, -.01, .005)); CUP.rotation_euler = (0, 0, .5); CUP.scale = (.9,) * 3
    for i, (o, mp) in enumerate(STEAM): mp.inputs['Location'].default_value = (i * 2, 0, -T * .12); o.scale = (1 + .1 * math.sin(T * 3 + i),) * 2 + (1 if (T > 8.3 and T < 13.4) else .001,)
    if T < 7.7: CUP.scale = (0,) * 3
    # Pip, hanging upside down with the manual
    g = list(G['scared']); fl = math.sin(T * 23); g[8] = .55 + .45 * fl; g[7] = .5; g[0] = .10 + 1.0 * tp_; sw = .10 * math.sin(T * 2.4); PR.location = (-.50 + .03 * math.sin(T * 3), -.40, 1.92 - .02 * fl); pr = [0, math.pi + sw, .12 + .06 * math.sin(T * 3)]
    if s == 'a': rd = 1 - go(T, 1.45, .2); g[4] = .34 * rd; g[3] = .12 * math.sin(T * 13) * rd; g[5] = .62; g[1] = 1.15; pr[2] = .06
    if s == 'e': g = list(mixf(G['scared'], G['angry'], .6)); g[0] = .15 + 1.15 * tp_; g[1] = 1.2; g[5] = .5; g[3] = .22; pr = [.12 * tp_, math.pi + .05 * math.sin(T * 40) * tp_, .45]; PR.location.y -= .10 * tp_
    if s in 'bcdf': PR.location = (-.80, .10, 2.10); 
    if s == 'f': PR.location = (-.52, -.10, 2.10 - .25 * go(T, 14.3, .25) + .1 * bang); pr[1] = math.pi * (1 - go(T, 14.6, .5)); g[1] = 1.2
    pip.pose(PH_, g); PR.rotation_euler = pr
    for i, e in enumerate(PH_['legs']): e.rotation_euler = (.5 * math.sin(T * 17 + i * 3.1), 0, 0)
    vis = 0 if s in 'ade' else 1; LEV.scale = (vis,) * 3; U.scale = (vis,) * 3
    BK.scale = (1.05,) * 3 if s in 'a' else (0,) * 3; BK.location = PR.location + Vector((.02, -.36, .19 + .01 * math.sin(T * 9))); BK.rotation_euler = (.25, .06 * math.sin(T * 7), math.pi + .10)
    for i, e in enumerate(PAGES):
        q = T - .10 - i * .19; e.scale = (1,) * 3 if s == 'a' and q > 0 else (0,) * 3
        if q > 0: a = R(i, 3) * 2.4 - 1.2; e.location = BK.location + Vector((math.sin(a) * q * .62, -.05 - .10 * q, .05 + .42 * math.cos(a) * q)); e.rotation_euler = (q * 4 + i, q * 3 * (R(i, 4) - .5) + a, i)
    CAP.location = (-.80, .1, 2.42 + .01 * T); CAP.rotation_euler = (.6 + .22 * T, -.4, .25)
    for i, o in enumerate(FL): a, b, c = R(i, 21) - .5, R(i, 22) - .5, R(i, 23) - .5; l, r = L0[i]; q = max(0, T - hit); o.location = (l[0] + .06 * a * T, l[1] + .05 * b * T, l[2] + .07 * c * T - 1.6 * q * q); o.rotation_euler = (r[0] + a * T, r[1] + b * T, r[2] + c * T)
    if s in 'ade':
        for o in FL: o.scale = (0,) * 3 if (abs(o.location.x - (-.5 if s in 'ae' else .1)) < .55 and o.location.y < .1) else o.scale
    for i, o in enumerate(SPK): o.scale = (1 + 2.2 * bang,) * 3 if R(i, int(T * 12)) > .45 - .4 * bang else (0,) * 3
    fk = 1 if T < hit else (.12 if int(T * 12) % 2 and T < 14.6 else .5 + .6 * on); STRIPN.inputs['Emission Strength'].default_value = SE * fk
    for o, e in LGT: o.data.energy = e * (.55 + .45 * fk if T > hit else 1)
    RED.data.energy = (25 + 85 * (.5 + .5 * math.sin(T * 7))) * (1 - on); FIRE.energy = (70 + 25 * math.sin(T * 17) + 15 * math.sin(T * 29)) * (1 - on)
    if s == 'a': aim(Vector((-.46, -2.30 + .10 * t, 1.80)) + shake(1.4), (-.49, -.4, 1.86), 44, -.06, 1.80 - .1 * t, 4.5)
    if s == 'b': aim(Vector((-.10, -2.75 + .06 * t, 1.42)) + shake(1), (-.05, -.4, 1.52), 38, .04, 2.1 - .06 * t, 6)
    if s == 'c': aim(Vector((-.20 - .03 * t, -1.98 + .05 * t, 1.22)) + shake(.7), (-.30, -.95, 1.03), 46, 0, 1.0 - .05 * t, 5.6)
    if s == 'd': aim(Vector((.02, -2.55 + .07 * t, 1.62)) + shake(.8), (.10, 0, 1.66), 42, -.03, 2.0 - .07 * t, 5)
    if s == 'e': aim(Vector((-.40, -1.90 + .25 * t, 1.74)) + shake(2), (-.50, -.4, 1.80), 46, .14, 1.35 - .25 * t, 4)
    if s == 'f': aim(Vector((-.04, -3.85, 1.95)) + shake(1.2), (-.02, 0, 1.58), 38, -.13 * (1 - on), 3.3, 5)
    TMP.extend(o for o in bpy.data.objects if o not in old)
if not IN:
    import mailship; from mathutils import noise as nz
    H = mailship.build(M); [setattr(o, 'hide_render', True) for o in bpy.data.objects if o.name.startswith(('planet', 'air', 'moon_rock', 'shock', 'at'))]; H['flames'][2][0].hide_render = True
    for o in list(bpy.data.objects):
        if o.type == 'LIGHT': o.data.energy = 0
        r_ = o
        while r_.parent: r_ = r_.parent
        if r_.name.startswith('moon_rock') or r_ is K: o.hide_render = True
    for i in range(5): put('cardboard_box_01', (-.35 + .2 * i, -.6 + .38 * i, 1.58), (0, 0, i), 1.15, H['root'])
    # a sea of clouds, with the low sun behind them
    n = 420; W_, L_ = 60, 260; V = []
    for j in range(n + 1):
        for i in range(n + 1):
            y = (j / n) ** 1.9 * L_ - 12; x = (i / n - .5) * (W_ + 1.25 * (y + 12)); b = 0; a_ = 1; q_ = Vector((x * .13, y * .13, 0))
            for o_ in range(5): b += a_ * min(1, abs(nz.noise(q_ + Vector((o_ * 7.3, 1.7, .35 * o_)))) * 2.6) ** .7; q_ = q_ * 2.1; a_ *= .5
            big = nz.noise(Vector((x * .022, y * .022, 4))); V.append((x, y, b * 1.45 * (.5 + .9 * max(0, big + .35)) + big * 5 - 5.4))
    cm = bpy.data.materials.new('clouds'); cm.use_nodes = True; N, L = cm.node_tree.nodes, cm.node_tree.links; p = N['Principled BSDF']; p.inputs['Base Color'].default_value = (.93, .94, .97, 1); p.inputs['Roughness'].default_value = 1; p.inputs['Subsurface Weight'].default_value = .6; p.inputs['Subsurface Radius'].default_value = (1.2, .9, .8); p.inputs['Subsurface Scale'].default_value = 1.0; cd = N.new('ShaderNodeCameraData'); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 25; mr.inputs[2].default_value = 170; L.new(cd.outputs['View Distance'], mr.inputs[0]); e_ = N.new('ShaderNodeEmission'); e_.inputs[0].default_value = COL('#ffc58a'); e_.inputs[1].default_value = .85; x_ = N.new('ShaderNodeMixShader'); L.new(mr.outputs[0], x_.inputs[0]); L.new(p.outputs[0], x_.inputs[1]); L.new(e_.outputs[0], x_.inputs[2]); L.new(x_.outputs[0], N['Material Output'].inputs[0])
    CLOUD = mesh('clouds', V, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)], cm, True)
    N, L = W.node_tree.nodes, W.node_tree.links; N.clear(); tc = N.new('ShaderNodeTexCoord'); sx = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sx.inputs[0]); sk = N.new('ShaderNodeValToRGB'); e_ = sk.color_ramp.elements; e_[0].position, e_[0].color = 0, COL('#ffc58a'); e_[1].position, e_[1].color = .75, COL('#1d4f95'); [setattr(e_.new(q), 'color', COL(c)) for q, c in ((.07, '#ffd3a2'), (.20, '#b9cbd9'), (.42, '#5e97cf'))]; L.new(sx.outputs['Z'], sk.inputs[0]); bg_ = N.new('ShaderNodeBackground'); bg_.inputs[1].default_value = .9; wo = N.new('ShaderNodeOutputWorld'); L.new(sk.outputs[0], bg_.inputs[0]); L.new(bg_.outputs[0], wo.inputs[0])
    sun.energy = 5.5; sun.color = COL('#ffd2a0')[:3]; sun.angle = .02; so.rotation_euler = Vector((.80, .10, -.30)).to_track_quat('-Z', 'Y').to_euler(); area((3, -12, 9), (0, 6, 3), 7, 700, '#a9c6ff')
def outside(T, t):
    P = H['root']; roar = go(t, 1.0, .3); lvl = go(t, .85, .9); u = t / 2.8
    P.location = (-3.4 + 1.9 * t + .5 * max(0, t - 1.6) ** 2 * 2.2, 7.5 + .9 * t, 12.5 - 11.5 * ss(t / 1.75) ** .8 + .9 * go(t, 1.6, 1.0) + .05 * math.sin(T * 11)); P.rotation_euler = (1.05 * (1 - lvl) - .16 * math.sin(math.pi * min(1, max(0, (t - 1.0) / 1.2))), -.35 * (1 - lvl) + .10 * math.sin(t * 3), 1.80)
    cough = (.75 if (.12 < t < .24 or .42 < t < .52 or .74 < t < .88) else .02) * (1 - roar) + roar
    for i, (f, mp) in enumerate(H['flames'][:2]): mp.inputs['Location'].default_value = (i * 3, 0, -T * (3.2 + i)); k = 1 + .08 * math.sin(T * 31 + i * 2); f.scale = (k * (.55 + .2 * i), k * (.55 + .2 * i), (cough * (.62 if i == 0 else 1.7) * (1 + .1 * math.sin(T * 23 + i))) + .001)
    sh = .02 + .05 * roar * math.exp(-max(0, t - 1.2) * 2); p = Vector((-.4 + .5 * t, -6.5, 4.4)); aim(p + Vector((math.sin(T * 41), 0, math.sin(T * 53))) * sh, (-.6 + 1.1 * t, 7.5, 6.3 - 3.6 * go(t, .3, 1.3)), 29, .04, 14, 11); CLOUD.location.y = -1.6 * t; CLOUD.location.x = -2.5 * t
exec(RUN)
