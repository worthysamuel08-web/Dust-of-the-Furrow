# python join.py <outFramesDir> <sceneFramesDir>...   Joins the scenes with the same whip the shots use: 4 frames sweeping out, 4 sweeping in, mirrored edges, motion blur, a dissolve over the middle two. Needs opencv.
import cv2, glob, os, sys, numpy as np
out, dirs = sys.argv[1], sys.argv[2:]; os.makedirs(out, exist_ok=True); F = [sorted(glob.glob(d + '/f*.jpg')) for d in dirs]; n = 0; M = 4
def whip(img, off, blur):
    h, w = img.shape[:2]; big = np.concatenate([img[:, ::-1], img, img[:, ::-1]], 1); k = max(1, int(blur * w)) | 1; big = cv2.blur(big, (k, 1)); x = int(w + off * w); return big[:, x:x + w]
for s, L in enumerate(F):
    for i, f in enumerate(L):
        dst = f'{out}/f{n:04d}.jpg'; n += 1; e = len(L) - i
        if os.path.lexists(dst): os.unlink(dst)
        side = 1 if s % 2 == 0 else -1
        if s < len(F) - 1 and e <= M: p = (M + 1 - e) / M; im = whip(cv2.imread(f), side * .34 * p * p, .15 * p)
        elif s and i < M: p = (M - i) / M; im = whip(cv2.imread(f), side * .34 * p * p, .15 * p)
        else: os.symlink(os.path.abspath(f), dst); continue
        if s < len(F) - 1 and e == 1: im = cv2.addWeighted(im, .65, whip(cv2.imread(F[s + 1][0]), -side * .34, .15), .35, 0)
        if s and i == 0: im = cv2.addWeighted(im, .65, whip(cv2.imread(F[s - 1][-1]), -side * .34, .15), .35, 0)
        cv2.imwrite(dst, im, [cv2.IMWRITE_JPEG_QUALITY, 95])
print(n, 'frames')
