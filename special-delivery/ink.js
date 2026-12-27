// Drawing tools: smooth hand-drawn shapes with a soft shadow side, a light edge and a coloured ink line.
export const lerp = (a, b, t) => a + (b - a) * t, rnd = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 7.3) * 43758.5453; return x - Math.floor(x); };
// closed or open smooth path; a third value of 1 marks a sharp corner
export function path(p, closed = true, k = .5) { const r = new Path2D(), n = p.length, at = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), tan = (i) => (at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) * k / 2.6, (at(i + 1)[1] - at(i - 1)[1]) * k / 2.6]); r.moveTo(p[0][0], p[0][1]); for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i), b = at(i + 1), u = tan(i), v = tan(i + 1); r.bezierCurveTo(a[0] + u[0], a[1] + u[1], b[0] - v[0], b[1] - v[1], b[0], b[1]); } if (closed) r.closePath(); return r; }
export const oval = (x, y, a, b = a, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, rot, 0, 7); return p; };
export function tube(a, b, c, d, w0, w1, wm = (w0 + w1) / 2) { const L = [], R = [], N = 14; for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t, q = (k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], e = (k) => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]), l = Math.hypot(e(0), e(1)) || 1, w = u * u * w0 + 2 * u * t * wm + t * t * w1; L.push([q(0) - e(1) / l * w, q(1) + e(0) / l * w]); R.unshift([q(0) + e(1) / l * w, q(1) - e(0) / l * w]); } return path([...L, ...R]); }
const BIG = () => { const p = new Path2D(); p.rect(-4000, -4000, 8000, 8000); return p; };
export function paint(g, p, { fill, line = '#2a1430', lw = 7, shade = 'rgba(52,38,120,.36)', sd = [-26, -30], sb = 9, light = null, ld = [-12, 12], lb = 3, inner }) {
  g.save(); g.lineJoin = g.lineCap = 'round'; if (line) { g.save(); g.translate(1.5, 3); g.strokeStyle = line; g.lineWidth = lw; g.stroke(p); g.restore(); } g.fillStyle = fill; g.fill(p); g.save(); g.clip(p);
  if (inner) inner(g);
  const edge = (c, d, b) => { const q = BIG(); q.addPath(p, new DOMMatrix().translate(d[0], d[1])); g.filter = b ? `blur(${b}px)` : 'none'; g.fillStyle = c; g.fill(q, 'evenodd'); g.filter = 'none'; };
  if (shade) edge(shade, sd, sb); if (light) edge(light, ld, lb); g.restore(); if (line) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(p); } g.restore();
}
export const lin = (g, x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; };
export const rad = (g, x, y, r, ...c) => { const q = g.createRadialGradient(x, y, 0, x, y, r); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; };
export const stroke = (g, p, c, w) => { g.save(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = w; g.stroke(p); g.restore(); };
export const at = (g, x, y, r, s, f) => { g.save(); g.translate(x, y); g.rotate(r); if (Array.isArray(s)) g.scale(...s); else g.scale(s, s); f(g); g.restore(); };
