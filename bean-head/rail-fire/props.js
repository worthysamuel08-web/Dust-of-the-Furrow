// Props used by more than one Rail Fire scene.
import * as THREE from 'three';
import * as X from '../textures.js';
import { C, toon, add, box, cyl, ball, board, clamp, ease } from '../lib.js';
/** the joke thermometer; set merc with level(merc, 0.14 .. 1.16) */
export function makeThermo(D) {
const th = new THREE.Group(); D.add(th); add(th, box(.1, 1.0, .1), C('#6b4630'), 0, .5, 0);
board(th, X.sign(520, 1100, (c, w) => [['TOASTY', '#d9463a'], ['CHILLY', '#2f8f86'], ['BRRR', '#3b77c2'], ['NOPE', '#2d3046']].forEach(([s, k], i) => X.fit(c, s, w * .62, 190 + i * 235, w * .52, 120, k))), .84, 1.78, 0, 1.62, .06);
add(th, cyl(.05, .05, 1.36, 14), C('#ffffff'), -.27, 1.66, .13); add(th, ball(.095), C('#e03a2f'), -.27, .94, .14); const merc = add(th, cyl(.034, .034, 1, 12), new THREE.MeshBasicMaterial({ color: '#ff3b2a' }), -.27, 1.5, .165); add(th, box(.95, .1, .22), C('#f3f7ff'), 0, 2.55, .06);
return { th, merc };
}
export const level = (merc, v) => { merc.scale.y = v; merc.position.y = .98 + v / 2; };
export function makeArrow(D) { const g = new THREE.Group(); D.add(g); const m = C('#ffd23a'); add(g, box(.09, .24, .09), m, 0, .26, 0); add(g, new THREE.ConeGeometry(.13, .19, 4), m, 0, .06, 0, [Math.PI, Math.PI / 4, 0]); return g; }
/** 0 to 1 with a springy overshoot, starting at t0 */
export const pop = (t, t0, d = .16) => { const u = clamp((t - t0) / d); return ease(u) * (1 + .35 * Math.sin(clamp((t - t0) / (d * 1.8)) * Math.PI)); };
/** the near rail in two halves that meet without a seam at z = .96 */
export function makeSplitRail(D) {
const RAIL = .38, CUT = .96, railM = toon({ color: '#8793ab' }), footM = toon({ color: '#9a5a3c' }), topM = toon({ color: '#eef4ff' });
const halves = [[6 - CUT, 1], [80 + CUT, -1]].map(([L, s]) => { const g = new THREE.Group(); D.add(g); const z = s * L / 2; add(g, box(.17, .03, L), railM, 0, .15, z); add(g, box(.035, .13, L), footM, 0, .21, z); add(g, box(.09, .05, L), railM, 0, .285, z); add(g, box(.05, .008, L), topM, 0, .313, z); const face = add(g, box(.075, .14, .012), toon({ color: '#ff8a4a', emissive: '#ff5a1a', emissiveIntensity: .7 }), 0, .235, s * .002); face.scale.y = 1.05; g.userData = { s, face }; return g; });
return { RAIL, CUT, railM, footM, topM, halves };
}
/** steam that rolls over the lens to change place without a cut; call with cover 0..1 */
export function makeSteam(scene) {
  const S = Array.from({ length: 22 }, (_, i) => { const m = add(scene, ball(.2, 14), C(i % 3 ? '#f1ecfa' : '#dcd4ee')); m.castShadow = m.receiveShadow = false; return m; }), v = new THREE.Vector3();
  return (camera, w, dir = 1) => S.forEach((m, i) => { const d = clamp(w * 1.5 - (i % 6) * .1); m.visible = d > .01; if (!m.visible) return; v.set((i % 4 - 1.5) * .13 + (Math.floor(i / 4) % 2) * .06, (Math.floor(i / 4) - 2.5) * .17 - (1 - w) * .35 * dir, -1); m.position.copy(v).applyQuaternion(camera.quaternion).add(camera.position); m.scale.setScalar(Math.max(.01, d * .85)); });
}
/** a rail along x that can be bent: shape(x) returns [dx, dy, dz]. Two halves that meet at x = split */
export function makeBendRail(p, x0, x1, split, z) {
  const mats = [toon({ color: '#8793ab' }), toon({ color: '#9a5a3c' }), toon({ color: '#eef4ff' })], parts = [];
  for (const [a, b] of [[x0, split], [split, x1]]) for (const [h, d, y, m] of [[.03, .17, .15, 0], [.13, .035, .21, 1], [.05, .09, .285, 0], [.008, .05, .313, 2]]) { const g = new THREE.BoxGeometry(b - a, h, d, 60, 1, 1); g.translate((a + b) / 2, y, z); const o = add(p, g, mats[m]); o.frustumCulled = false; parts.push({ o, src: g.attributes.position.array.slice(), left: a === x0 }); }
  return { mats, show: (v) => parts.forEach((q) => { q.o.visible = v; }), bend: (shape) => parts.forEach(({ o, src, left }) => { const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = src[i * 3], [dx, dy, dz] = shape(x, left); a.setXYZ(i, x + dx, src[i * 3 + 1] + dy, src[i * 3 + 2] + dz); } a.needsUpdate = true; o.geometry.computeVertexNormals(); }) };
}
/** the sun, too cool for this */
export function makeSun(farm) {
const dark = C('#2d3046');
const sunG = new THREE.Group(); farm.add(sunG); const sm = new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false }), rays = new THREE.Group(); sunG.add(rays); add(sunG, ball(.62, 28), sm); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = add(rays, new THREE.ConeGeometry(.13, i % 2 ? .3 : .42, 4), new THREE.MeshBasicMaterial({ color: '#ff9b21', fog: false }), Math.cos(a) * .86, Math.sin(a) * .86, 0, [0, 0, a - Math.PI / 2]); c.castShadow = false; } for (const s of [-1, 1]) add(sunG, box(.36, .22, .06), dark, s * .22, .1, .6); add(sunG, box(.95, .06, .05), dark, 0, .19, .6); add(sunG, new THREE.TorusGeometry(.17, .025, 8, 16, Math.PI), dark, 0, -.13, .6, [0, 0, Math.PI]); sunG.traverse((o) => { o.castShadow = false; });
return { sunG, rays };
}
