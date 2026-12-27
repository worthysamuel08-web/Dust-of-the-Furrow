# A feather picture with real barbs and splits, used on every feather.
from PIL import Image, ImageDraw, ImageFilter
import math, random, os
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex', 'ui'); W, H = 512, 1536; random.seed(3); im = Image.new('RGBA', (W, H), (255, 255, 255, 0)); d = ImageDraw.Draw(im)
def half(t): return 225 * min(1, (t / .10) ** .6 if t > 0 else 0) * max(0, 1 - max(0, (t - .45) / .55) ** 2.3) ** .5
for k in (-1, 1):
    gap = {random.randint(60, 380) for _ in range(5)}; g = 0
    for i in range(430):
        t = i / 430; y = H - 40 - t * (H - 150); 
        if i in gap: g = random.randint(4, 9)
        if g: g -= 1; L = half(min(1, t + .02)) * .45
        else: L = half(min(1, t + .02)) * random.uniform(.93, 1.03)
        s = random.randint(150, 255); p = [(W / 2 + k * L * q, y - 95 * q ** 1.3 * (1 - .3 * t) + 1.5 * math.sin(q * 5 + i)) for q in [j / 10 for j in range(11)]]
        d.line(p, (s, s, s, 255), 6)
d.line([(W / 2, H - 4), (W / 2 + 5, H / 2), (W / 2, 70)], (252, 246, 236, 255), 11); im = im.filter(ImageFilter.GaussianBlur(.8)); im.save(O + '/feather.png')
