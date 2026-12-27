import suit, pip
def full(x, z, a, face, arms, y=0):
    r = R0(x, z, a); h = bolt.head(M, r); bolt.pose(h, face); suit.body(M, r); suit.scarf(M, r, .4, .25); suit.arm(M, r, -1, arms[0]); suit.arm(M, r, 1, arms[1]); return r
def owl(x, z, a, face, s=1): r = R0(x, z, a, s); pip.pose(pip.build(M, r), face); return r
if WHAT == 'full':
    wd = 3.75; cz = -.65; full(-1.2, 0, -.12, 'happy', ('hip', 'up')); full(.22, 0, -1.35, 'neutral', ('down', 'down')); owl(1.20, -1.55, -.15, 'neutral', .95); owl(1.42, -.55, -1.2, 'neutral', .95)
elif WHAT == 'one':
    wd = .75; cz = -.28; bolt.pose(bolt.head(M, R0(0, 0, -.42)), os.environ.get('FACE', 'shocked'))
elif WHAT == 'pipfaces':
    wd = 2.1
    for i, f in enumerate(('happy', 'scared', 'angry', 'shocked')): owl(-.52 + 1.04 * (i % 2), .66 - 1.42 * (i // 2), -.18, f)
