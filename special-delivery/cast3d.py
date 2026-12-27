# Bolt and Pip as Blender models. Local axes: x right, -y towards the camera, z up.
from kit import *
INK = '#2a1722'
def shared():
    return dict(white=mat('eyewhite', '#fffdf6', .12, coat=1, sss=.05), black=mat('pupil', '#120a10', .06, coat=1), mouth=mat('mouth', '#5e0f1f', .3, sss=.2), tongue=mat('tongue', '#e8566a', .28, sss=.3, coat=.35, bump=.25, bscale=60), teeth=mat('teeth', '#fff6df', .18, coat=.6, sss=.1), brow=mat('brow', '#4a2c22', .8, sheen=.5))
def eye(M, c, r, look, pr, par, lid=None, lidm=None, lidlo=.95, tilt=0, iris=None, slot=1):
    e = empty('eye', c, (0, tilt, 0), 1, par); ell('white', (0, 0, 0), r, M['white'], e); a, b = look; d = Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b))); p = [d[i] * r[i] for i in range(3)]; n = Vector([d[i] / r[i] for i in range(3)]).normalized(); q = n.to_track_quat('-Y', 'Z')
    if iris and iris[0] in M: i = ell('iris', (0, 0, 0), (iris[1], pr * .2, iris[1]), M[iris[0]], e); i.location = p; i.rotation_mode = 'QUATERNION'; i.rotation_quaternion = q; j = ell('ring', (0, 0, 0), (iris[1] * 1.09, pr * .16, iris[1] * 1.09), M['black'], e); j.location = p; j.rotation_mode = 'QUATERNION'; j.rotation_quaternion = q; p = list(Vector(p) + q @ Vector((0, -pr * .07, 0)))
    else: slot = 1
    o = ell('pupil', (0, 0, 0), (pr * slot, pr * .22, pr * 1.1 / slot), M['black'], e, p=.8 if slot > 1 else 1); o.location = p; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; s = ell('spark', (0, 0, 0), (pr * .27, pr * .08, pr * .27), M['spark'], e); s.location = Vector(p) + q @ Vector((pr * .36, -pr * .2, pr * .42)); s.rotation_mode = 'QUATERNION'; s.rotation_quaternion = q
    if lidm: l = ell('lid', (0, 0, 0), [v * 1.07 for v in r], lidm, e, lo=lidlo, hi=math.pi / 2); l.rotation_euler = (-.12, 0, 0); s = l.modifiers.new('s', 'SOLIDIFY'); s.thickness = .012
    return e
def bolt_head(M, par):
    skin = mat('goatskin', '#f1e2ca', .6, sss=.1, vcol='col'); parts = [ell_data((0, .05, .06), (.25, .25, .30)), ell_data((0, -.12, -.03), (.19, .22, .2)), ell_data((0, -.27, -.13), (.225, .235, .135), .85), ell_data((0, -.17, -.545), (.215, .225, .095), .85), ell_data((0, .10, -.33), (.22, .17, .32))]
    for k in (-1, 1): parts += [ell_data((k * .21, -.06, -.31), (.068, .18, .24)), ell_data((k * .18, -.13, -.17), (.125, .17, .125))]
    parts.append(ell_data((0, .12, -.72), (.17, .16, .25)))
    h = fuse('BoltHead', parts, skin, par, .013, 12); h.data.materials.append(M['mouth']); c = ell('cut', (0, -.31, -.35), (.185, .34, .17), M['mouth'], par, p=.72, f=lambda v: (v[0] * (1 + .16 * v[2] / .17), v[1], v[2] + .5 * v[0] ** 2)); bpy.context.view_layer.update(); cut(h, c)
    def paintf(v, mi):
        if mi: return '#5e0f1f'
        c = COL('#fbeccf'); b = math.exp(-((abs(v.x) - .2) ** 2 + (v.z + .15) ** 2 + (v.y + .24) ** 2) / .008); c = mix(c, '#eba189', .55 * b)
        if v.z > -.02 and v.y < .2: c = mix(c, '#b98452', 1.0 * max(0, 1 - (abs(v.x) / .075) ** 3) * min(1, max(0, (v.z + .02) * 8)))
        return mix(c, '#e8cdb0', .5 * max(0, 1 - abs(v.z + .2) * 9) * (v.y < -.4))
    colour(h, paintf, bare=[((-.103, -.235, .085), (.125, .2, .152)), ((.106, -.235, .098), (.134, .2, .167)), ((0, -.5, -.1), (.082, .1, .062))]); fur(h, furmat('goatfur', 'col'), .024, 11000, 14, 'fur', .0015, .007)
    # nose, teeth, tongue
    n = mat('nose', '#5b3340', .22, coat=.7, sss=.1, bump=.35, bscale=90); fuse('nose', [ell_data((0, -.495, -.085), (.07, .045, .036)), ell_data((0, -.505, -.115), (.034, .034, .04))], n, par, .006, 5)
    for k in (-1, 1): ell('nostril', (k * .034, -.537, -.088), (.013, .012, .008), M['black'], par, rot=(0, k * .5, 0))
    for i in range(6): a = (i - 2.5) * .33; box('tooth', (math.sin(a) * .148, -.22 - math.cos(a) * .215, -.222), (.05, .024, .062), M['teeth'], (0, 0, a), .011, par)
    for k in (-1, 1): box('buck', (k * .034, -.36, -.487), (.064, .026, .085), M['teeth'], (.08, k * .03, 0), .013, par)
    t = tube('tongue', [(0, .0, -.44), (0, -.14, -.45), (0, -.26, -.425), (.0, -.35, -.43), (.01, -.42, -.47), (.02, -.45, -.55)], [.034, .038, .038, .036, .032, .016], M['tongue'], par, flat=2.9); t.data.transform(Matrix()); 
    # eyes, lids, brows
    lidm = mat('goatlid', '#d8b795', .55, sss=.15); eye(M, (-.103, -.235, .085), (.108, .095, .135), (.22, .06), .034, par, 1, lidm, .98, -.06, ('amber', .053), 1.25); eye(M, (.106, -.235, .098), (.117, .1, .15), (.02, .34), .037, par, 1, lidm, 1.12, .06, ('amber', .058), 1.25)
    for k, z in ((-1, .262), (1, .292)): b = tube('brow', [(k * .03, -.31, z - .012), (k * .1, -.325, z + .028), (k * .2, -.27, z - .03)], [.011, .017, .005], M['brow'], par, 30, 14); fur(b, M['browfur'], .014, 900, 8, None, .0016, .005)
    # horns, ears, forelock, beard
    hm = mat('horn', '#a87a55', .45, coat=.25, bump=.5, bscale=30, vary=.35)
    for k in (-1, 1): tube('horn', [(k * .12, -.02, .29), (k * .17, -.01, .44), (k * .27, .02, .56), (k * .41, .02, .61), (k * .54, -.03, .57)], [.078, .068, .053, .034, .005], hm, par, 130, 28, ridge=.075, ridges=15)
    ei = mat('earin', '#e7938a', .5, sss=.35)
    for k in (-1, 1):
        e = leaf('ear', .37, .1, skin, par, (k * .235, .06, .08), (0, k * .98, 0), .12, .5, .02, .75); bake(e); e.data.materials.clear(); e.data.materials.append(skin); colour(e, lambda v, m: mix('#fbeccf', '#e88a80', 1.25 - (abs(v.x) / .058) ** 2) if v.y < .5 * .1 else COL('#fbeccf')); fur(e, furmat('earfur', 'col'), .013, 2600, 10, None, .0014, .005)
    wf = furmat('whitefur', None, '#fffaf2')
    for i in range(9): a = (i - 4) / 4; L = .15 + .05 * rndm(i); o = tube('lock', [(a * .1, -.04, .30), (a * .15, -.09, .36 + .05 * (1 - abs(a))), (a * .23 + .02, -.1, .37 + L * (1 - .45 * abs(a)))], [.05, .038, .004], skinw(M), par, 24, 12); fur(o, wf, .024, 600, 10, None, .0015, .008, i)
    for i in range(9): a = (i - 4) / 4; o = tube('beard', [(a * .1, -.24 + .04 * abs(a), -.61), (a * .11 - .02, -.29, -.70), (a * .13 - .05, -.27, -.82 + .07 * abs(a)), (a * .10 - .11, -.3, -.89 + .10 * abs(a))], [.045, .05, .032, .004], skinw(M), par, 26, 12); fur(o, wf, .026, 600, 10, None, .0015, .009, i)
def rndm(i, s=0): x = math.sin(i * 127.1 + s * 311.7 + 7.3) * 43758.5453; return x - math.floor(x)
def skinw(M): return M['white2']
def screen(name, c, w, h, m, par=None, rot=(0, 0, 0)):
    o = mesh(name, [(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [(0, 1, 2, 3)], m, False, par); u = o.data.uv_layers.new()
    for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): u.data[i].uv = q
    o.location = c; o.rotation_euler = rot; return o
def hoof(M, loc, rot, par, s=1):
    h = empty('hoof', loc, rot, s, par)
    for k in (-1, 1): o = ell('toe', (k * .046, -.005, .07), (.047, .06, .1), M['hoof'], h, p=.8, rot=(0, k * -.1, 0))
    return h
def cuff(M, loc, rot, par, s=1): c = lathe('cuff', [(.088, -.05), (.108, -.05), (.118, -.03), (.12, .02), (.112, .045), (.098, .045), (.092, .02), (.088, -.05)], M['coat'], par, loc, rot); c.scale = (s,) * 3; return c
def bolt_body(M, par, suit=False):
    def folds(v, a, t): d = t * t * .045 * math.sin(a * 7 + 1.5) + .012 * math.sin(a * 13 + t * 9) * t; r = math.hypot(v[0], v[1]) or 1; k = 1 + d / max(r, .1) * 1.6; return (v[0] * k * 1.08, v[1] * k * .82, v[2] + .012 * math.sin(a * 5 + t * 4))
    prof = [(.0, .02), (.12, .01), (.2, -.03), (.255, -.10), (.285, -.2), (.31, -.34), (.345, -.5), (.39, -.7), (.44, -.92), (.48, -1.15), (.5, -1.3), (.47, -1.3)]; P = []
    for i in range(len(prof) - 1):
        for j in range(6): u = j / 6; P.append((prof[i][0] * (1 - u) + prof[i + 1][0] * u, prof[i][1] * (1 - u) + prof[i + 1][1] * u))
    c = lathe('Coat', P + [prof[-1]], M['coat'], par, n=140, f=folds); s = c.modifiers.new('s', 'SMOOTH'); s.iterations = 4
    # flap, seam and buttons
    for i in range(3): z = -.2 - i * .2; y = -.262 - i * .043; b = lathe('button', [(0, .012), (.026, .012), (.034, .02), (.042, .016), (.044, 0), (0, 0)], M['button'], par, (.03 + .008 * i, y, z), (1.45, 0, 0)); 
    tube('seam', [(.075, -.235, -.1), (.09, -.278, -.3), (.098, -.325, -.55), (.105, -.375, -.85), (.11, -.42, -1.2)], [.011] * 5, M['coat'], par, 60, 10)
    st = tube('strap', [(-.2, -.15, -.04), (-.12, -.285, -.2), (.06, -.335, -.4), (.24, -.33, -.62), (.38, -.24, -.82)], [.034] * 5, M['leather'], par, 60, 16, flat=.22)
    b = box('bag', (.42, -.3, -.92), (.36, .16, .28), M['leather'], (.1, .1, .25), .04, par, 5); box('flap', (.42, -.392, -.86), (.37, .03, .18), M['leather2'], (.1, .1, .25), .014, par); box('buckle', (.42, -.418, -.93), (.05, .02, .06), M['brass'], (.1, .1, .25), .006, par)
    if suit:
        lathe('neckring', [(.175, .03), (.235, .035), (.25, .015), (.25, -.03), (.235, -.05), (.18, -.05)], M['steel'], par, (0, -.03, -.045), (.12, 0, 0)).scale = (1.1, .92, 1)
        e = empty('pack', (-.12, -.335, -.40), (.12, 0, -.08), 1, par); box('pk', (0, 0, 0), (.21, .09, .2), M['white3'], bevel=.018, parent=e, seg=5); box('ps', (-.035, -.047, .035), (.1, .006, .07), M['black'], bevel=.004, parent=e); screen('pd', (-.035, -.052, .035), .09, .06, M['ui1'], e)
        for i in range(3): ell('pb', (-.07 + i * .05, -.048, -.045), (.014, .012, .014), [M['wheel'], M['wire2'], M['button']][i], e)
        lathe('knob', [(0, .03), (.018, .03), (.022, .02), (.024, 0)], M['steel'], e, (.065, -.045, .04), (1.571, 0, 0)); lathe('knob', [(0, .03), (.018, .03), (.022, .02), (.024, 0)], M['black'], e, (.065, -.045, -.03), (1.571, 0, 0))
        for q, c in ((.06, 'hose'), (.1, 'hose2')): tube('hose', [(-.2, -.335, -.36 - q), (-.3, -.36, -.42 - q), (-.35, -.25, -.6 - q), (-.36, -.05, -.72)], [.017] * 4, M[c], par, 120, 12, ridge=.12, ridges=34)
        screen('patch', (.17, -.293, -.27), .11, .11, M['patch'], par, (-.1, 0, .42))
        for z in (-.62, -.66): lathe('band', [(.362 + (z + .62) * -.2, -.016), (.372 + (z + .62) * -.2, 0), (.362 + (z + .62) * -.2, .016)], M['reflect'], par, (0, 0, z)).scale = (1.1, .86, 1)
    # knitted scarf
    r = tube('scarf', [(-.17, .05, .03), (-.19, -.12, .0), (-.06, -.23, -.045), (.1, -.225, -.04), (.2, -.1, .0), (.17, .06, .03)], [.07, .075, .08, .08, .075, .07], M['scarf'], par, 90, 26, .035); tl = tube('tail', [(-.12, .02, .0), (-.34, .12, .06), (-.56, .10, .0), (-.76, .16, .12), (-.98, .10, .08), (-1.14, .16, .2)], [.05, .08, .09, .09, .095, .09], M['scarf'], par, 110, 24, .02, flat=.22, twist=.8)
def wheel(M, loc, rot, par, R=.21):
    w = empty('Wheel', loc, rot, 1, par); a = [2 * math.pi * i / 24 for i in range(25)]; tube('rim', [(math.cos(t) * R, 0, math.sin(t) * R) for t in a], [.026] * 25, M['wheel'], w, 144, 18)
    for t in (.35, 2.6, 4.75): tube('spoke', [(math.cos(t) * .03, .01, math.sin(t) * .03), (math.cos(t) * R * .5, .012, math.sin(t) * R * .5), (math.cos(t) * R, 0, math.sin(t) * R)], [.018, .013, .016], M['steel'], w, 20, 14)
    lathe('hub', [(0, .03), (.035, .028), (.052, .012), (.056, -.02), (.04, -.05), (0, -.05)], M['cream'], w, rot=(1.571, 0, 0)); sp = [(.026 * math.cos(i * 1.05), .05 + i * .0045, -.01 * i * .25 + .026 * math.sin(i * 1.05)) for i in range(48)]; tube('spring', sp, [.0045] * 48, M['steel'], w, 260, 8)
    for i, k in enumerate((-1, 1, .3)): tube('wire', [(k * .01, .04, -.02), (k * .07, .06, -.09), (k * .12, .03, -.17), (k * .1 + .03, .0, -.27)], [.006] * 4, M['wire%d' % i], w, 40, 8)
    return w
def pip(M, par):
    pl = mat('owlskin', '#6b4bb8', .7, vcol='col'); F1 = furmat('owlfur', 'col', rough=.5)
    def pc(v, m):
        c = mix('#7352c6', '#4c33a0', .5 + .5 * math.sin(v.z * 30 + 3 * math.sin(v.x * 14)) if v.y > .02 else .1)
        if v.y < 0:
            for k in (-1, 1): d = math.hypot((v.x - k * .10) / .135, (v.z - .235) / .15); c = mix(c, '#f0e0f5', (1.12 - d) * 7)
            d = math.hypot(v.x / .13, (v.z + .14) / .17); q = mix('#f0e0f5', '#b59ae0', 1 if math.sin(v.z * 85 + 1.6 * abs(math.sin(v.x * 38))) > .55 else 0); c = mix(c, q, (1.08 - d) * 7)
        return c
    b = fuse('Pip', [ell_data((0, 0, -.1), (.185, .165, .215)), ell_data((0, -.005, .22), (.245, .19, .19), .9)], pl, par, .011, 8); bake(b); colour(b, pc, bare=[((k * .104, -.19, .235), (.118, .2, .128)) for k in (-1, 1)] + [((0, -.2, .08), (.09, .1, .13))]); fur(b, F1, .03, 10000, 12, 'fur', .0016, .009, 3)
    for k, z in ((-1, .24), (1, .24)): eye(M, (k * .106, -.172, .24), (.108, .085, .118), (-k * .07, .02), .0165, par, 1, mat('owllid', '#5b3fa8', .6), 1.12, k * .05, ('orange', .036))
    for k in (-1, 1): bb = tube('pbrow', [(k * .03, -.2, .41), (k * .11, -.205, .385), (k * .2, -.15, .33)], [.009, .016, .006], M['brow2'], par, 24, 12)
    bk = mat('beak', '#f79426', .28, coat=.6, sss=.1); ell('beaktop', (0, -.21, .15), (.062, .075, .055), bk, par, f=lambda v: (v[0] * (1 - .55 * max(0, -v[1] / .075)), v[1], v[2] - .05 * max(0, -v[1] / .075) ** 2))
    low = ell('beaklow', (0, -.185, .035), (.075, .065, .098), bk, par, p=.9); low.data.materials.append(M['mouth']); c = ell('c', (0, -.235, .062), (.058, .075, .083), M['mouth'], par); cut(low, c); ell('ptongue', (0, -.205, -.005), (.04, .035, .02), M['tongue'], par)
    fe = [mat('f%d' % i, h, .55, sheen=.6, bump=.5, bscale=70, vary=.2) for i, h in enumerate(('#5a3daa', '#7a59cf', '#46308f'))]
    for k in (-1, 1):
        for i in range(4): leaf('tuft', .17 - .02 * i, .032, fe[i % 3], par, (k * (.13 + .022 * i), 0, .36 - .02 * i), (0, k * (.15 + .26 * i), 0), -.1, .3)
    def wing(root, dirs, sc, y):
        for i, (a, L) in enumerate(dirs): leaf('feather', L * sc, .042 * sc, fe[i % 3], par, (root[0], y + .006 * i, root[1]), (.12, a, 0), .12, .3, .008)
        for i, (a, L) in enumerate(dirs[1:-1]): leaf('covert', L * .55 * sc, .042 * sc, fe[(i + 1) % 3], par, (root[0], y - .03 + .005 * i, root[1]), (.1, a + .08, 0), .1, .3, .008)
    wing((.16, .0), [(.35 + i * .2, .33 + .05 * math.sin(i * .6)) for i in range(8)], 1.12, .0); wing((-.15, .02), [(-1.75 - i * .17, .27) for i in range(5)], .8, -.13)
    wing((.0, -.27), [(math.pi - .4 + i * .2, .17) for i in range(5)], 1, .05)
    fo = mat('foot', '#f2922e', .4, sss=.15, bump=.4, bscale=80)
    for k in (-1, 1):
        x = k * .075; tube('leg', [(x, -.04, -.28), (x + k * .02, -.08, -.35), (x + k * .035, -.10, -.39)], [.016, .013, .014], fo, par, 16, 12)
        for j in (-1, 0, 1): tube('toe', [(x + k * .035, -.10, -.39), (x + k * .035 + j * .03, -.135, -.42), (x + k * .035 + j * .046, -.15, -.465)], [.014, .013, .005], fo, par, 16, 10)
    # the manual
    bo = empty('Manual', (-.17, -.27, -.1), (-.35, -.22, .3), 1, par)
    for k in (-1, 1):
        box('cover', (k * .083, .012, 0), (.17, .008, .23), M['bookred'], (0, 0, k * .22), .004, bo); g = box('pages', (k * .078, -.006, 0), (.15, .022, .212), M['paper'], (0, 0, k * .22), .005, bo)
        for i in range(6): box('line', (k * .08, -.0185, .07 - i * .027), (.105 - .03 * (i == 5), .001, .006), M['inkline'], (0, 0, k * .22), 0, bo)
def cap(M, loc, rot, par=None):
    c = empty('Cap', loc, rot, 1, par); lathe('crown', [(.1, 0), (.104, .03), (.13, .06), (.142, .085), (.125, .108), (.06, .118), (0, .12)], M['cap'], c, f=lambda v, a, t: (v[0], v[1], v[2] + .16 * v[1] * t)); lathe('band', [(.103, -.004), (.108, 0), (.108, .03), (.104, .034)], M['capband'], c); ell('peak', (0, -.095, -.006), (.1, .075, .009), M['capband'], c, rot=(.25, 0, 0)); lathe('badge', [(0, .012), (.02, .01), (.026, 0)], M['brass'], c, (0, -.122, .062), (1.35, 0, 0)); return c
