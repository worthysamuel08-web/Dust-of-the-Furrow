// Joins shots without a hard cut: the camera whips the same way out of one shot and into the next while the two pictures dissolve, with motion blur. draw(t, k, turn) sets up shot k with the camera turned by `turn` [yaw, pitch].
import { clamp } from '../lib.js';
const HALF = .17, REACH = .3;
export function glides(S, joins, draw, words) {
  const { renderer, W, H, finish } = S, mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }, A = mk(), B = mk(), ga = A.getContext('2d'), gb = B.getContext('2d');
  return (t) => {
    const k = joins.filter(([c]) => t >= c).length, j = joins.findIndex(([c]) => Math.abs(t - c) < REACH); if (j < 0) { draw(t, k, [0, 0]); return finish(words, t); }
    const [c, dy, dp = 0] = joins[j], u = (t - c) / REACH, out = (u + 1) ** 2 / 2, inn = -((1 - u) ** 2) / 2, both = Math.abs(t - c) < HALF, a = both ? 1 - clamp((t - c + HALF) / (2 * HALF)) : 0, v = (1 - Math.abs(u)) * .11;
    if (both) { draw(t, j, [dy * out, dp * out]); finish(null, t); ga.drawImage(renderer.domElement, 0, 0, W, H); draw(t, j + 1, [dy * inn, dp * inn]); } else { const q = u < 0 ? out : inn; draw(t, k, [dy * q, dp * q]); }
    return finish(words, t, (g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); if (both) { g.globalAlpha = a * a * (3 - 2 * a); g.drawImage(A, 0, 0, g.canvas.width, g.canvas.height); g.globalAlpha = 1; }
      gb.drawImage(g.canvas, 0, 0, W, H); const N = 14; for (let i = 1; i < N; i++) { const s = (i % 2 ? 1 : -1) * Math.ceil(i / 2) / N * v; g.globalAlpha = 1 / (i + 1); g.drawImage(B, dy ? s * W : 0, dp && !dy ? s * H : 0, g.canvas.width, g.canvas.height); } g.restore(); });
  };
}
/** turn the camera by a glide's [yaw, pitch] */
export const turn = (camera, [y, p]) => { if (p) camera.rotateX(p); if (y) { const q = camera.quaternion, c = Math.cos(y / 2), s = Math.sin(y / 2); q.set(c * q.x + s * q.z, c * q.y + s * q.w, c * q.z - s * q.x, c * q.w - s * q.y); } };
