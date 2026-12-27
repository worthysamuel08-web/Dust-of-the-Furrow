# Modelling tools for the Blender version: rounded shapes, fused bodies, stretchy tubes, fur and materials.
import bpy, math, random
import numpy as np
from mathutils import Vector, Matrix, Euler
COL = lambda h, a=1: tuple(((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i+2], 16) > 10 else int(h[i:i+2], 16) / 3294.6 for i in (1, 3, 5)) + (a,)
FUR = dict(len=.42, rad=1, kids=1, down=0)
def link(o, parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o
def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), s=1, parent=None):
    e = bpy.data.objects.new(name, None); e.location = loc; e.rotation_euler = rot; e.scale = (s,) * 3; return link(e, parent)
def mat(name, col, rough=.5, metal=0, coat=0, sss=0, sheen=0, bump=0, bscale=40, vary=0, emit=0, spec=.5, vcol=None, wear=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; c = COL(col) if isinstance(col, str) else col
    b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12; b.inputs['Specular IOR Level'].default_value = spec
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.05, .02, .012); b.inputs['Subsurface Scale'].default_value = 1
    if sheen: b.inputs['Sheen Weight'].default_value = sheen; b.inputs['Sheen Roughness'].default_value = .4
    if emit: b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = emit
    tc = N.new('ShaderNodeTexCoord')
    if bump:
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bscale; n.inputs['Detail'].default_value = 6; u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .01; L.new(tc.outputs['Object'], n.inputs['Vector']); L.new(n.outputs['Fac'], u.inputs['Height']); L.new(u.outputs['Normal'], b.inputs['Normal'])
    src = None
    if vcol: a = N.new('ShaderNodeAttribute'); a.attribute_name = vcol; src = a.outputs['Color']; L.new(src, b.inputs['Base Color'])
    if vary or wear:
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 5; n.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], n.inputs['Vector']); r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
        if wear: n.inputs['Scale'].default_value = 9; n.inputs['Roughness'].default_value = .7; e[0].position = .67; e[1].position = .69; e[0].color = c; e[1].color = COL(wear)
        else: e[0].position = .3; e[1].position = .7; e[0].color = tuple(x * (1 - vary) for x in c[:3]) + (1,); e[1].color = tuple(min(1, x * (1 + vary)) for x in c[:3]) + (1,)
        L.new(n.outputs['Fac'], r.inputs['Fac']); L.new(r.outputs['Color'], b.inputs['Base Color'])
    return m
def mesh(name, V, F, m=None, smooth=True, parent=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in V], [], F); me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    o = bpy.data.objects.new(name, me)
    if m: me.materials.append(m)
    return link(o, parent)
def sgn(v, p): return np.sign(v) * np.abs(v) ** p
def ell_data(c, r, p=1, rot=(0, 0, 0), nu=48, nv=28, lo=-math.pi / 2, hi=math.pi / 2, f=None):
    V, F = [], []; R = np.array(Euler(rot).to_matrix())
    for j in range(nv + 1):
        a = lo + (hi - lo) * j / nv
        for i in range(nu):
            b = 2 * math.pi * i / nu; v = np.array([sgn(math.cos(a), p) * sgn(math.cos(b), p) * r[0], sgn(math.cos(a), p) * sgn(math.sin(b), p) * r[1], sgn(math.sin(a), p) * r[2]])
            if f is not None: v = np.array(f(v))
            V.append(R @ v + np.array(c))
    for j in range(nv):
        for i in range(nu): F.append((j * nu + i, j * nu + (i + 1) % nu, (j + 1) * nu + (i + 1) % nu, (j + 1) * nu + i))
    return V, F
def ell(name, c, r, m=None, parent=None, **k): V, F = ell_data(c, r, **k); return mesh(name, V, F, m, True, parent)
def fuse(name, parts, m, parent=None, voxel=.012, smooth=8):
    V, F = [], []
    for v, f in parts: n = len(V); V += list(v); F += [tuple(i + n for i in q) for q in f]
    o = mesh(name, V, F, m, True, parent); r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; r.use_smooth_shade = True; s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = smooth; return o
def bake(o):
    bpy.context.view_layer.update(); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = bpy.data.meshes.new_from_object(e); o.modifiers.clear(); o.data = me; me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); return o
def cut(o, cutter):
    b = o.modifiers.new('b', 'BOOLEAN'); b.operation = 'DIFFERENCE'; b.object = cutter; b.solver = 'EXACT'; b.material_mode = 'TRANSFER'; bake(o); bpy.data.objects.remove(cutter); return o
def tube(name, pts, r, m, parent=None, n=60, ring=24, wrinkle=0, flat=1, seed=0, ridge=0, ridges=10, twist=0):
    # a soft tube through points, with a radius for every point; wrinkle bunches it like a sleeve
    P = np.array(pts, float); R = np.array(r, float); k = len(P) - 1; V, F = [], []
    def cr(A, t): i = min(int(t), k - 1); u = t - i; g = lambda j: A[max(0, min(k, j))] if 0 <= j <= k else (2 * A[0] - A[1] if j < 0 else 2 * A[k] - A[k - 1]); a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3)
    N = None; pr = None
    for j in range(n + 1):
        t = k * j / n; p = cr(P, t); q = cr(P, min(k, t + .02)) - cr(P, max(0, t - .02)); q /= np.linalg.norm(q) + 1e-9
        if N is None: N = np.cross(q, [0, 1, 0] if abs(q[1]) < .9 else [1, 0, 0])
        N = N - q * (N @ q); N /= np.linalg.norm(N); B = np.cross(q, N); w = max(1e-4, float(cr(R, t)))
        if ridge: w *= 1 + ridge * math.sin(2 * math.pi * ridges * j / n)
        for i in range(ring):
            a = 2 * math.pi * i / ring; s = 1
            if wrinkle: s += wrinkle * (math.sin(36 * j / n + 2.2 * math.sin(a + seed) + seed + 2 * math.sin(9 * j / n)) + .7 * math.sin(21 * j / n - 2.6 * math.cos(a + seed * 2)) + .5 * math.sin(2 * a + 13 * j / n))
            V.append(p + (N * math.cos(a + twist * j / n) + B * math.sin(a + twist * j / n) * flat) * w * s)
    for j in range(n):
        for i in range(ring): F.append((j * ring + i, j * ring + (i + 1) % ring, (j + 1) * ring + (i + 1) % ring, (j + 1) * ring + i))
    F.append(tuple(range(ring))[::-1]); F.append(tuple(n * ring + i for i in range(ring))); return mesh(name, V, F, m, True, parent)
def box(name, c, s, m, rot=(0, 0, 0), bevel=.012, parent=None, seg=3):
    x, y, z = [v / 2 for v in s]; V = [(a * x, b * y, d * z) for a in (-1, 1) for b in (-1, 1) for d in (-1, 1)]; F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]; o = mesh(name, V, F, m, False, parent); o.location = c; o.rotation_euler = rot
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.harden_normals = True; o.data.polygons.foreach_set('use_smooth', [True] * 6)
    return o
def lathe(name, prof, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), n=56, f=None):
    V, F = [], []
    for j, (r, z) in enumerate(prof):
        for i in range(n): a = 2 * math.pi * i / n; v = (r * math.cos(a), r * math.sin(a), z); V.append(f(v, a, j / (len(prof) - 1)) if f else v)
    for j in range(len(prof) - 1):
        for i in range(n): F.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
    o = mesh(name, V, F, m, True, parent); o.location = loc; o.rotation_euler = rot; return o
def leaf(name, L, w, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), bend=.2, cup=.15, th=.008, tip=.6):
    V, F = [], []; n, k = 18, 8
    for j in range(n + 1):
        t = j / n; ww = w * (math.sin(math.pi * min(1, (t * .94 + .06)) ** tip)) if t < 1 else w * .03
        for i in range(k + 1): u = i / k * 2 - 1; V.append((u * ww, bend * L * t * t - cup * w * u * u, t * L))
    for j in range(n):
        for i in range(k): a = j * (k + 1) + i; F.append((a, a + 1, a + k + 2, a + k + 1))
    o = mesh(name, V, F, m, True, parent); o.location = loc; o.rotation_euler = rot; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = th; b = o.modifiers.new('u', 'SUBSURF'); b.levels = b.render_levels = 1; return o
def fur(o, m, length=.03, n=9000, kids=12, group=None, rad=.0016, rough=.012, seed=1):
    o.data.materials.append(m); md = o.modifiers.new('fur', 'PARTICLE_SYSTEM'); ps = md.particle_system; s = ps.settings; s.type = 'HAIR'; s.count = n; length *= FUR['len']; rad *= FUR['rad']; kids = int(kids * FUR['kids']); s.hair_length = length; s.hair_step = 3; s.use_advanced_hair = True; s.child_type = 'INTERPOLATED'; s.child_percent = 2; s.rendered_child_count = kids; s.material = len(o.data.materials); s.root_radius = 1; s.tip_radius = .12; s.radius_scale = rad; s.roughness_1 = rough; s.roughness_1_size = .4; s.roughness_2 = rough * .8; s.roughness_endpoint = rough; s.clump_factor = .25; s.tangent_factor = 0; s.normal_factor = length * .55; s.object_align_factor = (0, 0, length * (.55 - FUR['down'])); s.render_step = 3; ps.seed = seed
    if group: ps.vertex_group_density = group
    return ps
def furmat(name, vcol=None, col='#ffffff', rough=.45):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = .25; b.inputs['Base Color'].default_value = COL(col); b.inputs['Sheen Weight'].default_value = .3
    h = N.new('ShaderNodeHairInfo'); x = N.new('ShaderNodeHueSaturation'); r = N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = .82; r.inputs['To Max'].default_value = 1.12; L.new(h.outputs['Random'], r.inputs['Value']); L.new(r.outputs['Result'], x.inputs['Value']); x.inputs['Color'].default_value = COL(col)
    if vcol: a = N.new('ShaderNodeAttribute'); a.attribute_name = vcol; L.new(a.outputs['Color'], x.inputs['Color'])
    L.new(x.outputs['Color'], b.inputs['Base Color']); return m
def colour(o, f, name='col', keep=0, bare=()):
    # paint every point; also a fur mask for the points whose faces use the first material
    me = o.data; a = me.color_attributes.new(name, 'BYTE_COLOR', 'CORNER'); ok = set()
    for p in me.polygons:
        for li, vi in zip(p.loop_indices, p.vertices):
            c = f(me.vertices[vi].co, p.material_index); a.data[li].color = COL(c) if isinstance(c, str) else c
            if p.material_index == keep: ok.add(vi)
    for p in me.polygons:
        if p.material_index != keep: ok -= set(p.vertices)
    ok = {i for i in ok if all(sum(((me.vertices[i].co[q] - c[q]) / r[q]) ** 2 for q in range(3)) > 1 for c, r in bare)}
    g = o.vertex_groups.new(name='fur'); g.add(list(ok), 1, 'REPLACE'); me.color_attributes.active_color = a; return g
def mix(a, b, t): t = max(0, min(1, t)); A, B = COL(a) if isinstance(a, str) else a, COL(b) if isinstance(b, str) else b; return tuple(x + (y - x) * t for x, y in zip(A, B))

def lid(r, m, par, up):
    # an eyelid that slides over the ball; setlid moves its edge
    n, k = 26, 12; V = [(0, 0, 0)] * ((n + 1) * (k + 1)); F = [(j * (k + 1) + i, j * (k + 1) + i + 1, (j + 1) * (k + 1) + i + 1, (j + 1) * (k + 1) + i) for j in range(n) for i in range(k)]; o = mesh('lid', V, F, m, True, par); o['r'] = [v * 1.045 for v in r]; o['up'] = up; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .007; s.offset = -1; setlid(o, 1.2 if up else -1.2, 0); return o
def setlid(o, a, tilt):
    n, k = 26, 12; r = o['r']; up = o['up']
    for j in range(n + 1):
        u = (j / n - .5) * math.pi * .995; c = math.sqrt(max(0, 1 - (u / 1.22) ** 2)); e = -.08 + (a + .08 + tilt * math.sin(u)) * c; q = 2.5 if up else -2.5
        for i in range(k + 1): b = e + (q - e) * i / k; o.data.vertices[j * (k + 1) + i].co = (r[0] * math.sin(u), -r[1] * math.cos(u) * math.cos(b), r[2] * math.cos(u) * math.sin(b))
    o.data.update()
