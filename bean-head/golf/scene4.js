// Scene 4: air lets go of the smooth ball early, and the hole behind drags it back. Chrome ball, dusk sky, wind-tunnel smoke made of thousands of fine filaments.
// Beats are word times from temp-voice4.mp3.
import * as THREE from 'three';
import { Actor, ramp } from '../lib.js';
import { GOLFCAST } from './course.js';
import { makeTunnel, rim } from './tunnel.js';
export const DUR = 5.8;
const B = { early: 1.68, hole: 2.85, drag: 4.36 }, WORDS = [['You see,', .02], ['air', .5], ['lets go', .62], ['of a', 1.02], ['smooth', 1.22], ['ball', 1.48], ['early', 1.7], ['That', 2.31], ['leaves', 2.48], ['a big', 2.7], ['hole', 2.98], ['behind it', 3.26], ['and the', 4.0], ['hole', 4.24], ['drags', 4.42], ['it back', 4.76], ['', 5.4]];
const K = [[0, [.5, .75, 6.6], [.3, .5, 0], 3, 0], [.7, [.4, .6, 6.9], [.25, .45, 0], .5, 0], [1.35, [1.5, .35, 5.4], [.62, .2, 0], -3, 0], [2.3, [1.35, .0, 5.0], [.62, -.25, 0], -1, 0], [3.0, [-.4, -.5, 11.0], [-.38, -.85, 0], 1.4, 0], [4.1, [-.5, -.6, 10.4], [-.42, -.95, 0], -.6, 0], [4.7, [-.35, -.1, 9.6], [-.34, -.75, 0], 1.6, 0], [5.8, [-.4, -.5, 9.2], [-.42, -1.05, 0], -1, 0]];
const { scene, camera, top, fly, draw, lerp, clamp, smoke } = await makeTunnel();
const G = new THREE.Group(); G.rotation.z = -.3; scene.add(G);
const ballM = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshPhysicalMaterial({ color: '#f4f6fb', metalness: 1, roughness: .035, clearcoat: 1, clearcoatRoughness: .02 })); G.add(ballM);
ballM.material.onBeforeCompile = rim(); const U = smoke(G);
// the rich man rides along, drawn after the smoke so his colours stay exactly the kit's
const rich = new Actor(top, GOLFCAST.rich, .62); rich.b.visible = false; rich.m.material.toneMapped = false;
const q2 = (v) => Math.round(v * 60) / 60, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), v3 = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), TILT = G.rotation.z;
 window.DUR = DUR;
window.renderAt = (t) => {
  const tug = t > B.drag ? ramp(t, B.drag, B.drag + .3) : 0, jerk = tug * Math.abs(Math.sin((t - B.drag) * 6)) * Math.exp(-(t - B.drag) * 1.1); fly(K, t, .008 + .035 * tug * Math.exp(-(t - B.drag) * 2.4));
  const down = -.95 * ramp(t, B.drag, 5.7) - .26 * jerk; G.position.set(-Math.sin(TILT) * down, .04 * Math.sin(t * 4) + Math.cos(TILT) * down, 0);
  U.t.value = t; U.head.value = lerp(2.9, 6.2, ramp(t, -.2, 1.5)) + 9 * ramp(t, 1.5, 3.1); U.suck.value = tug * (.8 + .4 * jerk);
  return draw(t, WORDS, () => {
  const wob = Math.sin(t * 9); v3.set(0, .97, .02).applyAxisAngle(Z, TILT).add(G.position);
  rich.set({ pose: 'sit', expr: t < 1.7 ? 'beam' : t < 2.6 ? 'think' : t < 4.0 ? 'nervous' : 'shock', look: t < 1.6 ? 0 : .8 * Math.sin(t * 1.4), L: t < 1.7 ? mix('up', 'wave', .5 + .5 * wob) : t < 4.2 ? 'hold' : mix('up', 'wave', .5 + .5 * Math.sin(t * 21)), R: t < 1.7 ? 'hip' : t < 4.2 ? 'holdUp' : mix('wave', 'up', .5 + .5 * Math.sin(t * 21)), headTilt: q2(4 * Math.sin(t * 4) + 9 * jerk), squash: q2(.02 * Math.sin(t * 8) - .06 * jerk) }, v3.x, v3.y, v3.z, camera, TILT + .04 * wob + .12 * jerk, -50);
  });
};
window.ready = true;
