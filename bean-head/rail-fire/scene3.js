// Scene 3: "So weld in more steel!" ... "It's too cold." A freezing bar yanks two workers together, then the old gappy track.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, lerp, ease, ramp, toon, C, tm, add, box, cyl, ball, bar, board, bake, Actor, flap } from '../lib.js';
import { makeStage, CAST, burn } from './stage.js';
import { buildYard } from './yard.js';
import { makeTrain } from './train.js';
import { buildFarm, rideCar, farmLife, hits } from './farm.js';
import { makeThermo, level, makeArrow, pop } from './props.js';
export const DUR = 11.9;
const B = { drop: 1.2, thud: 1.42, man: 2.1, cold: 4.12, demo: 4.95, freeze: 5.62, bonk: 6.62, wipe: 7.22, wheels: 9.55 }, V = 4.2;
const WORDS = [['So weld', 0], ['in more', .3], ['steel!', .62], ['yells', 1.16], ['the boss', 1.42], ['The rail', 2.16], ['isn\u2019t', 2.38], ['too short', 2.7], ['says', 3.28], ['the man', 3.42], ['It\u2019s', 4.04], ['too cold', 4.16], ['You see,', 5.03], ['steel', 5.58], ['shrinks', 5.88], ['when it', 6.26], ['freezes', 6.56], ['Old tracks', 7.26], ['left', 7.6], ['a gap', 7.92], ['at every', 8.34], ['joint', 8.84], ['Wheels', 9.51], ['hit', 9.76], ['every one', 9.94], ['Clickety', 10.74], ['clack!', 11.1], ['', 11.75]];
const K1 = [
  [0, [.98, 1.3, 6.2], [1.0, 1.5, 0], .8, 6.4], [.35, [1.2, 1.6, 5.7], [1.5, 1.66, 1.5], -1.8, 4.2], [1.12, [1.32, 1.52, 5.3], [1.52, 1.62, 1.5], .4, 3.8], [1.45, [1.15, 1.35, 5.4], [1.46, 1.3, 1.6], 1.6, 3.8], [1.85, [1.05, 1.36, 5.5], [1.42, 1.32, 1.6], 1, 3.9],
  [2.25, [.3, 1.42, 5.3], [.02, 1.36, 1.1], -1.6, 4.2], [3.95, [.42, 1.36, 4.95], [.06, 1.34, 1.1], .8, 3.9], [4.3, [.5, 1.46, 5.6], [.2, 1.4, .8], -.8, 4.7], [4.95, [.46, 1.44, 5.4], [.2, 1.4, .8], .2, 4.5],
  [5.35, [.72, 1.42, 7.2], [.75, 1.3, 2.5], 1.4, 4.7], [6.4, [.78, 1.36, 6.7], [.75, 1.3, 2.5], -.6, 4.2], [6.72, [.75, 1.46, 5.9], [.75, 1.42, 2.5], -1.8, 3.4], [7.22, [.75, 1.46, 5.7], [.75, 1.42, 2.5], -1, 3.2]];

const { scene, camera, setNight, fly, finish } = await makeStage();
const yard = new THREE.Group(), old = new THREE.Group(); scene.add(yard, old);
const Y = buildYard(yard), { D } = Y, dark = C('#2d3046'), snow = C('#f3f7ff'), wood = tm(X.wood(24, 34)), gold = C('#f0b93a'), steel = C('#8793ab'), rust = C('#9a5a3c'), shine = C('#eef4ff');
[Y.can, Y.bucket, Y.match, Y.stream, Y.handRope, ...Y.drops, ...Y.bangs, ...Y.breath].forEach((o) => { o.visible = false; });
Y.swap(Y.layRope, Y.ropeGeo(Array.from({ length: 11 }, (_, i) => Y.ropeAt(lerp(.28, Y.Z0, i / 10))), .03, 40)); Y.card.material = Y.n0; Y.sm.scale.set(1.25, .58, 1.25); Y.smH.rotation.z = -.5;
const train = makeTrain(yard), { th, merc } = makeThermo(D); th.position.set(.72, 0, .45); level(merc, .14); for (let i = 0; i < 9; i++) add(th, new THREE.ConeGeometry(.035, .2 + (i % 3) * .1, 6), C('#c9ecff'), -.38 + i * .095, .62, .08, [Math.PI, 0, 0]);
// the boss's bright idea
const slab = new THREE.Group(); D.add(slab); add(slab, box(1.02, .32, .26), steel); add(slab, box(1.06, .06, .3), shine, 0, .16, 0); board(slab, X.sign(900, 260, (c, w, h) => X.fit(c, 'MORE STEEL', w / 2, h / 2 + 6, w * .86, 150, '#d9463a')), .9, .24, 0, -.01, .12);
const dust = Array.from({ length: 12 }, () => { const m = add(D, ball(.11, 10), snow); m.castShadow = false; return m; });
// the freezing bar: a short piece of rail held by two workers, a snow cloud over it
const barG = new THREE.Group(); D.add(barG); const barM = toon({ color: '#ff9a5a' }), barT = toon({ color: '#ffe0c0' }); add(barG, box(1, .05, .2), barM, 0, -.09, 0); add(barG, box(1, .14, .05), barM); add(barG, box(1, .07, .11), barM, 0, .09, 0); add(barG, box(1, .012, .07), barT, 0, .13, 0);
const icic = Array.from({ length: 9 }, (_, i) => add(D, new THREE.ConeGeometry(.03, .16 + (i * 7 % 4) * .05, 6), C('#c9ecff'), 0, 0, 0, [Math.PI, 0, 0]));
const cloud = new THREE.Group(); D.add(cloud); [[0, 0, .3], [-.32, -.04, .22], [.33, -.03, .24], [-.13, .15, .22], [.16, .17, .2]].forEach(([x, y, s]) => add(cloud, ball(s, 16), C('#dfe8ff'), x, y, 0)); const cs = Array.from({ length: 18 }, () => { const m = add(D, ball(.028, 8), snow); m.castShadow = false; return m; });
const squeeze = [makeArrow(D), makeArrow(D)], starM = new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false }), starS = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .035 : .08; starS[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const stars = Array.from({ length: 7 }, () => { const m = add(D, new THREE.ExtrudeGeometry(starS, { depth: .025, bevelEnabled: false }), starM); m.castShadow = false; return m; });
// steam that rolls over the lens to change place without a cut
const steam = Array.from({ length: 22 }, (_, i) => { const m = add(scene, ball(.2, 14), C(i % 3 ? '#f1ecfa' : '#dcd4ee')); m.castShadow = m.receiveShadow = false; return m; });

const F = buildFarm(old), { gapArrows } = F;

const man = new Actor(yard, CAST.man), boss = new Actor(yard, CAST.boss), ex1 = new Actor(yard, CAST.ex1), ex2 = new Actor(yard, CAST.ex2);
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), M4 = new THREE.Matrix4(), v3 = new THREE.Vector3(), hot = new THREE.Color('#ff9a5a'), icy = new THREE.Color('#7fb4ff');

window.DUR = DUR;
window.renderAt = (t) => {
  const A = t < B.wipe; yard.visible = A; old.visible = !A; const cx = 1.0 - V * (t - 10); let focus;
  if (A) focus = fly(K1, t, .03 * Math.exp(-Math.max(0, t - B.thud) * 7) * (t > B.thud) + .02 * Math.exp(-Math.max(0, t - B.bonk) * 7) * (t > B.bonk) + .012 * (t < 1.05)); else {
    const K2 = [[B.wipe, [-1.75, 1.15, 3.1], [1.0, .3, .3], 1.6, 3.6], [9.3, [-1.3, .92, 2.8], [1.25, .34, .3], -.8, 3.4], [9.72, [cx - .8, .62, 3.5], [cx + .1, .58, .7], -2.2, 2.9], [10.62, [cx - .3, .52, 3.1], [cx, .5, .7], 1, 2.45], [10.98, [cx - 1.0, 1.75, 6.4], [cx, 1.62, 0], 2.2, 6.4], [DUR, [cx - .5, 1.65, 6.1], [cx, 1.62, 0], -1, 6.1]];
    focus = fly(K2, t, t > 9.6 ? .012 * Math.exp(-hits(cx - .55) * 14) : 0); }
  const night = A ? .78 * ramp(t, B.demo - .05, B.demo + .4) : 0; setNight(q2(night));
  if (A) {
    burn(Y, t, 1 - .5 * night); Y.fires.forEach((f) => { if (Math.abs(f.z - 1.3) < 1.4) f.g.scale.multiplyScalar(.42); }); Y.redLamp.scale.setScalar(Math.sin(t * 14) > 0 ? 1.4 : 1); Y.greenLamp.scale.setScalar(.7);
    const br = 1 - ramp(t, 0, .45); train.userData.tick(t, -9.5 + .35 * ramp(t, 0, .4) - .12 * ramp(t, .4, .75), true, br * .9 + .04); train.rotation.x = -.03 * Math.sin(clamp(t / .7) * Math.PI);
    // boss: marches up with his slab, then drops it on his own foot
    const go = ramp(t, 0, .3), bx = lerp(2.02, 1.52, go), bz = lerp(.1, 1.5, go), sh = t > .02 && t < 1.05, ow = t > B.thud, hop = ow && t < 4 ? Math.abs(Math.sin((t - B.thud) * 11)) * .15 * Math.exp(-(t - B.thud) * .9) : 0;
    const off = ramp(t, 4.3, 4.9); boss.set({ expr: t < .06 ? 'shock' : t < 1.12 ? 'angry' : t < B.thud ? 'shock' : t < 2.4 ? 'shock' : t < 4 ? 'nervous' : 'think', look: sh ? 0 : ow ? -.2 : -.6, L: ow ? mix('up', 'mouth', ramp(t, B.thud, 1.6)) : 'up', R: ow ? mix('up', 'hang', ramp(t, B.thud, 1.6)) : 'up', talk: sh ? flap(t) : undefined, headTilt: q2(sh ? 4 * Math.sin(t * 26) : ow ? 9 * Math.sin(t * 13) * Math.exp(-(t - B.thud)) : 0), walk: go < 1 ? q2((t * 3.4) % 1) : undefined, blink: blink(t, 1) }, lerp(bx, 2.35, off), .14 + hop + (sh ? .05 * Math.abs(Math.sin(t * 10)) : 0), lerp(bz, .2, off), camera, ow ? .06 * Math.sin(t * 11) * Math.exp(-(t - B.thud)) : -.03, .14);
    slab.visible = t > .1 && t < 5.2; if (t < B.drop) { v3.copy(boss.at(0, -716, -.02)); slab.position.copy(v3); slab.rotation.set(0, 0, .06 * Math.sin(t * 13)); slab.scale.setScalar(Math.max(.01, pop(t, .1, .14))); } else { const u = clamp((t - B.drop) / (B.thud - B.drop)); slab.scale.setScalar(1); slab.position.set(bx - .02, lerp(2.2, .32, u * u) + (u >= 1 ? .1 * Math.max(0, Math.sin((t - B.thud) * 16)) * Math.exp(-(t - B.thud) * 9) : 0), bz + .34); slab.rotation.set(0, 0, .05 - .13 * u); slab.position.y -= 1.2 * ramp(t, 4.85, 5.15); }
    dust.forEach((d, i) => { const u = (t - B.thud) / .55, a = i / 12 * Math.PI * 2; d.visible = u > 0 && u < 1; d.position.set(bx + Math.cos(a) * u * .8, .2 + .3 * Math.sin(u * Math.PI) * (.5 + (i % 3) * .3), bz + .3 + Math.sin(a) * .35 * u); d.scale.setScalar(Math.max(.01, 1 - u)); });
    // man: calm, corrects him, then the thermometer
    const m2 = ramp(t, 1.5, 1.95), tk = (t > B.man + .06 && t < 3.2) || (t > 4.03 && t < 4.85), cold = t > B.cold - .1; man.set({ expr: t < .3 ? 'shock' : t < 1.4 ? 'bored' : t < 2.1 ? 'smirk' : t < 3.2 ? 'smile' : t < 4 ? 'smugsmile' : t < 4.9 ? 'stern' : 'smirk', look: t < 1.9 ? .9 : t < 3.3 ? .5 : cold ? .9 : 0, L: 'hip', R: t < 2.1 ? 'chin' : t < 3.9 ? mix('chin', 'point', ramp(t, 2.1, 2.35) * (.88 + .12 * Math.sin(t * 16))) : mix('point', 'thumb', ramp(t, 3.95, 4.15)), talk: tk ? flap(t) : undefined, headTilt: q2(tk ? 5 * Math.sin(t * 9) : 3 * Math.sin(t * 3)), blink: blink(t, .2) }, lerp(-.06, -.36, m2), 0, lerp(.1, 1.1, m2), camera, .015 * Math.sin(t * 4), 0);
    const up = clamp((t - B.cold + .06) / .26), sink = ramp(t, 4.95, 5.2); th.visible = up > 0 && sink < 1; th.position.y = -2.7 * (1 - ease(up)) + .16 * Math.sin(clamp((t - B.cold - .1) / .25) * Math.PI) - 2.8 * sink; th.rotation.z = .035 * Math.sin(t * 38) * (t < B.demo);
    // freezing bar
    const come = ramp(t, B.demo, B.demo + .36), f = ramp(t, B.freeze, B.bonk), jerk = t > B.freeze && t < B.bonk ? .012 * Math.sin(t * 70) : 0, L = lerp(1.56, .6, Math.floor(f * 5) / 5 * .5 + f * .5) + (t > B.bonk ? .05 * Math.sin((t - B.bonk) * 30) * Math.exp(-(t - B.bonk) * 7) : 0), ox = .75 + 3 * (1 - come), on = t > B.demo - .02, by = 1.05;
    barG.visible = on; barG.position.set(ox, by + jerk, 2.62); barG.scale.set(L + .12, 1, 1); barM.color.copy(hot).lerp(icy, ramp(t, 5.45, 6.2)); barT.color.set('#ffe0c0').lerp(new THREE.Color('#e6f6ff'), ramp(t, 5.45, 6.2));
    const hit = t > B.bonk, wk = come < 1 ? q2((t * 3.2) % 1) : undefined; [[ex1, -1], [ex2, 1]].forEach(([a, s]) => { const pull = t > B.freeze + .15 && !hit; a.set({ expr: !on ? 'nervous' : t < B.freeze ? (s < 0 ? 'smile' : 'grin') : t < 5.95 ? 'think' : !hit ? 'shock' : t < 6.8 ? 'shock' : 'nervous', look: on ? -s * .9 : .5, L: on ? 'hold' : 'hang', R: on ? 'hold' : 'hang', walk: on ? wk ?? (pull ? q2((t * 2.6) % 1) : undefined) : undefined, headTilt: q2(on ? (pull ? s * 9 : hit ? s * (8 + 7 * Math.sin((t - B.bonk) * 18) * Math.exp(-(t - B.bonk) * 3)) : 2 * Math.sin(t * 5)) : 0), blink: blink(t, s) }, on ? ox + s * (L / 2 + (hit ? .05 * Math.exp(-(t - B.bonk) * 6) : 0)) : s < 0 ? -1.32 : -.66, 0, on ? 2.45 : s < 0 ? -4.6 : -5.6, camera, pull ? s * .07 : 0, 0); });
    icic.forEach((m, i) => { const k = ramp(t, 5.7 + i * .05, 6.0 + i * .05); m.visible = on && k > .02; m.scale.setScalar(Math.max(.01, k)); m.position.set(ox + (i / 8 - .5) * L, by - .12 - .1 * k, 2.68); });
    const cl = pop(t, 5.2, .22); cloud.visible = cl > .02; cloud.scale.setScalar(Math.max(.01, cl)); cloud.position.set(.75, 2.3 + .03 * Math.sin(t * 5), 2.5); cs.forEach((m, i) => { const u = (t * 1.7 + i / 18) % 1; m.visible = cl > .8; m.position.set(.75 + ((i * 7) % 11 / 10 - .5) * .75, 2.1 - u * .95, 2.72); });
    squeeze.forEach((a, i) => { const s = i ? 1 : -1, k = pop(t, B.freeze + .18 + i * .05) * (1 - ramp(t, 6.75, 6.95)); a.visible = k > .02; a.scale.setScalar(Math.max(.01, k)); a.rotation.set(0, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2); a.position.set(.75 + s * (L / 2 + .04 + .06 * Math.sin(t * 16)), .72, 2.85); });
    stars.forEach((m, i) => { const u = (t - B.bonk) / .75, a = Math.PI * (.05 + .9 * i / 6); m.visible = u > 0 && u < 1; m.position.set(.75 + Math.cos(a) * (.2 + u * .55), 1.75 + Math.sin(a) * (.15 + u * .5), 2.75); m.rotation.z = t * 6 + i; m.scale.setScalar(Math.max(.01, 1.5 * (1 - u * u))); });
    Y.embers.forEach((e) => { e.m.visible = e.m.visible && t < B.demo; });
    Y.fl.forEach((k, i) => { const y = ((k[1] - t * k[4]) % 6 + 6) % 6; M4.makeTranslation(k[0] + .2 * Math.sin(t * 1.2 + k[3]), k[2] > camera.position.z - 1.7 ? -9 : y, k[2]); Y.flakes.setMatrixAt(i, M4); }); Y.flakes.instanceMatrix.needsUpdate = true;
    Y.chim.forEach((c) => { const u = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - u * 1.4, 6 + u * 3, -7.8); c.m.scale.setScalar((.4 + u) * Math.min(1, (1 - u) * 3)); }); Y.bird.position.set(-3 + t * .7, 4.5 + .25 * Math.sin(t * 2), -6); Y.wings.forEach((g) => { g.rotation.x = g.userData.s * .8 * Math.sin(t * 17); });
  } else {
    const T = [7.92, 8.3, 8.62, 8.86], gx = [.75, 2.25, 3.75, 5.25]; gapArrows.forEach((a, i) => { const k = pop(t, T[i]) * (1 - ramp(t, 9.35, 9.5)); a.visible = k > .02; a.scale.setScalar(Math.max(.01, k)); a.position.set(gx[i], .42 + .07 * Math.abs(Math.sin((t - T[i]) * 9)), .72); a.rotation.y = t * 3; });
    rideCar(F, t, cx, camera);
    farmLife(F, t);
  }
  // steam wipe
  const wv = t < B.wipe ? ramp(t, B.wipe - .3, B.wipe - .02) : 1 - ramp(t, B.wipe + .03, B.wipe + .36); steam.forEach((m, i) => { const d = clamp(wv * 1.5 - (i % 6) * .1); m.visible = d > .01; if (!m.visible) return; const col = i % 4, row = Math.floor(i / 4); v3.set((col - 1.5) * .13 + (row % 2) * .06, (row - 2.5) * .17 + (1 - wv) * (A ? -.35 : .35), -1); m.position.copy(v3).applyQuaternion(camera.quaternion).add(camera.position); m.scale.setScalar(Math.max(.01, d * .85)); });
  return finish(focus, WORDS, t);
};
window.ready = true;
