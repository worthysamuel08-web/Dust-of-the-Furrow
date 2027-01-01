// The caisson and the barge that lowers it. Origin of the box = middle of its open bottom edge, on the cut plane side (its front wall is at z = -.25).
import * as THREE from 'three';
import { put, box, cyl, M, V, h, Q } from './river.js';
import { mat, woodTex } from '../subs/paint.js';
export const BW = 6.6, BH = 3.9, BD = 5.4, ROOF = 1.05;
export function makeBox(scene) {
  const m = M(), G = new THREE.Group(), front = new THREE.Group(); scene.add(G); const T = .42, zf = -.25, zb = zf - BD, zm = (zf + zb) / 2, pl = mat({ map: woodTex('#c08a52', '#744a28', '#e6b274', 6, 21), roughness: .58, clearcoat: .4 }), inW = mat({ map: woodTex('#9a6a42', '#5a3a26', '#c08a58', 6, 33), roughness: .7, clearcoat: .2 });
  const wall = (p, x, z, w, d) => { put(p, box(w, BH - ROOF, d), pl, x, (BH - ROOF) / 2, z); }; wall(G, -BW / 2 + T / 2, zm, T, BD); wall(G, BW / 2 - T / 2, zm, T, BD); put(G, box(BW - .1, BH - ROOF, T), inW, 0, (BH - ROOF) / 2, zb + T / 2); wall(front, 0, zf - T / 2, BW, T);
  for (let i = 0; i < 3; i++) put(G, box(BW, ROOF / 3 - .02, BD), i % 2 ? inW : pl, 0, BH - ROOF + (i + .5) * ROOF / 3, zm);
  // iron shoe, bands, corner straps and bolts
  const ring = (p, y, hh, o = .05) => { put(p, box(BW + o * 2, hh, .08), m.iron, 0, y, zf + o); }; ring(front, .16, .34); ring(front, 1.25, .2); ring(front, 2.35, .2); ring(G, BH - .5, .24); for (const s of [-1, 1]) for (const y of [.16, 1.25, 2.35, BH - .5]) put(G, box(.08, y < .2 ? .34 : .2, BD + .1), m.iron, s * (BW / 2 + .04), y, zm); for (const x of [-2.9, -1.45, 0, 1.45, 2.9]) for (const y of [.16, 1.25, 2.35]) put(front, new THREE.SphereGeometry(.075, 12, 8), m.brass, x, y, zf + .11); for (const x of [-2.9, -1.45, 0, 1.45, 2.9]) put(G, new THREE.SphereGeometry(.075, 12, 8), m.brass, x, BH - .5, zf + .11);
  for (const x of [-2.6, 2.6]) for (const z of [zf - .7, zb + .7]) put(G, new THREE.TorusGeometry(.2, .06, 10, 20), m.iron, x, BH + .18, z); G.add(front);
  const lamp = new THREE.PointLight('#ffc46a', 0, 9, 1.4); lamp.position.set(0, 2.2, zm + 1.2); G.add(lamp);
  return { G, front, m, zm, zf, zb, lamp, rings: [[-2.6, zf - .7], [2.6, zf - .7], [-2.6, zb + .7], [2.6, zb + .7]] };
}
/** timber barge with an A-frame crane (jib over the box), a steam air pump and its hose */
export function makeBarge(scene, { x = -3.4, z = -3.2, jx = 3, jy = 10.5 } = {}) {
  const m = M(), G = new THREE.Group(); scene.add(G); put(G, box(5.6, 1.15, 5.8), m.dark, x, .12, z); put(G, box(5.9, .2, 6.0), m.wood, x, .78, z); for (const s of [-1, 1]) for (const k of [-1, 1]) put(G, cyl(.13, .15, .7, 14), m.iron, x + s * 2.6, 1.2, z + k * 2.7);
  const beam = (a, b, w, mt) => { const A = V(...a), B = V(...b), o = put(G, box(w, A.distanceTo(B), w), mt); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); return o; }; const px = x - .9, zc = z + .3; beam([px, .8, zc - 1.9], [px, 8.6, zc - .2], .34, m.wood); beam([px, .8, zc + 1.2], [px, 8.6, zc - .2], .34, m.wood); beam([px - .2, 7.4, zc - .2], [jx, jy, zc], .36, m.wood); beam([px, 8.6, zc - .2], [x - 2.5, .9, zc - .2], .1, m.iron); beam([px, 8.6, zc - .2], [jx, jy + .1, zc], .08, m.iron); beam([px, 4.4, zc - 1.1], [px, 4.4, zc + .45], .2, m.wood); put(G, cyl(.42, .42, .3, 24), m.red, jx, jy - .25, zc, [Q, 0, 0]); put(G, cyl(.5, .5, 1.3, 20), m.wood, px, 1.7, zc - .3, [Q, 0, 0]);
  // steam air pump: boiler, chimney, flywheel
  const P = new THREE.Group(); P.position.set(x - 1.5, .88, z + 1.5); G.add(P); put(P, cyl(.5, .5, 1.3, 24), m.red, 0, .68, 0); put(P, cyl(.53, .53, .1, 24), m.brass, 0, .3, 0); put(P, cyl(.53, .53, .1, 24), m.brass, 0, 1.2, 0); put(P, cyl(.12, .16, 1.3, 14), m.iron, 0, 2.0, 0); const fw = new THREE.Group(); put(fw, new THREE.TorusGeometry(.46, .06, 10, 28), m.iron); for (let i = 0; i < 4; i++) put(fw, box(.06, .9, .05), m.iron, 0, 0, 0, [0, 0, i * .785]); fw.position.set(.1, .8, .62); P.add(fw);
  // four chains gathered under the pulley
  const lk = new THREE.TorusGeometry(.085, .026, 7, 12), NC = 260, ch = new THREE.InstancedMesh(lk, m.iron, NC), D = new THREE.Object3D(); ch.frustumCulled = false; ch.castShadow = true; G.add(ch);
  return { G, m, fw, stack: V(x - 1.5, 3.6, z + 1.5), hook: V(jx, jy - .5, zc),
    chain(pts) { let n = 0; const seg = (A, B) => { const L = A.distanceTo(B), k = Math.ceil(L / .2), d = B.clone().sub(A).normalize(); for (let i = 0; i < k && n < NC; i++) { D.position.copy(A).addScaledVector(d, (i + .5) * L / k); D.quaternion.setFromUnitVectors(V(0, 1, 0), d); D.rotateY(i % 2 * Q); D.scale.set(1, 1.35, 1); D.updateMatrix(); ch.setMatrixAt(n++, D.matrix); } }; for (const [a, b] of pts) seg(a, b); for (; n < NC; n++) { D.scale.setScalar(0); D.updateMatrix(); ch.setMatrixAt(n, D.matrix); } ch.instanceMatrix.needsUpdate = true; } };
}
/** iron access shaft with a ladder, its near half cut away */
export function makeShaft(scene, x, y0, y1, z, r = .95) {
  const m = M(), G = new THREE.Group(); scene.add(G); const inn = mat({ color: '#6d7896', roughness: .5, side: THREE.DoubleSide, clearcoat: .4 }), L = y1 - y0; put(G, new THREE.CylinderGeometry(r, r, L, 32, 1, true, Q, Math.PI), inn, x, (y0 + y1) / 2, z); for (let y = y0 + .1; y <= y1 + .01; y += 1.9) put(G, new THREE.TorusGeometry(r + .04, .07, 8, 30, Math.PI), m.brass, x, Math.min(y, y1), z, [-Q, 0, 0]); for (const s of [-1, 1]) { put(G, box(.07, L, .07), m.iron, x + s * r, (y0 + y1) / 2, z); put(G, box(.06, L + 3.4, .06), m.iron, x + s * .28, (y0 + y1) / 2 + 1.7, z - r + .22); } const n = Math.floor((L + 3.3) / .34), rg = new THREE.InstancedMesh(cyl(.028, .028, .56, 8), m.brass, n), D = new THREE.Object3D(); for (let i = 0; i < n; i++) { D.position.set(x, y0 + .2 + i * .34, z - r + .22); D.rotation.set(0, 0, Q); D.updateMatrix(); rg.setMatrixAt(i, D.matrix); } rg.castShadow = true; G.add(rg); return { G, m };
}
