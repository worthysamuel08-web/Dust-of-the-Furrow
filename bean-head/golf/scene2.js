// Scene 2: the split pro shop. Left, the mirror ball on velvet; right, the clearance bin. Beats are word times from temp-voice2.mp3.
import * as THREE from 'three';
import * as X from '../textures.js';
import { rick } from '../vendor/rick.js';
import { clamp, lerp, ease, ramp, toon, C, tm, add, box, cyl, ball, bar, board, bake, Actor, hand } from '../lib.js';
import { makeStage } from '../rail-fire/stage.js';
import { dentGeo, makeHammer, GOLFCAST } from './course.js';
export const DUR = 8.1;
const HITS = [6.98, 7.26, 7.5, 7.72, 7.92], B = { tag: 1.1, fly: 2.3, slip: 2.75, open: 3.62, up: 4.22, dent: 5.3, drop: 6.42 };
const WORDS = [['The rich', .02], ['man\u2019s', .2], ['ball', .5], ['cost', .72], ['a thousand', 1.02], ['dollars', 1.4], ['It\u2019s', 2.2], ['smooth', 2.36], ['as a', 2.62], ['mirror', 2.98], ['The other', 3.62], ['is from', 3.88], ['the', 4.18], ['clearance', 4.3], ['bin', 4.62], ['It came', 5.24], ['with', 5.48], ['one dent', 5.7], ['He wants', 6.45], ['three', 6.76], ['hundred', 6.96], ['', 7.75]];
const K = [
  [0, [-.3, 1.3, 1.42], [-.42, 1.2, .3], 3, 1.0], [.45, [-.36, 1.32, 1.62], [-.45, 1.21, .3], 1, 1.2], [1.1, [-.52, 1.36, 3.5], [-.68, 1.1, 0], -1.4, 3.2], [2.05, [-.6, 1.32, 3.35], [-.68, 1.12, 0], .4, 3.05],
  [2.45, [-.32, 1.4, 1.75], [-.47, 1.27, .2], -2.6, 1.4], [3.35, [-.44, 1.36, 1.6], [-.46, 1.26, .2], 1.2, 1.25], [3.85, [-.02, 1.56, 5.75], [0, 1.3, 0], -.6, 5.5], [4.2, [.06, 1.54, 5.6], [.02, 1.3, 0], 0, 5.4],
  [4.65, [.6, 1.5, 3.7], [.68, 1.3, 0], 1.8, 3.7], [5.15, [.66, 1.5, 3.55], [.7, 1.32, 0], .4, 3.6], [5.6, [.98, 1.46, 1.75], [.84, 1.36, -.2], 2.6, 1.85], [6.35, [.86, 1.48, 1.68], [.82, 1.4, -.2], -.8, 1.8],
  [6.85, [.04, 1.58, 5.85], [0, 1.32, 0], 1, 5.6], [8.1, [-.05, 1.52, 5.45], [0, 1.3, 0], -.6, 5.3]];
const { scene, camera, sun, setNight, fly, finish } = await makeStage(); setNight(0); sun.position.set(-.6, 8, 14);
const S = new THREE.Group(), gold = toon({ color: '#ffc62e', emissive: '#a86a10', emissiveIntensity: .4 }), white = C('#fff6e2'), dark = C('#2d3046'), velvet = C('#b8243e'), plank = tm(X.wood(26, 44)), old = tm(X.wood(30, 34)), steel = C('#8793ab');
const sign = (p, w, h, x, y, z, txt, cols, rot, bg, edge, frame) => board(p, X.sign(720, Math.round(720 * h / w), (c, W, H) => txt.forEach((s, i) => X.fit(c, s, W / 2, H * (i + .58) / (txt.length + .16), W * .82, H / (txt.length + .16) * .74, cols[i % cols.length])), bg, edge), w, h, x, y, z, rot, frame);
// ---------------------------------------------------------------- left: far too fancy
add(S, box(3.2, .1, 5, 2), tm(X.slabs(4), 1, 1), -1.65, -.05, .3); add(S, box(1.3, .02, 3.6), velvet, -.75, .012, .6); for (const x of [-1.38, -.12]) add(S, box(.05, .024, 3.6), gold, x, .013, .6);
add(S, box(3.2, 4.4, .1), tm(X.stripes('#7a4aa8', '#8d5cba', 14), 1, 1), -1.65, 2.2, -1.7); add(S, box(3.2, .12, .16), gold, -1.65, .95, -1.62); add(S, box(3.2, .9, .12), C('#e8cfa8'), -1.65, .48, -1.65);
for (let i = 0; i < 7; i++) add(S, cyl(.13, .17, 3.1, 10), i % 2 ? velvet : C('#d6304c'), i < 4 ? -2.35 + i * .2 : -.62 + (i - 4) * .2, 2.6, -1.45); add(S, cyl(.035, .035, 3.2, 10), gold, -1.65, 4.1, -1.42, [0, 0, Math.PI / 2]);
{ const c = document.createElement('canvas'); c.width = 460; c.height = 560; const g = c.getContext('2d'); g.fillStyle = '#8fd0d8'; g.fillRect(0, 0, 460, 560); g.save(); g.translate(230, 1010); g.scale(1.42, 1.42); rick(g, GOLFCAST.rich, { expr: 'smugsmile', R: 'hip', L: 'hip' }); g.restore(); board(S, c, .86, 1.05, -1.12, 3.02, -1.55, null, gold); }
sign(S, .5, .29, -.73, .36, 1.18, ['DO NOT', 'BREATHE'], ['#2d3046', '#d9463a'], [-.08, 0, 0], '#fff6e2', '#f0b93a', gold);
for (const x of [-1.32, -.14]) { add(S, cyl(.022, .022, .78, 10), gold, x, .4, 1.05); add(S, ball(.05), gold, x, .82, 1.05); add(S, cyl(.11, .13, .04, 16), gold, x, .03, 1.05); } { const q = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.32, .74, 1.05), new THREE.Vector3(-.73, .38, 1.12), new THREE.Vector3(-.14, .74, 1.05)); add(S, new THREE.TubeGeometry(q, 20, .032, 8), velvet); }
// ---------------------------------------------------------------- right: everything must go
add(S, box(3.2, .1, 5, 1.6), old, 1.65, -.05, .3); add(S, box(3.2, 4.4, .1), tm(X.stucco('#5fb0a8', 8), 2, 2), 1.65, 2.2, -1.7);
for (const [y, r] of [[1.45, .05], [2.12, -.04]]) { add(S, box(1.5, .06, .34), old, .92, y, -1.45, [0, 0, r]); for (const x of [.35, 1.5]) add(S, box(.05, .2, .26), old, x, y - .1, -1.48); }
[['#f08a4a', .4, .3], ['#8fd0f5', .72, .22], ['#f0c93a', 1.05, .34], ['#e8604e', 1.36, .24]].forEach(([c, x, h], i) => { add(S, box(.24, h, .2), C(c), x, 1.48 + h / 2 + (x - .92) * .05, -1.42, [0, .2 - i * .15, 0]); add(S, i % 2 ? ball(.12) : cyl(.09, .11, .26, 12), C(['#f7a8b8', '#a874b8', '#fff6e2', '#79b088'][i]), x, 2.27 - (x - .92) * .04, -1.42); });
sign(S, 1.15, .5, .72, 3.02, -1.6, ['EVERYTHING', 'MUST GO (PLEASE)'], ['#d9463a', '#2d3046'], [0, 0, -.06]);
{ const b = new THREE.Group(); b.position.set(.68, 0, .1); S.add(b); for (const z of [-.33, .33]) for (let i = 0; i < 4; i++) add(b, box(1.14, .17, .04), plank, 0, .1 + i * .19, z, [0, 0, (i % 2 ? .012 : -.012)]); for (const x of [-.56, .56]) add(b, box(.05, .78, .7), plank, x, .4, 0); add(b, box(1.1, .1, .62), C('#7a4f3a'), 0, .5, 0);
  sign(b, 1.0, .42, .02, .4, .37, ['CLEARANCE', '3 FOR FREE'], ['#d9463a', '#2d3046'], [0, 0, -.03]); add(b, box(.36, .05, .5), old, -.4, .8, .1);
  let sd = 5; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647, cs = ['#f08a4a', '#8fd0f5', '#e8604e', '#f0c93a', '#a874b8', '#fff6e2']; for (let i = 0; i < 26; i++) { const x = -.12 + r() * .62, z = -.24 + r() * .5; add(b, i % 3 ? ball(.07 + r() * .04, 10) : box(.16, .1, .12), C(cs[i % 6]), x, .62 + r() * .14, z, [r(), r(), r()]); }
  bar(b, [.44, .5, .1], [.5, .82, .12], .016, steel); bar(b, [.5, .82, .12], [.66, 1.0, .12], .016, steel); add(b, box(.15, .09, .05), dark, .7, 1.03, .12, [0, 0, .5]); }
// the wall between them is the split line
add(S, box(.07, 4.4, 4.0), white, 0, 2.2, .32); add(S, box(.1, 4.4, .06), gold, 0, 2.2, 2.32); add(S, box(6.6, .22, .3), white, 0, 4.4, 2.2);
scene.add(bake(S));
// ---------------------------------------------------------------- moving things
const ped = new THREE.Group(); scene.add(ped); ped.position.set(-.42, 0, .28); add(ped, cyl(.2, .24, .9, 28), white, 0, .45, 0); add(ped, cyl(.27, .27, .06, 28), gold, 0, .92, 0); add(ped, cyl(.28, .31, .1, 28), gold, 0, .05, 0); { const c = add(ped, ball(.25, 28), velvet, 0, 1.0, 0); c.scale.y = .36; for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; add(ped, ball(.028), gold, Math.cos(a) * .25, .99, Math.sin(a) * .25); } }
const env = (expr) => { const c = document.createElement('canvas'); c.width = 1536; c.height = 768; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 768); [[0, '#fff3d8'], [.3, '#cfe6ff'], [.5, '#8fb4e8'], [.53, '#a8486a'], [.75, '#5a2f78'], [1, '#3a2560']].forEach((s) => l.addColorStop(...s)); g.fillStyle = l; g.fillRect(0, 0, 1536, 768); g.fillStyle = '#ffffff'; for (const x of [780, 1380]) { g.fillRect(x, 120, 130, 230); g.fillStyle = '#ffe9b0'; g.fillRect(x + 60, 120, 9, 230); g.fillStyle = '#fff'; } g.save(); g.translate(1152, 1090); g.scale(1.3, 1.3); rick(g, GOLFCAST.rich, { expr, L: 'hip', R: 'hip' }); g.restore(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return t; };
const envs = ['smugsmile', 'wink', 'shock'].map((e) => new THREE.MeshBasicMaterial({ envMap: env(e) })), mb = add(scene, ball(.165, 56), envs[0]); const glint = add(scene, new THREE.OctahedronGeometry(.05), new THREE.MeshBasicMaterial({ color: '#ffffff' })); glint.castShadow = false;
const tag = new THREE.Group(); scene.add(tag); sign(tag, .4, .2, 0, -.12, 0, ['$1,000'], ['#6b3fa0'], null, '#fff6e2', '#f0b93a', gold).scale.z = .4; bar(tag, [0, -.03, 0], [0, .06, 0], .006, dark);
const bug = new THREE.Group(); scene.add(bug); add(bug, ball(.024), dark); add(bug, ball(.018), dark, .028, .008, 0); for (const z of [-1, 1]) { add(bug, ball(.008, 8), white, .042, .015, z * .009); add(bug, ball(.022, 10), C('#cdeeff'), -.01, .024, z * .02).scale.set(1, .25, .7); } const wings = [bug.children[3], bug.children[5]]; bug.scale.setScalar(1.25);
const shut = new THREE.Group(); scene.add(shut); for (let i = 0; i < 16; i++) add(shut, box(2.7, .27, .06), i % 2 ? steel : C('#a9b4c8'), 1.42, .14 + i * .27, 2.2 + (i % 2) * .02); sign(shut, 1.0, .5, .68, 1.55, 2.27, ['THE', 'CHEAP SIDE'], ['#2d3046', '#d9463a'], [0, 0, .05]);
const geos = Array.from({ length: 7 }, (_, i) => dentGeo(i, .13)), db = add(scene, geos[1], toon({ color: '#ffffff', vertexColors: true })), hammer = makeHammer(scene); hammer.scale.set(-1, 1, 1);
const tally = [1, 2, 3, 4, 5, 6].map((n) => { const g = sign(scene, 1.2, .72, .74, 3.0, -1.3, ['DENTS', `${n} / 300`], ['#fff6e2', '#ffd23a'], null, '#2f5a4a', '#8a5a34'); return g; });
const rays = Array.from({ length: 9 }, () => { const m = add(scene, new THREE.ConeGeometry(.028, .17, 4), new THREE.MeshBasicMaterial({ color: '#ffd23a' })); m.castShadow = false; return m; }), chips = Array.from({ length: 12 }, (_, i) => { const m = add(scene, i % 2 ? new THREE.TetrahedronGeometry(.03) : ball(.02, 8), i % 3 ? C('#fff') : gold); m.castShadow = false; return m; });
const junk = Array.from({ length: 9 }, (_, i) => add(scene, i % 2 ? ball(.07, 10) : box(.14, .09, .1), C(['#f08a4a', '#8fd0f5', '#f0c93a', '#e8604e'][i % 4])));
const rich = new Actor(scene, GOLFCAST.rich), man = new Actor(scene, GOLFCAST.man), clerk = new Actor(scene, { outfit: 'overalls', top: '#f0c93a', pants: '#5d86b8', hairStyle: 'curly', hair: '#8a4a2a', glasses: 'round' });
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) });
const since = (t) => { let s = 9; for (const h of HITS) if (t >= h) s = t - h; return s; }, lift = (t) => { const nx = HITS.find((h) => h > t) ?? 99, s = since(t); return Math.min(ease((s - .03) / .13), 1 - (1 - clamp((nx - t) / .08)) ** 2); };
const PL = new THREE.Vector3(.28, .955, .2);
window.DUR = DUR;
window.renderAt = (t) => {
  const s = since(t), n = HITS.filter((h) => t >= h).length, focus = fly(K, t, .01 * Math.exp(-s * 14) + .006 * Math.exp(-Math.max(0, t - B.open) * 6) * (t > B.open)), shake = t > 6.9 ? Math.exp(-s * 7) : 0;
  // left: admiring himself
  const rub = Math.sin(t * 13), scared = t > 6.9;
  rich.set({ expr: t < .9 ? 'smugsmile' : t < 2.1 ? 'smirk' : t < 3.4 ? 'smugsmile' : t < 4.3 ? 'smirk' : t < 6.8 ? 'bored' : 'shock', look: scared ? 1 : t > 3.7 && t < 6 ? .9 : .7, L: scared ? mix('up', 'wave', .5 + .5 * Math.sin(t * 17)) : t > B.tag && t < 2.1 ? mix('hip', 'wave', ramp(t, B.tag, 1.3)) : 'hip', R: scared ? mix('point', 'holdUp', .5 + .5 * Math.sin(t * 19)) : mix('holdUp', 'point', .42 + .1 * rub * (t < 2.2)), headTilt: q2(scared ? 5 * Math.sin(t * 23) : 5 + 3 * Math.sin(t * 2.6)), blink: blink(t, .5), squash: q2(.012 * Math.sin(t * 4.6)) }, -1.0, shake * .1, -.12, camera, .015 * Math.sin(t * 2.4), 0);
  ped.rotation.z = shake * .05 * Math.sin(t * 40); const hop = scared ? Math.max(0, Math.sin(clamp(s / .22) * Math.PI)) * .07 : 0; mb.position.set(-.42 + ped.rotation.z * -1, 1.225 + hop, .28); mb.material = scared ? envs[2] : t > 2.95 && t < 3.5 ? envs[1] : envs[0]; mb.material.envMapRotation.y = .16 * Math.sin(t * 1.7);
  { const g = Math.max(ramp(t, .05, .2) * (1 - ramp(t, .3, .55)), ramp(t, 2.98, 3.1) * (1 - ramp(t, 3.25, 3.5))); glint.visible = g > .02; glint.position.set(-.33, 1.34, .4); glint.scale.set(.25 * g, 1.9 * g, .25 * g); glint.rotation.z = t * 2; }
  { const u = clamp((t - B.tag + .1) / .3); tag.visible = u > 0; tag.position.set(-.42, .94 + (1 - ease(u)) * .9, .6); tag.rotation.z = .5 * Math.exp(-Math.max(0, t - B.tag) * 3) * Math.sin(t * 12); }
  // a fly tries to land on it
  { const u = clamp((t - B.fly) / .35), v = clamp((t - B.slip) / .42), w = Math.max(0, t - B.slip - .42); bug.visible = t > B.fly && t < 3.7; const a = Math.PI / 2 - v * v * 1.75; bug.position.set(-.42 + Math.cos(a) * .19 + (1 - ease(u)) * .5 + w * .35, 1.225 + Math.sin(a) * .19 + (1 - ease(u)) * .35 - w * w * 6, .34 + v * .05); bug.rotation.z = -v * 2.2 - w * 9; bug.rotation.y = 0; wings.forEach((m, i) => { m.rotation.x = (u < 1 || v > 0 ? 1.1 : .1) * Math.sin(t * 95) * (i ? 1 : -1); }); }
  // the shutter goes up on the cheap side
  shut.position.y = 4.6 * ramp(t, B.open, B.open + .42); shut.visible = t < B.open + .5;
  // right: up out of the bin with a prize
  const up = clamp((t - B.up) / .3), over = up >= 1 ? .09 * Math.sin(Math.min(1, (t - B.up - .3) / .25) * Math.PI) : 0, my = lerp(-1.75, 0, 1 - (1 - up) ** 2) + over, ham = t > 6.6, k = n || t > 6.85 ? lift(t) : 1, dr = clamp((t - B.drop) / .24);
  const L = ham ? (t < 6.85 ? mix('hang', 'up', ramp(t, 6.6, 6.83)) : mix('staff', 'up', k)) : t > 6.3 ? mix('holdUp', 'hang', ramp(t, B.drop, 6.6)) : mix('up', 'holdUp', ramp(t, 4.95, 5.25));
  man.set({ expr: t < 5.2 ? 'beam' : t < 5.7 ? 'smile' : t < 6.2 ? 'wink' : t < 6.6 ? 'sly' : k > .7 ? 'grin' : 'beam', look: t > 5.1 && t < 6.6 ? -.9 : t > 6.6 ? -.8 : 0, L, R: t > 5.2 && t < 6.3 ? mix('hang', 'thumb', ramp(t, 5.55, 5.75)) : 'hip', headTilt: q2(ham ? -9 * (1 - k) : 4 * Math.sin(t * 3)), blink: blink(t, .2), squash: q2(ham ? .05 * (1 - k) : .012 * Math.sin(t * 5)) }, 1.0, my, -.42, camera, ham ? .05 * (1 - k) : .02 * Math.sin(t * 3), 0); man.m.visible = man.b.visible = up > 0;
  const h = hand(man, -1, L); if (dr <= 0) { db.position.set(h.x, h.y + .13, h.z + .06); db.rotation.set(0, .25 * Math.sin(t * 2.2), 0); db.visible = up > 0; db.userData.h = 1; } else { const a = [.71, 1.37, -.36], q = 1 - .22 * Math.exp(-s * 26) * (n > 0); db.position.set(lerp(a[0], PL.x, dr), lerp(a[1], PL.y, dr) + Math.sin(dr * Math.PI) * .28 + (n ? Math.max(0, Math.sin(clamp(s / .2) * Math.PI)) * .05 : 0), lerp(a[2], PL.z, dr)); db.rotation.set(0, 0, dr < 1 ? dr * -6.28 : (n % 2 ? .25 : -.25) * Math.exp(-s * 9)); db.scale.set(1 + (1 - q) * .6, q, 1 + (1 - q) * .6); } if (dr <= 0) db.scale.setScalar(1);
  db.geometry = geos[Math.min(6, 1 + n)];
  hammer.visible = ham; hammer.position.copy(h); hammer.position.z = lerp(h.z + .05, PL.z, 1 - k); hammer.rotation.set(0, 0, lerp(1.62, -.12, k));
  rays.forEach((m, i) => { const a = -.15 + i / 8 * (Math.PI + .3), u = clamp(s / .15), d = .16 + .2 * u; m.visible = s < .15; m.position.set(PL.x + Math.cos(a) * d, PL.y + .03 + Math.sin(a) * d, PL.z + .1); m.rotation.z = a - Math.PI / 2; m.scale.set(1.2 - u * .7, 1.1 - u * .5, 1); });
  chips.forEach((m, i) => { const u = s / .4, a = i * 2.4 + n; m.visible = u < 1; m.position.set(PL.x + Math.cos(a) * s * (1 + i % 3 * .4), PL.y + .1 + (1.4 + (i % 3) * .5) * s - 4.6 * s * s, PL.z + .15 + Math.abs(Math.sin(a)) * s); m.rotation.set(t * 11 + i, t * 9, 0); m.scale.setScalar(Math.max(.01, 1.2 - u)); });
  junk.forEach((m, i) => { const w = t - B.up - .06 - (i % 3) * .03, a = i * 2.1; m.visible = w > 0 && w < 1.1; m.position.set(.8 + Math.cos(a) * w * (.35 + (i % 4) * .12), .75 + (3 + (i % 3) * .5) * w - 5.2 * w * w, .1 + Math.sin(a) * w * .4); m.rotation.set(t * 7 + i, t * 5, i); });
  tally.forEach((g, i) => { g.visible = t > 6.3 && i === Math.min(5, n); g.position.y = 3.0 + (1 - ease((t - 6.4) / .3)) * 1.9; const f = clamp(s / .1); g.rotation.x = n ? (1 - f) * -1.1 : 0; });
  clerk.set({ expr: t < 4.3 ? 'sleepy' : t < 5 ? 'shock' : t < 6.9 ? 'bored' : 'nervous', look: .6, L: 'hang', R: 'hold', propR: 'coffee', blink: blink(t, 1) }, .4, shake * .05, -1.02, camera, 0, 0);
  return finish(focus, WORDS, t);
};
window.ready = true;
