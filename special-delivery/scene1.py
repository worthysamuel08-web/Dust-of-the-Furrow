# Scene 1, "Falling": 16 seconds, six shots. SHOT=a..f T=<sec> python scene1.py out.png pct samples   |   FRAMES=0:26 for a run at 12 a second
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base import PART
FPS = 12; CUT = dict(a=(0, 2.0), b=(2.0, 6.9), c=(6.9, 8.4), d=(8.4, 10.7), e=(10.7, 12.0), f=(12.0, 16.0))
TALK = [('pip', .35, 1.35, 3), ('pip', 2.05, 3.05, 3), ('bolt', 3.45, 4.55, 5), ('bolt', 4.75, 5.55, 4), ('bolt', 5.8, 6.5, 2), ('pip', 7.0, 7.85, 2), ('bolt', 8.6, 9.8, 4), ('bolt', 14.0, 14.55, 1)]  # who, from, to, syllables; retimed to the real voices later
exec(PART['setup'])
SHOT = os.environ.get('SHOT', 'b'); IN = SHOT != 'a'
if IN: exec(PART['cast']); exec(PART['inside'])
exec(PART['outside']); exec(PART['light'])
def talk(who, t):
    for w, a, b, n in TALK:
        if w == who and a <= t < b: u = (t - a) / (b - a); return .22 + .78 * abs(math.sin(math.pi * n * u)) ** .7
    return 0
ss = lambda x: (lambda q: q * q * (3 - 2 * q))(max(0, min(1, x))); mixf = lambda a, b, u: tuple(x + (y - x) * u for x, y in zip(a, b)); go = lambda t, a, d: ss((t - a) / d)
def aim(p, at, lens, roll=0, f=None, stop=4): cam.lens = lens; co.location = p; co.rotation_euler = ((Vector(at) - Vector(p)).to_track_quat('-Z', 'Y') @ Euler((0, 0, roll)).to_quaternion()).to_euler(); cam.dof.focus_distance = f or (Vector(at) - Vector(p)).length; cam.dof.aperture_fstop = stop
if IN:
    # the black ship is only a far-off speck in this scene
    K.scale = (.07,) * 3; FL = [o for o in bpy.data.objects if o.name.startswith(('letter', 'cardboard_box_01')) and not o.parent and abs(o.location.x) <= 1.0]; L0 = [(tuple(o.location), tuple(o.rotation_euler)) for o in FL]
def arms(T, w, z, h):  # w: how far the wheel is turned, h: how high he holds it
    global TMP
    x = .59 + .03 * math.sin(T * 5); hz = -.08 + h; suit.arm(M, ROOT, 1, ((.27, .12, -.62), (.49, .05, -.70 + h * .3), (.61, -.05, -.44 + h * .7), (x, -.16, hz)), 2); WH.location = (x + .01, -.21, hz + .34); WH.rotation_euler = (.08, w, -.1); suit.arm(M, ROOT, -1, ((.27, .12, -.64), (.46, .06, -.76), (.60, -.10, -.66 + z * .4), (.66, -.26, -.42 + z)), 5); suit.scarf(M, ROOT, T, .8)
def world(T):
    s, t = SHOT, T - CUT[SHOT][0]; shake = lambda k: Vector((math.sin(T * 41), 0, math.sin(T * 53))) * .0035 * k
    if not IN: return outside(T, t)
    for o in TMP: me = o.data; bpy.data.objects.remove(o); me and me.users == 0 and bpy.data.meshes.remove(me)
    TMP.clear(); old = set(bpy.data.objects); F, G = bolt.FACES, pip.FACES; tb, tp_ = talk('bolt', T), talk('pip', T); laugh = .55 + .30 * math.sin(T * 19)
    # Bolt
    f = list(F['happy']); hr = [-.10 + .05 * math.sin(T * 9), .06 * math.sin(T * 3), -.10]; w = .25 * math.sin(T * 4); z = .06 * math.sin(T * 9); h = 0
    if s == 'b':
        l = 1 - go(T, 3.1, .3); say = go(T, 3.2, .3); f[0] = laugh * l + (.10 + .62 * tb) * (1 - l); hr = [-.13 + .06 * math.sin(T * 19) * l + .05 * tb, .08 * math.sin(T * 2.6) + .10 * say, -.10 - .42 * say + .40 * go(T, 5.65, .25)]; f[3] = 1.12 - .30 * go(T, 5.7, .2); f[5] = -.22 * say + .22 * go(T, 5.65, .2); f[9] += .10 * go(T, 5.7, .2); z += .10 * say * math.sin(T * 7)
    elif s in 'cd':
        f[0] = .12 + .66 * tb; f[3] = .92; f[4] = .34; hr = [-.16 + .05 * tb, .10 * math.sin(T * 3), -.30 + .18 * go(T, 9.8, .4)]; w = 1.15 * math.sin(max(0, T - 8.5) * 4.6) * (1 - go(T, 10.3, .3)); h = .04 * math.sin(T * 6)
    elif s in 'ef':
        look = go(T, 12.45, .35); drop = go(T, 13.05, .18); back = go(T, 14.75, .35); f = list(mixf(F['happy'], F['shocked'], drop)); f[0] = (.30 * (1 - drop) + .16 * drop * (1 - go(T, 13.3, .3)) + .30 * tb + .03 - .20 * go(T, 13.25, .3) * (tb == 0)); f[1] = 1.1 * (1 - drop) - 1.15 * drop; f[10] = .15 - .60 * drop; f[5] = .42 * look * (1 - back) - .02; f[6] = .22 * look * (1 - back); f[7] = 1.1 - .55 * drop + .25 * go(T, 13.9, .3); f[8] = .02 + .024 * drop; hr = [-.12 - .06 * look + .16 * back, .05 + .06 * drop, -.16 + .50 * look - .62 * back]; w = .5 * (1 - look) * math.sin(T * 5) + .55 * math.sin((T - 13.2) * 9) * math.exp(-(T - 13.2) * 2.2) * (T > 13.2); h = -.04 * drop - .05 * back
    if (T % 2.7) < .13 and s != 'f' or s == 'f' and 13.55 < T < 13.72 or s == 'f' and 15.35 < T < 15.52: f[3] = -.02; f[4] = .5  # blink
    bolt.pose(HD, f); HB.rotation_euler = hr; ROOT.location = (.17 + .012 * math.sin(T * 5), 0, 1.72 + .018 * math.sin(T * 6)); arms(T, w, z, h)
    # Pip
    g = list(G['scared']); fl = math.sin(T * 23); calm = go(T, 14.2, .4) if s == 'f' else 0; px, py, pz = -.55, -.32, 1.62; pr = [-.05, -.14 + .08 * math.sin(T * 5), .22 + .06 * math.sin(T * 4)]; g[8] = .75 + .60 * fl * (1 - calm * .8); g[7] = .60 - .15 * fl; g[0] = .10 + 1.0 * tp_; g[3] = .16 * math.sin(T * 5)
    if s == 'b': turn = go(T, 3.2, .4); g[3] = .30 * turn; pr[2] += .35 * turn; g[0] = max(g[0], .35 * (T < 3.2)); g[1] -= .35 * go(T, 6.0, .3)
    if s == 'c': g = list(mixf(g, G['angry'], .55 * go(T, 7.6, .25))); g[0] = .12 + 1.05 * tp_; g[1] = 1.2; g[3] = .28; g[5] = .62; pr = [-.12 + .12 * tp_, -.10 + .05 * math.sin(T * 30) * tp_, .55]; pz += .05 * tp_
    if s == 'f': come = go(T, 14.3, .7); px += .17 * come; pz += -.20 * come; py -= .22 * come; pr = [0, .02, .60 - .35 * go(T, 15.0, .3)]; g[0] = .10; g[1] = 1.05 - .52 * go(T, 15.0, .3); g[3] = .30 * come * (1 - go(T, 15.1, .2)); g[4] = .22 * come * (1 - go(T, 15.1, .2)); g[5] = .8; g[6] = -.2; g[7] = .6 - .5 * come; g[8] = max(g[8] * (1 - come), .05)
    pip.pose(PH_, g); PR.location = (px + .025 * math.sin(T * 4), py, pz - .03 * fl); PR.rotation_euler = pr
    for i, e in enumerate(PH_['legs']): e.rotation_euler = (.5 * math.sin(T * 17 + i * 3.1), 0, 0)
    # loose things
    CAP.location = (-.74, -.25, 2.36 + .012 * T); CAP.rotation_euler = (.6 + .22 * T, -.4 + .15 * T, .25); BK.location = (-.36, -.62, 1.30 + .012 * T); BK.rotation_euler = (-.5 + .06 * T, .3 - .08 * T, .35)
    if s != 'b': BK.scale = (0,) * 3
    for i, o in enumerate(FL): a, b, c = R(i, 21) - .5, R(i, 22) - .5, R(i, 23) - .5; l, r = L0[i]; o.location = (l[0] + .06 * a * T, l[1] + .05 * b * T, l[2] + .07 * c * T); o.rotation_euler = (r[0] + a * T, r[1] + b * T, r[2] + c * T)
    for i, o in enumerate(SPK): o.scale = (1,) * 3 if R(i, int(T * 12)) > .45 else (0,) * 3
    al = .5 + .5 * math.sin(T * 7); RED.data.energy = 25 + 85 * al; K.location = (-.9 + .02 * T, 9, 3.4)
    if s == 'b': aim(Vector((-.06 + .012 * t, -3.85 + .13 * t, 1.95)) + shake(1.3), (-.02 + .012 * t, 0, 1.60), 38, -.13 + .05 * math.sin(T * 1.1), 3.45 - .13 * t)
    if s == 'c': aim(Vector((-.36, -2.15 + .16 * t, 1.76)) + shake(1.5), (-.50, -.32, 1.80), 46, .10, 1.72 - .16 * t, 3.5)
    if s == 'd': aim(Vector((.36, -2.75 + .08 * t, 1.62)) + shake(1), (.40, 0, 1.80), 42, -.05, 2.6 - .08 * t, 4)
    if s == 'e': aim(Vector((.07 + .05 * t, -2.62 + .10 * t, 1.12)) + shake(1.6), (.09 + .05 * t, -1.32, .80), 34, .05, 1.30 - .1 * t, 7)
    if s == 'f': aim(Vector((.30 - .24 * go(T, 14.2, .9), -2.45 + .06 * t - .42 * go(T, 14.2, .9), 1.80)) + shake(.6), (.36 - .30 * go(T, 14.2, .9), 0, 1.84 - .08 * go(T, 14.2, .9)), 42, 0, 2.2 - .06 * t + .36 * go(T, 14.2, .9), 5)
    TMP.extend(o for o in bpy.data.objects if o not in old)
if IN: RED = next(o for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type == 'AREA' and abs(o.data.energy - 42) < .1)
else:
    import mailship; H = mailship.build(M); K.scale = (0,) * 3; paper = M['paper']; ENV = []
    for i in range(26): e = empty('env', (0, 0, 0)); box('e', (0, 0, 0), (.34, .22, .008), paper, bevel=.002, parent=e); lathe('sl', [(0, .008), (.03, .007), (.034, 0)], M['bookred'], e, (0, -.01, .003)); ENV.append(e)
    for i in range(5): e = put('cardboard_box_01', (-.35 + .2 * i, -.6 + .38 * i, 1.58), (0, 0, i), 1.15, H['root'])
    area((-7, -9, 9), (0, 0, 2), 5, 1500, '#ffe9cf'); area((6, -4, -3), (0, 0, 1), 4, 420, '#5f9cff')
def outside(T, t):
    P = H['root']; P.location = (-1.3 + 1.6 * t, 3.2 + 1.9 * t, 6.3 - 1.75 * t); P.rotation_euler = (.42 + .06 * t, -.25 + .34 * math.sin(t * 2.2), 1.88 + .16 * t); bpy.context.view_layer.update(); mw = P.matrix_world
    for i, (f, mp) in enumerate(H['flames']): mp.inputs['Location'].default_value = (i * 3, 0, -T * (3.2 + i)); k = 1 + .10 * math.sin(T * 31 + i * 2); f.scale = (k, k, 1 + .12 * math.sin(T * 23 + i))
    for i, e in enumerate(ENV): u = (R(i, 41) + t * .42) % 1; q = mw @ Vector((1.6 * (R(i, 42) - .5) * (1 + 2 * u), 2.4 + 9 * u, .6 + 2.6 * (R(i, 43) - .5) * (1 + 2 * u))); e.location = q; e.rotation_euler = (R(i, 44) * 6 + 5 * t, R(i, 45) * 6 + 4 * t, R(i, 46) * 6); e.scale = (.35 + .65 * min(1, u * 6),) * 3
    p = Vector((-.6, -7.2, 4.6)); aim(p + Vector((math.sin(T * 41), 0, math.sin(T * 53))) * .02, (-.2 + .8 * t, 4, 4.9 - .75 * t), 32, .10, (P.location - p).length, 8)
import time
def shoot(p, T, seed=0): q = time.time(); world(T); S.render.filepath = p; S.cycles.seed = seed; bpy.ops.render.render(write_still=True); print('done', os.path.basename(p), round(time.time() - q), flush=True)
if os.environ.get('FRAMES'):
    A, B = (max(0, int(v)) for v in os.environ['FRAMES'].split(':'))
    for i in range(A, B):
        p = f'{OUT}/f{i:04d}.png'; a, b = CUT[SHOT]
        if a * FPS - 1e-6 <= i < b * FPS - 1e-6 and not os.path.exists(p): shoot(p, i / FPS, i)
else:
    for q in os.environ.get('T', '3').split(','): shoot(OUT.replace('.png', f'_{q}.png'), float(q))
