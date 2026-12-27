// Scene 4: air lets go of the smooth ball early, and the hole behind drags it back. Beats are word times from temp-voice4.mp3.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, toon, C, add, box, cyl, ball, Actor } from '../lib.js';
import { makeStage } from '../rail-fire/stage.js';
import { GOLFCAST } from './course.js';
import { mirrorEnv, textSign } from './fairway.js';
import { makeWind, makeSwirl, makeTwilight, NIGHT } from './wind.js';
export const DUR = 5.8;
const B = { go: .78, early: 1.68, hole: 2.85, drag: 4.36 }, WORDS = [['You see,', .02], ['air', .5], ['lets go', .62], ['of a', 1.02], ['smooth', 1.22], ['ball', 1.48], ['early', 1.7], ['That', 2.31], ['leaves', 2.48], ['a big', 2.7], ['hole', 2.98], ['behind it', 3.26], ['and the', 4.0], ['hole', 4.24], ['drags', 4.42], ['it back', 4.76], ['', 5.4]];
const TILT = -.32, K = [
  [0, [.5, .6, 5.6], [.24, .3, 0], 4, 5.2], [.55, [.3, .6, 7], [.16, .4, 0], 1, 6.5], [1.1, [.9, .55, 5.6], [.5, .42, 0], -2, 5.2], [1.6, [1.1, .05, 4.9], [.5, -.2, 0], -3.5, 4.1], [2.25, [1.0, -.06, 4.7], [.5, -.3, 0], -1, 4.0],
  [2.85, [-.4, -.6, 10.4], [-.42, -.75, 0], 1.6, 10], [3.95, [-.5, -.65, 9.9], [-.46, -.8, 0], -.8, 9.6], [4.5, [-.3, .1, 9.0], [-.3, -.6, 0], 2, 8.7], [5.8, [-.4, -.5, 8.7], [-.42, -1.0, 0], -1.2, 8.4]];
const { scene, camera, sun, setNight, fly, finish } = await makeStage(); setNight(.86); scene.fog.near = 60; scene.fog.far = 300; sun.position.set(5, 9, 10);
const sky = makeTwilight(scene), all = new THREE.Group(); scene.add(all); all.rotation.z = TILT; const wind = makeWind(all, { sep: 80, wide: 1.05, amp: .27, len: 5.2 });
const mats = ['smugsmile', 'nervous', 'shock'].map((e) => mirrorEnv(e, GOLFCAST.rich, NIGHT)), mb = add(all, ball(1, 72), mats[0]); mb.castShadow = false;
// the hole: a dark empty pocket, with air spinning in it
const pit = add(all, new THREE.SphereGeometry(1, 30, 20), new THREE.MeshBasicMaterial({ color: '#0b0628', transparent: true, opacity: .93, depthWrite: false, fog: false })); pit.castShadow = false; pit.userData.skip = true;
const swirls = [[-.5, -1.85, .4, 1], [.5, -2.05, .4, -1]].map(([x, y, r, d]) => { const g = makeSwirl(all, d > 0 ? '#ff4a58' : '#ff4a58', r); g.position.set(x, y, .35); g.userData = { x, y, d }; return g; });
const arrow = new THREE.Group(); all.add(arrow); { const m = toon({ color: '#ff3546', emissive: '#a00f28', emissiveIntensity: .5 }); add(arrow, box(.34, .8, .26), m, 0, .1, 0); add(arrow, new THREE.ConeGeometry(.46, .62, 4), m, 0, -.6, 0, [Math.PI, Math.PI / 4, 0]); }
const sparks = Array.from({ length: 14 }, (_, i) => { const m = add(all, new THREE.ConeGeometry(.045, .3, 4), new THREE.MeshBasicMaterial({ color: '#ffd23a', fog: false })); m.castShadow = false; m.userData = { s: i % 2 ? 1 : -1, a: (i >> 1) / 6 * Math.PI * 2 }; return m; });
const sg = new THREE.Group(); scene.add(sg); add(sg, cyl(.035, .035, 1.0, 8), C('#c8d2e4'), 0, -.55, 0); textSign(sg, 1.05, .74, 0, .2, .05, ['MIND', 'THE GAP'], ['#2d3046', '#d9463a'], null, '#ffd23a', '#2d3046', C('#2d3046'));
const rich = new Actor(scene, GOLFCAST.rich, .62); rich.b.visible = false; const q2 = (v) => Math.round(v * 60) / 60, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), v = new THREE.Vector3();
window.DUR = DUR;
window.renderAt = (t) => {
  const tug = t > B.drag ? ramp(t, B.drag, B.drag + .3) : 0, jerk = tug * Math.abs(Math.sin((t - B.drag) * 7.5)) * Math.exp(-(t - B.drag) * .9), focus = fly(K, t, .02 * Math.exp(-Math.max(0, t - B.go) * 10) * (t > B.go) + .035 * tug * Math.exp(-(t - B.drag) * 2.2));
  sky(t, [Math.sin(TILT), -Math.cos(TILT)], 8); const down = -.95 * ramp(t, B.drag, 5.7) - .28 * jerk; mb.position.set(0, .06 * Math.sin(t * 5) + down, 0); wind.G.position.copy(mb.position); mb.rotation.z = -TILT; mb.scale.set(1 - .04 * jerk, 1 + .07 * jerk, 1);
  mb.material = t < 1.7 ? mats[0] : t < 4.3 ? mats[1] : mats[2]; mb.material.envMapRotation.y = .1 * Math.sin(t * 2);
  wind.update(t, { head: ramp(t, -.15, 1.15) * .56 + ramp(t, 1.0, 2.75) * .44, mess: ramp(t, .9, 2.2), suck: tug });
  // where the air lets go
  sparks.forEach((m) => { const { s, a } = m.userData, u = clamp((t - B.go - .2) / .3), w = clamp((t - B.early) / .3), k = u > 0 && u < 1 ? u : w > 0 && w < 1 ? w : -1; m.visible = k >= 0; if (k < 0) return; const d = .12 + .38 * k; m.position.set(s * 1.05 + Math.cos(a) * d, .15 + Math.sin(a) * d + mb.position.y, .25); m.rotation.z = a - Math.PI / 2; m.scale.setScalar(1.25 - k * .8); });
  // the empty pocket behind it
  const h = ramp(t, B.hole - .55, B.hole + .35), br = 1 + .05 * Math.sin(t * 7); pit.visible = h > .01; pit.scale.set(1.2 * h * br * (1 - .22 * tug), 2.2 * h * (1 + .12 * jerk), .9 * h); pit.position.set(0, -.55 - 2.0 * h + mb.position.y * .8, -.15);
  swirls.forEach((g, i) => { const { x, y, d } = g.userData, u = ramp(t, B.hole - .35 + i * .13, B.hole + .1 + i * .13); g.visible = u > .01; g.scale.setScalar(Math.max(.01, u * (1 + .08 * Math.sin(t * 6 + i)))); g.position.set(x + .06 * Math.sin(t * 4 + i), y + mb.position.y + tug * .3, 1.15); g.rotation.z = d * t * 9; });
  arrow.visible = tug > .02; arrow.scale.setScalar(Math.max(.01, tug * (1 + .3 * jerk))); arrow.position.set(0, mb.position.y - 1.85 - .35 * jerk, 1.5);
  // a road sign drifts through the gap
  { const u = clamp((t - 3.05) / .3); sg.visible = u > 0; v.set(.1, -2.95 + .1 * Math.sin(t * 3) - Math.max(0, t - B.drag) ** 2 * 6, 1.9).applyAxisAngle(new THREE.Vector3(0, 0, 1), TILT); sg.position.copy(v); sg.rotation.set(0, .25 * Math.sin(t * 2.4), .14 * Math.sin(t * 3.4) + (1 - ease(u)) * 3); sg.scale.setScalar(Math.max(.01, ease(u) * (1 + .3 * Math.sin(u * Math.PI)))); }
  // the rich man rides along
  const wob = Math.sin(t * 9); v.set(0, .97 + mb.position.y - .05 * jerk, .02).applyAxisAngle(new THREE.Vector3(0, 0, 1), TILT);
  rich.set({ pose: 'sit', expr: t < 1.7 ? 'beam' : t < 2.6 ? 'think' : t < 4.0 ? 'nervous' : 'shock', look: t < 1.6 ? 0 : .8 * Math.sin(t * 1.4), L: t < 1.7 ? mix('up', 'wave', .5 + .5 * wob) : t < 4.2 ? 'hold' : mix('up', 'wave', .5 + .5 * Math.sin(t * 21)), R: t < 1.7 ? 'hip' : t < 4.2 ? 'holdUp' : mix('wave', 'up', .5 + .5 * Math.sin(t * 21)), headTilt: q2(4 * Math.sin(t * 4) + 9 * jerk), squash: q2(.02 * Math.sin(t * 8) - .06 * jerk) }, v.x, v.y, v.z, camera, TILT + .04 * wob + .12 * jerk, -50);
  return finish(focus, WORDS, t);
};
window.ready = true;
