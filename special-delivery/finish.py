# The finishing pass: bloom on everything that glows, light shafts, colour grade, vignette.
# python3 finish.py <scene> <in dir> <out dir> [frame ...]
import sys, os, glob
import numpy as np
from PIL import Image
from multiprocessing import Pool
FPS = 12
# start second, light source (x, y as part of the picture), shaft strength, bloom, shadow tint, highlight tint, warmth
SH, HI = (.90, .98, 1.12), (1.05, 1.0, .93)
LOOK = {
    1: [(0, (.45, .62), .35, .9, (.95, .94, 1.12), (1.05, 1, .95)), (2, (.62, .22), .55, .8, SH, HI), (6.9, (.85, .30), .55, .8, SH, HI), (8.4, (.62, .25), .55, .8, SH, HI), (10.7, (.5, .55), .2, .9, (1.05, .94, 1.04), HI), (12, (.62, .22), .55, .8, SH, HI)],
    2: [(0, (.55, .22), .55, .8, SH, HI), (15.2, (.15, .35), .12, .35, (.90, .96, 1.14), (1.05, 1, .92))],
}
def blur(a, s):
    r = int(s * 3) + 1; k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum()
    for ax in (0, 1):
        p = [(0, 0)] * 3; p[ax] = (r, r); b = np.pad(a, p, 'edge'); a = sum(w * np.take(b, range(i, i + a.shape[ax]), ax) for i, w in enumerate(k))
    return a.astype('f4')
def size(a, w, h): return np.stack([np.asarray(Image.fromarray(a[..., c]).resize((w, h), Image.BILINEAR)) for c in range(3)], -1)
def finish(im, look):
    _, (sx, sy), shaft, bloom, sh, hi = look; a = (np.asarray(im.convert('RGB'), 'f4') / 255) ** 2.2; H, W, _ = a.shape; w, h = W // 4, H // 4
    lo = np.asarray(im.convert('RGB').resize((w, h), Image.BOX), 'f4') / 255; lo = lo ** 2.2; l = lo.max(-1, keepdims=True); hot = lo * np.clip((l - .80) / .18, 0, 1)
    # bloom: tight core plus a wide soft halo; saturated lights (screens, flames, sparks) glow in their own colour
    sat = np.clip((l - lo.min(-1, keepdims=True)) - .30, 0, 1); hot = hot * .30 + lo * sat * .9 * np.clip((l - .55) / .3, 0, 1)
    g = blur(hot, 1.6) * .30 + blur(hot, 5) * .30 + blur(hot, 14) * .34
    # shafts: smear the bright parts away from the light source
    yy, xx = np.mgrid[0:h, 0:w].astype('f4'); cx, cy = sx * w, sy * h; ray = np.zeros_like(lo); top = np.clip((.36 - yy / h) / .14, 0, 1)[..., None]; src = blur(lo * np.clip((l - .40) / .4, 0, 1) * top, 1.2); n = 40; tot = 0
    for i in range(n): q = 1 - .85 * i / n; u = np.clip(cx + (xx - cx) * q, 0, w - 1).astype(int); v = np.clip(cy + (yy - cy) * q, 0, h - 1).astype(int); k = .955 ** i; ray += src[v, u] * k; tot += k
    a = 1 - (1 - np.clip(a, 0, 1)) * (1 - np.clip(size(g * bloom + blur(ray / tot, 1.5) * shaft, W, H), 0, 1))
    # grade: cool shadows, warm highlights, gentle contrast, richer colour, vignette
    a = a ** (1 / 2.2); L = (a @ np.array((.2126, .7152, .0722), 'f4'))[..., None]; t = L * L * (3 - 2 * L); a = a * (np.array(sh, 'f4') * (1 - t) + np.array(hi, 'f4') * t)
    a = np.clip(a, 0, 1); a = a * .92 + a * a * (3 - 2 * a) * .08; L = (a @ np.array((.2126, .7152, .0722), 'f4'))[..., None]; a = L + (a - L) * 1.08
    yy, xx = np.mgrid[0:H, 0:W]; d = ((xx / W - .5) / .75) ** 2 + ((yy / H - .48) / .72) ** 2; a = a * (1 - .22 * np.clip(d, 0, 1))[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('u1'))
def one(j):
    s, p, o = j; n = int(os.path.basename(p)[1:5]); k = [x for x in LOOK[s] if x[0] <= n / FPS + 1e-6][-1]; finish(Image.open(p), k).save(os.path.join(o, os.path.basename(p)))
if __name__ == '__main__':
    s, i, o = int(sys.argv[1]), sys.argv[2], sys.argv[3]; os.makedirs(o, exist_ok=True); want = set(map(int, sys.argv[4:]))
    ps = [p for p in sorted(glob.glob(i + '/f[0-9]*.png')) if not want or int(os.path.basename(p)[1:5]) in want]
    with Pool(2) as P: P.map(one, [(s, p, o) for p in ps])
