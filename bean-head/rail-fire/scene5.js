// Scene 5: the silent train, "What about summer?", "Bring ice." Ends on Scene 1's opening frame so the Short loops.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, lerp, ease, ramp, toon, C, add, box, cyl, ball, board, Actor, hand, flap } from '../lib.js';
import { makeStage, CAST, burn } from './stage.js';
import { buildYard } from './yard.js';
import { makeTrain } from './train.js';
import { makeSplitRail, makeSun, pop } from './props.js';
export const DUR = 7.2;
// starts of the five lines: train, boss, "What about summer?", squints, "Bring ice."
const L = [0, 1.99, 3.36, 4.31, 5.75], B = { go: .12, wipe: L[1] + .22, point: L[2] + .05, sun: L[2] + .3, squint: L[3] + .2, ice: L[4] };
const WORDS = [['The train', 0], ['glides', .24], ['over', .62], ['without', .88], ['a sound', 1.16], ['The boss', L[1]], ['wipes', L[1] + .23], ['his', L[1] + .47], ['forehead', L[1] + .66], ['What about', L[2]], ['summer?', L[2] + .38], ['The man', L[3]], ['squints', L[3] + .22], ['at', L[3] + .64], ['the sun', L[3] + .8], ['Bring', L[4]], ['ice', L[4] + .46], ['', 6.95]];
const K = [[0, [.95, 1.42, 6.2], [.5, 1.25, .8], .8, 4.4], [.5, [-2.55, 1.35, 4.8], [.3, 1.22, .3], -2, 5.0], [1.8, [-2.35, 1.2, 4.45], [.2, 1.2, .2], 1, 4.6], [2.14, [.12, 1.52, 4.75], [.36, 1.46, 1.1], 1.8, 3.6], [3.3, [.2, 1.46, 4.4], [.42, 1.46, 1.1], -.6, 3.3], [3.75, [.06, 1.3, 5.3], [.26, 1.86, 1.0], -1.6, 4.3], [4.3, [.04, 1.28, 5.15], [.26, 1.86, 1.0], -.6, 4.2], [4.65, [-.12, 1.42, 4.35], [-.24, 1.84, .7], 1.6, 3.5], [5.62, [-.16, 1.42, 4.1], [-.24, 1.84, .7], -.2, 3.3], [6.0, [.62, 1.04, 3.08], [-.24, 1.0, .1], 1.6, 3.0], [DUR, [.62, 1.02, 3.0], [-.24, .98, .1], 2.2, 3.0]];

const { scene, camera, setNight, fly, finish } = await makeStage(), Y = buildYard(scene, { leftRail: [] }), { D } = Y, dark = C('#2d3046'), gold = C('#f0b93a'), snow = C('#f3f7ff');
[Y.can, Y.match, Y.stream, Y.handRope, ...Y.drops, ...Y.bangs].forEach((o) => { o.visible = false; }); Y.card.material = Y.n0;
Y.swap(Y.layRope, Y.ropeGeo(Array.from({ length: 11 }, (_, i) => Y.ropeAt(lerp(.28, Y.Z0, i / 10))), .03, 40));
const { RAIL, CUT, halves } = makeSplitRail(D); halves.forEach((h) => { h.position.set(RAIL, 0, CUT); h.userData.face.visible = false; });
const plate = new THREE.Group(); D.add(plate); plate.position.set(RAIL, .222, CUT); for (const s of [-1, 1]) add(plate, box(.035, .1, .72), C('#5c6f9c'), s * .045, 0, 0); for (const s of [-1, 1]) for (const z of [-.26, -.1, .1, .26]) add(plate, cyl(.034, .034, .05, 6), gold, s * .085, 0, z, [0, 0, Math.PI / 2]);
const train = makeTrain(scene, 2), { sunG, rays } = makeSun(D);
const hanky = new THREE.Group(); D.add(hanky); add(hanky, box(.24, .17, .05), C('#ffffff')); for (const s of [-1, 1]) { add(hanky, box(.24, .028, .054), C('#d9463a'), 0, s * .045, 0); add(hanky, box(.028, .17, .054), C('#d9463a'), s * .06, 0, 0); }
const sweat = Array.from({ length: 6 }, () => { const m = add(D, ball(.03, 10), toon({ color: '#7fd0ff', emissive: '#3aa0ff', emissiveIntensity: .3 })); m.scale.y = 1.5; m.castShadow = false; return m; });
// the ICE can, built like the kerosene can
const can = new THREE.Group(); D.add(can); const blue = C('#3b8fd9'); add(can, box(.3, .38, .16), blue, 0, -.24, 0); add(can, new THREE.TorusGeometry(.075, .018, 8, 14, Math.PI), dark, 0, -.05, 0); add(can, cyl(.05, .045, .17), gold, .15, -.03, 0, [0, 0, -.75]); add(can, new THREE.PlaneGeometry(.27, .16), toon({ map: X.tex(X.sign(540, 320, (c, w, h) => X.fit(c, 'ICE', w / 2, h / 2 + 10, w * .7, 200, '#2f6fc0'), '#fff6e2', '#2d3046')) }), 0, -.25, .083).castShadow = false;
const iceM = toon({ color: '#c4ebff', emissive: '#7fcaff', emissiveIntensity: .25 }), cubes = Array.from({ length: 9 }, () => { const m = add(D, box(.075, .075, .075), iceM); m.castShadow = false; return m; }), pile = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, q = i < 7 ? .12 : .05; return add(D, box(.09, .09, .09), iceM, Y.bucket.position.x + Math.cos(a) * q, .4 + (i > 6 ? .07 : 0), Y.bucket.position.z + Math.sin(a) * q, [i, i * 2, i * .7]); });
const man = new Actor(scene, CAST.man), boss = new Actor(scene, CAST.boss), ex1 = new Actor(scene, CAST.ex1), ex2 = new Actor(scene, CAST.ex2);
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), M4 = new THREE.Matrix4();

window.DUR = DUR;
window.renderAt = (t) => {
  const focus = fly(K, t); setNight(0); burn(Y, t, 0);
  Y.greenLamp.scale.setScalar(t > B.go - .06 ? 1.5 : .7); Y.redLamp.scale.setScalar(t > B.go - .06 ? .7 : 1.3);
  // the train rolls through on the closed joint: no bounce at all
  const u = Math.max(0, t - B.go), z = -9.27 + 34 * (u / 1.75) ** 1.5, on = z < 27; train.userData.tick(t, z, on, .35); train.rotation.z = 0; train.position.y = 0; if (t > 2.6) train.userData.tick(t, 60, false);
  // sun
  const su = clamp((t - B.sun) / .38); sunG.visible = t > B.sun; sunG.position.set(1.35, lerp(-2, 8.1, ease(su)) + .5 * Math.sin(clamp((t - B.sun - .32) / .3) * Math.PI), -12); sunG.scale.setScalar(2.1 + .08 * Math.sin(t * 12)); sunG.lookAt(camera.position); rays.rotation.z = t * 1.2;
  const melt = ramp(t, B.sun + .2, 5.6); Y.sm.scale.set(1.3 + .3 * melt, .45 - .3 * melt, 1.3 + .3 * melt); Y.smH.rotation.z = -.6 - .4 * melt;
  // man
  const ice = t > B.ice - .1, inn = ramp(t, 1.7, 2.1), go = ramp(t, .1, .4); let x, zz, o, y = 0; const k = ramp(t, B.ice - .12, B.ice + .22);
  if (t < 1.75) { x = lerp(.14, -.62, go); zz = lerp(2.0, .1, go); y = .3 * Math.sin(go * Math.PI); o = { expr: t < .5 ? 'grin' : 'beam', look: .9, L: mix('hip', 'hang', go), R: t < .55 ? 'up' : mix('up', 'mouth', ramp(t, .55, .8)), headTilt: q2(4 * Math.sin(t * 4)) }; }
  else { x = lerp(lerp(-.62, -.36, inn), -.6, k); zz = lerp(lerp(.1, .8, inn), 0, k); const sq = t > B.squint; o = ice ? { expr: 'smirk', look: .7, L: 'hang', R: mix('up', 'staff', 1), headTilt: q2(5 + 2 * Math.sin((t - DUR) * 4)) } : { expr: t < 3.3 ? 'smirk' : t < B.squint - .1 ? 'think' : 'stern', look: t < B.sun ? .9 : .7, L: 'hip', R: sq ? mix('hang', 'up', ramp(t, B.squint - .1, B.squint + .15)) : 'hang', headTilt: q2(sq ? -8 + 1.5 * Math.sin(t * 5) : 3 * Math.sin(t * 3)) };
    if (ice) o.R = k < 1 ? mix('up', 'staff', k) : mix('staff', 'point', .32 + .08 * Math.sin((t - DUR) * 7)); if (t > B.ice && t < B.ice + .92) o.talk = t < B.ice + .3 || t > B.ice + .46 ? flap(t) : 0; }
  man.set({ ...o, blink: t > B.squint - .1 && !ice ? false : blink(t, .4) }, x, y, zz, camera, 0, 0);
  const mh = ice ? hand(man, 1, o.R) : new THREE.Vector3(), cs = ramp(t, B.ice + .02, B.ice + .2); can.visible = cs > .02; can.scale.setScalar(Math.max(.01, cs)); can.position.copy(mh); can.rotation.set(0, 0, -.62 * ramp(t, B.ice + .15, B.ice + .4) - .1 * Math.sin((t - DUR) * 7));
  const pour = t > B.ice + .3; Y.bucket.visible = t > 2.2; const s = new THREE.Vector3(.23, .035, 0).applyEuler(can.rotation).add(can.position); cubes.forEach((m, i) => { const w = ((t - B.ice - .3) * 2.6 + i / 9); const q = w % 1; m.visible = pour && w > i / 9 + .0 && q < .98; m.position.set(lerp(s.x, Y.bucket.position.x + ((i * 7) % 5 - 2) * .04, Math.min(1, q * 1.3)), s.y + .1 * q - (s.y + .1 - .44) * q * q, lerp(s.z, Y.bucket.position.z, q)); m.rotation.set(t * 9 + i, t * 7 + i * 2, i); });
  pile.forEach((m, i) => { const a = pop(t, B.ice + .5 + i * .07, .12); m.visible = a > .02; m.scale.setScalar(Math.max(.01, a)); });
  // boss
  const wp = t > B.wipe && t < L[2], ask = t > L[2] && t < L[2] + .86, bi = ramp(t, 1.78, 2.1), bx = ice ? lerp(.62, .02, k) : lerp(-.9, .62, bi), bz = ice ? lerp(1.1, -2.1, k) : lerp(-.6, 1.1, bi), gy = ice ? .14 * (1 - k) : .14 * bi, sw = .5 + .5 * Math.sin((t - B.wipe) * 13);
  boss.set({ expr: t < 1.7 ? 'shock' : t < B.wipe + .35 ? 'nervous' : t < L[2] - .15 ? 'smile' : t < L[2] ? 'think' : t < 4.2 ? 'nervous' : t < B.ice + .5 ? 'think' : 'shock', look: ice ? -.8 : t < L[2] ? -.1 : t < 3.75 ? -.7 : .4, L: ice ? 'hip' : t < L[2] ? 'hip' : 'hang', R: ice ? mix('up', 'mouth', ramp(t, B.ice + .5, B.ice + .7)) : wp ? mix('up', 'mouth', .12 + .16 * sw) : t > L[2] - .1 ? mix('holdUp', 'up', .7 + .3 * Math.sin(t * 9)) : 'hang', talk: ask ? flap(t) : undefined, headTilt: q2(wp ? 5 * Math.sin((t - B.wipe) * 13) : ask ? 6 * Math.sin(t * 15) : 2 * Math.sin(t * 4)), blink: blink(t, 1.3), walk: bi > 0 && bi < 1 ? q2((t * 3.4) % 1) : undefined }, bx, gy, bz, camera, 0, gy); boss.m.visible = boss.b.visible = t < .45 || t > 1.72; if (t < .45) { const j = ramp(t, .08, .4); boss.set({ expr: 'shock', look: -.6, L: 'up', R: 'up' }, lerp(1.5, -1.5, j), .14 * (1 - j) + .45 * Math.sin(j * Math.PI), lerp(.2, -.2, j), camera, 0, .14 * (1 - j)); }
  hanky.visible = wp || (t >= L[2] && t < L[2] + .1); if (hanky.visible) { const h = boss.at(lerp(62, -30, sw), -598, .1); hanky.position.copy(h); hanky.rotation.set(0, 0, .5 * (sw - .5)); }
  sweat.forEach((m, i) => { const q = (t - B.wipe - i * .12) / .45, a = Math.PI * (.15 + .7 * (i % 3) / 2) * (i % 2 ? 1 : 1); m.visible = wp && q > 0 && q < 1; if (m.visible) { m.position.copy(boss.at(0, -600, .12)); m.position.x += Math.cos(a) * (.2 + q * .45); m.position.y += .1 + Math.sin(a) * q * .5 - .5 * q * q; m.rotation.z = Math.cos(a); } });
  const loop = ice ? k : 0; ex1.set({ expr: t < 1.8 ? 'beam' : loop > .5 ? 'smile' : 'grin', look: .5, L: 'hang', R: 'up', blink: blink(t) }, -1.32, t < 1.8 ? .1 * Math.abs(Math.sin(t * 9)) : 0, -4.6, camera, 0, 0); ex2.set({ expr: 'laugh', look: .6, L: 'hip', R: mix('hang', 'thumb', .5 + .5 * Math.sin(t * 5)) }, -.66, 0, -5.6, camera, .03 * Math.sin(t * 6), 0);
  Y.breath.forEach((b, i) => { b.visible = false; if (i < 5 && ice) { const w = ((t - DUR) * .9 + (i % 5) * .09 + 10) % 1; b.visible = w < .55; b.position.copy(man.at(70 + w * 190, -486 - w * 25, .1)); b.scale.setScalar(Math.max(.01, Math.sin(w / .55 * Math.PI)) * (.6 + (i % 3) * .3)); } });
  // snow: swirls sideways as the train passes
  const gust = 5 * ramp(t, .8, 1.8); Y.fl.forEach((f, i) => { const yy = ((f[1] - (t - DUR) * f[4]) % 6 + 6) % 6, xx = ((f[0] + 4 + .2 * Math.sin((t - DUR) * 1.2 + f[3]) - (5 - gust) * .6) % 9 + 9) % 9 - 4; M4.makeTranslation(xx, f[2] > camera.position.z - 1.7 ? -9 : yy, f[2]); Y.flakes.setMatrixAt(i, M4); }); Y.flakes.instanceMatrix.needsUpdate = true;
  Y.chim.forEach((c) => { const w = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - w * 1.4, 6 + w * 3, -7.8); c.m.scale.setScalar((.4 + w) * Math.min(1, (1 - w) * 3)); }); Y.bird.position.set(-3 + (t - 2) * .75, 4.6 + .25 * Math.sin(t * 2), -5); Y.wings.forEach((g) => { g.rotation.x = g.userData.s * .8 * Math.sin(t * 17); });
  return finish(focus, WORDS, t);
};
window.ready = true;
