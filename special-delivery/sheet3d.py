# Studio pictures of the cast. python sheet3d.py <what> <out.png> <w> <h> <samples>
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *
WHAT, OUT, RW, RH, SPP = sys.argv[-5], sys.argv[-4], int(sys.argv[-3]), int(sys.argv[-2]), int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
from mats import mats; import bolt
M = mats(); R0 = lambda x, z, ry, s=1, y=0: empty('at', (x, y, z), (0, 0, ry), s)
def area(loc, at, size, p, col): l = bpy.data.lights.new('a', 'AREA'); l.energy = p; l.color = COL(col)[:3]; l.size = size; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); link(o)
wd = 1.3; cz = 0
if WHAT == 'boltviews':
    wd = 3.0
    for i, (a, f) in enumerate(((0, 'happy'), (-.65, 'happy'), (-1.57, 'neutral'))): h = bolt.head(M, R0(-.86 + i * .84 + (.12 if i == 2 else 0), 0, a)); bolt.pose(h, f)
elif WHAT == 'boltfaces':
    wd = 2.0
    for i, f in enumerate(('happy', 'scared', 'angry', 'shocked')): h = bolt.head(M, R0(-.47 + .94 * (i % 2), .80 - 1.45 * (i // 2), -.42)); bolt.pose(h, f)
    cz = 0
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheet_more.py')).read()) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheet_more.py')) else 0
bg = mat('bg', '#3d5068', .9); box('wall', (0, 2.2, 0), (14, .1, 10), bg, bevel=0); k = wd / 1.95
area((-2.2 * k, -3.2 * k, 2.4 * k), (0, 0, cz), 1.6 * k, 190 * k * k, '#fff0de'); area((2.6 * k, -2.2 * k, .4 * k), (0, 0, cz), 2 * k, 50 * k * k, '#9fc2ff'); area((1.8 * k, 1.7, 2.2 * k), (0, 0, cz), 1.2 * k, 150 * k * k, '#ffd9b0'); area((-2.2 * k, 1.6, 1.4 * k), (0, 0, cz), 1 * k, 90 * k * k, '#8fb8ff')
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.25, .32, .42, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .5
cam = bpy.data.cameras.new('c'); co = link(bpy.data.objects.new('c', cam)); S.camera = co; cam.sensor_fit = 'HORIZONTAL'; cam.lens = 85; dist = wd * 85 / 36; co.location = (0, -dist, cz + .02); co.rotation_euler = (math.pi / 2, 0, 0)
S.render.engine = 'CYCLES'; S.cycles.samples = SPP; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .03; S.cycles.use_denoising = True; S.cycles.max_bounces = 5; S.cycles_curves.shape = 'RIBBONS'; S.render.resolution_x = RW; S.render.resolution_y = RH; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - High Contrast'; S.view_settings.exposure = .25; S.render.filepath = OUT; bpy.ops.render.render(write_still=True)
