# Bolt's space suit: heavy cloth with real folds, belt, pack, boots. Units follow the head (bolt.py).
from kit import *; from mathutils import noise; import cast3d as C
def fold(p, s=1): q = Vector((p[0] * 5, p[1] * 5, p[2] * 9)) * s; a = 1 - abs(noise.noise(q + Vector((3.1, 0, 0)) + noise.noise_vector(q * .5) * .8)); b = 1 - abs(noise.noise(q * 2.1)); return max(0, a) ** 5 + .35 * max(0, b) ** 5
def cloth(name, pts, r, m, par, seed=0, joints=(.5,), n=190, ring=60, amp=.05):
    o = tube(name, pts, r, m, par, n, ring); me = o.data; nr = len(me.vertices) // ring
    for i, v in enumerate(me.vertices):
        j, k = divmod(i, ring)
        if j > n: continue
        t = j / n; a = 2 * math.pi * k / ring; g = sum(math.exp(-((t - q) / .10) ** 2) for q in joints); ph = t * 62 + 1.5 * math.sin(a + seed) + .9 * math.sin(2 * a + seed * 2 + t * 9); w = (1 - abs(math.sin(ph * .5))) ** 2.2; big = fold(Vector((math.cos(a) * .3 + seed, math.sin(a) * .3, t * 1.1)), 1.0); d = (.007 * big + .017 * g * w + .003 * w * (.4 + .6 * math.sin(t * 14 + a * 2))) * amp / .05; v.co += v.normal * d
    me.update(); s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = 3; return o
def body(M, par):
    S = M['coat']; o = fuse('Torso', [ell_data((0, .13, -.70), (.235, .19, .23)), ell_data((0, .09, -.98), (.285, .25, .27)), ell_data((0, .12, -1.18), (.25, .22, .16))] + [ell_data((k * .19, .13, -.62), (.12, .12, .12)) for k in (-1, 1)], S, par, .012, 10); bake(o)
    for v in o.data.vertices: c = v.co; b = math.exp(-((c.z + 1.10) / .07) ** 2); v.co += v.normal * (.011 * fold(c) + .012 * b * (1 - abs(math.sin(math.atan2(c.x, -c.y) * 9 + c.z * 8))) ** 2 - .012 * b)
    o.data.update()
    st = M['steel']; lathe('collar', [(.17, .035), (.215, .04), (.235, .02), (.235, -.03), (.215, -.05), (.16, -.05)], st, par, (0, .15, -.475), (-.12, 0, 0)); lathe('collar2', [(.225, -.03), (.25, -.045), (.25, -.075), (.215, -.09)], M['hose'], par, (0, .15, -.475), (-.12, 0, 0))
    # belt with pouches
    lathe('belt', [(.268, -.032), (.285, -.03), (.285, .03), (.268, .032)], M['leather'], par, (0, .105, -1.115)).scale = (1, .9, 1); box('buckle', (0, -.158, -1.115), (.085, .02, .062), st, bevel=.008, parent=par)
    for a in (-1.0, -.62, .66, 1.05, 2.0, -2.0): e = empty('pouch', (math.sin(a) * .285, .105 - math.cos(a) * .258, -1.14), (0, 0, a), 1, par); box('p', (0, -.028, 0), (.095, .055, .10), M['leather2'], bevel=.014, parent=e, seg=4); box('pf', (0, -.036, .034), (.10, .058, .045), M['leather'], bevel=.012, parent=e, seg=4); ell('ps', (0, -.067, .022), (.008, .005, .008), M['brass'], e, nu=12, nv=8)
    # harness, pack, patch
    for k in (-1, 1): tube('harness', [(k * .13, .30, -.56), (k * .15, .10, -.475), (k * .135, -.055, -.60), (k * .115, -.135, -.80), (k * .10, -.165, -1.08)], [.024] * 5, M['hose'], par, 70, 14, flat=.25)
    e = empty('pack', (0, -.155, -.80), (.20, 0, 0), 1, par); box('pk', (0, 0, 0), (.235, .10, .19), M['white3'], bevel=.02, parent=e, seg=5); box('ps', (-.045, -.052, .025), (.115, .006, .085), M['black'], bevel=.004, parent=e); C.screen('pd', (-.045, -.057, .025), .10, .07, M['ui1'], e); [ell('pb', (-.085 + i * .042, -.053, -.052), (.013, .011, .013), [M['wheel'], M['wire2'], M['button']][i], e) for i in range(3)]
    for z in (.045, -.02): lathe('kn', [(0, .03), (.017, .03), (.021, .02), (.023, 0)], st, e, (.068, -.05, z), (1.571, 0, 0)); box('kl', (.068, -.081, z + .008), (.004, .003, .014), M['wire2'], bevel=0, parent=e)
    for q, c, x in ((0, 'hose', 1), (1, 'hose2', -1)): tube('hoses', [(x * .11, -.18, -.84), (x * .20, -.215, -.90), (x * .275, -.09, -.93), (x * .27, .12, -.86), (x * .18, .30, -.76)], [.017] * 5, M[c], par, 150, 12, ridge=.13, ridges=46)
    C.screen('patch', (.165, -.052, -.66), .095, .095, M['patch'], par, (-.35, 0, .55)); b = box('backpack', (0, .36, -.80), (.36, .18, .46), M['white3'], bevel=.04, parent=par, seg=5); [lathe('tank', [(0, .22), (.04, .21), (.055, .18), (.055, -.18), (.04, -.21), (0, -.22)], st, par, (k * .10, .47, -.80)) for k in (-1, 1)]
    # legs and boots
    for k in (-1, 1):
        cloth('leg', [(k * .125, .12, -1.16), (k * .15, .09, -1.34), (k * .155, .06, -1.48), (k * .155, .11, -1.64), (k * .155, .13, -1.74)], [.145, .135, .118, .115, .112], S, par, k, (.45, .9)); pd = ell('knee', (k * .157, -.055, -1.47), (.075, .03, .088), M['hose'], par, p=.8)
        lathe('bring', [(.105, .02), (.125, .02), (.13, 0), (.125, -.03), (.10, -.03)], st, par, (k * .155, .125, -1.72)); bt = fuse('boot', [ell_data((k * .155, .12, -1.80), (.105, .115, .10)), ell_data((k * .16, .0, -1.855), (.10, .17, .062), .8), ell_data((k * .16, -.07, -1.84), (.095, .10, .07), .85)], M['hoof'], par, .009, 8); ell('sole', (k * .16, .012, -1.908), (.112, .195, .026), M['hose'], par, p=.55); [box('tr', (k * .16, -.13 + i * .055, -1.93), (.17 - .012 * abs(i - 3), .024, .02), M['hose'], bevel=.004, parent=par) for i in range(7)]
def wool(name, pts, r, m, par, n, flat=1, seed=0):
    # knitted cloth: long soft folds that run around the neck, not rings
    ring = 48; o = tube(name, pts, r, m, par, n, ring, flat=flat); k = len(o.data.vertices)
    for i, v in enumerate(o.data.vertices):
        j, q = divmod(i, ring)
        if j > n: continue
        t = j / n; a = 2 * math.pi * q / ring; w = a * 4 + 5 * t + seed + 1.3 * math.sin(t * 11 + a); v.co += v.normal * (.25 if flat < 1 else 1) * (.013 * (1 - abs(math.sin(w / 2))) ** 1.5 * -1.6 + .010 * noise.noise(Vector((t * 9, math.cos(a), math.sin(a) + seed))))
    o.data.update(); return o
def scarf(M, par, t=0, wind=1):
    wool('scarf', [(-.17, .28, -.43), (-.235, .12, -.46), (-.14, -.07, -.50), (.04, -.11, -.51), (.20, -.01, -.48), (.225, .16, -.45), (.10, .33, -.43)], [.05, .068, .076, .078, .072, .062, .05], M['scarf'], par, 120)
    wool('scarf2', [(.17, .28, -.40), (.215, .12, -.395), (.13, -.05, -.42), (-.04, -.075, -.43), (-.18, .0, -.41), (-.215, .16, -.395), (-.10, .32, -.40)], [.045, .055, .06, .06, .058, .052, .045], M['scarf'], par, 120, 1, 2.1)
    p = [(.12 + .03 * math.sin(t * 5), .33, -.43)] + [(.12 + .11 * i + .04 * math.sin(t * 6 - i), .36 + .13 * i * wind, -.45 - .035 * i + .07 * wind * math.sin(t * 7 - i * 1.1)) for i in range(1, 6)]; wool('tail', p, [.04, .07, .08, .085, .085, .08], M['scarf'], par, 100, .24, 4)
ARMS = {'down': ((.27, .12, -.64), (.40, .13, -.84), (.42, .08, -1.02), (.42, -.04, -1.16)), 'hip': ((.27, .12, -.64), (.46, .16, -.80), (.52, .14, -.95), (.36, .0, -1.06)), 'up': ((.27, .12, -.62), (.45, .08, -.66), (.56, .02, -.50), (.55, -.04, -.18)), 'throw': ((.27, .12, -.62), (.48, .10, -.60), (.64, .02, -.62), (.80, -.12, -.44)), 'point': ((.27, .12, -.64), (.40, -.02, -.76), (.44, -.24, -.74), (.42, -.48, -.62))}
def arm(M, par, k, pose, seed=0):
    p = [(k * x, y, z) for x, y, z in (ARMS[pose] if isinstance(pose, str) else pose)]; a = [Vector(q) for q in p]; mid = (a[2] + a[3]) / 2; cloth('sleeve', [a[0], (a[0] + a[1]) / 2 + Vector((0, 0, .01)), a[1], a[2], mid, a[3]], [.125, .112, .102, .100, .088, .084], M['coat'], par, seed + k, (.08, .5, .95)); d = (a[3] - mid).normalized(); q = d.to_track_quat('Z', 'Y').to_euler()
    w = lathe('wrist', [(.078, -.04), (.098, -.036), (.104, -.02), (.104, .0), (.094, .012), (.094, .026), (.10, .03), (.10, .046), (.08, .055), (.07, .03)], M['steel'], par, a[3], q); u = (a[1] - a[0]).lerp(a[2] - a[1], .3).normalized(); C.hoof(M, a[3] + d * .035, q, par, .95); b = lathe('band', [(.108, -.02), (.115, 0), (.108, .02)], M['reflect'], par, a[0].lerp(a[1], .78), u.to_track_quat('Z', 'Y').to_euler()); b.scale = (1.02, 1.02, 1); return a[3] + d * .12, q
