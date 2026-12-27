// The twilight wind tunnel for Scenes 4 and 5: glowing ribbons of air flow down past a ball of radius 1 and leave it at angle `sep`.
// Upstream paths are the real streamlines around a sphere (potential flow); after separation they turn into a loopy wake.
import * as THREE from 'three';
import { clamp, lerp, ease, toon, C, add, ball } from '../lib.js';
const N = 130, SIDES = 7, D = Math.PI / 180;
/** streamline that starts b away from the axis, as [rho, y] points, up to the separation angle */
function lead(b, sep) { const raw = []; for (let i = 0; i <= 400; i++) { const th = lerp(Math.asin(Math.min(.99, b / 5.2)), sep * D, (i / 400) ** 1.6), s = Math.sin(th); let r = Math.max(1.0001, b / s); for (let k = 0; k < 40; k++) r = lerp(r, Math.sqrt(Math.max(1, b * b / (s * s) + 1 / r)), .7); raw.push([r * s, r * Math.cos(th)]); } return raw; }
/** sep in degrees from the nose; wide = how far the wake spreads; amp = how messy; len = wake length */
export function makeWind(p, { sep = 82, wide = .55, amp = .34, len = 4.6, hot = '#ff3f4e', cold = '#46c8ff', loops = 1 } = {}) {
  const G = new THREE.Group(); p.add(G); const cC = new THREE.Color(cold), cH = new THREE.Color(hot), cW = new THREE.Color('#ffffff'), col = new THREE.Color(), rib = [];
  for (const [b, w, P] of [[.4, .036, [0, 30, 150, 180, 215, 325]], [.72, .028, [4, 176, 200, 340, 22, 158]]]) for (const phi of P) {
    const pts = lead(b, sep).map(([r, y]) => { const k = Math.hypot(r, y); return [r * (1 + .05 / k), y * (1 + .05 / k)]; }), L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = L.at(-1), a = pts.at(-1), z = pts.at(-6), d = Math.hypot(a[0] - z[0], a[1] - z[1]), dir = [(a[0] - z[0]) / d, (a[1] - z[1]) / d];
    const mk = (mat) => { const g = new THREE.BufferGeometry(), ix = []; for (let i = 0; i < N - 1; i++) for (let j = 0; j < SIDES; j++) { const q = i * SIDES + j, r = i * SIDES + (j + 1) % SIDES; ix.push(q, r, q + SIDES, r, r + SIDES, q + SIDES); } g.setIndex(ix); for (const n of ['position', 'normal', 'color']) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(N * SIDES * 3), 3)); const m = add(G, g, mat); m.frustumCulled = false; m.castShadow = m.receiveShadow = false; return m; };
    const core = mk(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })), halo = mk(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, transparent: true, opacity: .13, blending: THREE.AdditiveBlending, depthWrite: false })); halo.userData.skip = true;
    rib.push({ b, w, phi: phi * D, pts, L, total, a, dir, core, halo, sd: phi * .37 + b * 9 });
  }
  const V = Array.from({ length: N }, () => new THREE.Vector3()), T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), O = new THREE.Vector3();
  /** head: 0..1 how far the ribbons have arrived; mess: 0..1 strength of the wake; suck: 0..1 the hole pulls inwards */
  const update = (t, { head = 1, mess = 1, suck = 0 } = {}) => rib.forEach((R) => {
    const full = R.total + len, S = full * head; R.core.visible = R.halo.visible = head > .01; if (head <= .01) return; const cp = Math.cos(R.phi), sp = Math.sin(R.phi); let at = 0; const mark = [];
    for (let i = 0; i < N; i++) { const s = S * i / (N - 1); let rho, y, q = 0, ox = 0, oy = 0, oz = 0;
      if (s <= R.total) { while (at < R.L.length - 2 && R.L[at + 1] < s) at++; const u = clamp((s - R.L[at]) / (R.L[at + 1] - R.L[at])); rho = lerp(R.pts[at][0], R.pts[at + 1][0], u); y = lerp(R.pts[at][1], R.pts[at + 1][1], u); }
      else { q = s - R.total; const e = Math.exp(-q * 1.5); rho = R.a[0] + R.dir[0] * (1 - e) / 1.5 + wide * R.b * q * .5 + (sep > 100 ? 0 : wide * .32 * q); y = R.a[1] + R.dir[1] * (1 - e) / 1.5 - (q - (1 - e) / 1.5); rho = Math.max(.06 + R.b * .3, rho * (1 - suck * .35 * clamp(q / 2)));
        const m = mess * amp * clamp(q / 1.4) * (1 + q * .12), f = q * 4.2 - t * 9 + R.sd; ox = m * (Math.cos(f) * loops + .55 * Math.sin(q * 2.1 - t * 5 + R.sd * 2)); oy = m * Math.sin(f) * loops * 1.15; oz = m * .8 * Math.sin(q * 2.6 - t * 6 + R.sd * 3); }
      V[i].set(rho * cp + ox, y + oy, rho * sp + oz); mark.push(q); }
    for (const [m, k] of [[R.core, 1], [R.halo, 3.4]]) { const P = m.geometry.attributes.position, Nn = m.geometry.attributes.normal, K = m.geometry.attributes.color; for (let i = 0; i < N; i++) { T.copy(V[Math.min(N - 1, i + 1)]).sub(V[Math.max(0, i - 1)]).normalize(); A.crossVectors(T, Z).normalize(); B.crossVectors(T, A); const s = S * i / (N - 1), end = Math.min(1, i / 8, (N - 1 - i) / 10), pulse = Math.max(0, Math.sin(s * 3.1 - t * 15 + R.sd * 2)) ** 5, w = R.w * k * end * (1 + pulse * .55); col.copy(cC).lerp(cH, ease(mark[i] / .45)); col.lerp(cW, pulse * (k === 1 ? .75 : .1)); for (let j = 0; j < SIDES; j++) { const a = j / SIDES * Math.PI * 2, c = Math.cos(a), d = Math.sin(a); O.set(0, 0, 0).addScaledVector(A, c).addScaledVector(B, d); const x = i * SIDES + j; Nn.setXYZ(x, O.x, O.y, O.z); P.setXYZ(x, V[i].x + O.x * w, V[i].y + O.y * w, V[i].z + O.z * w); K.setXYZ(x, col.r, col.g, col.b); } } P.needsUpdate = Nn.needsUpdate = K.needsUpdate = true; }
  });
  return { G, update, rib };
}
/** a flat spiral of spinning air */
export function makeSwirl(p, color, r = .5, turns = 2.4) { const pts = []; for (let i = 0; i <= 70; i++) { const u = i / 70, a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r * u, Math.sin(a) * r * u, .1 * (1 - u))); } const g = new THREE.Group(); p.add(g); const m = add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, r * .075, 7), new THREE.MeshBasicMaterial({ color, fog: false })); m.castShadow = false; return g; }
/** stars, a moon and clouds that rush past so the ball seems to fly */
export const NIGHT = [[0, '#141a5c'], [.36, '#4a4fc0'], [.5, '#c07ac8'], [.54, '#5a3f98'], [1, '#231a55']];
export function makeTwilight(scene) {
  { const c = document.createElement('canvas'); c.width = 16; c.height = 512; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 512); [[0, '#0f1450'], [.35, '#28308c'], [.62, '#4a3a9a'], [.85, '#6d429c'], [1, '#93509c']].forEach((s) => l.addColorStop(...s)); g.fillStyle = l; g.fillRect(0, 0, 16, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
  let sd = 77; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647, stars = Array.from({ length: 120 }, () => { const m = add(scene, ball(.05 + r() * .07, 6), new THREE.MeshBasicMaterial({ color: r() > .3 ? '#ffffff' : '#ffe6a0', fog: false }), (r() - .5) * 40, (r() - .5) * 50 + 4, -34 - r() * 6); m.castShadow = false; m.userData.skip = true; m.userData.p = r() * 9; return m; });
  const moon = new THREE.Group(); scene.add(moon); moon.position.set(5.2, 11, -30); add(moon, ball(2, 30), new THREE.MeshBasicMaterial({ color: '#fff0c8', fog: false })); for (const [x, y, s] of [[-.7, .5, .4], [.6, -.4, .55], [.3, .9, .25]]) add(moon, ball(s, 14), new THREE.MeshBasicMaterial({ color: '#f0d8a0', fog: false }), x, y, 1.72); moon.traverse((o) => { o.castShadow = false; });
  const puffs = Array.from({ length: 11 }, (_, i) => { const g = new THREE.Group(); scene.add(g); const c = ['#7a68c8', '#9a78cc', '#5f62b8'][i % 3], s = 1 + r() * 1.3; for (const [a, b, k] of [[0, 0, 1], [-1.1, -.2, .7], [1.1, -.15, .75], [.3, .5, .7]]) { const m = add(g, ball(k * s, 14), new THREE.MeshBasicMaterial({ color: c, fog: false }), a * s, b * s, 0); m.scale.y = .6; m.castShadow = false; m.userData.skip = true; } g.userData = { x: (i % 2 ? 1 : -1) * (3 + r() * 9), z: -12 - r() * 14, p: r() * 34 }; return g; });
  return (t, dir = [-.31, -.95], v = 7) => { stars.forEach((m) => m.scale.setScalar(.7 + .5 * Math.sin(t * 5 + m.userData.p))); puffs.forEach((g) => { const u = ((g.userData.p + t * v) % 34) - 17; g.position.set(g.userData.x + dir[0] * u, dir[1] * u + 2, g.userData.z); }); };
}
