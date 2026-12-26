// Scene 1: "He set the railroad on fire." All beats are word times measured from the voice track.
import * as THREE from 'three';
import * as X from '../textures.js';
import { makePost } from '../post.js';
import { clamp, lerp, ease, ramp, toon, C, tm, add, box, cyl, ball, bar, board, bake, Actor, hand, flap } from '../lib.js';
await document.fonts.load('40px Lilita');
const q = new URLSearchParams(location.search), W = +(q.get('w') || 540), H = W * 16 / 9;
export const DUR = 9.7;
const B = { pourEnd: 1.85, lay: 2.18, laid: 3.3, match: 3.62, flick: 4.02, land: 4.5, fire: 4.66, boss: 5.0, shout: 5.32, shoutEnd: 6.35, flip: 6.75, warm: 7.95 };
const WORDS = [['A man', .02], ['soaks', .24], ['a rope', .66], ['in', 1.02], ['kerosene', 1.2], ['and lays', 1.9], ['it along', 2.38], ['the track', 2.78], ['Then', 3.5], ['he sets', 3.64], ['the', 3.96], ['railroad', 4.12], ['on fire!', 4.42], ['You\u2019re', 5.32], ['burning', 5.44], ['my', 5.66], ['railroad!', 5.84], ['screams', 6.66], ['his boss', 7.12], ['The man', 7.9], ['just', 8.14], ['warms', 8.38], ['his hands', 8.84], ['', 9.55]];

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true }); renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#e6bfd0', 16, 120); const camera = new THREE.PerspectiveCamera(46, W / H, .08, 500);
{ const c = document.createElement('canvas'); c.width = 16; c.height = 1024; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 1024); [[0, '#2a58b8'], [.3, '#5a8fdc'], [.48, '#f0a9b8'], [.58, '#ffcf8f'], [1, '#ffe6b8']].forEach((s) => l.addColorStop(...s)); g.fillStyle = l; g.fillRect(0, 0, 16, 1024); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.add(new THREE.HemisphereLight('#c4d2ff', '#9d9bdc', 1.65));
const sun = new THREE.DirectionalLight('#ffd09a', 2.3); sun.position.set(-9, 9, 11); sun.target.position.set(0, 0, -2); scene.add(sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2; sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 45 });

// ---------------------------------------------------------------- static set
const S = new THREE.Group(), r = X.rng(5), snow = C('#f3f7ff'), wood = tm(X.wood(24, 34)), dark = C('#2d3046'), steel = C('#8793ab'), shine = C('#eef4ff'), rust = C('#9a5a3c');
{ const g = new THREE.PlaneGeometry(140, 150, 180, 190); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 55, off = Math.min(1, Math.max(0, Math.abs(x - 1.1) - 1.9) / 2) * (Math.abs(x - 5.2) > 2 ? 1 : 0); p.setXYZ(i, x, off * (.14 * Math.sin(x * 1.3 + z * .7) + .12 * Math.sin(z * 1.9 - x)) - .02, z); } g.computeVertexNormals(); add(S, g, snow); }
function track(cx, gap) {
  add(S, box(3.3, .06, 90), tm(X.cobbles(9), 3, 60), cx, .0, -38);
  for (let i = 0; i < 110; i++) { const z = 5 - i * .72; add(S, box(2.5, .13, .3, 1.2), wood, cx + (r() - .5) * .08, .07, z, [0, (r() - .5) * .04, 0]); if (r() > .25) { const m = add(S, ball(.2 + r() * .14, 10), snow, cx + (r() > .5 ? 1 : -1) * (r() * .5), .1, z + .3); m.scale.set(1.7, .4, .8); } }
  for (const s of [-1, 1]) for (const [z0, z1] of gap && s < 0 ? [[6, 1.02], [.9, -80]] : [[6, -80]]) { const x = cx + s * .72, L = z0 - z1, z = (z0 + z1) / 2; add(S, box(.17, .03, L), steel, x, .15, z); add(S, box(.035, .13, L), rust, x, .21, z); add(S, box(.09, .05, L), steel, x, .285, z); add(S, box(.05, .008, L), shine, x, .313, z); }
}
track(1.1, true); track(5.3, false);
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
{ const p = []; for (let z = -16; z <= .3; z += .3) p.push(ropeAt(z)); add(D, ropeGeo(p, .03, 220), ropeM); }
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

// ---------------------------------------------------------------- cast (kit characters, unmodified)
const man = new Actor(scene, { outfit: 'vest', top: '#34508f', hat: 'beanie', hatCol: '#2f8f86', beard: '#8a4a2a' }), boss = new Actor(scene, { outfit: 'suit', top: '#7a3f8c', shirt: '#fff6e2', tie: '#f0b93a', hairStyle: 'bald', hair: '#8d8a99', moustache: '#4a4a55' });
const ex1 = new Actor(scene, { outfit: 'vest', top: '#8a3a3a', hat: 'hardhat', hatCol: '#f5c02e' }), ex2 = new Actor(scene, { outfit: 'hoodie', top: '#d9713c', hat: 'beanie', hatCol: '#d9463a' });

// ---------------------------------------------------------------- camera: one flight. [arrive, position, look, roll, focus distance]
const K = [
  [0, [.62, 1.02, 3.0], [-.24, .98, .1], 2.2], [.55, [.55, 1.08, 3.25], [-.27, 1.0, .1], 1.2], [1.75, [.34, 1.2, 3.55], [-.25, 1.03, .1], -.6],
  [2.55, [.62, 1.5, 6.3], [-.05, 1.05, 1.2], -1.6], [3.35, [.42, 1.42, 6.2], [-.1, 1.08, 2.0], -.4], [3.75, [.18, 1.38, 4.75], [-.2, 1.2, 2.3], 1.2], [4.12, [.14, 1.36, 4.85], [-.16, 1.17, 2.3], 1.5],
  [4.72, [.35, 1.95, 6.3], [.12, .72, 1.6], .2], [5.12, [.62, 2.6, 6.9], [.42, .95, -2.6], -1.8], [5.5, [.72, 1.55, 5.35], [.66, 1.32, 1.5], -2.6], [6.45, [.6, 1.5, 5.15], [.68, 1.36, 1.5], 1.6],
  [6.95, [.05, 1.62, 6.6], [.12, 1.62, 1.2], .8], [7.8, [.16, 1.6, 6.6], [.14, 1.6, 1.2], -.6], [8.35, [.36, 1.42, 6.55], [.2, 1.34, 2.0], -1.4], [9.7, [.16, 1.5, 6.6], [.2, 1.52, 1.8], .8]];
function flight(t) { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), long = b[0] - a[0] > .7, e = long ? lerp(u, ease(u), .55) : ease(u) * .75 + u * .25;
  const v = (j) => a[j].map((x, k) => lerp(x, b[j][k], e)), p = v(1), l = v(2), sh = .055 * Math.exp(-Math.max(0, t - B.fire) * 5) * (t > B.fire) + .02 * (t > B.shout && t < B.shoutEnd);
  p[0] += .008 * Math.sin(t * 3.1) + sh * Math.sin(t * 71); p[1] += .007 * Math.sin(t * 2.3 + 1) + sh * Math.sin(t * 83); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...l); camera.rotateZ(lerp(a[3], b[3], e) * Math.PI / 180); }

const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) });
const M4 = new THREE.Matrix4(), post = makePost(renderer, W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d');

window.DUR = DUR;
window.renderAt = (t, captions = true) => {
  flight(t);
  // --- the man: pours, walks the rope out, strikes and flicks a match, then enjoys the heat
  const walkT = ramp(t, B.pourEnd + .1, B.laid), mz = lerp(0, 2.3, walkT), mx = lerp(-.6, -.42, walkT), walking = t > B.pourEnd + .1 && t < B.laid - .1;
  const w8 = ramp(t, B.warm, B.warm + .4); let ex, L = 'hang', R, tilt = 0, look = .7, walk;
  if (t < B.pourEnd) { ex = t < .45 ? 'smirk' : t < .95 ? 'think' : t < 1.4 ? 'smile' : 'sly'; R = mix('staff', 'point', .32 + .08 * Math.sin(t * 7)); L = mix('hang', 'hip', ramp(t, .1, .5)); tilt = 5 + 2 * Math.sin(t * 4); }
  else if (t < B.laid) { ex = t < 2.6 ? 'smile' : 'grin'; R = mix('point', 'hang', ramp(t, B.pourEnd, 2.15) * .75); L = mix('hip', 'hang', .5 + .4 * Math.sin(t * 9)); tilt = 5 * Math.sin(t * 9); walk = walking ? q2((t * 1.9) % 1) : undefined; look = t < 2.7 ? .8 : 0; }
  else if (t < B.flick) { ex = t < 3.75 ? 'sly' : 'smirk'; R = mix('hang', 'holdUp', ramp(t, B.laid, B.match)); look = t < 3.8 ? .6 : 0; tilt = -4; }
  else if (t < B.shout) { ex = t < B.land ? 'smirk' : t < 5 ? 'grin' : 'beam'; R = mix('holdUp', 'point', ramp(t, B.flick, B.flick + .13)); tilt = lerp(-4, 6, ramp(t, B.flick, 4.3)); }
  else { const br = .5 + .5 * Math.sin(t * 6); ex = t < 5.8 ? 'smile' : t < 6.4 ? 'bored' : t < 7.2 ? 'smugsmile' : t < B.warm ? 'think' : t < 8.4 ? 'smile' : t < 9.0 ? 'beam' : 'smugsmile'; look = t < 5.8 ? 1 : t < 6.6 ? .9 : .5; R = w8 > 0 ? mix('hang', 'point', w8 * (.8 + .2 * br)) : mix('point', 'hang', ramp(t, B.shout, 5.7)); L = w8 > 0 ? mix('hang', 'hold', w8 * (.8 + .2 * (1 - br))) : 'hang'; tilt = w8 * (4 + 3 * Math.sin(t * 5)); }
  const jump = t > B.fire && t < B.fire + .3 ? Math.sin((t - B.fire) / .3 * Math.PI) * .12 : 0;
  man.set({ expr: ex, look, L, R, headTilt: q2(tilt), blink: blink(t, .6), walk, squash: q2(.012 * Math.sin(t * 4.6)) }, mx, jump + (walking ? Math.abs(Math.sin(t * 12)) * .03 : 0), mz, camera, .02 * Math.sin(t * 3) + (walking ? .04 * Math.sin(t * 12) : 0), 0);
  const mh = hand(man, 1, R);
  // can: held, then dropped
  const dt = t - B.pourEnd; can.visible = true; if (dt < 0) { can.position.copy(mh); can.rotation.set(0, 0, -.62 - .1 * Math.sin(t * 7)); can.userData.p = null; } else { const u = clamp(dt / .34), y = lerp(1.1, .43, u * u); can.position.set(lerp(-.2, -.72, u), y + (u >= 1 ? Math.max(0, Math.sin((dt - .34) * 14)) * .07 * Math.exp(-(dt - .34) * 7) : 0), lerp(.05, -.35, u)); can.rotation.set(0, .3 * u, lerp(-.65, 0, u)); }
  if (t < B.pourEnd) { const s = new THREE.Vector3(.23, .035, 0).applyEuler(can.rotation).add(can.position), e = new THREE.Vector3(bucket.position.x, .4, bucket.position.z), m = s.clone().lerp(e, .4); m.x = lerp(s.x, e.x, .85) + .015 * Math.sin(t * 30); m.y = s.y - .06; swap(stream, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(s, m, e), 14, .021 + .004 * Math.sin(t * 40), 8)); } else stream.visible = false;
  drops.forEach((d, i) => { const u = (t * 2.6 + i / 12) % 1; d.visible = t < B.pourEnd + .15; d.position.set(bucket.position.x + Math.cos(i * 2.4) * .26 * u, .42 + .5 * u - .85 * u * u, bucket.position.z + Math.sin(i * 2.4) * .26 * u); });
  bucket.rotation.z = .03 * Math.sin(t * 17) * (t < B.pourEnd);
  // rope being laid
  layRope.visible = handRope.visible = false; const zEnd = lerp(.3, Z0, ramp(t, B.pourEnd + .3, B.laid)); if (zEnd > .42) { const p = []; for (let i = 0; i <= 10; i++) p.push(ropeAt(lerp(.28, zEnd, i / 10))); swap(layRope, ropeGeo(p, .03, 40)); }
  if (t > B.pourEnd + .12 && t < B.laid) { const e = ropeAt(zEnd), m = mh.clone().lerp(e, .5); m.y -= .22 + .05 * Math.sin(t * 11); swap(handRope, ropeGeo([mh, m, e], .03, 20)); }
  // match
  match.visible = t > B.match - .06 && t < B.fire + .02; if (t < B.flick + .08) { match.position.copy(mh); match.position.y += .1; match.rotation.z = -.2; } else { const u = clamp((t - B.flick - .08) / (B.land - B.flick - .08)), a = window.__mh ?? new THREE.Vector3(.12, 1.33, 2.35), e = ropeAt(Z0); match.position.set(lerp(.12, e.x, u), lerp(1.33, .2, u) + Math.sin(u * Math.PI) * .32, lerp(2.36, Z0, u)); match.rotation.z = -.2 - u * 9; }
  mFlame.scale.setScalar(.26 * ramp(t, B.match, B.match + .12) * (1 + .15 * Math.sin(t * 50)));
  // fire line
  const front = (t - B.land) * 21; fires.forEach((f) => { const a = clamp((front - (Z0 - f.z)) / 3.2), on = a > 0 && t > B.land; f.g.visible = on; if (!on) return; const pop = a < 1 ? 1 + .55 * Math.sin(a * Math.PI) : 1, y = f.k * pop * ease(Math.min(1, a * 1.6)) * (1 + .2 * Math.sin(t * f.sp + f.ph) + .1 * Math.sin(t * f.sp * 2.1)); f.g.scale.set(f.k * .95 * Math.min(1, a * 2), Math.max(.02, y), f.k * .95); f.g.rotation.z = .16 * Math.sin(t * f.sp * .7 + f.ph); });
  const lit = ramp(t, B.land, B.land + .35); glow.forEach((l, i) => { l.intensity = 4.2 * lit * (1 + .15 * Math.sin(t * 23 + i * 2)); });
  embers.forEach((e) => { const u = (t * e.v + e.ph) % 1; e.m.visible = front > Z0 - e.z + 1.5 && t > B.land; e.m.position.set(RX + e.x * .4 + .12 * Math.sin(t * 4 + e.ph * 9), .4 + u * 2.0, e.z); e.m.rotation.set(t * 5 + e.ph, t * 3, 0); e.m.scale.setScalar(1.5 * (1 - u) + .2); });
  smokes.forEach((s) => { const u = (t * s.v + s.ph) % 1; s.m.visible = front > Z0 - s.z + 3 && t > B.land; s.m.position.set(RX - .1 - u * .7, .75 + u * 2.6, s.z); s.m.scale.setScalar((.35 + u * 1.1) * Math.min(1, (1 - u) * 3)); });
  chim.forEach((c) => { const u = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - u * 1.4, 6 + u * 3, -7.8); c.m.scale.setScalar((.4 + u) * Math.min(1, (1 - u) * 3)); });
  // --- the boss storms in
  const run = ramp(t, B.boss - .12, B.shout + .12), bx = lerp(2.7, 1.02, run), bz = lerp(-4.2, 1.5, run), sh = t > B.shout - .05 && t < B.shoutEnd, st = t > B.shout ? Math.abs(Math.sin((t - B.shout) * 9.5)) : 0, storm = t < 7.8 ? 1 : .4;
  const bA = .5 + .5 * Math.sin(t * 15), bE = t < B.shout ? 'shock' : t < B.shoutEnd ? 'angry' : t < 6.9 ? 'stern' : t < 7.5 ? 'angry' : t < 8.2 ? 'shock' : t < 8.9 ? 'stern' : 'think';
  boss.set({ expr: bE, look: t < 5.2 ? -.4 : t < 7.6 ? -1 : t < 8.3 ? -.5 : -1, L: t < B.shoutEnd ? mix('point', 'up', sh ? bA : .8) : t < B.warm ? mix('point', 'up', .3 + .3 * bA) : mix('point', 'hip', ramp(t, B.warm, 8.3)), R: t < B.shoutEnd + .3 ? mix('wave', 'up', 1 - bA) : mix('up', 'hip', ramp(t, 6.65, 7)), headTilt: q2(-5 + (sh ? 5 * Math.sin(t * 26) : 2 * Math.sin(t * 4))), talk: sh ? flap(t) : undefined, blink: blink(t, 1.7), walk: run > 0 && run < 1 ? q2((t * 3.4) % 1) : undefined, squash: q2((t > B.shout ? .035 * (st - .5) * storm : 0)) }, bx, .14 + st * .09 * storm * (t < 7.8), bz, camera, -.05 * (sh ? 1 + bA : .3), .14); boss.m.visible = boss.b.visible = t > B.boss - .12;
  bangs.forEach((g, i) => { const u = clamp((t - B.shout - i * .06) / .16), o = 1 - ramp(t, 6.4, 6.65), s = ease(u) * (1 + .35 * Math.sin(Math.min(1, u) * Math.PI)) * o; g.visible = s > .02; const h = boss.at(-60 + i * 74, -790 - (i === 1 ? 22 : 0)); g.position.copy(h); g.position.y += .02 * Math.sin(t * 20 + i); g.rotation.z = .3 - i * .3; g.scale.setScalar(Math.max(.01, s * .62)); });
  // --- witnesses
  const pan = t > B.fire; ex1.set({ expr: !pan ? (t < 1 ? 'smile' : 'bored') : t < 7 ? 'shock' : 'nervous', look: .5, L: pan ? mix('up', 'wave', .5 + .5 * Math.sin(t * 13)) : 'hang', R: pan ? mix('wave', 'up', .5 + .5 * Math.sin(t * 13)) : 'holdUp', propR: pan ? null : 'coffee', blink: blink(t) }, -1.32, pan ? Math.abs(Math.sin(t * 9)) * .1 : 0, -4.6, camera, 0, 0);
  ex2.set({ expr: !pan ? 'laugh' : 'shock', look: .6, L: 'hip', R: pan ? 'chin' : mix('hang', 'thumb', .5 + .5 * Math.sin(t * 5)), blink: blink(t, 1) }, -.66, .0, -5.6, camera, .03 * Math.sin(t * 6), 0);
  // --- living background
  const f2 = clamp((t - B.flip) / .32); card.rotation.x = f2 * Math.PI * 2; card.material = f2 > .5 ? n0 : n365; safety.rotation.z = .05 * Math.sin(t * 16) * Math.exp(-Math.max(0, t - B.flip) * 3) * (t > B.flip);
  redLamp.scale.setScalar(t > B.fire && Math.sin(t * 16) > 0 ? 1.35 : .9); greenLamp.scale.setScalar(t < B.fire ? 1.15 : .7);
  const melt = ramp(t, B.fire + .5, DUR + .8); sm.scale.set(1 + melt * .25, 1 - melt * .42, 1 + melt * .25); smH.rotation.z = -melt * .5; smH.position.x = melt * .1;
  breath.forEach((b, i) => { const a = i < 5 ? man : boss, u = (t * .9 + (i % 5) * .09 + (i < 5 ? 0 : .4)) % 1; b.visible = u < .55 && a.m.visible && t < 8.2; const p = a.at((i < 5 ? 70 : -70) + (i < 5 ? 1 : -1) * u * 190, -486 - u * 25, .1); b.position.copy(p); b.scale.setScalar(Math.max(.01, Math.sin(u / .55 * Math.PI)) * (.6 + (i % 3) * .3)); });
  fl.forEach((f, i) => { const y = ((f[1] - t * f[4]) % 6 + 6) % 6; M4.makeTranslation(f[0] + .2 * Math.sin(t * 1.2 + f[3]), f[2] > camera.position.z - 1.7 ? -9 : y, f[2]); flakes.setMatrixAt(i, M4); }); flakes.instanceMatrix.needsUpdate = true;
  bird.position.set(-3 + t * .75, 4.6 + .25 * Math.sin(t * 2), -5); wings.forEach((w) => { w.rotation.x = w.userData.s * .8 * Math.sin(t * 17); });
  const fz = t < 4.45 ? mz : t < 5.15 ? .5 : t < 7.9 ? 1.6 : 2.1; post(scene, camera, camera.position.z - fz);
  og.drawImage(renderer.domElement, 0, 0);
  if (captions) { let i = WORDS.length - 1; while (i > 0 && t < WORDS[i][1]) i--; const [s, t0] = WORDS[i]; if (s) { const k = W / 1080, z = lerp(.86, 1, ease((t - t0) / .09)); og.save(); og.translate(W / 2, 1335 * k); og.scale(k * z, k * z); og.font = '96px Lilita'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round'; og.lineWidth = 24; og.strokeStyle = '#150e16'; og.strokeText(s, 0, 0); og.fillStyle = '#fff'; og.fillText(s, 0, 0); og.restore(); } }
  return out.toDataURL('image/jpeg', .95);
};
window.ready = true;
