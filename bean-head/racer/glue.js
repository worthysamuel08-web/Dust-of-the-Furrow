// The cloudy, glue-like coating: brushed on in strokes, runs down in drips. makeGlue(glass, strokes, drips) -> { at(t), brushAt(t) }
import * as THREE from 'three';
import { clamp, lerp, ease } from '../lib.js';
const N = 1024, M = 560, r = (n) => { const q = Math.sin(n * 12.9898) * 43758.5453; return q - Math.floor(q); };
/** stroke: [start, end, u0, v0, u1, v1, width], u and v 0-1 from bottom left; drip: [start, u, v, length, width] */
export function makeGlue(glass, strokes, drips) {
  const { W, T } = glass.userData, mk = () => { const c = document.createElement('canvas'); c.width = N; c.height = M; return c; }, col = mk(), hgt = mk(), g = col.getContext('2d'), h = hgt.getContext('2d'), tc = new THREE.CanvasTexture(col), th = new THREE.CanvasTexture(hgt); tc.colorSpace = THREE.SRGBColorSpace; tc.anisotropy = th.anisotropy = 8;
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(W, T), new THREE.MeshPhysicalMaterial({ color: '#b9cdd2', transparent: true, opacity: .1, roughness: .03, metalness: 0, clearcoat: 1, envMapIntensity: 2.2, side: THREE.DoubleSide, depthWrite: false })); pane.position.set(0, T / 2 + .02, 0); pane.renderOrder = 5; glass.add(pane);
  const goo = new THREE.Mesh(new THREE.PlaneGeometry(W, T), new THREE.MeshPhysicalMaterial({ map: tc, transparent: true, bumpMap: th, bumpScale: 14, roughness: .24, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1.3, side: THREE.DoubleSide, depthWrite: false })); goo.position.set(0, T / 2 + .02, .005); goo.renderOrder = 6; glass.add(goo);
  const run = (s, t) => { const u = clamp((t - s[0]) / (s[1] - s[0])); return u * u * (3 - 2 * u) * .6 + u * .4; };
  const P = (s, k, i) => { const x = lerp(s[2], s[4], k), y = lerp(s[3], s[5], k) + .025 * Math.sin(k * 5 + i * 2); return [x * N, (1 - y) * M]; };
  let last = -1;
  const at = (t) => {
    if (t === last) return; last = t; g.clearRect(0, 0, N, M); h.fillStyle = '#000'; h.fillRect(0, 0, N, M); g.lineCap = h.lineCap = 'round'; g.lineJoin = h.lineJoin = 'round';
    strokes.forEach((s, i) => { const k = run(s, t); if (k <= 0) return; const w = s[6] * M, S = 26, pts = Array.from({ length: S + 1 }, (_, j) => P(s, k * j / S, i)), n = 34;
      const line = (c, off, lw, st, wob = 0) => { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], j) => { const q = off + wob * Math.sin(j * .7 + off); j ? c.lineTo(x, y + q) : c.moveTo(x, y + q); }); c.stroke(); };
      line(g, 0, w * .92, 'rgba(226,229,216,.44)'); line(h, 0, w * .9, 'rgba(120,120,120,.8)');
      for (let j = 0; j < n; j++) { const o = (j / (n - 1) - .5) * w * .98, q = r(j + i * 37), b = 205 + 45 * q; line(g, o, 6 + 26 * q, `rgba(${b},${b + 2},${b - 12},${.03 + .13 * r(j * 3 + i)})`, 5); line(h, o, 5 + 16 * q, `rgba(${100 + 130 * q},${100 + 130 * q},${100 + 130 * q},.45)`, 5); }
      line(g, w * .46, 12, 'rgba(246,246,236,.5)', 6); line(h, w * .47, 10, 'rgba(255,255,255,.9)', 3); const e = pts.at(-1); if (k < 1) { g.fillStyle = 'rgba(248,248,238,.9)'; g.beginPath(); g.ellipse(e[0], e[1], 20, w * .5, 0, 0, 7); g.fill(); h.fillStyle = '#fff'; h.beginPath(); h.ellipse(e[0], e[1], 20, w * .5, 0, 0, 7); h.fill(); } });
    for (const [t0, u, v, L, w] of drips) { const k = 1 - Math.exp(-Math.max(0, t - t0) * 1.1); if (k <= .01) continue; const x = u * N, y = (1 - v) * M, y1 = y + L * M * k, wb = 5 * Math.sin(u * 40); for (const [c, a, b] of [[g, 'rgba(236,238,224,.72)', 'rgba(252,252,244,.92)'], [h, 'rgba(200,200,200,1)', '#fff']]) { c.strokeStyle = a; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + wb, (y + y1) / 2, x, y1); c.stroke(); c.fillStyle = b; c.beginPath(); c.ellipse(x, y1, w * .85, w * 1.25, 0, 0, 7); c.fill(); } }
    h.filter = 'blur(5px)'; h.drawImage(hgt, 0, 0); h.filter = 'none'; tc.needsUpdate = th.needsUpdate = true;
  };
  /** where the brush touches the glass, in world space; eases between strokes, lifting off a little */
  const brushAt = (t) => { let i = strokes.findIndex((s) => t < s[1]); if (i < 0) i = strokes.length - 1; const s = strokes[i], q = strokes[i - 1]; let u, v, z = .012; if (t < s[0] && q) { const e = ease((t - q[1]) / (s[0] - q[1])); u = lerp(q[4], s[2], e); v = lerp(q[5], s[3], e); z += .09 * Math.sin(e * Math.PI); } else { const k = run(s, t), p = P(s, k, i); u = p[0] / N; v = 1 - p[1] / M; } return glass.localToWorld(new THREE.Vector3((u - .5) * W, v * T + .02, z)); };
  return { at, brushAt, goo };
}
/** broad paint brush: bristle tip at the origin, handle along +y */
export function makeBrush() { const g = new THREE.Group(), m = (c, r, k = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: k }), add = (q, a, y, z = 0) => { const o = new THREE.Mesh(q, a); o.position.set(0, y, z); o.castShadow = true; g.add(o); return o; }; const br = m('#5a4128', .95), wet = m('#eef0e2', .2); for (let i = 0; i < 60; i++) { const x = (r(i) - .5) * .088, z = (r(i + 99) - .5) * .022, o = add(new THREE.CylinderGeometry(.0022, .0016, .062, 5), i % 3 ? br : wet, .034); o.position.x = x; o.position.z = z; o.rotation.z = (r(i + 7) - .5) * .12; } add(new THREE.BoxGeometry(.098, .034, .028), m('#c9c5b8', .28, 1), .078); const s = new THREE.Shape(); s.moveTo(-.046, 0); s.quadraticCurveTo(-.045, .035, -.016, .06); s.lineTo(-.013, .15); s.quadraticCurveTo(-.02, .2, 0, .215); s.quadraticCurveTo(.02, .2, .013, .15); s.lineTo(.016, .06); s.quadraticCurveTo(.045, .035, .046, 0); add(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 4 }), m('#8c4a22', .4), .094, -.006); return g; }
