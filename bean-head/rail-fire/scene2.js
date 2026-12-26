// Scene 2: "Last night, this rail was one long piece..." The fire rewinds to a moonlit night, the frost tears the rail, then dawn and the train.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, lerp, ease, ramp, toon, C, add, box, cyl, ball, bar, board, Actor, hand } from '../lib.js';
import { makeStage, CAST, burn } from './stage.js';
import { buildYard } from './yard.js';
import { makeTrain } from './train.js';
export const DUR = 7.5;
const B = { cold: 2.55, hit: 2.85, crack: 3.2, rip: 3.6, apart: 3.9, now: 4.4, gap: 5.06, train: 5.5 };
const WORDS = [['Last night,', 0], ['this rail', .76], ['was', 1.1], ['one long', 1.34], ['piece', 1.72], ['Then', 2.5], ['the cold', 2.68], ['came', 3.0], ['and', 3.32], ['ripped', 3.54], ['it apart!', 3.76], ['', 4.36], ['Now', 4.54], ['there\u2019s', 4.72], ['a gap', 5.02], ['and the', 5.46], ['morning', 5.74], ['train', 5.95], ['is coming!', 6.3], ['', 7.35]];
const K = [
  [0, [.16, 1.5, 6.6], [.2, 1.52, 1.8], .8, 4.6], [.55, [.7, .78, 5.5], [1.04, 1.1, .5], -1.6, 5.0], [2.3, [.58, .68, 5.0], [1.1, 1.14, .5], .6, 4.5],
  [2.8, [.95, 1.2, 4.7], [1.2, 1.24, 0], 2, 4.3], [3.12, [1.0, 1.18, 4.5], [1.2, 1.22, 0], 1.4, 4.1], [3.5, [1.12, .74, 2.35], [.4, .26, .96], -2.4, 1.65], [4.2, [1.02, .62, 2.12], [.4, .27, .96], 1.2, 1.4],
  [4.7, [1.95, 1.4, 3.3], [.3, .64, .85], -1.4, 3], [5.4, [1.78, 1.2, 2.95], [.3, .6, .87], .8, 2.6], [5.85, [.98, 1.5, 6.5], [1.0, 1.5, 0], -1, 7], [7.5, [.98, 1.3, 6.2], [1.0, 1.5, 0], .8, 6.4]];

const { scene, camera, sun, setNight, fly, finish } = await makeStage();
const Y = buildYard(scene, { leftRail: [] }), { D } = Y, dark = C('#2d3046'), base = D.getObjectByName('baseRope');
[Y.can, Y.bucket, Y.match, Y.stream, Y.handRope, ...Y.drops, ...Y.bangs].forEach((o) => { o.visible = false; });
Y.swap(Y.layRope, Y.ropeGeo(Array.from({ length: 11 }, (_, i) => Y.ropeAt(lerp(.28, Y.Z0, i / 10))), .03, 40));
// the near rail in two halves that meet without a seam at z = .96
const RAIL = .38, CUT = .96, railM = toon({ color: '#8793ab' }), footM = toon({ color: '#9a5a3c' }), topM = toon({ color: '#eef4ff' });
const halves = [[6 - CUT, 1], [80 + CUT, -1]].map(([L, s]) => { const g = new THREE.Group(); D.add(g); const z = s * L / 2; add(g, box(.17, .03, L), railM, 0, .15, z); add(g, box(.035, .13, L), footM, 0, .21, z); add(g, box(.09, .05, L), railM, 0, .285, z); add(g, box(.05, .008, L), topM, 0, .313, z); const face = add(g, box(.075, .14, .012), toon({ color: '#ff8a4a', emissive: '#ff5a1a', emissiveIntensity: .7 }), 0, .235, s * .002); face.scale.y = 1.05; g.userData = { s, face }; return g; });
// hairline cracks that spread before it lets go
const cracks = [[0, .32, 0], [.03, .3, .05], [-.03, .27, .09], [.02, .24, .13]].map(([dz], i) => { const p = [[RAIL + .047, .312, CUT + dz], [RAIL + .049, .285, CUT + dz + .03], [RAIL + .049, .262, CUT + dz - .02], [RAIL + .022, .235, CUT + dz + .025], [RAIL + .022, .2, CUT + dz - .015], [RAIL + .05, .165, CUT + dz + .02]].slice(0, i ? 3 + i : 6), g = new THREE.Group(); D.add(g); for (let k = 1; k < p.length; k++) bar(g, p[k - 1], p[k], .0055, dark); bar(g, [RAIL - .03, .319, CUT + dz - .02], p[0], .0055, dark); return g; });
const sparks = Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, m = add(D, i % 2 ? new THREE.OctahedronGeometry(.02 + (i % 3) * .008) : box(.014, .014, .05), i % 2 ? toon({ color: '#c9ecff', emissive: '#7fc8ff', emissiveIntensity: .4 }) : new THREE.MeshBasicMaterial({ color: '#ffd24a' })); m.castShadow = false; return { m, vx: Math.cos(a) * (.5 + (i % 5) * .22), vy: 1.2 + (i % 7) * .28, vz: Math.sin(a) * (.5 + (i % 4) * .2) }; });
// frost spikes that race up the rail
const iceM = toon({ color: '#c9ecff', emissive: '#6fb8ff', emissiveIntensity: .25 }), ice = Array.from({ length: 120 }, (_, i) => { const s = i % 2 ? 1 : -1, z = 3.4 - i * .1, h = .1 + ((i * 37) % 11) * .017, m = add(D, new THREE.ConeGeometry(.026 + h * .1, h, 5), iceM, RAIL + s * (.1 + ((i * 13) % 7) * .012), .13 + h / 2, z, [((i * 7) % 5 - 2) * .14, 0, -s * .38]); m.castShadow = false; return { m, z }; });
// joke thermometer
const th = new THREE.Group(); th.position.set(1.86, 0, -.15); D.add(th); add(th, box(.1, 1.0, .1), C('#6b4630'), 0, .5, 0);
board(th, X.sign(520, 1100, (c, w) => [['TOASTY', '#d9463a'], ['CHILLY', '#2f8f86'], ['BRRR', '#3b77c2'], ['NOPE', '#2d3046']].forEach(([s, k], i) => X.fit(c, s, w * .62, 190 + i * 235, w * .52, 120, k))), .84, 1.78, 0, 1.62, .06);
add(th, cyl(.05, .05, 1.36, 14), C('#ffffff'), -.27, 1.66, .13); add(th, ball(.095), C('#e03a2f'), -.27, .94, .14); const merc = add(th, cyl(.034, .034, 1, 12), new THREE.MeshBasicMaterial({ color: '#ff3b2a' }), -.27, 1.5, .165); add(th, box(.95, .1, .22), C('#f3f7ff'), 0, 2.55, .06);
// moon, stars, glint, lantern, arrow
const moon = add(D, ball(3.1, 28), new THREE.MeshBasicMaterial({ color: '#fff3cf', fog: false }), 9, 40, -90); moon.castShadow = false; const crater = [[-.9, .8, .6], [.9, -.3, .45], [-.2, -1.2, .5]].map(([x, y, s]) => { const m = add(moon, new THREE.CircleGeometry(s, 20), new THREE.MeshBasicMaterial({ color: '#ecd9a6', fog: false }), x, y, 3.05); return m; });
const starM = new THREE.MeshBasicMaterial({ color: '#fff8dc', fog: false }), stars = Array.from({ length: 60 }, (_, i) => { const m = add(D, new THREE.OctahedronGeometry(.16 + (i % 4) * .07), starM, -34 + ((i * 47) % 71), 24 + ((i * 29) % 40), -95); m.castShadow = false; m.userData.skip = true; return m; });
const starGeo = (() => { const s = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? .028 : .13; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: false }); })(), glint = add(D, starGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); glint.castShadow = false;
const lantern = new THREE.Group(); D.add(lantern); add(lantern, cyl(.075, .085, .03, 14), C('#d9463a'), 0, -.29, 0); add(lantern, ball(.062), new THREE.MeshBasicMaterial({ color: '#ffd45a' }), 0, -.2, 0).scale.y = 1.25; add(lantern, cyl(.04, .08, .06, 14), C('#d9463a'), 0, -.1, 0); for (const s of [-1, 1]) bar(lantern, [s * .078, -.29, 0], [s * .078, -.1, 0], .009, dark); add(lantern, new THREE.TorusGeometry(.055, .009, 6, 16), dark, 0, -.04, 0);
const lamp = new THREE.PointLight('#ffb347', 0, 5, 1.4); scene.add(lamp);
const arrow = new THREE.Group(); D.add(arrow); const aM = C('#ffd23a'); add(arrow, box(.09, .24, .09), aM, 0, .26, 0); add(arrow, new THREE.ConeGeometry(.13, .19, 4), aM, 0, .06, 0, [Math.PI, Math.PI / 4, 0]);
const train = makeTrain(scene), man = new Actor(scene, CAST.man), boss = new Actor(scene, CAST.boss), ex1 = new Actor(scene, CAST.ex1), ex2 = new Actor(scene, CAST.ex2);
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), M4 = new THREE.Matrix4();

window.DUR = DUR;
window.renderAt = (t) => {
  const shake = .035 * Math.exp(-Math.max(0, t - B.rip) * 6) * (t > B.rip) + .03 * Math.exp(-Math.max(0, t - B.apart) * 6) * (t > B.apart) + .006 * ramp(t, 6, 7.4), focus = fly(K, t, shake);
  const night = t < 3 ? ramp(t, .02, .45) : 1 - ramp(t, B.now - .12, B.now + .3), fire = t < 3 ? 1 - ramp(t, 0, .34) : ramp(t, B.now - .05, B.now + .35), cold = t < B.now ? ramp(t, B.cold, B.hit + .2) : 1 - ramp(t, B.now, B.now + .3); setNight(q2(night)); burn(Y, t, fire); const low = t < 5.6 && t > 3 ? 1 : 0; Y.fires.forEach((q) => { if (low && Math.abs(q.z - 1.2) < 1.25) q.g.scale.multiplyScalar(.42); if (low && Math.abs(q.z - CUT) < .42) q.g.visible = false; }); base.visible = Y.layRope.visible = fire > .3;
  // rail: whole, cracked, torn open in two jerks
  const open = .12 * (.38 * ease((t - B.rip) / .07) + .62 * ease((t - B.apart) / .09)), trem = t > B.crack && t < B.rip ? .004 * Math.sin(t * 120) : 0; halves.forEach((h) => { const { s, face } = h.userData; h.position.set(RAIL + trem, 0, CUT + s * open); face.visible = open > .002; face.material.emissiveIntensity = lerp(.9, .15, ramp(t, B.apart, 5)); });
  railM.color.set('#8793ab').lerp(new THREE.Color('#a9d4ff'), cold * .8); footM.color.set('#9a5a3c').lerp(new THREE.Color('#7ba6e8'), cold * .75);
  cracks.forEach((c, i) => { c.visible = t > B.crack + i * .09 && t < B.rip; });
  sparks.forEach((s, i) => { const t0 = i % 3 ? B.rip : B.apart, u = t - t0; s.m.visible = u > 0 && u < .75; if (s.m.visible) { s.m.position.set(RAIL + s.vx * u, Math.max(.15, .28 + s.vy * u - 3.6 * u * u), CUT + s.vz * u); s.m.rotation.set(u * 14 + i, u * 11, i); s.m.scale.setScalar(1.3 - u); } });
  const fr = lerp(-9, 3.8, ramp(t, B.hit - .15, 3.35)); ice.forEach(({ m, z }) => { const a = clamp((fr - z) / .9), k = (t < B.now ? a * (1 + .5 * Math.sin(a * Math.PI)) : 1 - ramp(t, B.now, B.now + .35)) * (Math.abs(z - CUT) < .26 && t > B.rip ? 0 : 1); m.visible = k > .02 && t > 2; m.scale.setScalar(Math.max(.01, k)); });
  th.visible = t > .35 && t < B.now; const lev = lerp(1.16, .14, ramp(t, B.cold + .1, 3.12)); merc.scale.y = lev; merc.position.y = .98 + lev / 2; th.rotation.z = cold * .05 * Math.sin(t * 24);
  moon.position.y = lerp(12, 33, t < 3 ? ramp(t, 0, .6) : 1) - 30 * (t > 4 ? ramp(t, B.now, B.now + .3) : 0); moon.position.x = 3; moon.visible = night > .1; stars.forEach((s, i) => { s.visible = night > .4; s.scale.setScalar(.8 + .4 * Math.sin(t * 5 + i)); });
  const gu = clamp((t - 1.05) / 1.05), gz = lerp(2.9, -9, gu * gu); glint.visible = gu > 0 && gu < 1; glint.position.set(RAIL, .37, gz); glint.scale.setScalar((1 + (2.9 - gz) * .16) * Math.sin(Math.min(1, gu * 6) * Math.PI / 2) * (1 + .2 * Math.sin(t * 40))); glint.rotation.z = t * 3;
  // the man: rewinds onto the track, admires his rail, freezes, then peers at the gap
  let mx, mz, o; const back = ramp(t, 0, .5), shiver = cold * (t < B.now) * .014 * Math.sin(t * 62);
  if (t < B.now - .15) { mx = lerp(-.42, 1.12, back); mz = lerp(2.3, .35, back); const c = t > B.cold; o = { expr: t < .4 ? 'smile' : t < 1.2 ? 'beam' : t < 1.7 ? 'grin' : t < 2.1 ? 'wink' : !c ? 'smile' : t < 2.85 ? 'shock' : 'nervous', look: t < 1.3 ? -.6 : c ? .8 : -.2, L: c ? mix('thumb', 'cross', ramp(t, B.cold, 2.8)) : mix('hang', 'point', ramp(t, .5, .8) * (1 - ramp(t, 1.35, 1.6))), R: c ? mix('holdUp', 'cross', ramp(t, B.cold, 2.8)) : 'holdUp', headTilt: q2(c ? 3 * Math.sin(t * 40) : 5 * Math.sin(t * 3)), walk: t < .45 ? q2(1 - (t * 3.4) % 1) : undefined }; if (!c && t > 1.35) o.L = mix('hang', 'thumb', ramp(t, 1.4, 1.65)); }
  else if (t < B.train + .05) { mx = -.6; mz = -.1; o = { expr: t < B.gap ? 'think' : 'nervous', look: .9, L: 'hip', R: t < B.gap - .1 ? 'chin' : mix('chin', 'point', ramp(t, B.gap - .1, B.gap + .1)), headTilt: q2(9 + 2 * Math.sin(t * 5)) }; }
  else { mx = -.06; mz = .1; o = { expr: t < 5.95 ? 'think' : t < 6.35 ? 'shock' : t < 6.9 ? 'nervous' : 'shock', look: t < 6 ? .8 : t < 6.5 ? 1 : 0, L: 'hang', R: t < 6 ? 'chin' : mix('chin', 'up', ramp(t, 5.95, 6.15) * (.9 + .1 * Math.sin(t * 20))), headTilt: q2(4 * Math.sin(t * 9)) }; }
  man.set({ ...o, blink: blink(t, .4) }, mx + shiver, t > 5.95 ? .07 * Math.abs(Math.sin((t - 5.95) * 10)) : 0, mz, camera, .015 * Math.sin(t * 3), 0);
  const lh = hand(man, 1, 'holdUp'); lantern.visible = t > .3 && t < B.cold + .5; lantern.position.copy(lh); const drop = clamp((t - B.cold - .05) / .3); lantern.position.y -= drop * drop * .95; lantern.rotation.z = .18 * Math.sin(t * 5) + drop * 1.4; lamp.position.copy(lantern.position); lamp.position.z += .25; lamp.intensity = lantern.visible ? 2.6 * night * (1 - drop) : 0;
  // the boss: rewinds away, then returns to worry
  if (t < 1) { const k = ramp(t, 0, .4); boss.set({ expr: 'angry', look: -1, L: 'up', R: 'up', walk: q2(1 - (t * 3.4) % 1) }, lerp(1.02, 3.4, k), .14, lerp(1.5, -5.5, k), camera, 0, .14); boss.m.visible = boss.b.visible = t < .4; }
  else { const e = t > B.train + .05; boss.m.visible = boss.b.visible = t > B.now - .1; boss.set({ expr: t < B.gap ? 'stern' : t < 5.35 ? 'shock' : t < 5.95 ? 'nervous' : 'shock', look: e ? -.7 : -.9, L: e ? mix('hip', 'up', ramp(t, 6.05, 6.25) * (.9 + .1 * Math.sin(t * 23))) : t > B.gap ? 'chin' : 'hip', R: e ? mix('hip', 'up', ramp(t, 6.05, 6.25) * (.9 + .1 * Math.cos(t * 23))) : 'hip', headTilt: q2(-7 + 3 * Math.sin(t * 6)), blink: blink(t, 1.2) }, e ? 2.02 : -.14, (e ? .14 : 0) + (t > 6.05 ? .1 * Math.abs(Math.sin((t - 6.05) * 11)) : 0), e ? .1 : -1.3, camera, 0, e ? .14 : 0); }
  const pan = t < .3 || t > B.now, tr = t > 6; ex1.set({ expr: tr ? 'shock' : pan ? 'nervous' : t > B.cold ? 'nervous' : 'sleepy', look: .5, L: tr ? 'up' : 'hang', R: tr ? 'up' : 'hang', headTilt: pan ? 0 : q2(8 + 3 * Math.sin(t * 2)) }, -1.32, tr ? .1 * Math.abs(Math.sin(t * 9)) : 0, -4.6, camera, 0, 0); ex2.set({ expr: tr ? 'shock' : pan ? 'nervous' : 'sleepy', look: .6, L: 'hip', R: tr ? 'up' : 'hang' }, -.66, 0, -5.6, camera, 0, 0);
  arrow.visible = t > B.gap - .06 && t < B.train + .2; arrow.scale.setScalar(Math.max(.01, ease((t - B.gap + .06) / .14) * (1 + .3 * Math.sin(clamp((t - B.gap + .06) / .28) * Math.PI)) * (1 - ramp(t, B.train, B.train + .2)))); arrow.position.set(RAIL, .46 + .07 * Math.abs(Math.sin((t - B.gap) * 9)), CUT); arrow.rotation.y = t * 3;
  // the train
  const tz = lerp(-80, -9.5, clamp((t - B.train) / (7.5 - B.train)) ** .85); train.userData.tick(t, tz, t > B.train - .1); Y.redLamp.scale.setScalar(t > B.now && Math.sin(t * 16) > 0 ? 1.35 : .9); Y.greenLamp.scale.setScalar(.75); D.position.y = 0;
  Y.card.material = night > .5 || t < .2 && Math.sin(t * 60) > 0 ? Y.n365 : Y.n0; Y.card.rotation.x = t < .4 ? t / .4 * Math.PI * 4 : 0;
  const melt = t < 3 ? 1 - ramp(t, 0, .4) : t > B.now ? 1 : 0; Y.sm.scale.set(1 + melt * .25, 1 - melt * .42, 1 + melt * .25); Y.smH.rotation.z = -melt * .5;
  // breath, snow (a sideways blizzard when the cold hits), chimney, bird
  Y.breath.forEach((b, i) => { const a = i < 5 ? man : boss, u = (t * .9 + (i % 5) * .09 + (i < 5 ? 0 : .4)) % 1; b.visible = u < .55 && a.m.visible && t > .5 && fire < .5; const p = a.at(70 + u * 190, -486 - u * 25, .1); b.position.copy(p); b.scale.setScalar(Math.max(.01, Math.sin(u / .55 * Math.PI)) * (.6 + (i % 3) * .3)); });
  const w = clamp(t - B.cold, 0, 1.75), blow = 7 * w * ease(w / .5); Y.fl.forEach((f, i) => { const y = ((f[1] - t * f[4] - blow * .25) % 6 + 6) % 6, x = ((f[0] + 4 + .2 * Math.sin(t * 1.2 + f[3]) - blow * (.7 + f[4] * .5)) % 9 + 9) % 9 - 3.4; M4.makeScale(1 + cold * 2.2, 1 + cold * .5, 1 + cold * .5).setPosition(x, f[2] > camera.position.z - 1.7 ? -9 : y, f[2]); Y.flakes.setMatrixAt(i, M4); }); Y.flakes.instanceMatrix.needsUpdate = true;
  Y.chim.forEach((c) => { const u = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - u * 1.4, 6 + u * 3, -7.8); c.m.scale.setScalar((.4 + u) * Math.min(1, (1 - u) * 3)); }); Y.bird.position.set(4 - t * .7, 4.4 + .25 * Math.sin(t * 2), -6); Y.bird.rotation.y = Math.PI; Y.bird.visible = night < .3; Y.wings.forEach((g) => { g.rotation.x = g.userData.s * .8 * Math.sin(t * 17); });
  return finish(focus, WORDS, t);
};
window.ready = true;
