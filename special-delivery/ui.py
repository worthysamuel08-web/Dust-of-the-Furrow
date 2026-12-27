# Screens, labels and patches for the ship, drawn as pictures.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os, random
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex', 'ui'); os.makedirs(O, exist_ok=True); F = lambda s, b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono%s.ttf' % ('-Bold' if b else ''), s)
def new(bg=(4, 14, 22), size=(640, 420)): i = Image.new('RGB', size, bg); return i, ImageDraw.Draw(i)
def done(i, n, glow=1):
    if glow: from PIL import ImageChops; i = ImageChops.add(i, i.filter(ImageFilter.GaussianBlur(7)).point(lambda v: int(v * .6)))
    i.save(f'{O}/{n}.png')
R, C, G, A, W = (255, 70, 50), (70, 220, 255), (90, 255, 150), (255, 190, 60), (225, 240, 255)
i, d = new((26, 4, 4)); d.rectangle((10, 10, 629, 409), outline=R, width=8); d.text((320, 90), 'WARNING', R, F(84), 'mm'); d.text((320, 205), 'STEERING', W, F(62), 'mm'); d.text((320, 285), 'NOT FOUND', W, F(62), 'mm'); [d.polygon([(30 + k * 60, 392), (60 + k * 60, 352), (90 + k * 60, 352), (60 + k * 60, 392)], R) for k in range(9)]; done(i, 'warn')
i, d = new(); [d.ellipse((320 - r, 210 - r, 320 + r, 210 + r), outline=(30, 120, 110), width=3) for r in (60, 120, 180)]; d.line((320, 20, 320, 400), (30, 120, 110), 3); d.line((120, 210, 520, 210), (30, 120, 110), 3); [d.pieslice((140, 30, 500, 390), -70 + k * 3, -67 + k * 3, (10, 60 + k * 8, 50 + k * 5)) for k in range(18)]; d.polygon([(330, 96), (352, 130), (330, 120), (308, 130)], R); d.ellipse((312, 202, 328, 218), G); d.text((18, 14), 'CONTACT 1', R, F(34)); d.text((18, 366), 'RANGE 0.4', C, F(30)); done(i, 'radar')
i, d = new(); d.text((18, 12), 'ALTITUDE', C, F(38)); random.seed(4); p = [(20 + k * 24, 90 + 260 * (k / 25) ** 1.6 + random.uniform(-9, 9)) for k in range(26)]; [d.line((20, y, 620, y), (18, 52, 66), 2) for y in range(90, 400, 50)]; d.line(p, A, 9); d.polygon([(590, 385), (560, 330), (620, 330)], R); d.text((390, 60), 'DOWN', R, F(64)); done(i, 'alt')
i, d = new(); d.text((18, 12), 'CARGO', C, F(38)); [d.text((20, 74 + k * 54), t, c, F(34, 0)) for k, (t, c) in enumerate((('LETTERS     1204', W), ('PARCELS       37', W), ('URGENT         1', A), ('SIGNED FOR     0', R), ('COFFEE        OK', G), ('BRAKES        --', R)))]; done(i, 'cargo')
i, d = new(); random.seed(2); [d.rectangle((24 + k * 38, 380 - h, 50 + k * 38, 380), (C if h < 200 else A)) for k, h in enumerate(random.randint(60, 300) for _ in range(16))]; d.text((18, 12), 'REACTOR', G, F(38)); done(i, 'bars')
def label(n, t, bg, fg, size=(512, 128), s=70, stripe=0):
    i, d = new(bg, size)
    if stripe: [d.polygon([(x, size[1]), (x + 40, 0), (x + 80, 0), (x + 40, size[1])], (20, 20, 20)) for x in range(-80, size[0] + 80, 80)]; d.rectangle((70, 16, size[0] - 70, size[1] - 16), bg)
    d.text((size[0] // 2, size[1] // 2), t, fg, F(s), 'mm'); done(i, n, 0)
label('l1', 'CAUTION', (240, 180, 20), (20, 20, 20), stripe=1, s=66); label('l2', 'CARGO 02', (225, 228, 230), (30, 40, 60)); label('l3', 'NO EATING MAIL', (200, 40, 34), (255, 250, 240), s=54); label('l4', 'EMERGENCY  PULL', (200, 40, 34), (255, 250, 240), s=50); label('l5', 'O2  SUPPLY', (30, 90, 170), (255, 255, 255), s=66)
i, d = new((24, 40, 90), (400, 400)); d.rectangle((0, 0, 399, 399), outline=(255, 200, 60), width=22); d.polygon([(70, 130), (330, 130), (330, 280), (70, 280)], (250, 245, 232)); d.line((70, 130, 200, 220, 330, 130), (200, 50, 44), 12); d.text((200, 330), 'STAR MAIL', (255, 200, 60), F(46), 'mm'); d.ellipse((186, 60, 214, 88), (255, 200, 60)); done(i, 'patch', 0)
