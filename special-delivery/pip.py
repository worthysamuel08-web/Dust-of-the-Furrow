# Pip, second model: down on the body, barred feathers with real barbs on wings, tail and ears.
from kit import *; import cast3d as C; from mats import UI; import bolt as B
def feathermat(name, a, b, tip):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; p = N['Principled BSDF']; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(UI + 'feather.png', check_existing=True); uv = N.new('ShaderNodeUVMap'); L.new(uv.outputs[0], t.inputs[0]); s = N.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0], s.inputs[0]); r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position, e[0].color = 0, COL(a); e[1].position, e[1].color = 1, COL(tip)
    for i in range(4): x = .22 + i * .19; [setattr(e.new(q), 'color', COL(c)) for q, c in ((x, a), (x + .035, b), (x + .09, b), (x + .12, a))]
    L.new(s.outputs['Y'], r.inputs[0]); mu = N.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = .8; L.new(r.outputs[0], mu.inputs[6]); L.new(t.outputs['Color'], mu.inputs[7]); L.new(mu.outputs[2], p.inputs['Base Color']); L.new(t.outputs['Alpha'], p.inputs['Alpha']); p.inputs['Roughness'].default_value = .5; p.inputs['Sheen Weight'].default_value = .4; bw = N.new('ShaderNodeBump'); bw.inputs['Strength'].default_value = .5; bw.inputs['Distance'].default_value = .004; L.new(t.outputs['Color'], bw.inputs['Height']); L.new(bw.outputs[0], p.inputs['Normal']); return m
def feather(L, w, m, par, loc, rot, bend=.12, cup=.25, curl=0):
    n, k = 14, 6; V = []; F = []; U = []
    for j in range(n + 1):
        t = j / n
        for i in range(k + 1): u = i / k * 2 - 1; V.append((u * w + curl * t * t * L, bend * L * t * t + cup * w * u * u, t * L)); U.append((i / k, t))
    for j in range(n):
        for i in range(k): a = j * (k + 1) + i; F.append((a, a + 1, a + k + 2, a + k + 1))
    o = mesh('feather', V, F, m, True, par); uv = o.data.uv_layers.new(); [setattr(uv.data[l.index], 'uv', U[l.vertex_index]) for l in o.data.loops]; o.location = loc; o.rotation_euler = rot; return o
def build(M, par):
    H = {}; sk = mat('owlskin2', '#6b4bb8', .7, vcol='col'); f = [feathermat('fm0', '#6b4cc0', '#3b2580', '#8f74e0'), feathermat('fm1', '#7d5fd2', '#452c94', '#b7a2f2'), feathermat('fm2', '#573aa6', '#2e1b6a', '#7d60cf')]; fc = feathermat('fm3', '#d9c8ee', '#8a6fc4', '#f3e9fb')
    def pc(v, m):
        c = mix('#6b4bbd', '#4a309c', .5 + .5 * math.sin(v.z * 34 + 3 * math.sin(v.x * 16)) if v.y > .0 else .15)
        if v.y < .03:
            for k in (-1, 1): d = math.hypot((v.x - k * .098) / .135, (v.z - .235) / .15); c = mix(c, '#efe2f6', (1.10 - d) * 7); c = mix(c, '#43298f', .75 * max(0, 1 - abs(d - 1.12) / .10))
            d = math.hypot(v.x / .135, (v.z + .13) / .18); q = mix('#efe2f6', '#a78bd8', 1 if math.sin(v.z * 95 + 1.8 * abs(math.sin(v.x * 40))) > .5 else 0); c = mix(c, q, (1.08 - d) * 7)
        return c
    b = fuse('Pip', [ell_data((0, 0, -.1), (.18, .165, .215)), ell_data((0, -.005, .22), (.235, .19, .185), .9)], sk, par, .011, 8); bake(b); EY = [((k * .106, -.19, .24), (.122, .2, .132)) for k in (-1, 1)]; colour(b, pc); bad = lambda v: any(sum(((v[q] - c[q]) / r[q]) ** 2 for q in range(3)) < 1 for c, r in EY + [((0, -.2, .09), (.075, .12, .10))])
    B.group(b, 'down', lambda v: 0 if bad(v) else 1); m = furmat('of', 'col', rough=.5); b.data.materials.append(m); B.hair(b, m, 'down', .042, 13000, 26, (0, .15, -.8), .5, .45, .0012, .009, 5)
    lm = mat('owllid2', '#5a3da8', .55, bump=.4, bscale=60, sheen=.4); H['eyes'] = []
    for k in (-1, 1):
        r = (.108, .085, .116); e = empty('eye', (k * .106, -.168, .24), (0, 0, k * .10), 1, par); ell('ball', (0, 0, 0), r, M['white'], e); g = empty('gaze', (0, 0, 0), (0, 0, 0), 1, e); q = empty('pup', (0, 0, 0), (0, 0, 0), 1, g); ell('ring', (0, -.0805, 0), (.052, .010, .052), M['black'], q); ell('iris', (0, -.0825, 0), (.047, .010, .047), M['orange'], q); pu = ell('pupil', (0, -.0905, 0), (.021, .006, .021), M['black'], q); ell('sp', (.016, -.096, .018), (.009, .003, .009), M['spark'], q); lids = []
        for s in (1, 0): lids.append(lid(r, lm, e, s))
        H['eyes'].append((e, g, q, lids, None))
    bk = mat('beak2', '#e88a1e', .3, coat=.6, sss=.1, bump=.25, bscale=60, vary=.2); ell('beaktop', (0, -.205, .155), (.052, .085, .05), bk, par, f=lambda v: (v[0] * (1 - .5 * max(0, -v[1] / .085)), v[1], v[2] - .075 * max(0, -v[1] / .085) ** 2.2)); H['jaw'] = empty('bj', (0, -.13, .115), (0, 0, 0), 1, par); lo = ell('beaklow', (0, -.055, -.012), (.045, .085, .030), bk, H['jaw'], p=.9, f=lambda v: (v[0] * (1 - .35 * max(0, -v[1] / .085)), v[1], v[2])); lo.data.materials.append(M['mouth']); c = ell('c', (0, -.055, .012), (.037, .076, .030), M['mouth'], H['jaw']); bpy.context.view_layer.update(); cut(lo, c); ell('pt', (0, -.055, -.010), (.022, .05, .010), M['tongue'], H['jaw']); H['throat'] = ell('throat', (0, -.135, .10), (.046, .045, .05), M['mouth'], par)
    H['tufts'] = []
    for k in (-1, 1): e = empty('tuft', (k * .125, -.02, .355), (0, 0, 0), 1, par); [feather(.19 - .022 * i, .032, f[(i + 1) % 3], e, (k * .017 * i, .008 * i, -.008 * i), (0, k * (.12 + .20 * i), 0), -.12, .3) for i in range(5)]; H['tufts'].append(e)
    H['wings'] = []
    for k in (-1, 1):
        w = empty('wing', (k * .155, .01, .0), (0, 0, 0), 1, par); L = []
        for i in range(10): L.append((feather(.36 + .06 * math.sin(i * .35), .040, f[i % 3], w, (k * .012 * i, .012 + .003 * i, 0), (0, 0, 0), .10, .3), i / 9, 1.0))
        for i in range(8): L.append((feather(.23, .036, f[(i + 1) % 3], w, (k * .012 * i, -.004 + .002 * i, 0), (0, 0, 0), .10, .3), i / 7, .97))
        for i in range(7): L.append((feather(.125, .030, f[(i + 2) % 3], w, (k * .012 * i, -.018 + .002 * i, 0), (0, 0, 0), .10, .3), i / 6, .95))
        ell('shoulder', (k * .015, 0, 0), (.05, .035, .06), mat('shd', '#6b4bbd', .8, sheen=.6), w); H['wings'].append((w, L, k))
    for i in range(6): feather(.20, .036, f[i % 3], par, ((i - 2.5) * .022, .07, -.24), (.15, math.pi + (i - 2.5) * -.13, 0), .1, .3)
    for r in range(3):
        for i in range(5 - r % 2): x = (i - (4 - r % 2) / 2) * .045; feather(.07, .022, fc, par, (x, -.172 + abs(x) * .5 + .008 * r, -.03 - r * .045), (-.16, math.pi - x * 1.2, 0), .1, .3)
    fo = mat('foot2', '#e58a2a', .4, sss=.15, bump=.8, bscale=120, vary=.2); H['legs'] = []
    for k in (-1, 1):
        e = empty('leg', (k * .075, -.04, -.27), (0, 0, 0), 1, par); H['legs'].append(e); tube('l', [(0, 0, 0), (k * .008, -.02, -.06), (k * .012, -.02, -.11)], [.018, .013, .014], fo, e, 16, 12)
        for j in (-1, 0, 1): tube('toe', [(k * .012, -.02, -.11), (k * .012 + j * .026, -.06, -.125), (k * .012 + j * .044, -.085, -.15)], [.015, .013, .009], fo, e, 16, 10); tube('claw', [(k * .012 + j * .042, -.082, -.148), (k * .012 + j * .05, -.10, -.165), (k * .012 + j * .052, -.10, -.185)], [.008, .006, .001], M['black'], e, 12, 8)
    # courier's scarf-bag: a tiny satchel strap and badge
    tube('strap', [(-.17, .0, .03), (-.10, -.145, -.03), (.05, -.178, -.13), (.16, -.09, -.21), (.17, .05, -.22)], [.013] * 5, M['leather'], par, 60, 12, flat=.3); box('bag', (.185, -.045, -.23), (.05, .12, .10), M['leather2'], (0, .15, 0), .014, par, 4); return H
FACES = {  # beak, lid top, lid low, look side, look up, pupil, tuft lift, wing spread, wing raise
    'neutral': (.05, .86, .02, 0, 0, 1.15, 0, .10, 0), 'happy': (.75, 1.05, .52, 0, .05, 1.35, .12, .75, .55), 'scared': (1.0, 1.25, -.1, .15, .05, .42, -.55, .55, .85), 'angry': (.35, .44, .24, 0, -.05, .9, .25, .35, .2), 'shocked': (.62, 1.3, -.1, 0, .05, .62, .35, 1.0, 1.05)}
def pose(H, f):
    if isinstance(f, str): f = FACES[f]
    b, lt, lb, lx, ly, pp, tu, sp, up = f; H['jaw'].rotation_euler = (.12 + .95 * b, 0, 0); H['throat'].scale = (1, 1, .4 + .9 * b); ang = lt < .6
    for i, (e, g, q, lids, _) in enumerate(H['eyes']): k = (-1, 1)[i]; g.rotation_euler = (-ly, 0, lx - k * .10); q.scale = (pp, 1, pp); setlid(lids[0], -.12 + lt * 1.12, k * .45 if ang else 0); setlid(lids[1], -1.25 + lb * 1.7, 0)
    for i, e in enumerate(H['tufts']): e.rotation_euler = (0, (-1, 1)[i] * -tu, 0)
    for w, L, k in H['wings']:
        for o, t, z in L: o.rotation_euler = (.10, k * (math.pi - .10 - up * 1.25 - t * (.12 + 1.15 * sp)) * 1.0, 0)
