// The snowy rail yard shared by every Rail Fire scene: static set, props and effects.
import * as THREE from 'three';
import * as X from '../textures.js';
import { lerp, toon, C, tm, add, box, cyl, ball, bar, board, bake } from '../lib.js';
/** leftRail: [z0, z1] stretches of the near rail (Scene 1 has a small gap; pass [] to animate the rail yourself) */
export function buildYard(scene, { leftRail = [[6, 1.08], [.84, -80]] } = {}) {
// ---------------------------------------------------------------- static set
const S = new THREE.Group(), r = X.rng(5), snow = C('#f3f7ff'), wood = tm(X.wood(24, 34)), dark = C('#2d3046'), steel = C('#8793ab'), shine = C('#eef4ff'), rust = C('#9a5a3c');
{ const g = new THREE.PlaneGeometry(140, 150, 180, 190); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 55, off = Math.min(1, Math.max(0, Math.abs(x - 1.1) - 1.9) / 2) * (Math.abs(x - 5.2) > 2 ? 1 : 0); p.setXYZ(i, x, off * (.14 * Math.sin(x * 1.3 + z * .7) + .12 * Math.sin(z * 1.9 - x)) - .02, z); } g.computeVertexNormals(); add(S, g, snow); }
function track(cx, left) {
  add(S, box(3.3, .06, 90), tm(X.cobbles(9), 3, 60), cx, .0, -38);
  for (let i = 0; i < 110; i++) { const z = 5 - i * .72; add(S, box(2.5, .13, .3, 1.2), wood, cx + (r() - .5) * .08, .07, z, [0, (r() - .5) * .04, 0]); if (r() > .25) { const m = add(S, ball(.2 + r() * .14, 10), snow, cx + (r() > .5 ? 1 : -1) * (r() * .5), .1, z + .3); m.scale.set(1.7, .4, .8); } }
  for (const s of [-1, 1]) for (const [z0, z1] of left && s < 0 ? left : [[6, -80]]) { const x = cx + s * .72, L = z0 - z1, z = (z0 + z1) / 2; add(S, box(.17, .03, L), steel, x, .15, z); add(S, box(.035, .13, L), rust, x, .21, z); add(S, box(.09, .05, L), steel, x, .285, z); add(S, box(.05, .008, L), shine, x, .313, z); }
}
track(1.1, leftRail); track(5.3);
// boxcars
function car(z, col, name, l = 8.6) {
  const g = new THREE.Group(); g.position.set(5.3, 0, z); S.add(g); const m = C(col); add(g, box(2.5, 2.7, l), m, 0, 2.3, 0); add(g, box(2.7, .16, l + .2), dark, 0, 3.7, 0); const sn = add(g, box(2.6, .22, l), snow, 0, 3.86, 0); sn.scale.x = .95; add(g, box(2.2, .25, l - .4), dark, 0, .9, 0);
  for (let i = 0; i <= 12; i++) add(g, box(.06, 2.6, .09), m, -1.27, 2.3, -l / 2 + .2 + i * (l - .4) / 12); add(g, box(.09, 2.3, 1.9), C('#7a3b2e'), -1.3, 2.2, 0); for (const a of [-1, 1]) bar(g, [-1.37, 1.2, a * .85], [-1.37, 3.2, -a * .85], .035, dark);
  for (const e of [-1, 1]) for (const d of [-.5, .5]) for (const s of [-1, 1]) add(g, cyl(.42, .42, .14, 22), dark, s * .74, .72, e * (l / 2 - 1.5) + d, [0, 0, Math.PI / 2]);
  for (let i = 0; i < 16; i++) add(g, new THREE.ConeGeometry(.045, .25 + r() * .35, 7), C('#c9ecff'), -1.3, 3.5, -l / 2 + .4 + i * (l - .8) / 15, [Math.PI, 0, 0]);
  for (const e of [-1, 1]) board(g, X.sign(700, 300, (c, w, h) => X.fit(c, name, w / 2, h / 2 + 8, w * .84, 190, '#fff6e2'), col, '#fff6e2'), 2.3, 1.0, -1.36, 2.5, e * 2.6, [0, -Math.PI / 2, 0], m);
}
car(-3.4, '#c8463a', 'ICE CO.'); car(-12.8, '#2f8f86', 'HOT SOUP'); car(-22.2, '#e0a33a', 'MITTENS'); car(-31.6, '#3d6bb3', 'MORE ICE');
// signal cabin, left
{ const g = new THREE.Group(); g.position.set(-4.3, 0, -6.8); g.rotation.y = .32; S.add(g); add(g, box(3.4, 2.6, 4, 1.6), tm(X.stucco('#c4573f', 6)), 0, 1.3, 0); add(g, box(3.7, 1.5, 4.3), C('#f3d79a'), 0, 3.3, 0);
  for (let i = 0; i < 3; i++) { add(g, box(.95, 1.05, .06), toon({ color: '#ffd873', emissive: '#ffb743', emissiveIntensity: .55 }), -1.1 + i * 1.1, 3.35, 2.17); add(g, box(.06, 1.05, .1), C('#fff6e2'), -1.1 + i * 1.1, 3.35, 2.19); add(g, box(1.05, .07, .16), C('#fff6e2'), -1.1 + i * 1.1, 2.8, 2.2); }
  for (const s of [-1, 1]) { const p = add(g, box(2.5, .14, 4.9), C('#4a5b86'), s * 1.0, 4.5, 0, [0, 0, -s * .5]); const q2 = add(g, box(2.4, .24, 4.8), snow, s * 1.02, 4.68, 0, [0, 0, -s * .5]); }
  add(g, box(.9, 1.9, .1), C('#2f8f86'), .9, .95, 2.02); add(g, ball(.05), C('#f0b93a'), .6, .95, 2.1); board(g, X.sign(900, 230, (c, w, h) => X.fit(c, 'NORTH YARD', w / 2, h / 2 + 6, w * .84, 150, '#2d3046')), 2.2, .56, -.35, 2.32, 2.2); add(g, box(.5, 1.3, .5), C('#a8553f'), .9, 5.3, -.8);
  for (let i = 0; i < 12; i++) add(g, new THREE.ConeGeometry(.05, .3 + r() * .4, 7), C('#c9ecff'), -1.8 + i * .33, 3.85, 2.45, [Math.PI, 0, 0]); }
// poles and wires, gantry, water tower
for (let i = 0; i < 6; i++) { const z = 1 - i * 7.5, x = -2.7; add(S, cyl(.08, .11, 6.4, 10), wood, x, 3.2, z); for (const y of [5.4, 5.9]) { add(S, box(1.5, .1, .1), wood, x, y, z); add(S, box(1.5, .06, .13), snow, x, y + .07, z); for (const d of [-.6, -.25, .25, .6]) { add(S, cyl(.04, .05, .13, 8), C('#7fd0c4'), x + d, y + .15, z); let pv; for (let k = 0; k <= 8; k++) { const t = k / 8, p = [x + d, y + .2 - Math.sin(t * Math.PI) * .4, z - t * 7.5]; if (pv) bar(S, pv, p, .011, dark); pv = p; } } } }
for (const x of [-1.0, 3.2]) { add(S, box(.22, 5.2, .22), dark, x, 2.6, -8.5); } for (const y of [4.7, 5.2]) add(S, box(4.6, .1, .14), dark, 1.1, y, -8.5); for (let i = 0; i < 9; i++) bar(S, [-1 + i * .47, i % 2 ? 4.7 : 5.2, -8.5], [-.53 + i * .47, i % 2 ? 5.2 : 4.7, -8.5], .03, dark); add(S, box(4.7, .13, .3), snow, 1.1, 5.31, -8.5);
add(S, box(.62, 1.35, .22), dark, 1.1, 4.3, -8.35);
{ const x = -7.6, z = -22; for (const a of [-1, 1]) for (const b of [-1, 1]) bar(S, [x + a * 1.7, 0, z + b * 1.7], [x + a * 1.1, 6, z + b * 1.1], .13, dark); add(S, cyl(2, 2, 3, 24), C('#e0a33a'), x, 7.5, z); for (const y of [6.3, 7.5, 8.7]) add(S, cyl(2.05, 2.05, .12, 24), dark, x, y, z); add(S, new THREE.ConeGeometry(2.3, 1.3, 24), snow, x, 9.7, z); }
for (let i = 0; i < 24; i++) { const h = 7 + r() * 15, x = -44 + i * 3.9, z = -74 - r() * 10; add(S, box(3.1, h, 3), C(['#7f7fb8', '#8f86bd', '#6f78ad'][i % 3]), x, h / 2, z); for (let k = 0; k < 9; k++) if (r() > .4) add(S, box(.5, .7, .1), C('#ffdf8a'), x - .9 + (k % 3) * .9, h - 1.5 - Math.floor(k / 3) * 1.7, z + 1.55); }
for (const [x, z, s] of [[-2.6, -1.8, .8], [-3.3, 1.6, .9], [3.1, -3.6, .6], [3.0, -8, .7], [-2.2, -9.5, .9], [2.95, 2.2, .5]]) { const m = add(S, ball(s), snow, x, 0, z); m.scale.set(1.5, .5, 1.1); }
// snowy hill and pines behind the cabin
for (const [x, z, a, h] of [[-15, -16, 9, 3.4], [-9.5, -13, 4.5, 2.0], [-22, -9, 9, 3]]) { const m = add(S, ball(1, 26), snow, x, -.3, z); m.scale.set(a, h, 5); }
for (const [x, z, k] of [[-8, -10.5, 1.1], [-9.6, -9, 1.35], [-11.4, -11, 1.6], [-13.4, -9.4, 1.25], [-15.5, -11.5, 1.7]]) { add(S, cyl(.14, .18, 1, 8), wood, x, .5, z); for (let i = 0; i < 3; i++) { add(S, new THREE.ConeGeometry((1.15 - i * .27) * k, 1.25 * k, 9), C(i % 2 ? '#2f7f78' : '#276b6e'), x, (1.1 + i * .72) * k, z); add(S, new THREE.ConeGeometry((.62 - i * .15) * k, .62 * k, 9), snow, x, (1.44 + i * .72) * k, z); } }
// spare rails, shovel, lunch box, lantern
for (let i = 0; i < 4; i++) add(S, box(.09, .1, 4.6), i % 2 ? steel : rust, -1.75 + (i % 2) * .16 + (i > 1 ? .08 : 0), .1 + (i > 1 ? .12 : 0), -3.6, [0, .05 * i, 0]);
bar(S, [-1.75, 0, -1.0], [-1.95, 1.25, -1.15], .025, wood); add(S, box(.3, .36, .04), C('#c8463a'), -1.73, .16, -.98, [0, .2, .1]);
add(S, box(.42, .24, .24), C('#3b77c2'), -1.35, .13, -.15, [0, .4, 0]); add(S, new THREE.TorusGeometry(.09, .018, 6, 12, Math.PI), dark, -1.35, .25, -.15, [0, .4, 0]);
scene.add(bake(S));

// ---------------------------------------------------------------- moving things
const D = new THREE.Group(); scene.add(D);
const redLamp = add(D, ball(.17), toon({ color: '#ff4a3a', emissive: '#ff2a1a', emissiveIntensity: .8 }), 1.1, 4.63, -8.22), greenLamp = add(D, ball(.17), toon({ color: '#5fe08a', emissive: '#28c060', emissiveIntensity: .8 }), 1.1, 4.02, -8.22);
// "days without a fire" sign with a card that flips
const post2 = add(D, box(.12, 3.5, .12), wood, -.98, 1.75, -1.4), safety = board(D, X.sign(900, 720, (c, w, h) => { X.fit(c, 'DAYS WITHOUT', w / 2, 130, w * .84, 130, '#2d3046'); X.fit(c, 'A FIRE', w / 2, 265, w * .6, 150, '#d9463a'); }), 1.5, 1.2, -.98, 3.28, -1.32);
const num = (s) => toon({ map: X.tex(X.sign(420, 300, (c, w, h) => X.fit(c, s, w / 2, h / 2 + 12, w * .8, 250, '#fff6e2'), '#2d3046', '#f0b93a')) }), card = add(safety, box(.66, .5, .03), num('365'), 0, -.28, .07), n365 = card.material, n0 = num('0');
// snowman
const sm = new THREE.Group(); sm.position.set(2.42, .04, -1.0); D.add(sm); add(sm, ball(.36), snow, 0, .3, 0); add(sm, ball(.26), snow, 0, .78, 0); const smH = new THREE.Group(); smH.position.y = 1.13; sm.add(smH); add(smH, ball(.2), snow); for (const s of [-1, 1]) add(smH, ball(.028), dark, s * .07, .05, .185); add(smH, new THREE.ConeGeometry(.035, .22, 8), C('#ff8a2a'), 0, -.01, .28, [Math.PI / 2, 0, 0]); add(smH, cyl(.19, .22, .13), C('#ffd23a'), 0, .17, 0); add(smH, cyl(.3, .3, .03), C('#ffd23a'), 0, .11, 0); add(sm, new THREE.TorusGeometry(.2, .05, 8, 18), C('#d9463a'), 0, .97, 0, [Math.PI / 2, 0, 0]); for (const s of [-1, 1]) bar(sm, [s * .2, .82, 0], [s * .55, 1.05, .05], .018, C('#6b4630'));
// can, bucket, coil
const can = new THREE.Group(); D.add(can); const red = C('#e03a2f'); add(can, box(.3, .38, .16), red, 0, -.24, 0); add(can, new THREE.TorusGeometry(.075, .018, 8, 14, Math.PI), dark, 0, -.05, 0); add(can, cyl(.028, .035, .17), C('#f0b93a'), .15, -.03, 0, [0, 0, -.75]); { const f = add(can, new THREE.PlaneGeometry(.27, .16), toon({ map: X.tex(X.sign(540, 320, (c, w, h) => X.fit(c, 'KEROSENE', w / 2, h / 2 + 8, w * .84, 120, '#d9463a'), '#fff6e2', '#2d3046')) }), 0, -.25, .083); f.castShadow = false; }
const bucket = new THREE.Group(); bucket.position.set(-.02, 0, .32); D.add(bucket); add(bucket, new THREE.LatheGeometry([[0, .02], [.17, .02], [.23, .36], [.245, .36], [.245, .385], [.215, .385]].map((p) => new THREE.Vector2(...p)), 24), C('#5fa3d8')); add(bucket, new THREE.TorusGeometry(.235, .014, 6, 24, Math.PI), dark, 0, .37, 0, [-.9, 0, 0]);
const ropeM = tm(X.stripes('#e8c68a', '#a9783f', 60), 1, 1); for (let i = 0; i < 4; i++) add(bucket, new THREE.TorusGeometry(.14 - i * .012, .034, 8, 24), ropeM, (i % 2) * .02, .28 + i * .045, 0, [Math.PI / 2 + .1 * (i % 2 ? 1 : -1), 0, 0]);
const RX = .2, ropeAt = (z) => new THREE.Vector3(RX + .035 * Math.sin(z * 2.3) + .02 * Math.sin(z * 5.1), .165, z);
const ropeGeo = (pts, r2 = .03, n = 40) => { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r2, 8); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * n / 34); return g; };
{ const p = []; for (let z = -16; z <= .3; z += .3) p.push(ropeAt(z)); add(D, ropeGeo(p, .03, 220), ropeM).name = 'baseRope'; }
const layRope = add(D, new THREE.BufferGeometry(), ropeM), handRope = add(D, new THREE.BufferGeometry(), ropeM), stream = add(D, new THREE.BufferGeometry(), toon({ color: '#ffc04a', emissive: '#c06a10', emissiveIntensity: .35 }));
const drops = Array.from({ length: 12 }, () => add(D, ball(.018, 8), stream.material)), swap = (m, g) => { m.geometry.dispose(); m.geometry = g; m.visible = true; };
// match
const match = new THREE.Group(); D.add(match); add(match, box(.022, .2, .022), C('#e8c68a')); const flameMat = ['#f4511e', '#ff9b21', '#ffe45c'].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, fog: false }));
const tongue = new THREE.LatheGeometry([[0, 0], [.1, .03], [.155, .12], [.15, .22], [.105, .36], [.055, .5], [.018, .62], [0, .68]].map((p) => new THREE.Vector2(...p)), 14);
const flame = (p) => { const g = new THREE.Group(); p.add(g); flameMat.forEach((m, i) => { const f = add(g, tongue, m, 0, 0, i * .1); f.scale.setScalar([1, .76, .5][i]); f.castShadow = f.receiveShadow = false; }); return g; };
const mFlame = flame(match); mFlame.position.y = .1; mFlame.scale.setScalar(.26);
// fire line: starts where the match lands and runs away down the track
const Z0 = 2.5, fires = []; for (let i = 0; i < 54; i++) { const z = Z0 - i * .33 + (r() - .5) * .08, g = flame(D); g.position.copy(ropeAt(z)); g.position.x += (r() - .5) * .09; fires.push({ g, z, k: .62 + r() * .55, ph: r() * 6.3, sp: 9 + r() * 5 }); }
const embers = Array.from({ length: 60 }, () => ({ m: add(D, box(.022, .022, .022), flameMat[1 + (r() > .5)]), z: Z0 - r() * 9, x: r() - .5, ph: r(), v: .7 + r() * .7 })); embers.forEach((e) => { e.m.castShadow = false; e.m.userData.skip = true; });
const smokeM = C('#8d86a6'), smokes = Array.from({ length: 26 }, () => ({ m: add(D, ball(.2, 12), smokeM), z: -1 - r() * 12, ph: r(), v: .5 + r() * .3 }));
const chim = Array.from({ length: 7 }, (_, i) => ({ m: add(D, ball(.32, 12), C('#e9e4f4')), ph: i / 7 }));
const glow = [1.6, -.8, -4].map((z) => { const l = new THREE.PointLight('#ff8a30', 0, 6.5, 1.5); l.position.set(RX, .75, z); scene.add(l); return l; });
const bang = (() => { const g = new THREE.Group(); D.add(g); const m = C('#e03a2f'); add(g, new THREE.CylinderGeometry(.085, .045, .34, 12), m, 0, .25, 0); add(g, ball(.055), m, 0, 0, 0); return g; }), bangs = [bang(), bang(), bang()];
const breath = Array.from({ length: 10 }, () => { const m = add(D, ball(.06, 10), snow); m.castShadow = false; return m; });
const flakes = new THREE.InstancedMesh(ball(.017, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 420); flakes.userData.skip = true; flakes.frustumCulled = false; scene.add(flakes); const fl = Array.from({ length: 420 }, () => [r() * 9 - 4, r() * 6, 5.5 - r() * 15, r() * 6.3, .5 + r() * .6]);
const bird = new THREE.Group(); D.add(bird); add(bird, ball(.09), dark).scale.set(1.5, .9, .9); add(bird, ball(.06), dark, .14, .07, 0); add(bird, new THREE.ConeGeometry(.02, .09, 6), C('#f0b93a'), .22, .06, 0, [0, 0, -1.57]); const wings = [-1, 1].map((s) => { const w = new THREE.Group(); bird.add(w); add(w, box(.13, .015, .3), dark, 0, 0, s * .16); w.userData.s = s; return w; });
return { S, r, snow, wood, dark, steel, shine, rust, track, car, D, redLamp, greenLamp, post2, safety, num, card, n365, n0, sm, smH, can, red, bucket, ropeM, RX, ropeAt, ropeGeo, layRope, handRope, stream, drops, swap, match, flameMat, tongue, flame, mFlame, Z0, fires, embers, smokeM, smokes, chim, glow, bang, bangs, breath, flakes, fl, bird, wings };
}
