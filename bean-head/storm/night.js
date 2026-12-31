// The stormy night shared by scenes 2, 3 and 5: the sloop with its lamps, oil barrel and drain (all fixed to the hull, so she can pitch), the warship, the breakers, the rain and the crew.
import * as THREE from 'three';
import { clamp } from '../lib.js';
import { makeWorld } from './world.js';
import { makeLantern, makeShip, makeBarrel, makePour, put as mk } from './ship.js';
import { makeWarship, makeBar, FD } from './warship.js';
import { mat, woodTex } from '../subs/paint.js';
import { person, CAST } from './cast.js';
import { rain } from '../oil/storm.js';
export const V = (...a) => new THREE.Vector3(...a), yell = (t, s = 23, o = 0) => (Math.sin(t * s + o) > -.25 ? 1 : .25), DX = .62, DZ = -.5;
export async function makeNight({ bx = 27 } = {}) {
  const S = await makeWorld({ look: 'night' }), { scene, camera, cast } = S, sloop = makeShip(scene, { L: 13, jib: true, cab: [-3.7, 2.6], masts: [[3.1, 9.5, .72]] }), H = sloop.G, war = makeWarship(scene), bar = makeBar(scene, bx), wet = rain(scene, camera, 700, { k: 1.15 });
  const names = ['captain', 'mate', 'deckA', 'deckB', 'admiral', 'gunA', 'gunB'], P = cast(...names.map((k) => person(scene, CAST[k]))), who = Object.fromEntries(names.map((k, i) => [k, P[i]])); P.forEach((a) => a.tint(.93, .90, .95));
  const iron = mat({ color: '#3a3f52', roughness: .35, metalness: .3, clearcoat: .6 }), brass = mat({ color: '#e0a83a', roughness: .3, metalness: .3, clearcoat: .8 }), wood = mat({ map: woodTex('#a97650', '#704a33', '#c99a70', 0, 7) });
  // barrel on its chocks, always running down the drain
  const B = makeBarrel(H, { open: true }), pour = makePour(H, .12); B.position.set(-.4, .70, DZ); for (const [x, y, z, r] of [[-2.75, .53, 1.75, .4], [-2.0, .53, -2.0, 2], [-2.9, .53, -1.7, 1]]) { const b = makeBarrel(H); b.position.set(x, y, z); b.rotation.y = r; } for (const s of [-1, 1]) mk(H, new THREE.BoxGeometry(.8, .22, .1), wood, -.42, .11, DZ + s * .24);
  const drain = new THREE.Group(); drain.position.set(DX, .02, DZ); H.add(drain); mk(drain, new THREE.TorusGeometry(.36, .06, 12, 40), brass, 0, .03, 0, [Math.PI / 2, 0, 0]); mk(drain, new THREE.CircleGeometry(.36, 40), new THREE.MeshBasicMaterial({ color: '#1b1420' }), 0, .012, 0, [-Math.PI / 2, 0, 0]); const pool = mk(drain, new THREE.CircleGeometry(.33, 40), mat({ color: '#ffb21c', roughness: .12, clearcoat: 1 }), 0, .025, 0, [-Math.PI / 2, 0, 0]); for (let i = -2; i <= 2; i++) mk(drain, new THREE.BoxGeometry(.05, .04, 2 * Math.sqrt(.36 ** 2 - (i * .12) ** 2)), iron, i * .12, .05, 0);
  // the ship's wheel: spokes, rim, hub, on a post; wheel.rotation.x steers
  const helm = new THREE.Group(), wheel = new THREE.Group(); H.add(helm); helm.add(wheel); wheel.position.y = 1.0; mk(helm, new THREE.BoxGeometry(.16, 1.0, .22), wood, -.12, .5, 0); mk(wheel, new THREE.TorusGeometry(.40, .045, 12, 40), wood, 0, 0, 0, [0, Math.PI / 2, 0]); mk(wheel, new THREE.TorusGeometry(.22, .025, 10, 36), brass, 0, 0, 0, [0, Math.PI / 2, 0]); mk(wheel, new THREE.CylinderGeometry(.10, .10, .16, 20), brass, 0, 0, 0, [0, 0, Math.PI / 2]); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, o = mk(wheel, new THREE.LatheGeometry([[0, 0], [.028, 0], [.022, .38], [.036, .43], [.022, .47], [.036, .54], [.02, .60], [0, .60]].map((q) => new THREE.Vector2(...q)), 10), wood); o.rotation.x = a; }
  const lamps = [makeLantern(H, -3.42, 2.12, -.02, 1, 6), makeLantern(H, -3.42, 2.1, 1.55, 1), makeLantern(H, -3.42, 2.1, -1.5, 1), makeLantern(war.G, 15.6, FD + 3.6, .5, 1.7, 15), makeLantern(war.G, 20.3, FD + 1.2, 1.5, 1.6), makeLantern(war.G, 20.3, FD + 1.2, -1.5, 1.6)], warm = new THREE.PointLight('#ffb868', 4.2, 9, 1.4); scene.add(warm);
  /** stand an actor on ship G at local (x, y, z); hop lifts the feet, the shadow stays */
  const on = (G, a, o, x, y, z, r = 0, hop = 0) => { const q = G.localToWorld(V(x, y, z)); a.show(true); a.set(o, q.x, q.y + hop, q.z, camera, r + G.rotation.z * .0, q.y); };
  return { ...S, S, B, pour, pool, sloop, H, war, bar, wet, who, all: P, on, iron, brass, wood, helm, wheel, warm, begin(t) { P.forEach((a) => a.show(false)); B.rotation.set(0, 0, -1.78 + .03 * Math.sin(t * 6)); pour.show(t, [.14, .56, DZ], [DX - .05, .04, DZ], [.9, .1, 0], 0, 1, 1); pool.position.y = .03 + .008 * Math.sin(t * 9); lamps.forEach((l) => l.tick(t)); sloop.tick(t); }, light(x, y = 0, z = 0, dx = 5) { S.sun.target.position.set(x, y, z); S.sun.position.set(x + dx, y + 13, z + 9); S.sun.target.updateMatrixWorld(); }, clamp };
}
