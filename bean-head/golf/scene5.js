// Scene 5: dents make the air hug the ball, so the hole behind it is tiny. Same tunnel as Scene 4, the two balls side by side.
// Beats are word times from temp-voice5.mp3.
import * as THREE from 'three';
import { Actor, ramp } from '../lib.js';
import { GOLFCAST } from './course.js';
import { makeTunnel, rim } from './tunnel.js';
import { dentBall, ballMat } from './real.js';
export const DUR = 3.8;
const B = { hug: 1.02, tiny: 1.86, long: 2.68 }, WORDS = [['But', .0], ['dents', .12], ['make', .36], ['the air', .62], ['hug', 1.04], ['the ball', 1.26], ['Tiny', 1.88], ['hole', 2.08], ['Long', 2.7], ['flight', 2.88], ['', 3.5]];
const K = [[0, [.75, .75, 5.0], [.2, .52, 0], -3, 0], [.75, [.5, .4, 4.9], [.22, .3, 0], 0, 0], [1.05, [.9, -.05, 4.5], [.2, -.05, 0], 2, 0], [1.6, [.6, -.3, 4.7], [.1, -.22, 0], 1, 0], [2.12, [-1.7, -1.0, 12.9], [-1.78, -1.3, 0], -1.4, 0], [2.68, [-1.7, -1.0, 12.4], [-1.76, -1.3, 0], .4, 0], [3.8, [-1.1, .3, 11.8], [-1.0, .35, 0], 2, 0]];
const { scene, camera, top, fly, draw, lerp, clamp, smoke } = await makeTunnel(), TILT = -.3, group = () => { const g = new THREE.Group(); g.rotation.z = TILT; scene.add(g); return g; };
// ours: beaten white paint. theirs: the chrome one from Scene 4
const G = group(), hero = new THREE.Mesh(dentBall(79, 1), ballMat(true)); hero.material.envMapIntensity = 2.6; hero.material.onBeforeCompile = rim(.35); hero.rotation.set(.1, -.35, 0); G.add(hero); const U = smoke(G, { sep: 132, hug: true, start: -.68, amp: .55, det: .33, fade: 1 });
const S = group(), chrome = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshPhysicalMaterial({ color: '#f4f6fb', metalness: 1, roughness: .035, clearcoat: 1, clearcoatRoughness: .02 })); chrome.material.onBeforeCompile = rim(); S.add(chrome); const V = smoke(S, { NF: 1100, fade: 1 });
const key = new THREE.DirectionalLight('#ffe6cc', 2.5); key.position.set(4, 5, 6); scene.add(key);
const man = new Actor(top, GOLFCAST.man, .62), rich = new Actor(top, GOLFCAST.rich, .62); for (const a of [man, rich]) { a.b.visible = false; a.m.material.toneMapped = false; }
const q2 = (v) => Math.round(v * 60) / 60, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), v3 = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), seat = (g) => v3.set(0, .97, .02).applyAxisAngle(Z, TILT).add(g.position);
window.DUR = DUR;
window.renderAt = (t) => {
  const go = Math.max(0, t - B.long), boost = go * go * 1.5 + .5 * ramp(t, B.long, B.long + .3), fall = go * go * 3.4 + .25 * Math.sin(t * 7) * ramp(t, 2, 2.4) * .2;
  fly(K, t, .006 + .03 * Math.exp(-go * 4) * (go > 0)); const along = (g, x, y, d) => g.position.set(x - Math.sin(TILT) * d, y + Math.cos(TILT) * d + .035 * Math.sin(t * 4 + x), 0);
  along(G, 0, 0, boost); along(S, -2.75, -.35, -fall); S.visible = t > 1.55;
  U.t.value = V.t.value = t + 6; U.head.value = lerp(3.2, 6.6, ramp(t, -.15, 1.25)) + 9 * ramp(t, 1.2, 2.2); V.head.value = 20; V.suck.value = ramp(t, B.long, B.long + .4) * .9;
  return draw(t, WORDS, () => {
    let p = seat(G); man.set({ pose: 'sit', expr: t < 1.0 ? 'smile' : t < B.long ? 'smirk' : 'laugh', look: t < 1 ? 0 : t < 2.0 ? .3 : -1, L: go > 0 ? mix('hip', 'wave', ramp(t, B.long, B.long + .25)) : 'hip', R: go > 0 ? 'up' : mix('hip', 'holdUp', ramp(t, .1, .4)), headTilt: q2(4 * Math.sin(t * 4)), squash: q2(.02 * Math.sin(t * 8)) }, p.x, p.y, p.z, camera, TILT + .03 * Math.sin(t * 7), -50);
    p = seat(S); rich.m.visible = S.visible; rich.set({ pose: 'sit', expr: t < B.long ? 'nervous' : 'shock', look: 1, L: mix('up', 'wave', .5 + .5 * Math.sin(t * 19)), R: mix('wave', 'up', .5 + .5 * Math.sin(t * 19)), headTilt: q2(7 * Math.sin(t * 9)), squash: q2(.03 * Math.sin(t * 12)) }, p.x, p.y, p.z, camera, TILT + .07 * Math.sin(t * 10), -49);
  });
};
window.ready = true;
