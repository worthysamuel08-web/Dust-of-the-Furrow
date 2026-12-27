// Scene 4: the champion's glass bursts and he skids off through the straw bales, unhurt; then a second rock webs Leo's coated glass and not one piece comes loose. Beats are word times from temp-voice4.mp3.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor } from '../lib.js';
import { makeTrack } from './track.js';
import { makeCar, makeThick } from './car.js';
import { makeGlue } from './glue.js';
import { CAST } from './cast.js';
import { makeClock, makeRock, makeGravel, makeDust, makeCracks, makeShards, makeBales, makeBlur, rnd } from './race.js';
export const DUR = 10.9;
const WORDS = [['The', .02], ['thick', .1], ['glass', .24], ['shattered', .46], ['like', .8], ['a bomb', 1.08], ['', 1.55], ['forcing', 1.68], ['the champion', 1.9], ['to swerve', 2.42], ['blindly', 2.9], ['off', 3.16], ['the track', 3.48], ['', 4.0], ['Seconds', 4.38], ['later', 4.8], ['', 5.22], ['a second', 5.38], ['rock', 5.66], ['struck', 5.88], ['Leo\u2019s', 6.12], ['\u201Cdirty\u201D', 6.58], ['windshield', 6.78], ['', 7.3], ['it', 7.5], ['webbed', 7.6], ['instantly', 7.88], ['', 8.35], ['yet', 8.6], ['NOT A', 8.74], ['SINGLE', 8.98], ['SHARD', 9.2], ['broke', 9.52], ['loose', 9.76], ['', 10.4]];
const V0 = 15, BT = .46, GO = 5.14, HIT = 5.9, WEB = 7.6, LZ = -5.55, CP = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -.52)];
const { w: world, rate } = makeClock([[0, .02], [.42, .02], [.5, .11], [1.55, .13], [2.15, 1], [4.95, 1], [5.25, .15], [5.85, .15], [6.02, .015], [10.9, .015]], DUR);
const tr = await makeTrack({ x0: -34, x1: 100, stands: [-12, 9, 30, 51, 72], shadow: 7, near: false }), { scene, camera, sunAt, cheer } = tr; tr.renderer.localClippingEnabled = true;
const green = await makeCar(), red = await makeCar({ paint: '#8c0c18', no: '1', chrome: true }), blue = await makeCar({ paint: '#1c3560', no: '4' }); scene.add(green.car, red.car, blue.car);
const glue = makeGlue(green.glass, [[-1, -.9, .06, .84, .95, .8, .27], [-1, -.9, .95, .6, .06, .62, .27], [-1, -.9, .05, .4, .94, .42, .27], [-1, -.9, .95, .2, .05, .2, .27]], []); glue.at(5); glue.goo.material.opacity = .42;
const thick = makeThick(red.glass); thick.glint(0); const cr = makeCracks(red.glass, { u: .6, v: .6 }), shards = makeShards(red.glass), web = makeCracks(green.glass, { u: .62, v: .58, seed: 8, rays: 34, rings: 17, ratio: 1.235, z: [.014, .009] });
// where each car is at world time w
const WS = world(1.35), TS = 1.95, redAt = (w) => { const s = w - WS, u = clamp(s / TS); if (s <= 0) return { x: V0 * w, z: -7.3, yaw: 0, v: V0 }; const k = clamp(u * 1.12); return { x: V0 * WS + V0 * TS * (u - u * u / 2), z: -7.3 + 7.9 * (k * k * (3 - 2 * k)), yaw: -1.12 * ease(clamp(u * 1.25)) - .12 * Math.sin(Math.PI * clamp(u * 1.6 - .6)), v: V0 * (1 - u) }; }, leoX = (w) => V0 * w + 3.5, blueX = (w) => leoX(w) + 5.2, end = redAt(99);
const bl = []; for (let i = -14; i < 16; i++) for (const l of [0, 1]) bl.push([end.x + i * 1.06 + l * .5 - .5, .21 + l * .415, -1.75 + .04 * Math.sin(i * 5 + l), .05 * Math.sin(i * 7 + l * 2)]); const bales = makeBales(scene, bl), hits = bales.solve(redAt, WS, WS + TS + .1);
const wheelOf = (p, dx, dz) => [p.x + dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw), .06, p.z - dx * Math.sin(p.yaw) + dz * Math.cos(p.yaw)], OFF = [[-1.5, .73], [-1.5, -.73], [1.04, .73], [1.04, -.73]], src = (k, w) => k < 4 ? wheelOf(redAt(w), ...OFF[k]) : k < 8 ? [leoX(w) + OFF[k - 4][0], .06, LZ + OFF[k - 4][1]] : [blueX(w) + OFF[k - 8][0], .06, -6.2 + OFF[k - 8][1]];
const gravel = await makeGravel(scene, src, 12, 150), dust = makeDust(scene, camera, src, 12, 24, 2.1);
const slide = (w) => { const p = redAt(w); return p.v > .4 ? clamp(Math.abs(p.yaw) * 2.2) : 0; }, much = (k, b) => k < 4 ? (redAt(b).v < .5 ? 0 : Math.max(k & 2 ? .4 : 1, 1.15 * slide(b))) : k & 2 ? .4 : 1;
const [driver, champ, other] = ['driver', 'champ', 'crew'].map((k) => new Actor(scene, CAST[k], .8)); for (const a of [driver, champ, other]) { a.m.material.toneMapped = false; a.b.visible = false; a.m.material.clippingPlanes = CP; }
// the second rock, off the back tyre of the car ahead (positions relative to Leo's car)
green.car.updateMatrixWorld(true); const GW = green.glass.userData, hit = green.glass.localToWorld(new THREE.Vector3(.12 * GW.W, .58 * GW.T + .02, .055)), from = new THREE.Vector3(5.2 - 1.62, .16, .08), rock = await makeRock(.05, 2); scene.add(rock);
const flight = (w) => { const a = world(GO), u = clamp((w - a) / (world(HIT) - a)), back = Math.max(0, w - world(HIT)); return { u, back, p: from.clone().lerp(hit, u).add(new THREE.Vector3(back * 5, .8 * u * (1 - u) - back * 1.5, back * 1.8)) }; };
const base = { R: (w) => { const p = redAt(w); return [p.x, 0, p.z]; }, L: (w) => [leoX(w), 0, LZ] };
const K = [
  [0, 'R', [.86, 1.5, .58], [-.2, 1.35, .02], -2], [.46, 'R', [.9, 1.5, .66], [-.2, 1.35, .02], -2], [1.6, 'R', [1.95, 1.62, 1.75], [-.2, 1.28, 0], 2], [2.45, 'R', [1.3, 1.7, 4.6], [.35, .95, 0], 3], [3.1, 'R', [1.9, 1.35, 4.6], [.2, .95, 0], -2], [3.75, 'R', [1.95, 1.5, 3.3], [.02, 1.2, .1], -1], [4.4, 'R', [1.6, 1.5, 2.6], [-.1, 1.3, -.1], 1],
  [5.08, 'L', [3.9, .75, 2.9], [3.3, .5, .1], -3], [5.5, 'L', [2.6, 1.35, 1.9], [1.5, 1.05, .08], 0], [5.9, 'L', [1.4, 1.62, 1.1], [-.1, 1.36, .04], 2], [7.5, 'L', [1.12, 1.56, .86], [-.14, 1.36, .02], 0], [8.45, 'L', [.9, 1.52, .66], [-.14, 1.35, 0], -1], [9.1, 'L', [hit.x + .42, hit.y + .07, hit.z + .16], [hit.x, hit.y, hit.z + .03], -3], [9.55, 'L', [hit.x + .38, hit.y + .05, hit.z + .1], [hit.x, hit.y, hit.z + .04], -3], [10.15, 'L', [.95, 1.5, .5], [-.16, 1.35, 0], 1], [10.9, 'L', [.86, 1.46, .42], [-.18, 1.34, 0], 1]];
const look = new THREE.Vector3(), cam = (t, w) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = lerp(u, ease(u), .6), A = base[a[1]](w), B = base[b[1]](w), at = (j) => A.map((q, k) => lerp(q + a[j][k], B[k] + b[j][k], e)), p = at(2), q = at(3); const sh = .012 * rate(t) + .03 * Math.exp(-Math.max(0, t - BT) * 5) * (t > BT) + .012 * Math.exp(-Math.max(0, t - HIT) * 7) * (t > HIT); p[0] += .006 * Math.sin(t * 3.1) + sh * Math.sin(t * 71); p[1] += .005 * Math.sin(t * 2.3 + 1) + sh * Math.sin(t * 83); camera.position.set(...p); camera.up.set(0, 1, 0); look.set(...q); camera.lookAt(look); camera.rotateZ(lerp(a[4], b[4], e) * Math.PI / 180); camera.updateMatrixWorld(true); };
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, blur = makeBlur(tr);
const seat = (w) => { const p = redAt(w), j = .012 * Math.sin(w * 26) * (p.v > 1); return { c: [p.x - .66 * Math.cos(p.yaw), .14 - j, p.z + .66 * Math.sin(p.yaw)], d: [leoX(w) - .66, .14 + .012 * Math.sin(w * 26), LZ], o: [blueX(w) - .66, .14, -6.2] }; };
const pose = (t) => {
  const w = world(t); cam(t, w); sunAt(look.x + .4, look.z); const p = redAt(w), n = seat(w), m = seat(pose.w);
  for (const [a, k] of [[champ, 'c'], [driver, 'd'], [other, 'o']]) a.m.position.set(...pose[k].map((v, i) => v + n[k][i] - m[k][i]));
  green.car.position.set(leoX(w), .018 * Math.abs(Math.sin(w * 19)), LZ); green.car.rotation.z = .007 * Math.sin(w * 17); blue.car.position.set(blueX(w), .018 * Math.abs(Math.sin(w * 18 + 1)), -6.2); const jolt = hits.reduce((a, h) => a + (w > h ? Math.exp(-(w - h) * 9) * Math.sin((w - h) * 30) : 0), 0) * .015; red.car.position.set(p.x, .018 * Math.abs(Math.sin(w * 19 + 2)) * (p.v > 1) + Math.abs(jolt), p.z); red.car.rotation.set(.05 * Math.sin(p.yaw) * (p.v > .1 ? p.v / V0 : 0), p.yaw, jolt * .6);
  for (const q of green.wheels) q.rotation.z = -leoX(w) / .385; for (const q of blue.wheels) q.rotation.z = -blueX(w) / .385; for (const q of red.wheels) q.rotation.z = -(w < WS ? V0 * w : V0 * WS + (p.x - V0 * WS) * .35) / .385; for (const q of red.front) q.rotation.y = -.45 * clamp((w - WS) * 6) * (p.v > 0 ? 1 : .6);
  const br = w - world(BT); thick.pane.visible = br <= 0; for (const q of cr.M) q.visible = br <= 0; shards(br); const f = flight(w); rock.visible = t > GO - .02; rock.position.copy(f.p).add(new THREE.Vector3(leoX(w), 0, LZ)); rock.rotation.set(f.u * 9 + f.back * 20, f.u * 6, f.u * 4); if (f.u === 0) rock.visible = false;
  gravel(w, much); dust(w, (k, b) => much(k, b) * (k < 4 ? lerp(1, .22, ramp(t, 3.2, 4.0)) : 1 - ramp(t, 7.9, 8.6))); bales.at(w); cheer(w * 1.4, .1);
};
window.DUR = DUR;
window.renderAt = (t) => {
  const w = world(t); cam(t, w); const s = seat(w); cr.at(1); web.at(t < HIT ? 0 : .05 + .16 * ramp(t, HIT, HIT + .12) + .79 * ramp(t, WEB, WEB + .16));
  champ.set({ expr: t < 1.75 ? 'shock' : t < 3.55 ? 'nervous' : 'shock', look: 0, L: t > 1.75 && t < 3.6 ? 'up' : 'hold', R: 'hold', headTilt: q2(t > 3.7 ? 5 * Math.sin(t * 5) * Math.exp(-(t - 3.7)) : t > 1.7 ? 7 * Math.sin(w * 15) : 0), blink: t > 3.6 && ((t * 2.2) % 1) < .22 }, ...s.c, camera, 0, 0);
  driver.set({ expr: t < 5.55 ? 'smile' : t < 5.9 ? 'nervous' : t < 8.65 ? 'shock' : 'beam', look: t > 5.2 && t < 9 ? .4 : 0, L: 'hold', R: 'hold', headTilt: q2(t > 8.65 ? 5 * Math.sin(t * 6) : 3 * Math.sin(w * 9)), blink: t > 9.9 && blink(t, .4) }, ...s.d, camera, 0, 0);
  other.set({ expr: 'grin', L: 'hold', R: 'hold' }, ...s.o, camera, 0, 0);
  pose.w = w; for (const [a, k] of [[champ, 'c'], [driver, 'd'], [other, 'o']]) pose[k] = a.m.position.toArray();
  const whip = t > 4.42 && t < 5.06, n = whip ? 9 : rate(t) > .5 ? 5 : rate(t) > .25 ? 3 : 1; return blur(WORDS, t, n, (o) => pose(clamp(t + o * .55 / 24, 0, DUR)));
};
window.renderAt(0); window.ready = true;
