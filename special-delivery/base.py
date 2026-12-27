# Loads the ship set in parts, so a scene can take the inside, the outside, or both. Used by scene files through exec.
import os
HERE_ = os.path.dirname(os.path.abspath(__file__)); _s = open(HERE_ + '/ship3d.py').read(); _m = ["# ---- Bolt, suited", "# ---- the hull: eight", "# ---- outside: a planet", "# ---- light", "for o in list(bpy.data.objects):\n    if o.name.startswith(('letter'"]; _i = [0] + [_s.index(k) for k in _m]
PART = {n: _s[_i[k]:_i[k + 1]] for k, n in enumerate(('setup', 'cast', 'inside', 'outside', 'light'))}
PLAY = '''def talk(who, t):
    for w, a, b, n in TALK:
        if w == who and a <= t < b: u = (t - a) / (b - a); return .22 + .78 * abs(math.sin(math.pi * n * u)) ** .7
    return 0
ss = lambda x: (lambda q: q * q * (3 - 2 * q))(max(0, min(1, x))); mixf = lambda a, b, u: tuple(x + (y - x) * u for x, y in zip(a, b)); go = lambda t, a, d: ss((t - a) / d)
def aim(p, at, lens, roll=0, f=None, stop=4): cam.lens = lens; co.location = p; co.rotation_euler = ((Vector(at) - Vector(p)).to_track_quat('-Z', 'Y') @ Euler((0, 0, roll)).to_quaternion()).to_euler(); cam.dof.focus_distance = f or (Vector(at) - Vector(p)).length; cam.dof.aperture_fstop = stop
def hand(k, w, seed=0, out=.16, drop=.10):
    # an arm that reaches for a place in the ship; the elbow finds its own way
    l = Vector(w) - ROOT.location; h = Vector((k * l.x, l.y, l.z)); a = Vector((.27, .12, -.63)); d = h - a; el = a + d * .48 + Vector((out, .06, -drop)); fa = el.lerp(h, .55) + Vector((out * .25, 0, -drop * .2)); n = (h - fa).normalized(); h2 = h - n * .10; return suit.arm(M, ROOT, k, (tuple(a), tuple(el), tuple(fa), tuple(h2)), 5 if k < 0 else 2)
def clear():
    for o in TMP: me = o.data; bpy.data.objects.remove(o); me and me.users == 0 and bpy.data.meshes.remove(me)
    TMP.clear()
'''
RUN = '''import time
def shoot(p, T, seed=0): q = time.time(); world(T); S.render.filepath = p; S.cycles.seed = seed; bpy.ops.render.render(write_still=True); print('done', os.path.basename(p), round(time.time() - q), flush=True)
if os.environ.get('FRAMES'):
    A, B = (max(0, int(v)) for v in os.environ['FRAMES'].split(':'))
    for i in range(A, B):
        p = f'{OUT}/f{i:04d}.png'; a, b = CUT[SHOT]
        if a * FPS - 1e-6 <= i < b * FPS - 1e-6 and not os.path.exists(p): shoot(p, i / FPS, i)
else:
    for q in os.environ.get('T', '3').split(','): shoot(OUT.replace('.png', f'_{q}.png'), float(q))
'''
