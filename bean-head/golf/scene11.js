// Scene 1 look test on the photoreal set. Same script beats and character acting as scene1.js, no cartoon gags.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor, hand, flap } from '../lib.js';
import { GOLFCAST, STUMP, R } from './course.js';
import { realStage, load, dentBall, ballMat } from './real.js';
export const DUR = 8.2; const HITS = [.26, .84, 1.4, 1.8, 6.98, 7.5];
const WORDS = [['A man', .02], ['beats', .24], ['his', .5], ['golf ball', .72], ['with a', 1.26], ['hammer', 1.62], ['In one', 2.19], ['minute', 2.38], ['', 2.9], ['You\u2019re', 4.2], ['ruining', 4.36], ['it!', 4.72], ['', 5.1], ['The man', 6.72], ['hits it', 6.92], ['again', 7.3], ['', 8.0]];
const K = [[0, [.32, 1.3, 2.75], [-.24, 1.1, .05], 2, 0], [.9, [.16, 1.24, 2.95], [-.24, 1.12, .05], .5, 0], [2.0, [.0, 1.22, 3.2], [-.2, 1.14, .05], -1, 0], [2.4, [.72, 1.12, 1.5], [.0, 1.0, .1], -2, 0], [3.9, [.6, 1.12, 1.7], [-.05, 1.02, .1], 0, 0], [4.32, [.3, .98, 4.75], [.2, 1.12, 0], -1, 0], [8.2, [.24, 1.0, 4.5], [.2, 1.12, 0], .5, 0]];
const { scene, camera, contact, fly, finish } = await realStage(window.SUN || {});
const barrel = await load('wine_barrel_01'); const bs = STUMP.top / .8373; barrel.scale.set(bs * .92, bs, bs * .92); barrel.position.set(STUMP.x, 0, STUMP.z - .03); barrel.rotation.y = 2.6; scene.add(barrel); contact(STUMP.x, STUMP.z, .62);
const hamM = await load('cross_pein_hammer'), hammer = new THREE.Group(); hamM.scale.setScalar(2.05); hamM.position.y = .06; hamM.rotation.y = Math.PI; hammer.add(hamM); scene.add(hammer);
const tuft = await load('grass_medium_01'), tm = []; tuft.traverse((o) => { if (o.isMesh) { o.material.color.set('#a9c27a'); tm.push(o); }; }); for (let i = 0; i < 46; i++) { const a = i * 2.4, r = i < 16 ? .36 + (i % 3) * .05 : 1 + (i % 9) * .42, m = tm[i % tm.length].clone(); m.position.set(STUMP.x + Math.cos(a) * r, 0, STUMP.z - .03 + Math.sin(a) * r * (i < 16 ? 1 : .9) - (i < 16 ? 0 : .8)); m.rotation.y = i * 1.7; m.scale.setScalar(.34 + (i % 4) * .07); m.castShadow = i < 16; scene.add(m); }
const man = new Actor(scene, GOLFCAST.man), rich = new Actor(scene, GOLFCAST.rich); for (const a of [man, rich]) { a.m.material.toneMapped = false; a.b.material.toneMapped = false; }
const geos = Array.from({ length: 7 }, (_, i) => dentBall(i + 3, R)), gb = new THREE.Mesh(geos[0], ballMat()); gb.castShadow = gb.receiveShadow = true; scene.add(gb);
const flake = new THREE.MeshStandardMaterial({ color: '#f4f2ea', roughness: .5, side: THREE.DoubleSide }), chips = Array.from({ length: 26 }, (_, i) => { const g = new THREE.CircleGeometry(.006 + (i % 4) * .003, 5), m = new THREE.Mesh(g, flake); m.castShadow = true; scene.add(m); return m; });
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), since = (t) => { let s = 9; for (const h of HITS) if (t >= h) s = t - h; return s; };
const lift = (t) => { const nx = HITS.find((h) => h > t) ?? 99, s = since(t); return Math.min(ease((s - .05) / .3), 1 - (1 - clamp((nx - t) / .1)) ** 2); };
window.DUR = DUR;
window.renderAt = (t) => {
  const s = since(t), nHit = HITS.filter((h) => t >= h).length, bet = t > 2 && t < 6.6, k = bet ? 1 : lift(t), armR = mix('staff', 'up', k); fly(K, t, .01 * Math.exp(-s * 14));
  man.set({ expr: t < 2 ? (k > .75 ? 'angry' : 'grin') : t < 4.1 ? 'sly' : t < 6.4 ? 'bored' : 'grin', look: .9, R: armR, L: mix('hold', 'hip', .5 + .3 * k), headTilt: q2(10 * (1 - k) - 2), blink: blink(t, .9), squash: q2(.05 * (1 - k) - .015) }, -.56, 0, .1, camera, -.05 * (1 - k), 0);
  hammer.position.copy(hand(man, 1, armR)); hammer.position.z += .04; hammer.rotation.set(0, 0, lerp(-1.56, .12, k));
  gb.geometry = geos[Math.min(6, nHit)]; const sq = 1 - .1 * Math.exp(-s * 26); gb.position.set(STUMP.x, STUMP.top + R * .95 * sq, STUMP.z); gb.scale.set(1 + (1 - sq) * .5, sq, 1 + (1 - sq) * .5);
  chips.forEach((m, i) => { const a = i * 2.4 + nHit, v = .35 + (i % 5) * .2; m.visible = s < .6; m.position.set(STUMP.x + Math.cos(a) * v * s * 2, STUMP.top + .2 + (1 + (i % 4) * .4) * s - 4.6 * s * s, STUMP.z + .05 + Math.sin(a) * v * s * 1.6); m.rotation.set(t * 17 + i, t * 13 + i, 0); });
  const run = ramp(t, 3.9, 4.36), sh = t > 4.2 && t < 5.05, bA = .5 + .5 * Math.sin(t * 17), on = t > 3.9;
  rich.set({ expr: t < 4.2 ? 'shock' : t < 5.1 ? 'angry' : t < 6.55 ? 'stern' : 'shock', look: -1, L: sh ? mix('point', 'up', bA * .6) : t > 6.85 ? 'up' : 'hip', R: sh ? mix('up', 'wave', bA) : t > 6.85 ? 'wave' : 'hip', talk: sh ? flap(t) : undefined, blink: blink(t, 1.7), headTilt: q2(sh ? -6 + 5 * Math.sin(t * 26) : 0) }, lerp(2.6, 1.0, run), 0, lerp(-1.9, .15, run), camera, 0, 0); rich.m.visible = rich.b.visible = on;
  return finish(WORDS, t);
};
window.ready = true;
