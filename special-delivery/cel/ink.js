// Ink and paint: shapes are point lists, bent by a matrix BEFORE they are inked, so squash and stretch never thins the line.
const INK = '#1d1320'; let LWS = 1; let cx, M = [1, 0, 0, 1, 0, 0]; const ST = [];
const {sin, cos, PI, exp, abs, max, min, hypot, atan2, floor} = Math;
const mul = (A, B) => [A[0]*B[0]+A[2]*B[1], A[1]*B[0]+A[3]*B[1], A[0]*B[2]+A[2]*B[3], A[1]*B[2]+A[3]*B[3], A[0]*B[4]+A[2]*B[5]+A[4], A[1]*B[4]+A[3]*B[5]+A[5]];
const push = () => ST.push(M), pop = () => M = ST.pop(), mv = (x, y) => M = mul(M, [1,0,0,1,x,y]), rot = a => M = mul(M, [cos(a),sin(a),-sin(a),cos(a),0,0]), sc = (x, y = x) => M = mul(M, [x,0,0,y,0,0]);
const vol = s => sc(1 / Math.sqrt(max(.25, s)), s);
const at = (x, y) => [M[0]*x+M[2]*y+M[4], M[1]*x+M[3]*y+M[5]];
const zoom = () => Math.sqrt(abs(M[0]*M[3]-M[1]*M[2]));
// p: [x, y] smooth, [x, y, 1] corner
function path(p, closed = true, raw = false) {
  const q = p.map(v => { const g = raw ? v : at(v[0], v[1]); return [g[0], g[1], v[2]]; }), n = q.length, P = new Path2D(), g = i => closed ? q[(i + n) % n] : q[max(0, min(n - 1, i))];
  P.moveTo(q[0][0], q[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i-1), b = g(i), c = g(i+1), d = g(i+2), k = 1/5.4, t1 = b[2] ? 0 : k, t2 = c[2] ? 0 : k; P.bezierCurveTo(b[0]+(c[0]-a[0])*t1, b[1]+(c[1]-a[1])*t1, c[0]-(d[0]-b[0])*t2, c[1]-(d[1]-b[1])*t2, c[0], c[1]); }
  if (closed) P.closePath(); return P;
}
// the lamp: [colour, width], a thin lit edge on the side away from the shadow
let RIM = ['rgba(255,244,205,.62)', 6];
function rim(P, lw) { cx.save(); cx.clip(P); const w = lw*.5+RIM[1]*LWS, B = new Path2D(); B.rect(-4000, -4000, 9000, 9000); B.addPath(P, new DOMMatrix([1,0,0,1,w*.75,w*.85])); cx.fillStyle = RIM[0]; cx.fill(B, 'evenodd'); cx.restore(); }
function paint(P, fill, o = {}) {
  const lw = (o.lw ?? 9)*LWS; cx.lineJoin = cx.lineCap = 'round'; cx.strokeStyle = o.ink || INK;
  if (lw) { cx.save(); cx.translate(lw*.22, lw*.32); cx.lineWidth = lw; cx.stroke(P); cx.restore(); }
  cx.fillStyle = fill; cx.fill(P);
  if (o.shade) { cx.save(); cx.clip(P); const d = o.sd || [-20, -22], B = new Path2D(); B.rect(-4000, -4000, 9000, 9000); B.addPath(P, new DOMMatrix([1,0,0,1,d[0],d[1]])); cx.fillStyle = o.shade; cx.fill(B, 'evenodd'); cx.restore(); }
  if (o.inside) { cx.save(); cx.clip(P); o.inside(); cx.restore(); }
  if (o.shade && RIM[1] && (o.lw ?? 9) >= 7) rim(P, lw);
  if (lw) { cx.lineWidth = lw * .82; cx.stroke(P); } return P;
}
const blob = (p, fill, o) => paint(path(p), fill, o);
const oval = (x, y, rx, ry, a = 0) => Array.from({length: 12}, (_, i) => { const t = i*PI/6, u = cos(t)*rx, v = sin(t)*ry; return [x+u*cos(a)-v*sin(a), y+u*sin(a)+v*cos(a)]; });
const egg = (x, y, rx, ry, fill, o, a) => blob(oval(x, y, rx, ry, a), fill, o);
function spline(p, n = 14) { const o = [], g = i => p[max(0, min(p.length-1, i))]; for (let i = 0; i < p.length-1; i++) for (let j = 0; j < n; j++) { const t = j/n, a = g(i-1), b = g(i), c = g(i+1), d = g(i+2), f = k => .5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t); o.push([f(0), f(1)]); } o.push(p[p.length-1].slice(0, 2)); return o; }
// a limb or a brush line: widths along a curve. raw = the points are already on the picture
function hose(p, w, fill, o = {}) {
  const s = spline(o.raw ? p : p.map(v => at(v[0], v[1]))), z = o.raw ? 1 : zoom(), n = s.length-1, L = [], R = [], ww = t => { const u = t*(w.length-1), i = min(w.length-2, floor(u)); return (w[i]+(w[i+1]-w[i])*(u-i))*z; };
  s.forEach((q, i) => { const a = s[max(0, i-1)], b = s[min(n, i+1)], l = hypot(b[0]-a[0], b[1]-a[1]) || 1, r = ww(i/n), nx = -(b[1]-a[1])/l, ny = (b[0]-a[0])/l; L.push([q[0]+nx*r, q[1]+ny*r]); R.unshift([q[0]-nx*r, q[1]-ny*r]); });
  return paint(path([...L, ...R], true, true), fill, o);
}
// a rubber sleeve: one even stroke, so it can fold back on itself without breaking
function sleeve(a, c, b, w, fill, shade) { const P = new Path2D(); P.moveTo(...a); P.quadraticCurveTo(...c, ...b); cx.lineCap = cx.lineJoin = 'round'; const s = (W, q, x = 0, y = 0) => { cx.save(); cx.translate(x, y); cx.lineWidth = W; cx.strokeStyle = q; cx.stroke(P); cx.restore(); }; s(w+9, INK, 2, 3); s(w+8, INK); s(w-7, shade); s(w-33, fill, -8, -9); }
const line = (p, w, col = INK, raw) => hose(p, w, col, {lw: 0, raw});
// timing
const el = (u, f = 1.15, d = 4.2) => u <= 0 ? 0 : 1 - exp(-d*u)*cos(2*PI*f*u), sm = u => (u = max(0, min(1, u)), u*u*(3-2*u)), ac = u => max(0, min(1, u))**2.4, ot = u => 1-(1-max(0, min(1, u)))**3, EZ = {e: el, s: sm, i: ac, o: ot};
const mx = (a, b, u) => Array.isArray(a) ? a.map((x, i) => x+(b[i]-x)*u) : typeof a === 'object' ? Object.fromEntries(Object.keys(a).map(k => [k, mx(a[k], b[k], u)])) : a+(b-a)*u;
const K = (T, v, ...ks) => { for (const [t, w, d, e] of ks) if (T > t) v = mx(v, w, EZ[e]((T-t)/d)); return v; };
const R = (i, s = 1) => { const x = sin(i*127.1+s*311.7)*43758.5453; return x-floor(x); };
