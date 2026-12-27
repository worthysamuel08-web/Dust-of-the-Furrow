// Scene 3: both cars flat out on loose gravel; a rock leaves Leo's back tyre in slow motion and hits the champion's glass. Beats are word times from temp-voice3.mp3.
import * as THREE from 'three';
import { clamp, lerp, ramp, Actor } from '../lib.js';
import { makeTrack } from './track.js';
import { makeCar, makeThick } from './car.js';
import { makeGlue } from './glue.js';
import { CAST } from './cast.js';
import { makeClock, makeRock, makeGravel, makeDust, makeCracks, makeBlur, rnd } from './race.js';
export const DUR = 9.0;
const WORDS = [['Halfway', .02], ['through', .26], ['the race', .44], ['', .95], ['both cars', 1.05], ['tore down', 1.42], ['a loose', 1.92], ['gravel', 2.14], ['straightaway', 2.36], ['', 3.0], ['Suddenly', 3.3], ['a stray', 3.86], ['rock', 4.2], ['kicked up', 4.5], ['from', 5.0], ['the tires', 5.2], ['and', 5.72], ['slammed', 6.04], ['straight', 6.3], ['into', 6.72], ['the', 7.0], ['champion\u2019s', 7.14], ['\u201Cunbeatable\u201D', 7.7], ['windshield', 8.26], ['', 8.85]];
const V0 = 15, GO = 4.3, HIT = 6.06, LEO = [3.5, -5.55], RED = [0, -7.3];
const { w: world, rate } = makeClock([[0, 1], [3.2, 1], [4.15, .16], [5.95, .16], [6.2, .02], [9, .012]], DUR);
const tr = await makeTrack({ x0: -34, x1: 96, stands: [-14, 6, 27, 48, 69], shadow: 6.5, near: false }), { scene, camera, fly, sunAt, cheer } = tr;
const rig = new THREE.Group(); scene.add(rig); const green = await makeCar(), red = await makeCar({ paint: '#8c0c18', no: '1', chrome: true }); green.car.position.set(LEO[0], 0, LEO[1]); red.car.position.set(RED[0], 0, RED[1]); rig.add(green.car, red.car);
const glue = makeGlue(green.glass, [[-1, -.9, .06, .84, .95, .8, .27], [-1, -.9, .95, .6, .06, .62, .27], [-1, -.9, .05, .4, .94, .42, .27], [-1, -.9, .95, .2, .05, .2, .27]], []); glue.at(5); glue.goo.material.opacity = .5;
makeThick(red.glass).glint(0); const cracks = makeCracks(red.glass, { u: .6, v: .6 });
const [driver, champ] = ['driver', 'champ'].map((k) => new Actor(scene, CAST[k], .8)); for (const a of [driver, champ]) { a.m.material.toneMapped = false; a.b.visible = false; a.m.material.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -.52)]; } tr.renderer.localClippingEnabled = true;
rig.updateMatrixWorld(true); const GW = red.glass.userData, hit = red.glass.localToWorld(new THREE.Vector3((.6 - .5) * GW.W, .6 * GW.T + .02, .07)), from = new THREE.Vector3(LEO[0] - 1.62, .16, LEO[1] + .73);
const rock = await makeRock(.05, 2); rig.add(rock); const chips = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1, 0), new THREE.MeshPhysicalMaterial({ color: '#eefaf8', roughness: .05, transparent: true, opacity: .8, clearcoat: 1 }), 70); chips.frustumCulled = false; rig.add(chips);
const W3 = [LEO, RED].flatMap(([x, z]) => [[x - 1.5, z + .73], [x - 1.5, z - .73], [x + 1.04, z + .73], [x + 1.04, z - .73]]), src = (k, w) => [V0 * w + W3[k][0], .06, W3[k][1]], gravel = await makeGravel(scene, src, 8, 190), dust = makeDust(scene, camera, src, 8, 26);
const flight = (t) => { const w0 = world(GO), u = clamp((world(t) - w0) / (world(HIT) - w0)); return [u, from.clone().lerp(hit, u).add(new THREE.Vector3(0, .85 * u * (1 - u), 0))]; };
const r1 = flight(4.75)[1], r2 = flight(5.35)[1];
const K = [
  [0, [9.6, .4, -6.75], [1.2, 1.2, -6.35], -4, 0], [1.05, [9.0, 1.15, -6.6], [1.2, 1.05, -6.35], 0, 0], [1.9, [7.6, 1.9, -4.2], [1.2, .95, -6.35], 2, 0], [2.7, [5.4, 1.5, -1.9], [1.5, .85, -6.2], 1, 0], [3.45, [2.9, .75, -2.5], [1.9, .55, -5.4], -1, 0], [4.25, [2.05, .42, -3.55], [1.72, .3, -4.9], -4, 0],
  [4.75, [r1.x + .5, r1.y + .12, r1.z + 1.25], [r1.x, r1.y, r1.z], -2, 0], [5.35, [r2.x + 1.0, 1.25, r2.z + 1.0], [r2.x - .2, r2.y + .03, r2.z - .2], 1, 0], [6.0, [1.35, 1.62, -6.15], [-.12, 1.36, -7.26], 2, 0], [6.5, [1.12, 1.58, -6.4], [-.16, 1.36, -7.28], 1, 0], [9.0, [.86, 1.5, -6.72], [-.2, 1.35, -7.28], -2, 0]];
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, blur = makeBlur(tr), D = new THREE.Object3D();
const pose = (t) => {
  const w = world(t), X = V0 * w, sh = .012 * rate(t); fly(K, t, sh * .5); camera.position.x += X; camera.updateMatrixWorld(true); rig.position.x = X; sunAt(X + 1.2, -6.4);
  for (const [c, o, s] of [[green, 0, 1], [red, 2, -1]]) { c.car.position.y = .018 * Math.abs(Math.sin(w * 19 + o)) + .012 * Math.sin(w * 31 + o); c.car.rotation.x = .008 * Math.sin(w * 23 + o); c.car.rotation.z = .007 * Math.sin(w * 17 + o); for (const m of c.wheels) m.rotation.z = -X / .385; }
  driver.m.position.x += X - (driver.X ?? 0); champ.m.position.x += X - (champ.X ?? 0); driver.X = champ.X = X;
  const [u, p] = flight(t); rock.visible = t > GO - .02; const back = Math.max(0, world(t) - world(HIT)); rock.position.copy(p).add(new THREE.Vector3(back * 5, -back * 1.2, back * 2.4)); rock.rotation.set(u * 9 + back * 20, u * 6, u * 4);
  for (let i = 0; i < 70; i++) { const h = back * (3 + 9 * rnd(i, 1)); D.position.copy(hit).add(new THREE.Vector3(h * (.5 + rnd(i, 2)), h * (rnd(i, 3) - .45) * 1.5 - 4.9 * back * back, h * (rnd(i, 4) - .5) * 1.7)); D.rotation.set(i + back * 30, i * 2, back * 22); D.scale.setScalar(back > 0 ? .0025 + .008 * rnd(i, 5) ** 2 : 0); D.updateMatrix(); chips.setMatrixAt(i, D.matrix); } chips.instanceMatrix.needsUpdate = true;
  gravel(w, (k) => (k & 2 ? .4 : 1)); dust(w, (k) => (k & 2 ? .45 : 1)); cheer(w * 1.4, .1);
};
window.DUR = DUR;
window.renderAt = (t) => {
  const w = world(t), X = V0 * w; fly(K, t); camera.position.x += X; camera.updateMatrixWorld(true); cracks.at(t < HIT ? 0 : .06 + .5 * ramp(t, HIT, HIT + .35) + .44 * ramp(t, 6.5, 8.8));
  const jog = .012 * Math.sin(w * 26);
  driver.set({ expr: t < 1.4 ? 'stern' : 'smile', look: .1, L: 'hold', R: 'hold', headTilt: q2(3 * Math.sin(w * 9)), blink: blink(t, .9) }, X + LEO[0] - .66, .14 + jog, LEO[1], camera, 0, 0);
  champ.set({ expr: t < 3.4 ? 'smirk' : t < 5.45 ? 'smugsmile' : t < HIT + .12 ? 'nervous' : 'shock', look: t > 5.2 ? .3 : t < 3 ? .7 : 0, L: 'hold', R: 'hold', headTilt: q2(3 * Math.sin(w * 8 + 1)), blink: t < 5 && blink(t, .3) }, X + RED[0] - .66, .14 - jog, RED[1], camera, 0, 0);
  driver.X = champ.X = X; const n = rate(t) > .5 ? 5 : rate(t) > .25 ? 3 : 1; return blur(WORDS, t, n, (o) => pose(clamp(t + o * .55 / 24, 0, DUR)));
};
window.renderAt(0); window.ready = true;
