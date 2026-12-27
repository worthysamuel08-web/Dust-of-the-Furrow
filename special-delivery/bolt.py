# Bolt, second model: a real goat skull shape, hinged jaw, hair grown from the skin. Everything on the face can be posed.
from kit import *; import cast3d as C
A = .46; PM = Vector((0, -.38, -.285)); UP = Vector((0, -math.sin(A), math.cos(A))); HINGE = Vector((0, .0, -.15))
sst = lambda x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, x)))
def jawweight(v): d = (v - PM).dot(UP); s = .006 + .42 * max(0, v.y + .19); return sst((s - d) / (2 * s)) * sst((.30 - v.y) / .2)
def hair(o, m, group, length, n, kids, down=(0, 0, 0), out=1, clump=.3, rad=.0012, rough=.01, seed=1, tip=.1, curl=0):
    md = o.modifiers.new('h' + group, 'PARTICLE_SYSTEM'); ps = md.particle_system; s = ps.settings; s.type = 'HAIR'; s.count = n; s.hair_length = 1; s.hair_step = 5; s.use_advanced_hair = True; s.child_type = 'INTERPOLATED'; s.child_percent = 2; s.rendered_child_count = kids; s.material = o.data.materials.find(m.name) + 1; s.root_radius = 1; s.tip_radius = tip; s.radius_scale = rad; s.roughness_1 = rough; s.roughness_1_size = .5; s.roughness_2 = rough; s.roughness_endpoint = rough * 1.5; s.clump_factor = clump; s.render_step = 4; s.display_step = 3; s.tangent_factor = 0; s.normal_factor = length * out * HL; s.object_align_factor = tuple(length * q * HL for q in down); s.factor_random = length * .22 * HL; s.length_random = .45; ps.seed = seed; ps.vertex_group_density = group; ps.vertex_group_length = group; return ps
HL = .235  # Blender grows hair about four times longer than asked
def group(o, name, f, keep=0):
    g = o.vertex_groups.new(name=name); me = o.data; bad = {i for p in me.polygons if p.material_index != keep for i in p.vertices}
    for v in me.vertices:
        w = 0 if v.index in bad else f(v.co)
        if w > .01: g.add([v.index], min(1, w), 'REPLACE')
    return g
def head(M, par):
    H = {}; skin = mat('goatskin2', '#f1e2ca', .6, sss=.12, vcol='col'); P = [ell_data((0, .06, .08), (.195, .22, .225)), ell_data((0, .10, -.04), (.17, .17, .17))]
    for i in range(8): t = i / 7; P.append(ell_data((0, -.06 - .42 * t, .045 - .20 * t), (.165 - .05 * t, .13 - .02 * t, .135 - .035 * t), rot=(A, 0, 0)))
    P += [ell_data((0, -.505, -.185), (.122, .095, .085), .85, rot=(A, 0, 0)), ell_data((0, -.555, -.165), (.075, .06, .065))]
    for k in (-1, 1): P += [ell_data((k * .07, -.50, -.215), (.065, .085, .055)), ell_data((k * .13, -.12, .02), (.075, .11, .1)), ell_data((k * .115, -.06, -.13), (.085, .13, .12))]
    for i in range(7): t = i / 6; y = -.20 - .27 * t; P.append(ell_data((0, y, -.285 + (y + .38) * .495 + .062), (.118 - .018 * t, .08, .058), .9, rot=(A, 0, 0)))
    for i in range(8): t = i / 7; P.append(ell_data((0, .0 - .43 * t, -.17 - .215 * t), (.145 - .05 * t, .11 - .03 * t, .10 - .035 * t), rot=(A, 0, 0)))
    P += [ell_data((0, -.455, -.385), (.085, .07, .055)), ell_data((0, .16, -.22), (.145, .15, .2), rot=(-.3, 0, 0))]
    h = fuse('BoltHead', P, skin, par, .011, 14); h.data.materials.append(M['mouth']); c = ell('cut', PM + Vector((0, -.035, -.017)), (.2, .245, .026), M['mouth'], par, p=.6, rot=(A, 0, 0)); bpy.context.view_layer.update(); cut(h, c)
    def pf(v, mi):
        if mi: return '#6a1a26'
        c = COL('#f7ead2'); br = '#86583a'; x = abs(v.x)
        c = mix(c, br, sst((.062 + .05 * max(0, v.z) - x) / .03) * sst((v.z + .16) / .1) * (v.y < .25)); c = mix(c, br, .9 * sst(1.3 - math.hypot((x - .165) / .05, (v.z + .02) / .13)) * (v.y < .06))
        c = mix(c, '#d9a59a', .85 * sst((-.47 - v.y) / .06)); d = (v - PM).dot(UP); c = mix(c, '#b0716a', .9 * (v.y < -.17) * sst(1 - abs(d + .017) / .055)); return mix(c, '#b87a70', .85 * (v.y < -.40) * sst((d + .085) / .03) * sst((-.012 - d) / .01))
    EY = [((k * .118, -.175, .10), (.112, .13, .122)) for k in (-1, 1)]; colour(h, pf, bare=EY + [((0, -.60, -.165), (.07, .055, .05))])
    ok = {g.index for g in h.vertex_groups}; me = h.data; dens = {v.index for v in me.vertices if any(g.group in ok for g in v.groups)}; inside = lambda v: any(sum(((v[q] - c[q]) / r[q]) ** 2 for q in range(3)) < 1 for c, r in EY)
    group(h, 'short', lambda v: 0 if inside(v) or v.y < -.565 else (.45 + .55 * sst((v.y + .45) / .4)) * (.35 if v.y < -.5 else 1))
    group(h, 'ruff', lambda v: sst((v.y + .06) / .12) * sst((.02 - v.z) / .1)); group(h, 'beard', lambda v: sst((-.395 - v.z) / .03) * sst((-.30 - v.y) / .06) * sst((.075 - abs(v.x)) / .03)); group(h, 'lock', lambda v: sst((v.z - .235) / .03) * sst((.10 - abs(v.x)) / .03) * sst((.12 - v.y) / .05))
    # face shapes: jaw, smile, frown, cheeks
    base = h.shape_key_add(name='Basis'); keys = {}
    def key(n, f): k = h.shape_key_add(name=n); [setattr(k.data[i], 'co', f(v.co.copy())) for i, v in enumerate(me.vertices)]; k.slider_max = 1.5; k.slider_min = -1.5; keys[n] = k
    def jaw(v, a=.62): w = jawweight(v); q = v - HINGE; t = a * w; return HINGE + Vector((q.x * (1 - .06 * w), q.y * math.cos(t) - q.z * math.sin(t), q.y * math.sin(t) + q.z * math.cos(t)))
    key('jaw', jaw); gz = lambda v, c, r: math.exp(-sum(((abs(v.x) if q == 0 else v[q]) - c[q]) ** 2 / r[q] ** 2 for q in range(3)))
    key('smile', lambda v: v + Vector((math.copysign(1, v.x) * .035, .03, .05)) * gz(v, (.12, -.19, -.17), (.09, .10, .07)) + Vector((math.copysign(1, v.x) * .012, 0, .03)) * gz(v, (.12, -.13, -.04), (.07, .08, .07)))
    key('lipup', lambda v: v + Vector((0, .0, .028)) * gz(v, (.06, -.47, -.27), (.09, .12, .05)) * ((v - PM).dot(UP) > -.017))
    for i, (g, m, L, n, kd, dn, out, cl, rr, ro) in enumerate((('short', furmat('gf', 'col', rough=.5), .030, 17000, 26, (0, .55, -.35), .55, .2, .0011, .004), ('ruff', furmat('gf2', 'col', rough=.5), .115, 2800, 30, (0, .1, -.9), .55, .5, .0013, .010), ('beard', furmat('wf', None, '#fff6e6'), .27, 420, 60, (0, -.10, -1.0), .12, .62, .0014, .014), ('lock', furmat('wf2', None, '#fff6e6'), .15, 420, 50, (0, -.55, .35), .62, .6, .0014, .020))):
        h.data.materials.append(m); hair(h, m, g, L, n, kd, dn, out, cl, rr, ro, i + 1)
    # jaw parts turn with the jaw
    J = empty('jaw', HINGE, (0, 0, 0), 1, par); up = empty('upper', (0, 0, 0), (0, 0, 0), 1, par)
    def onplane(x, along, off): return PM + Vector((0, -math.cos(A), -math.sin(A))) * along + UP * off + Vector((x, 0, 0))
    for i in range(6): a = (i - 2.5) * .36; box('tU', onplane(math.sin(a) * .078, .028 + math.cos(a) * .075, .003), (.031, .018, .038), M['teeth'], (A, 0, a), .008, up)
    for i in range(6): a = (i - 2.5) * .36; box('tL', onplane(math.sin(a) * .066, .005 + math.cos(a) * .07, -.030) - HINGE, (.027, .017, .040), M['teeth'], (A, 0, a), .008, J)
    for k in (-1, 1):
        for i in range(3): box('tS', onplane(k * (.082 + .008 * i), .045 - i * .045, .006), (.02, .034, .026), M['teeth'], (A, 0, k * .1), .007, up)
    t = tube('tongue', [onplane(0, -.17, -.055) - HINGE, onplane(0, -.06, -.04) - HINGE, onplane(0, .04, -.035) - HINGE, onplane(0, .105, -.045) - HINGE], [.03, .032, .03, .014], M['tongue'], J, flat=2.1)
    # nose
    n = mat('nose2', '#7d4b4e', .25, coat=.6, sss=.15, bump=.5, bscale=110); fuse('nose', [ell_data((0, -.605, -.160), (.030, .022, .036)), ell_data((-.042, -.592, -.138), (.036, .026, .021), rot=(0, .45, 0)), ell_data((.042, -.592, -.138), (.036, .026, .021), rot=(0, -.45, 0))], n, up, .005, 5)
    for k in (-1, 1): ell('nostril', (k * .046, -.611, -.136), (.021, .010, .0075), M['black'], up, rot=(0, k * -.55, 0))
    # eyes: ball, amber iris, sideways pupil, lids that close
    lm = mat('lid2', '#86583a', .5, sss=.15, bump=.4, bscale=60); H['eyes'] = []
    for k in (-1, 1):
        r = (.098, .088, .108); e = empty('eye', (k * .115, -.155, .10), (0, k * .05, k * .13), 1, par); ell('ball', (0, 0, 0), r, M['white'], e); g = empty('gaze', (0, 0, 0), (0, 0, 0), 1, e); q = empty('pup', (0, 0, 0), (0, 0, 0), 1, g)
        ell('ring', (0, -.0835, 0), (.0535, .010, .0535), M['black'], q); ell('iris', (0, -.0855, 0), (.048, .010, .048), M['amber'], q); H.setdefault('pup', []).append(ell('pupil', (0, 0, 0), (.032, .006, .017), M['black'], q, p=.75)); H['pup'][-1].location = (0, -.0935, 0); ell('sp', (.018, -.099, .020), (.0095, .003, .0095), M['spark'], q); ell('sp', (-.014, -.099, -.018), (.004, .002, .004), M['spark'], q)
        lids = []
        for s in (1, 0): lids.append(lid(r, lm, e, s))
        b = tube('brow', [(k * -.066, -.05, .108), (0, -.066, .128), (k * .08, -.02, .10)], [.011, .015, .005], M['brow'], e, 30, 12); b.data.materials.append(M['browfur']); group(b, 'b', lambda v: 1); hair(b, M['browfur'], 'b', .026, 500, 14, (0, 0, .25), .5, .4, .0012, .005); H['eyes'].append((e, g, q, lids, b))
    hm = mat('horn2', '#8a6a4e', .42, coat=.3, bump=.9, bscale=45, vary=.45)
    for k in (-1, 1): tube('horn', [(k * .07, .02, .25), (k * .095, .05, .40), (k * .165, .15, .53), (k * .27, .29, .585), (k * .39, .41, .555)], [.054, .05, .039, .024, .004], hm, par, 200, 28, ridge=.055, ridges=22)
    H['ears'] = []; em = furmat('ef', 'col', rough=.5)
    for k in (-1, 1):
        q = empty('ear', (k * .165, .07, .135), (0, 0, 0), 1, par); e = leaf('ear', .31, .078, skin, q, (0, 0, 0), (0, k * 1.72, 0), .10, .55, .016, .8); bake(e); e.data.materials.clear(); e.data.materials.append(skin); colour(e, lambda v, m: mix('#86583a', '#e3a093', 1.35 - (abs(v.x) / .05) ** 2 - max(0, v.z - .22) * 8) if v.y < .10 * .31 * (v.z / .31) ** 2 - .001 else COL('#86583a')); group(e, 'e', lambda v: .5 + .5 * abs(v.x) / .078); e.data.materials.append(em); hair(e, em, 'e', .032, 2400, 14, (0, 0, .7), .35, .3, .0011, .005); H['ears'].append(q)
    H.update(mesh=h, keys=keys, jaw=J); return H
FACES = {  # jaw, smile, lip, lid top, lid low, look (side, up), pupil, brow height, brow tilt (+ worried, - angry), ears
    'neutral': (.10, .3, 0, .82, .05, 0, 0, 1, 0, 0, 0), 'happy': (.80, 1.15, .2, 1.12, .25, 0, .05, 1.1, .022, .12, .15), 'scared': (.42, -1.0, .1, .98, .0, .25, .05, .55, .024, .62, -.55), 'angry': (.16, -.75, 1.3, .42, .30, 0, -.05, .85, -.030, -.62, -.35), 'shocked': (.92, -.35, .2, 1.1, -.1, 0, .05, .42, .046, .18, .45)}
def pose(H, f):
    if isinstance(f, str): f = FACES[f]
    j, s, l, lt, lb, lx, ly, pp, bh, bt, er = f; H['keys']['jaw'].value = j; H['keys']['smile'].value = s; H['keys']['lipup'].value = l; H['jaw'].rotation_euler = (.62 * j, 0, 0)
    for i, (e, g, q, lids, b) in enumerate(H['eyes']): k = (-1, 1)[i]; g.rotation_euler = (-ly, 0, lx - k * .16); q.scale = (pp, 1, pp); q.location = (0, 0, 0); setlid(lids[0], -.12 + lt * 1.12, k * -bt * .55); setlid(lids[1], -1.25 + lb * 1.7, 0); b.location = (0, .3 * max(0, bh), bh * .8); b.rotation_euler = (0, k * bt, 0)
    for i, q in enumerate(H['ears']): q.rotation_euler = (0, (-1, 1)[i] * -er, 0)
if __name__ == '__main__': pass
