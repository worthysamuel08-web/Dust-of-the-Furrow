// Scene 4: gapless track fights itself, noodles in summer, snaps in winter; then the fire closes the gap and he bolts it.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, lerp, ease, ramp, toon, C, add, box, cyl, ball, bar, board, Actor, hand } from '../lib.js';
import { makeStage, CAST, burn } from './stage.js';
import { buildYard } from './yard.js';
import { buildFarm, rideCar, farmLife } from './farm.js';
import { makeTrain } from './train.js';
import { makeArrow, makeSplitRail, makeSteam, makeBendRail, makeSun, pop } from './props.js';
export const DUR = 11.6;
const T0 = 11.9, B = { zip: .3, fight: 1.42, summer: 2.8, noodle: 3.55, winter: 4.6, snap: 5.12, wipe: 5.74, grow: 6.1, s1: 7.24, s2: 7.96, s3: 8.62, bolt: 9.28, st: [10.26, 10.6, 10.95] };
const WORDS = [['New', 0], ['tracks', .1], ['have', .32], ['no gaps', .6], ['so the', 1.36], ['steel', 1.58], ['fights', 1.78], ['itself', 2.06], ['In summer', 2.77], ['it can', 3.4], ['bend', 3.6], ['like a', 3.82], ['noodle', 4.1], ['In winter', 4.59], ['snap!', 5.08], ['But', 5.72], ['fire', 5.88], ['makes it', 6.12], ['grow', 6.54], ['The gap', 7.03], ['shrinks', 7.24], ['and', 7.6], ['shrinks', 7.94], ['and', 8.34], ['shuts!', 8.6], ['He bolts', 9.24], ['it tight', 9.52], ['and', 9.94], ['stomps', 10.2], ['out', 10.52], ['the', 10.76], ['flames', 10.9], ['', 11.5]];
const cx0 = 1 - 4.2 * (T0 - 10), XS = -7, RAILZ = .72;
const K1 = [[0, [cx0 - .5, 1.65, 6.1], [cx0, 1.62, 0], -1, 6.1], [.42, [-7.5, 1.35, 4.9], [-7.0, .66, .5], 1.6, 4.3], [1.28, [-6.75, 1.02, 4.35], [-7.0, .58, .6], -.6, 3.7], [1.6, [-6.9, 1.0, 4.3], [-7.0, .92, .6], -1.8, 3.6], [2.7, [-7.15, .94, 3.95], [-7.0, .94, .6], 1.2, 3.3],
  [3.05, [-4.7, 2.1, 5.0], [-7.4, 1.06, .0], -1.6, 5.4], [4.5, [-4.3, 1.75, 4.6], [-7.3, 1.0, .0], .8, 5.0], [4.85, [-6.1, 1.2, 4.3], [-7.0, .74, .5], 1.8, 3.8], [5.1, [-6.2, 1.12, 4.0], [-7.0, .7, .5], 1, 3.5], [B.wipe, [-6.3, 1.1, 3.75], [-7.0, .7, .5], -1.4, 3.3]];
const K2 = [[B.wipe, [2.05, 1.4, 3.4], [.3, .7, .85], -1.4, 3.2], [6.95, [1.72, 1.1, 2.85], [.32, .56, .88], .8, 2.6], [7.3, [1.42, .82, 2.4], [.38, .32, .94], -1.6, 1.85], [8.5, [1.16, .66, 2.08], [.38, .27, .96], 1.2, 1.4], [8.9, [1.2, .7, 2.2], [.38, .3, .96], .4, 1.5], [9.25, [1.4, 1.2, 3.7], [.12, .86, .8], -1.4, 3.2], [9.95, [1.26, 1.12, 3.5], [.12, .84, .8], .6, 3.0], [10.24, [.85, 1.5, 6.3], [.42, 1.18, 1.2], -1.2, 4.8], [DUR, [.95, 1.42, 6.2], [.5, 1.25, .8], .8, 4.4]];

const { scene, camera, setNight, fly, finish } = await makeStage(), yard = new THREE.Group(), farm = new THREE.Group(); scene.add(yard, farm);
const F = buildFarm(farm, { open: [-9, -1], signs: false }), Y = buildYard(yard, { leftRail: [] }), { D } = Y, dark = C('#2d3046'), wood = C('#8a5a3c'), gold = C('#f0b93a'), snow = C('#f3f7ff'), red = C('#d9463a');
F.gapArrows.forEach((a) => { a.visible = false; });
// --- farm: rail pieces that zip together, then one long bendable rail
const steel = C('#8793ab'), pieces = []; for (let k = -9; k <= -1; k++) for (const z of [-RAILZ, RAILZ]) { const g = new THREE.Group(); g.position.set(k * 1.5, 0, z); farm.add(g); add(g, box(1.5, .03, .17), steel, 0, .15, 0); add(g, box(1.5, .13, .035), C('#9a5a3c'), 0, .21, 0); add(g, box(1.5, .05, .09), steel, 0, .285, 0); add(g, box(1.5, .008, .05), C('#eef4ff'), 0, .313, 0); pieces.push({ g, t0: B.zip + Math.abs(k + 4.67) * .07 }); }
const rails = [RAILZ, -RAILZ].map((z) => makeBendRail(farm, -14.25, -.75, XS, z));
const signs = [-8.25, -5.75].map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, -1.4); farm.add(g); add(g, box(.07, .9, .07), wood, 0, .45, 0); const p = new THREE.Group(); p.position.set(0, 1.0, .06); g.add(p); const mk = (s, c) => board(p, X.sign(620, 260, (q, w, h) => X.fit(q, s, w / 2, h / 2 + 6, w * .84, 150, c)), .9, .38, 0, 0, 0); return { p, a: mk('GAP', '#d9463a'), b: mk('NO GAP', '#2f7f78'), i }; });
// boxing gloves on two rail ends
const gloves = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(XS + s * .62, .3, RAILZ); farm.add(g); const arm = new THREE.Group(); g.add(arm); add(arm, box(.1, .74, .05), C('#9a5a3c'), 0, .36, 0); for (const q of [-1, 1]) add(arm, box(.035, .74, .13), steel, q * .06, .36, 0); add(arm, cyl(.105, .12, .13, 16), C('#fff6e2'), 0, .76, 0); const m = C(s < 0 ? '#e03a2f' : '#3b77c2'); const f = add(arm, ball(.2, 20), m, -s * .05, .95, 0); f.scale.set(1.12, 1, .95); add(arm, ball(.085, 14), m, -s * .06, .98, .17).scale.set(1.5, .9, .8); return { g, arm, s }; });
const starS = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? .035 : .08; starS[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
const mkStars = (p, n) => Array.from({ length: n }, () => { const m = add(p, new THREE.ExtrudeGeometry(starS, { depth: .025, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false })); m.castShadow = false; return m; }), stars = mkStars(farm, 6), shutStars = mkStars(D, 9);
// a sun too cool for this
const { sunG, rays } = makeSun(farm);
const fork = new THREE.Group(); farm.add(fork); const fk = C('#dfe6f5'); add(fork, cyl(.022, .03, .5, 10), fk, 0, -.1, 0); add(fork, box(.2, .035, .035), fk, 0, .16, 0); for (let i = 0; i < 4; i++) add(fork, box(.026, .2, .026), fk, -.087 + i * .058, .27, 0);
const shard = (p, n) => Array.from({ length: n }, (_, i) => { const m = add(p, i % 2 ? new THREE.OctahedronGeometry(.035 + (i % 3) * .015) : box(.03, .03, .09), i % 2 ? toon({ color: '#c9ecff', emissive: '#7fc8ff', emissiveIntensity: .4 }) : new THREE.MeshBasicMaterial({ color: '#ffd24a' })); m.castShadow = false; const a = i * 2.4; return { m, vx: Math.cos(a) * (.7 + (i % 5) * .35), vy: 1.8 + (i % 7) * .35, vz: Math.sin(a) * (.5 + (i % 4) * .3) }; }), shF = shard(farm, 30), shY = shard(D, 18);
const fly2 = (list, t, x, y, z) => list.forEach((s, i) => { s.m.visible = t > 0 && t < .8; if (!s.m.visible) return; s.m.position.set(x + s.vx * t, Math.max(.05, y + s.vy * t - 4 * t * t), z + s.vz * t); s.m.rotation.set(t * 12 + i, t * 9, i); s.m.scale.setScalar(1.25 - t); });
const flakes = new THREE.InstancedMesh(ball(.022, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 300); flakes.userData.skip = true; flakes.frustumCulled = false; farm.add(flakes); const M4 = new THREE.Matrix4();
const tint = ['#f2c04e', '#e0a33a', '#f7d06a', '#e8693a', '#d98b3a', '#c9763a', '#cf8040'].map((c) => [C(c), new THREE.Color(c)]).concat([[F.ground, new THREE.Color('#e8b659')]]), white = new THREE.Color('#eef3ff');
// --- yard: the split rail, arrows, joint bar, spanner
[Y.can, Y.bucket, Y.match, Y.stream, Y.handRope, ...Y.drops, ...Y.bangs, ...Y.breath].forEach((o) => { o.visible = false; });
Y.swap(Y.layRope, Y.ropeGeo(Array.from({ length: 11 }, (_, i) => Y.ropeAt(lerp(.28, Y.Z0, i / 10))), .03, 40)); Y.card.material = Y.n0; Y.sm.scale.set(1.3, .45, 1.3); Y.smH.rotation.z = -.6;
const { RAIL, CUT, railM, footM, topM, halves } = makeSplitRail(D), train = makeTrain(yard), push = [makeArrow(D), makeArrow(D)];
const plate = new THREE.Group(); D.add(plate); add(plate, box(.035, .1, .72), C('#5c6f9c'), .045, 0, 0); const bolts = [-.26, -.1, .1, .26].map((z) => add(plate, cyl(.034, .034, .05, 6), gold, .085, 0, z, [0, 0, Math.PI / 2]));
const span = new THREE.Group(); D.add(span); add(span, box(.05, 1, .075), C('#c8463a'), 0, .56, 0); add(span, new THREE.TorusGeometry(.068, .026, 8, 16, Math.PI * 1.5), C('#dfe6f5'), 0, 0, 0, [0, Math.PI / 2, 0]);
const drift = add(D, ball(1, 24), snow, -.33, 0, -.05, [0, .6, 0]);
const puffs = Array.from({ length: 30 }, () => { const m = add(D, ball(.17, 12), C('#c9c2dc')); m.castShadow = false; return m; });
const steam = makeSteam(scene), man = new Actor(yard, CAST.man), boss = new Actor(yard, CAST.boss), ex1 = new Actor(yard, CAST.ex1), ex2 = new Actor(yard, CAST.ex2), { gramp, toff } = F;
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), dec = (t, t0, k) => (t > t0 ? Math.exp(-(t - t0) * k) : 0), PUNCH = [1.72, 1.98, 2.24, 2.5];

window.DUR = DUR;
window.renderAt = (t) => {
  const A = t < B.wipe; farm.visible = A; yard.visible = !A; let focus;
  const w = A ? ramp(t, B.winter - .12, B.winter + .25) : 0; tint.forEach(([m, c]) => m.color.copy(c).lerp(white, w * .92)); setNight(q2(w * .5));
  if (A) {
    focus = fly(K1, t, .05 * dec(t, B.snap, 6) + PUNCH.reduce((s, p) => s + .018 * dec(t, p, 14), 0));
    const cx = 1 - 4.2 * (t + T0 - 10), ride = t < .85; F.car.visible = ride; if (ride) rideCar(F, t + T0, cx, camera); else F.clack.forEach((m) => { m.visible = false; }); farmLife(F, t + T0);
    // zip
    const solid = t > 1.3; pieces.forEach(({ g, t0 }) => { g.visible = !solid; const k = clamp((t - t0) / .12); g.scale.x = lerp(1.36 / 1.5, 1, ease(k)); g.position.y = .05 * Math.sin(k * Math.PI); }); rails.forEach((q) => q.show(solid));
    signs.forEach(({ p, a, b, i }) => { const k = clamp((t - .62 - i * .12) / .3); p.rotation.x = ease(k) * Math.PI * 2; a.visible = k < .5; b.visible = k >= .5; });
    // summer noodle, winter snap
    const heat = ramp(t, B.summer + .1, B.noodle) * (1 - w), amp = .5 * ease((t - B.noodle) / .4) * (1 - ramp(t, B.winter, B.winter + .3)) * (1 + .13 * Math.sin(t * 19)), sq = t > B.fight && t < 2.7 ? .012 * Math.sin(t * 60) : 0, sn = ease((t - B.snap) / .06), kick = sn * (1 + .5 * Math.sin((t - B.snap) * 34) * dec(t, B.snap, 7));
    if (solid) rails.forEach((q, qi) => { q.mats[0].color.set('#8793ab').lerp(new THREE.Color('#ff9a5a'), heat * .75).lerp(new THREE.Color('#9fc8ff'), w); q.mats[1].color.set('#9a5a3c').lerp(new THREE.Color('#ff6a2a'), heat * .7).lerp(new THREE.Color('#6f95dc'), w); q.bend((x, left) => { const d = x - XS, env = Math.exp(-(d * d) / 6), end = clamp(1 - Math.abs(d) / 1.3) ** 2, s = left ? -1 : 1; return [s * .17 * kick * (Math.abs(d) < 3 ? 1 : 0), sq * env + amp * .16 * env * Math.abs(Math.sin(d * 2.6 + 1)) + kick * end * (left ? .3 : .16) * (qi ? .5 : 1), amp * Math.sin(d * 2.6 + t * 1.2) * env + kick * end * s * -.12]; }); });
    fly2(shF, t - B.snap, XS, .3, RAILZ);
    gloves.forEach(({ g, arm, s }, i) => { const k = pop(t, B.fight, .18) * (1 - ramp(t, 2.68, 2.86)); g.visible = k > .02; g.scale.setScalar(Math.max(.01, k)); const p = PUNCH.reduce((m, h, j) => Math.max(m, j % 2 === i ? Math.max(0, 1 - Math.abs(t - h) / .11) : 0), 0), rec = PUNCH.reduce((m, h, j) => m + (j % 2 !== i ? dec(t, h, 9) : 0), 0); arm.rotation.z = s * (.12 + .42 * ease(p) - .5 * Math.min(1, rec) + .05 * Math.sin(t * 21 + i)); });
    stars.forEach((m, i) => { const h = PUNCH.filter((q) => q <= t).pop() ?? -9, u = (t - h) / .3, a = i / 6 * Math.PI * 2 + h * 5; m.visible = u < 1; m.position.set(XS + Math.cos(a) * (.1 + u * .5), 1.28 + Math.sin(a) * (.1 + u * .4), .95); m.rotation.z = t * 7; m.scale.setScalar(Math.max(.01, 1.5 * (1 - u))); });
    const su = clamp((t - B.summer) / .35); sunG.visible = t > B.summer && w < 1; sunG.position.set(-10.6, lerp(8, 3.15, ease(su)) + .25 * Math.sin(clamp((t - B.summer - .3) / .3) * Math.PI) + 5 * w, -4.2); sunG.lookAt(camera.position); rays.rotation.z = t * 1.2; sunG.scale.setScalar(1 + .04 * Math.sin(t * 12));
    // the two old-timers come back to watch
    if (!ride) { const smr = ramp(t, 2.75, 3.05), c = ramp(t, .85, 1.35), wk = c < 1 ? q2((t * 3.2) % 1) : undefined, fight = t < B.summer, hot = !fight && t < B.winter, froz = t > B.winter + .1, sv = froz ? .013 * Math.sin(t * 64) : 0, jmp = t > B.snap ? .22 * Math.sin(clamp((t - B.snap) / .3) * Math.PI) : 0;
      gramp.set({ expr: fight ? 'laugh' : hot ? (t < 3.5 ? 'grin' : 'beam') : t < B.snap ? 'nervous' : 'shock', look: .6, L: fight ? mix('up', 'wave', .5 + .5 * Math.sin(t * 14)) : froz ? 'cross' : 'hip', R: fight ? 'up' : hot ? 'holdUp' : t > B.snap ? 'up' : 'cross', headTilt: q2(6 * Math.sin(t * (froz ? 38 : 9))), walk: wk }, lerp(-10.6, -7.86, c) - .3 * smr + sv, jmp, -.98, camera, 0, 0);
      toff.set({ expr: fight ? 'shock' : hot ? (t < 3.6 ? 'sleepy' : 'shock') : t < B.snap ? 'nervous' : 'shock', look: -.6, L: fight ? 'chin' : froz && t < B.snap ? 'cross' : t > B.noodle && hot ? 'up' : 'hang', R: froz && t < B.snap ? 'cross' : t > B.noodle ? 'up' : 'hip', headTilt: q2(-5 * Math.sin(t * (froz ? 41 : 7))), walk: wk }, lerp(-3.2, -6.12, c) - .68 * smr - sv, jmp, -.98, camera, 0, 0); }
    fork.visible = t > B.summer + .5 && t < B.winter; if (fork.visible) { const h = hand(gramp, 1, 'holdUp'); fork.position.copy(h); fork.position.y += .2; fork.position.x += .06; fork.rotation.set(0, -.3, -.3 + .22 * Math.sin(t * 13)); fork.scale.setScalar(Math.max(.01, 1.75 * pop(t, B.summer + .5))); }
    flakes.visible = w > .1; if (w > .1) { for (let i = 0; i < 300; i++) { const rx = (i * 61) % 100 / 100, ry = (i * 37) % 97 / 97, rz = (i * 17) % 89 / 89, y = ((ry * 5 - t * (1.4 + rx)) % 5 + 5) % 5; M4.makeScale(1.6, 1, 1).setPosition(-11 + rx * 9 - ((t * 1.5) % 1) * .5, y, -5 + rz * 7); flakes.setMatrixAt(i, M4); } flakes.instanceMatrix.needsUpdate = true; }
  } else {
    focus = fly(K2, t, .05 * dec(t, B.s3 + .04, 7) + B.st.reduce((s, q) => s + .03 * dec(t, q, 10), 0));
    const roar = ramp(t, 5.85, 6.3) * (1 - ramp(t, 8.9, 9.3)), dead = (z) => { const [a, b, c] = B.st; const td = z > .4 ? a : z > -3.5 ? b : c, reach = td + Math.abs(z - (td === a ? 1.9 : td === b ? .3 : -2)) * .025; return ramp(t, reach, reach + .12); }, out = ramp(t, B.st[2], B.st[2] + .2);
    burn(Y, t, 1 - out); Y.fires.forEach((q) => { const near = Math.abs(q.z - 1.2) < 1.25; q.g.scale.multiplyScalar((near ? .42 + .2 * roar : 1 + .3 * roar) * Math.max(.001, 1 - dead(q.z))); if (Math.abs(q.z - CUT) < .42 && t < 9.95 || dead(q.z) > .98) q.g.visible = false; });
    Y.redLamp.scale.setScalar(Math.sin(t * 14) > 0 ? 1.4 : 1); Y.greenLamp.scale.setScalar(.7); train.userData.tick(t, -9.27, true, .04);
    // the gap closes in three jerks
    const h = ramp(t, 5.9, 7), cool = ramp(t, 9.6, 11), op = lerp(.12, .102, ramp(t, B.grow, 6.7)) - .034 * ease((t - B.s1) / .16) - .034 * ease((t - B.s2) / .16) - .034 * ease((t - B.s3) / .07), bump = .012 * dec(t, B.s3 + .05, 12) * Math.sin((t - B.s3) * 60); halves.forEach((g) => { const { s, face } = g.userData; g.position.set(RAIL, bump, CUT + s * Math.max(0, op)); face.visible = op > .004; face.material.emissiveIntensity = .3 + .5 * h; });
    const g = h * (1 - cool); railM.color.set('#8793ab').lerp(new THREE.Color('#ff9a4a'), g * .75); footM.color.set('#9a5a3c').lerp(new THREE.Color('#ff5a1a'), g * .85); footM.emissive.set('#ff4a10'); footM.emissiveIntensity = g * (.3 + .1 * Math.sin(t * 14)); topM.color.set('#eef4ff').lerp(new THREE.Color('#ffd08a'), g);
    push.forEach((a, i) => { const s = i ? -1 : 1, k = pop(t, 6.5 + i * .05) * (1 - ramp(t, 8.66, 8.8)), jab = Math.max(dec(t, B.s1, 7), dec(t, B.s2, 7), dec(t, B.s3, 7)); a.visible = k > .02; a.scale.setScalar(Math.max(.01, k * .72)); a.rotation.set(s * Math.PI / 2, 0, 0); a.position.set(RAIL, .45, CUT + s * (.13 + .035 * Math.sin(t * 15) - .06 * jab)); });
    fly2(shY, t - B.s3 - .05, RAIL, .3, CUT); shutStars.forEach((m, i) => { const u = (t - B.s3 - .05) / .55, a = i / 9 * Math.PI * 2; m.visible = u > 0 && u < 1; m.position.set(RAIL + .12 + Math.cos(a) * (.08 + u * .34), .36 + Math.sin(a) * (.06 + u * .3), CUT + .1); m.rotation.z = t * 6 + i; m.scale.setScalar(Math.max(.01, .8 * (1 - u * u))); });
    // joint bar and spanner
    const pl = ease((t - 9.12) / .14); plate.visible = pl > 0; plate.position.set(RAIL, .222 + (1 - pl) * .7, CUT); const turn = t > B.bolt ? Math.min(t, 9.98) - B.bolt : 0; bolts.forEach((b, i) => { b.rotation.x = turn * 16; b.position.x = .085 + .05 * (1 - ramp(t, B.bolt + i * .15, B.bolt + .25 + i * .15)); });
    const work = t > 9.05 && t < 10, pumpS = .5 + .5 * Math.sin((t - B.bolt) * 24), wr = work ? mix('point', 'hang', .22 + .22 * pumpS) : null;
    // man
    let x = -.6, z = -.1, y = 0, o; const [s1, s2, s3] = B.st;
    if (t < 9.0) o = { expr: t < 6.4 ? 'smirk' : t < 7.2 ? 'beam' : t < 8.6 ? 'grin' : 'laugh', look: .9, L: 'hip', R: t < 7 ? mix('hang', 'point', ramp(t, 5.8, 6.1)) : t < 8.6 ? 'chin' : 'thumb', headTilt: q2(6 + 3 * Math.sin(t * 6)) };
    else if (t < 10) { const k = ramp(t, 9.0, 9.2); x = lerp(-.6, -.24, k); z = lerp(-.1, .55, k); o = { expr: t < 9.6 ? 'stern' : 'grin', look: .9, L: mix('hang', 'hold', k), R: wr ?? 'hang', headTilt: q2(8 + 6 * Math.sin((t - B.bolt) * 24)) }; }
    else { const P = [[9.98, -.24, .55], [s1, .2, 1.9], [s2, .16, .9], [s3, .14, 2.0], [99, .14, 2.0]]; let i = 0; while (t > P[i + 1][0]) i++; const [ta, xa, za] = P[i], [tb, xb, zb] = P[i + 1], u = i === 3 ? 1 : clamp((t - ta) / (tb - ta)); x = lerp(xa, xb, ease(u)); z = lerp(za, zb, ease(u)); y = i === 3 ? .1 * Math.abs(Math.sin((t - s3) * 9)) * Math.exp(-(t - s3) * 2) : .5 * 4 * u * (1 - u) ; const land = Math.max(dec(t, s1, 12), dec(t, s2, 12), dec(t, s3, 12)); o = { expr: t < s3 ? (land > .4 ? 'grin' : 'angry') : 'beam', look: 0, L: t < s3 ? 'up' : 'hip', R: t < s3 ? 'up' : mix('up', 'thumb', ramp(t, s3, 11.2)), squash: q2(.1 * land), headTilt: q2(6 * Math.sin(t * 15) * (t < s3 + .3)), walk: t < s3 ? q2((t * 2.9) % 1) : undefined }; }
    const dk = ramp(t, 6.95, 7.25) * (1 - ramp(t, 8.86, 9.1)); man.set({ ...o, blink: blink(t, .4) }, lerp(x, -.86, dk), y - .82 * dk + dk * .03 * Math.sin(t * 9), lerp(z, -.2, dk), camera, 0, 0);
    span.visible = t > 9.1 && t < 10.5; if (span.visible) { const b = new THREE.Vector3(RAIL + .1, .222, CUT - .1), hd = t < 10 ? hand(man, 1, wr ?? 'point') : null; if (hd) { span.position.copy(b); const d = hd.sub(b), hd0 = d.length(); span.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); span.scale.set(1, hd0 / 1.06, 1); } else { const u = (t - 10) / .5; span.position.set(lerp(b.x, -1.2, u), .3 + 2.2 * u - 2.4 * u * u, lerp(b.z, -.6, u)); span.rotation.set(u * 9, 0, u * 7); } }
    puffs.forEach((m, i) => { const st = B.st[i % 3], u = (t - st) / .6, zz = [1.9, .9, -2.5][i % 3], a = i * 2.1; m.visible = u > 0 && u < 1; m.position.set(RAIL - .18 + Math.cos(a) * u * .7, .2 + u * (.6 + (i % 4) * .25), zz + Math.sin(a) * u * (i % 3 === 2 ? 2.5 : .9)); m.scale.setScalar(Math.max(.01, (1.1 - u) * (1 + u))); });
    const duck = ramp(t, 6.95, 7.25) * (1 - ramp(t, 8.86, 9.1)); drift.visible = duck > .02; drift.scale.set(.78, Math.max(.01, .5 * duck), .36);
    // boss and crew
    const bk = ramp(t, 9.95, 10.2); boss.set({ expr: t < 7 ? 'stern' : t < 8.6 ? 'think' : t < 9.4 ? 'shock' : t < 10.2 ? 'think' : t < 11 ? 'shock' : 'smile', look: -.8, L: t < 8.6 ? 'hip' : t > 10.2 && t < 11 ? mix('up', 'wave', .5 + .5 * Math.sin(t * 20)) : 'chin', R: 'hip', headTilt: q2(-6 + 3 * Math.sin(t * 5)), blink: blink(t, 1) }, lerp(lerp(-.14, -.24, duck), 1.5, bk), (bk > .5 ? .14 : 0) - .78 * duck + (t > B.s3 && t < 9 ? .1 * Math.abs(Math.sin((t - B.s3) * 9)) : 0), lerp(lerp(-1.3, -.62, duck), .2, bk), camera, 0, bk > .5 ? .14 : 0);
    const ch = t > s3; ex1.set({ expr: ch ? 'laugh' : 'nervous', look: .5, L: ch ? 'up' : 'hang', R: ch ? 'up' : 'hang' }, -1.32, ch ? .14 * Math.abs(Math.sin(t * 10)) : 0, -4.6, camera, 0, 0); ex2.set({ expr: ch ? 'grin' : 'think', look: .6, L: 'hip', R: ch ? 'up' : 'chin' }, -.66, ch ? .12 * Math.abs(Math.sin(t * 9 + 1)) : 0, -5.6, camera, 0, 0);
    Y.fl.forEach((k, i) => { const yy = ((k[1] - t * k[4]) % 6 + 6) % 6; M4.makeTranslation(k[0] + .2 * Math.sin(t * 1.2 + k[3]), k[2] > camera.position.z - 1.7 ? -9 : yy, k[2]); Y.flakes.setMatrixAt(i, M4); }); Y.flakes.instanceMatrix.needsUpdate = true;
    Y.chim.forEach((c) => { const u = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - u * 1.4, 6 + u * 3, -7.8); c.m.scale.setScalar((.4 + u) * Math.min(1, (1 - u) * 3)); }); Y.bird.visible = false;
  }
  steam(camera, t < B.wipe ? ramp(t, B.wipe - .24, B.wipe - .02) : 1 - ramp(t, B.wipe + .01, B.wipe + .19), A ? 1 : -1);
  return finish(focus, WORDS, t);
};
window.ready = true;
