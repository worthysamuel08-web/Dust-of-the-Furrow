// Scene 1: the engineer has a pitch-black tunnel painted cobalt blue while two foremen laugh at him. Beats are word times of the narration.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor, hand, flap } from '../lib.js';
import { makeTube, wallAt, STRIP } from './tube.js';
import { CAST } from './cast.js';
const WORDS = [['In', 0], ['1890,', .12], ['', .7], ['an', .8], ['engineer', .9], ['building', 1.18], ['London’s', 1.52], ['first', 1.98], ['deep', 2.18], ['underground', 2.46], ['railway', 2.88], ['ordered', 3.3], ['thousands', 3.6], ['of', 3.98], ['gallons', 4.2], ['of', 4.48], ['bright', 4.66], ['blue', 4.84], ['paint...', 5.03], ['and', 5.32], ['coated', 5.5], ['the', 5.76], ['pitch-black', 5.92], ['tunnel', 6.36], ['walls.', 6.6], ['', 7.12], ['Workers', 7.27], ['thought', 7.56], ['he', 7.86], ['had', 8.02], ['lost', 8.13], ['his', 8.31], ['mind,', 8.48], ['wasting', 8.92], ['money', 9.2], ['painting', 9.45], ['walls', 9.72], ['nobody', 10.04], ['could', 10.3], ['even', 10.55], ['see', 10.72], ['in', 10.95], ['the', 11.08], ['dark.', 11.2], ['', 11.7]];
const K = [[0, [.1, 1.75, 2.75], [1.32, 2.0, .2], 2, 0], [1.5, [.25, 1.6, 4.5], [.34, 1.55, .3], 0, 0], [3.1, [.35, 1.62, 4.3], [.3, 1.52, .3], -1, 0], [4.1, [.75, 1.75, -.35], [-1.1, .95, -3.4], 1.5, 0], [5.2, [.65, 1.5, -1.1], [-1.15, .85, -4.6], 0, 0], [6.0, [.02, 1.75, 3.2], [0, 1.72, -6], 0, 0], [7.0, [0, 1.68, 2.5], [0, 1.72, -7], 0, 0], [7.75, [.1, 1.55, 4.9], [.06, 1.5, 0], -1, 0], [9.3, [.16, 1.52, 4.3], [.14, 1.5, 0], 1, 0], [10.4, [.0, 1.55, 4.4], [.0, 1.5, 0], 0, 0], [11.9, [-.45, 1.58, 3.1], [-.55, 1.52, 0], 0, 0]];
const S = await makeTube(), { scene, camera, fly, finish, cast, U } = S;
const F = (t) => 2.75 + STRIP * (t * 1.15) + 30 * ramp(t, 5.35, 7.35), B = []; for (let i = 0; i < 9; i++) { B.push([-1.5, .02, -2 - i * .8, i]); if (i < 8 && i % 4 !== 3) B.push([-1.5, .94, -2.4 - i * .8, i * 2]); } B.push([-.86, .02, -2.6, 3], [-.88, .02, -4.3, 1]); S.barrels(B);
const [eng, f1, f2, w1, w2, w3] = cast(...['eng', 'fore1', 'fore2', 'w1', 'w2', 'w3'].map((k) => new Actor(scene, CAST[k]))), r1 = S.roller(), r2 = S.roller();
const lamp = S.makeLantern(.4); scene.add(lamp); const glow = new THREE.PointLight('#ffae5c', 12, 9, 1.6); scene.add(glow);
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), tint = (a, k) => a.m.material.color.setRGB(k, k * lerp(.86, .98, clamp(k)), k * lerp(1.0, .92, clamp(k)));
window.DUR = 11.9;
window.renderAt = (t) => {
  fly(K, t); const f = F(t), laugh = ramp(t, 7.1, 7.5), dark = ramp(t, 10.2, 10.95), lit = lerp(1, .015, dark), relit = 0; U.f.value = f; S.flick(t, lit); U.glow.value = .5 * lerp(1, .0, dark); S.key.intensity = 42 * lerp(1, .02, dark); S.day.intensity = 130 * lerp(1, .12, dark); scene.environmentIntensity = .22 * lerp(1, .1, dark);
  // painters: one stroke per strip, floor to crown, stepping along; they sprint when the narrator says "coated"
  const run = ramp(t, 5.3, 5.7), u = f / STRIP % 1, zP = S.z0 - (Math.floor(f / STRIP) + .5) * STRIP, zb = S.z0 - f, k = t < 5.35 ? u : .3 + .3 * Math.sin(t * 22), arm = mix('point', 'up', .1 + k * 1.5);
  w1.set({ expr: t < 5.3 ? 'smile' : 'shock', look: .8, L: 'hip', R: arm, headTilt: q2(4 * Math.sin(t * 6)), blink: blink(t), walk: run > .3 ? q2(t * 3 % 1) : null }, 1.0, 0, zb + .05, camera, .03 * Math.sin(t * 6), .09); r1(hand(w1, 1, arm), 1, k, t < 5.35 ? zP : zb);
  const k2 = t < 5.35 ? u : .3 + .3 * Math.sin(t * 22 + 1), arm2 = mix('point', 'up', .1 + k2 * 1.5); w2.set({ expr: t < 5.3 ? 'neutral' : 'shock', look: -.8, L: arm2, R: 'hip', headTilt: q2(4 * Math.sin(t * 6 + 2)), blink: blink(t, 1), walk: run > .3 ? q2((t * 3 + .4) % 1) : null }, -.98, 0, zb - .05, camera, -.03 * Math.sin(t * 6), .09); r2(hand(w2, -1, arm2), -1, k2, t < 5.35 ? zP : zb);
  w3.m.visible = w3.b.visible = t < 5.6; w3.set({ expr: 'beam', look: -.4, L: 'hip', R: mix('hip', 'wave', .5 + .5 * Math.sin(t * 7)), blink: blink(t, .7), headTilt: q2(5 * Math.sin(t * 5)) }, -.32, .1, -4.5, camera, 0, .1);
  // the engineer with his lantern: proud, then left alone holding the only light
  const back = t > 5.25, ex = back ? -.74 : -.1, ez = back ? .15 : 1.0, Lp = mix('holdUp', 'wave', .25 + .12 * Math.sin(t * 3)); eng.m.visible = eng.b.visible = t < 4.6 || t > 7.2;
  eng.set({ expr: t < 1.2 ? 'grin' : t < 3.3 ? 'beam' : t < 5 ? 'laugh' : t < 9 ? 'smile' : dark > .5 ? 'sly' : 'smugsmile', look: t < 5 ? .7 : .3, L: Lp, R: t > 1.4 && t < 3.6 ? mix('hip', 'point', ramp(t, 1.4, 1.8)) : 'hip', headTilt: q2(4 * Math.sin(t * 4)), blink: blink(t, .4), squash: q2(.012 * Math.sin(t * 6)) }, ex, .1, ez, camera, .015 * Math.sin(t * 2.4), .1);
  const h = hand(eng, -1, Lp); lamp.visible = eng.m.visible; lamp.position.set(h.x, h.y - .41, h.z + .03); lamp.rotation.z = .1 * Math.sin(t * 3.3); glow.position.set(h.x, h.y - .2, h.z + .35); glow.intensity = (eng.m.visible ? 1 : 0) * lerp(12, 5, dark) * (.94 + .06 * Math.sin(t * 17));
  // the laughing foremen
  const on = t > 6.96; for (const a of [f1, f2]) a.m.visible = a.b.visible = on; if (on) { const b = (s, o) => .5 + .5 * Math.sin(t * s + o), hush = dark > .45; f1.set({ expr: hush ? 'shock' : 'laugh', look: -.7, L: hush ? 'holdUp' : mix('point', 'wave', .25 * b(13, 0)), R: hush ? 'holdUp' : 'hip', headTilt: q2(hush ? 0 : 8 * Math.sin(t * 13)), squash: q2(hush ? 0 : .03 * Math.sin(t * 26)) }, lerp(1.15, .08, ramp(t, 6.98, 7.3)), .1 + .02 * Math.abs(Math.sin(t * 13)) * (hush ? 0 : 1), .5, camera, 0, .1);
    f2.set({ expr: hush ? 'nervous' : 'laugh', look: -.6, L: hush ? 'hold' : mix('hip', 'mouth', b(6, 1)), R: hush ? 'hold' : mix('hold', 'wave', .3 * b(12, 2)), headTilt: q2(hush ? 0 : 9 * Math.sin(t * 12 + 1)), squash: q2(hush ? 0 : .03 * Math.sin(t * 24 + 1)) }, .8, .1, .1, camera, 0, .1); }
  const T = lerp(.96, .3, dark); tint(eng, lerp(.97, .8, dark)); tint(f1, lerp(.96, .5, dark)); tint(f2, lerp(.94, .4, dark)); tint(w1, T); tint(w2, T); tint(w3, .9);
  return finish(WORDS, t);
};
window.renderAt(0); window.ready = true;
