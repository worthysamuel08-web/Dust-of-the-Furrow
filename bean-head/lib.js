// Shared building blocks for animated bean-head scenes. Every value is a function of time, so frames can render in any order.
import * as THREE from 'three';
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
import { rick } from './vendor/rick.js';
import * as X from './textures.js';
import { cardNd } from './post.js';
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const ramp = (t, a, b) => ease((t - a) / (b - a));
export const UNIT = 1.85 / 640;

const grad = new THREE.DataTexture(new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1); grad.needsUpdate = true;
export const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, side: THREE.DoubleSide, ...o });
const cache = {}; export const C = (c) => (cache[c] ??= toon({ color: c }));
export const tm = (c, rx, ry) => toon({ map: X.tex(c, rx, ry) });
export const add = (p, geo, mat, x = 0, y = 0, z = 0, rot) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
export const box = (w, h, d, t) => { const g = new THREE.BoxGeometry(w, h, d); if (t) { const u = g.attributes.uv, s = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < u.count; i++) { const f = s[i >> 2]; u.setXY(i, u.getX(i) * f[0] / t, u.getY(i) * f[1] / t); } } return g; };
export const cyl = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n);
export const ball = (r, n = 18) => new THREE.SphereGeometry(r, n, Math.ceil(n * .7));
export const bar = (p, a, b, r, mat) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = add(p, cyl(r, r, A.distanceTo(B), 8), mat); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return m; };
export const board = (p, canvas, w, h, x, y, z, rot, frame = C('#6b4630')) => { const g = new THREE.Group(); g.position.set(x, y, z); if (rot) g.rotation.set(...rot); p.add(g); add(g, box(w, h, .06), frame); const f = add(g, new THREE.PlaneGeometry(w * .97, h * .95), toon({ map: X.tex(canvas) }), 0, 0, .034); f.castShadow = false; return g; };
/** merge everything static by material: far fewer draw calls */
export function bake(group) {
  group.updateMatrixWorld(true); const by = new Map();
  group.traverse((o) => { if (o.isMesh) { const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(g); } });
  const out = new THREE.Group(); for (const [m, gs] of by) add(out, mergeGeometries(gs), m); return out;
}
const PX = +(new URLSearchParams(location.search).get('w') || 540) >= 1080 ? 2.25 : 1.5, CW = 760, CH = 900;
const blob = X.tex(X.radial('32,18,62', .55));
/** a kit character on a flat card; `rick` itself is never altered */
export class Actor {
  constructor(scene, outfit, s = 1) {
    Object.assign(this, { outfit, s, key: '' }); this.c = document.createElement('canvas'); this.c.width = CW * PX; this.c.height = CH * PX; this.g = this.c.getContext('2d'); this.t = X.tex(this.c);
    const geo = new THREE.PlaneGeometry(CW * UNIT * s, CH * UNIT * s); geo.translate(0, (CH / 2 - 20) * UNIT * s, 0);
    this.m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: .03, side: THREE.DoubleSide, fog: false })); this.m.castShadow = true; this.m.userData.nd = cardNd(this.t);
    this.m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: .5, side: THREE.DoubleSide });
    this.b = new THREE.Mesh(new THREE.PlaneGeometry(.95 * s, .42 * s), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false })); this.b.rotation.x = -Math.PI / 2; this.b.userData.skip = true; scene.add(this.m, this.b);
  }
  set(opts, x, y, z, cam, roll = 0, ground = y) {
    const k = JSON.stringify(opts); if (k !== this.key) { this.key = k; const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.c.width, this.c.height); g.scale(PX, PX); g.translate(CW / 2, CH - 20); rick(g, this.outfit, opts); this.t.needsUpdate = true; }
    this.m.position.set(x, y, z); this.m.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), roll, 'YXZ'); this.b.position.set(x, ground + .015, z); this.m.updateMatrixWorld();
  }
  /** world position of a point given in the kit's own units */
  at(ux, uy, out = .05) { return new THREE.Vector3(ux * UNIT * this.s, -uy * UNIT * this.s, out).applyMatrix4(this.m.matrixWorld); }
}
/** where a hand is, using the kit's arm table (adult, standing) */
const HAND = { hang: [78, -290], hip: [64, -330], up: [100, -590], point: [186, -446], hold: [36, -362], holdUp: [100, -430], staff: [100, -384], wave: [128, -550], thumb: [136, -446] };
export const hand = (actor, s, pose) => { const p = typeof pose === 'object' ? HAND[pose.a].map((v, i) => lerp(v, HAND[pose.b][i], pose.t)) : HAND[pose]; return actor.at(s * p[0], p[1]); };
/** talking mouth: opens and closes about 7 times a second */
export const flap = (t) => (Math.sin(t * 44) > -.15 ? 1 : .2);
