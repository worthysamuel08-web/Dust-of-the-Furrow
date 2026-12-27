// Scene 1: the night before the race. Leo brushes cloudy glue over his driver's windshield while the rivals laugh. Beats are word times from temp-voice1.mp3.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor, hand, flap } from '../lib.js';
import { makeGarage } from './garage.js';
import { makeCar } from './car.js';
import { makeGlue, makeBrush } from './glue.js';
import { CAST } from './cast.js';
export const DUR = 10.7;
const WORDS = [['Every', .02], ['night', .2], ['before', .42], ['a big', .7], ['race', 1.02], ['', 1.4], ['a quiet', 1.6], ['mechanic', 1.86], ['named', 2.22], ['Leo', 2.56], ['coated', 2.76], ['his', 3.04], ['driver\u2019s', 3.22], ['windshield', 3.6], ['in a', 4.1], ['cloudy', 4.3], ['glue-like', 4.82], ['liquid', 5.16], ['', 5.55], ['His', 5.74], ['rivals', 5.84], ['thought', 6.1], ['he was', 6.44], ['losing', 6.74], ['his', 7.0], ['mind', 7.2], ['', 7.55], ['mocking', 7.72], ['him', 7.96], ['for', 8.16], ['making', 8.32], ['his own', 8.6], ['driver', 8.96], ['squint', 9.38], ['through', 9.64], ['dirty', 9.78], ['glass', 10.0], ['', 10.45]];
const K = [
  [0, [.02, 1.52, 2.3], [-.7, 1.36, .05], 2.5, 0], [1.2, [.08, 1.56, 2.75], [-.58, 1.3, .05], .5, 0], [2.3, [.35, 1.62, 3.45], [-.5, 1.12, 0], -1, 0], [2.95, [-.05, 1.6, 2.6], [-.66, 1.34, .2], -.5, 0], [4.1, [.3, 1.52, 1.5], [-.1, 1.36, 0], 1.6, 0],
  [5.45, [.26, 1.48, 1.32], [.0, 1.34, 0], 2.4, 0], [6.15, [1.0, 1.55, 1.2], [1.62, 1.38, -2.2], -1.5, 0], [7.75, [1.1, 1.52, .75], [1.58, 1.4, -2.2], .8, 0], [8.7, [.3, 1.5, 1.75], [-.06, 1.36, -.1], 1.5, 0], [10.7, [.2, 1.46, 1.32], [-.06, 1.38, -.2], -.8, 0]];
const { scene, camera, fly, finish, put } = await makeGarage(), { car, glass } = await makeCar(); car.rotation.y = -1.16; scene.add(car); car.updateMatrixWorld(true);
const red = (await makeCar({ paint: '#9c0f1c', no: '1', chrome: true })).car; red.position.set(2.9, 0, -5.2); red.rotation.y = -2.5; scene.add(red); // the champion's car, waiting outside
const glue = makeGlue(glass, [[-.35, .5, .06, .84, .95, .8, .27], [.7, 1.45, .95, .6, .06, .62, .27], [1.75, 2.5, .05, .4, .94, .42, .27], [2.75, 3.4, .95, .2, .05, .2, .27], [3.6, 4.3, .05, .74, .95, .7, .25], [4.45, 5.4, .95, .46, .05, .34, .27]],
  [[.1, .3, .72, .3, 13], [.5, .62, .7, .42, 16], [.9, .82, .7, .25, 11], [1.5, .2, .5, .36, 15], [2.1, .45, .3, .24, 12], [2.6, .74, .32, .3, 17], [4.0, .36, .62, .5, 18], [4.4, .56, .6, .44, 14], [4.6, .88, .55, .46, 16], [5.0, .12, .3, .26, 14]]);
const brush = makeBrush(); brush.scale.setScalar(1.55); scene.add(brush);
// the bucket of glue on the bonnet
const pail = await put('wooden_bucket_01', .3, -1.12, 0, 1.0, .4), milk = new THREE.Mesh(new THREE.CircleGeometry(.115, 48), new THREE.MeshPhysicalMaterial({ color: '#e6e8da', roughness: .15, clearcoat: 1 })); milk.rotation.x = -Math.PI / 2; milk.position.set(-1.12, .245, 1.0); scene.add(milk);
const [leo, champ, sponsor, crew] = ['leo', 'champ', 'sponsor', 'crew'].map((k) => new Actor(scene, CAST[k])), driver = new Actor(scene, CAST.driver, .8); for (const a of [leo, champ, sponsor, crew, driver]) { a.m.material.toneMapped = false; a.b.material.toneMapped = false; }
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), up = new THREE.Vector3(0, 1, 0);
window.DUR = DUR;
window.renderAt = (t) => {
  fly(K, t); glue.at(t); glue.goo.material.opacity = lerp(1, .8, ramp(t, 5.4, 9)); const tip = glue.brushAt(t), done = ramp(t, 5.4, 5.7), rel = clamp((tip.y - 1.2) / .36), R = done > 0 ? mix('point', 'hold', done) : mix('point', 'wave', rel * .8);
  leo.set({ expr: t < 1.3 ? 'grin' : t < 2.45 ? 'smile' : t < 3.3 ? 'smirk' : t < 5.6 ? 'smile' : t < 8.5 ? 'neutral' : 'smile', look: t > 2.4 && t < 3.2 ? 0 : t > 5.6 && t < 8 ? 1 : .8, L: 'hip', R, blink: blink(t, .6), headTilt: q2(4 * Math.sin(t * 4.2) + 3), squash: q2(.012 * Math.sin(t * 5)) }, lerp(clamp(tip.x - .72, -.88, -.5), -1.0, done), 0, .46, camera, -.05 * clamp((tip.x + .1) / .5), 0);
  const h = hand(leo, 1, R), d = h.clone().sub(tip).normalize(); if (done > 0) { tip.copy(h).add(new THREE.Vector3(.08, .3, .02).multiplyScalar(1)); d.copy(h).sub(tip).normalize(); } brush.position.copy(tip); brush.quaternion.setFromUnitVectors(up, d);
  const sq = t > 8.2; driver.set({ expr: t < 1.6 ? 'shock' : t < 5.6 ? 'nervous' : sq ? 'stern' : 'bored', look: sq ? .7 * Math.sin(t * 2.6) : -.6, L: 'hang', R: 'hang', headTilt: q2(sq ? 9 * Math.sin(t * 2.6) : 3 * Math.sin(t * 3)), blink: blink(t, 1.4) }, -.28 + (sq ? .03 * Math.sin(t * 2.6) : 0), .14 + (sq ? .02 * Math.sin(t * 5) : 0), -.62, camera, 0, 0); driver.b.visible = false;
  const la = t > 5.5, hee = la ? .035 * Math.abs(Math.sin(t * 11)) : 0;
  champ.set({ expr: la ? 'laugh' : 'smirk', look: -.7, L: la ? mix('point', 'wave', .3 + .3 * Math.sin(t * 11)) : 'hip', R: 'hip', headTilt: q2(la ? 7 * Math.sin(t * 11) : 0) }, 1.45, hee, -2.2, camera, 0, 0);
  sponsor.set({ expr: la ? 'laugh' : 'smugsmile', look: -.7, L: 'hip', R: la ? mix('hip', 'hold', .5 + .5 * Math.sin(t * 9)) : 'hip', headTilt: q2(la ? 6 * Math.sin(t * 9 + 1) : 0) }, 2.2, hee * .7, -2.5, camera, 0, 0);
  crew.set({ expr: la ? 'beam' : 'smile', look: -.7, L: 'hang', R: la ? mix('up', 'wave', .5 + .5 * Math.sin(t * 13)) : 'hang', headTilt: q2(la ? 5 * Math.sin(t * 10 + 2) : 0) }, .85, hee * .8, -2.65, camera, 0, 0);
  return finish(WORDS, t);
};
window.renderAt(0); window.ready = true;
