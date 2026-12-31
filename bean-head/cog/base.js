// The station at the foot of the mountain: a timber halt with warm lanterns, and the runaway trap, a deep bed of sand laid over the end of the line between log walls.
import * as THREE from 'three';
import { clamp, lerp, ease } from '../lib.js';
import { mirror, shaft } from '../chips/stage.js';
import { mat, woodTex, sandTex } from '../subs/paint.js';
import { put, h } from './world.js';
import { makeLantern } from './train.js';
import { crag } from './peak.js';
const Q = Math.PI / 2, box = (a, b, c) => new THREE.BoxGeometry(a, b, c), cyl = (a, b, l, n = 20) => new THREE.CylinderGeometry(a, b, l, n);
export function makeBase(S) {
  const { scene } = S, G0 = S.Y(-3) - .42, wood = mat({ map: woodTex('#8a5638', '#4c2d22', '#b97e54', 5, 3), roughness: .7, clearcoat: .15 }), dark = mat({ map: woodTex('#5f3b2c', '#33211c', '#83563f', 0, 5), roughness: .75, clearcoat: .1 }), cream = mat({ color: '#f1dfbc', roughness: .75 }), snow = mat({ color: '#bcc8ec', roughness: .8, clearcoat: .2 }), green = mat({ color: '#2f6a5a', roughness: .45, clearcoat: .7 }), win = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc561').multiplyScalar(1.35), toneMapped: false });
  // the building, behind the line
  const B = new THREE.Group(); B.position.set(-6.6, G0 + .9, -7.0); scene.add(B); put(B, box(13, 1.6, 5.4), dark, 0, -.3, 1.1); put(B, box(10.4, 1.3, 3.4), wood, 0, 1.15, 0); put(B, box(10.4, 1.9, 3.36), cream, 0, 2.7, 0); for (const x of [-5.2, -2.6, 0, 2.6, 5.2]) put(B, box(.2, 3.2, .2), dark, x, 2.1, 1.7);
  for (const x of [-3.9, -1.3, 3.9]) { put(B, box(1.3, 1.3, .1), green, x, 2.55, 1.72); put(B, box(1.06, 1.06, .1), win, x, 2.55, 1.76); put(B, box(.07, 1.06, .06), green, x, 2.55, 1.82); put(B, box(1.06, .07, .06), green, x, 2.55, 1.82); } put(B, box(1.3, 2.4, .12), green, 1.3, 1.7, 1.72); put(B, box(.8, .8, .1), win, 1.3, 2.3, 1.78);
  for (const s of [-1, 1]) { put(B, box(12.2, .18, 3.5), dark, 0, 4.55, s * 1.35, [s * .62, 0, 0]); put(B, box(12.3, .3, 3.5), snow, 0, 4.78, s * 1.35, [s * .62, 0, 0]); } put(B, box(12.2, .14, 1.9), dark, 0, 3.62, 2.7, [.16, 0, 0]); put(B, box(12.3, .2, 1.95), snow, 0, 3.79, 2.7, [.16, 0, 0]); for (const x of [-5.7, -1.9, 1.9, 5.7]) put(B, cyl(.09, .11, 3.1), dark, x, 2.0, 3.45); put(B, box(.9, 1.7, .9), cream, 3.4, 5.9, -.4); put(B, box(1.1, .2, 1.1), snow, 3.4, 6.8, -.4);
  for (const x of [-3.8, 0, 3.8]) { makeLantern(B, x, 3.45, 3.2, 1.6); const l = new THREE.PointLight('#ffb04e', 16, 8, 1.6); l.position.set(x, 2.8, 3.7); B.add(l); shaft(scene, [B.position.x + x, B.position.y + 3.0, B.position.z + 3.3], [B.position.x + x, B.position.y + .5, B.position.z + 3.9], .16, 1.3, '#ffc36a', .32); }
  // tall lamp posts by the trap
  for (const [x, z] of [[-12.4, -3.6], [2.6, -3.9], [9.6, -3.5]]) { const P = new THREE.Group(); P.position.set(x, G0, z); scene.add(P); put(P, cyl(.08, .13, 3.9), dark, 0, 1.95, 0); put(P, box(.9, .1, .1), dark, .35, 3.8, 0); makeLantern(P, .7, 3.72, 0, 1.7); const l = new THREE.PointLight('#ffb657', 20, 9, 1.5); l.position.set(.7, 3.0, .5); P.add(l); shaft(scene, [x + .7, G0 + 3.2, z], [x + .7, G0 + .2, z + .1], .16, 1.5, '#ffc772', .34); }
  // log walls of the trap
  for (const z of [-4.3, 4.6]) for (let i = 0; i < 2; i++) { const o = put(scene, cyl(.24, .24, 22, 14), dark, -9.4, G0 + .2 + i * .40, z - Math.sign(z) * .1 * i, [0, 0, Q]); o.castShadow = true; }
  // a frozen puddle by the line that mirrors the lanterns
  { const g = new THREE.CircleGeometry(1, 48), m = new THREE.Mesh(g, mat({ color: '#a9c4ee', roughness: .1, clearcoat: 1, envMapIntensity: .8 })); m.rotation.x = -Q; m.scale.set(3.4, 1.5, 1); m.position.set(3.2, G0 + .10, 4.9); m.receiveShadow = true; m.userData.plain = true; scene.add(m); mirror(m, { k: .8, blur: .004, size: 512, fres: .5 }); }
  for (const [x, z, r, H, s] of [[-42, -92, 34, 46, 1], [-8, -104, 38, 62, 2], [30, -96, 34, 50, 3], [-78, -90, 36, 52, 4]]) crag(scene, x, G0 - 2, z, r, H, s);
  // the sand: k = how far the train has ploughed in, 0..1
  const NX = 110, NZ = 60, X0 = -21, X1 = 2.4, Z0 = -4.5, Z1 = 4.8, g = new THREE.PlaneGeometry(1, 1, NX, NZ), t = sandTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 2); const m = put(scene, g, mat({ map: t, color: '#ffe9c4', roughness: .95, clearcoat: 0 })); m.frustumCulled = false; const pos = g.attributes.position;
  const sandY = (x, z, k = 1) => { const u = 1.15 * ease((1.8 - x) / 6.5) + 1.35 * ease((-3.6 - x) / 4.5) + .25 * ease((-x - 9) / 6), side = ease((z - Z0) / .9) * ease((Z1 - z) / 2.2), rip = .05 * Math.sin(x * 3.1 + Math.sin(z * 1.7) * 1.4) + .06 * Math.sin(x * 1.1 + z * 2.3), a = Math.abs(z), berm = .55 * Math.exp(-(((a - 1.9) / .5) ** 2)) * ease((-4.6 - x) / 2) * ease((x + 11.5) / 2), head = 1.15 * Math.exp(-(((x + 10.6) / 1.1) ** 2)) * Math.exp(-((z / 1.9) ** 2)); return G0 - .12 + (u + rip * clamp(u * 2) + k * (berm + head)) * lerp(.12, 1, side) + .12 * side; };
  let last = -1; const sand = (k) => { if (Math.abs(k - last) < .004) return; last = k; for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const x = lerp(X0, X1, i / NX) + (i % NX ? .08 * (h(i + j * 7) - .5) : 0), z = lerp(Z0, Z1, j / NZ); pos.setXYZ(j * (NX + 1) + i, x, sandY(x, z, k), z); } pos.needsUpdate = true; g.computeVertexNormals(); }; { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const q = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = q; } } m.material.side = THREE.DoubleSide; sand(0);
  return { sand, sandY, G0 };
}
