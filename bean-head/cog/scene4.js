// Scene 4, the explanation: in an x-ray drawing the smooth wheels skate on the smooth rail like worn tyres on ice; the toothed rail and the cogwheel lock tooth by tooth, like a zipper.
import { clamp, lerp, ease, ramp } from '../lib.js';
import { mix, osc } from '../stairs/fight.js';
import { PITCH, GZ, h } from './world.js';
import { COG } from './train.js';
import { makeXray, TH } from './xray.js';
import { person, CAST } from './cast.js';
import { makeSparks } from './sparks.js';
import WORDS from './words4.js';
window.DUR = 14.4167;
const X = await makeXray(), { scene, camera, fly, finish, L, CP, ZP } = X, vic = person(scene, CAST.victor), sparks = makeSparks(scene, 120); X.S.cast(vic);
const DROP = 10.72, LOCKS = 11.02, A = (p, l, r) => [X.r2w(p), X.r2w(l), r, 0], C = (p, l, r) => [[CP.x + p[0], CP.y + p[1], CP.z + p[2]], [CP.x + l[0], CP.y + l[1], CP.z + l[2]], r, 0], Zc = (p, l, r) => [[ZP.x + p[0], ZP.y + p[1], ZP.z + p[2]], [ZP.x + l[0], ZP.y + l[1], ZP.z + l[2]], r, 0];
const K = [[0, ...A([-1.2, 2.9, 4.2], [-1.5, 2.55, .6], 6)], [1.1, ...A([-1.9, 2.8, 5.2], [-1.4, 2.4, .5], 2)], [2.2, ...A([-.8, 2.0, 12.5], [-.3, 1.7, 0], 0)], [2.95, ...A([1.0, 1.0, 5.2], [.3, .75, .6], -8)], [3.7, ...A([.1, .7, 3.6], [-.5, .3, .6], -10)], [4.5, ...A([-1.6, .5, 2.9], [-.75, .14, .62], -4)], [5.4, ...A([-1.2, .3, 2.3], [-.9, .06, .62], 2)], [5.8, ...A([-.4, .8, 3.4], [-.3, .3, .62], -10)],
  [6.2, ...C([-2.4, 1.9, 8.6], [-.6, .7, 0], -4)], [6.8, ...C([1.2, 1.3, 7.6], [0, .6, 0], 3)], [7.4, ...C([2.6, 2.4, 7.0], [.5, .5, 0], -2)], [7.85, ...A([5.2, 1.5, 2.2], [1.6, -.1, 0], -10)], [8.6, ...A([3.6, .75, 1.5], [.9, .02, 0], -16)], [9.5, ...A([2.0, .6, 2.1], [.6, .22, 0], -14)], [10.3, ...A([1.5, .9, 3.6], [.6, .62, 0], -14)], [11.1, ...A([.4, .75, 2.5], [.6, .36, 0], -20)], [11.8, ...A([1.1, .5, 1.8], [.62, .28, 0], -20)], [12.4, ...A([.2, .7, 2.6], [.6, .4, 0], -16)], [13.15, ...A([1.6, 1.6, 13.5], [-.1, 1.3, 0], 0)], [13.42, ...A([.4, 1.7, 12.6], [-.2, 1.4, 0], 0)], [13.8, ...Zc([.6, -.3, 7.8], [0, -.5, 0], -5)], [14.42, ...Zc([-.4, .2, 6.8], [0, -.1, 0], 4)]];
window.renderAt = (t) => {
  fly(K, t, .003); X.dome.position.copy(camera.position); const near = camera.position; X.sun.target.position.set(near.x < 8 && near.x > -9 ? 0 : near.x, near.x > 8 ? CP.y : near.x < -9 ? ZP.y : 0, 0); X.sun.position.copy(X.sun.target.position).add({ x: 5, y: 12, z: 12 }); X.sun.target.updateMatrixWorld();
  // first half: everything locked and sliding back; second half: the engine climbs on its cog
  const slide = -(2.2 * t + .28 * t * t), climb = t < LOCKS ? -2.6 * (1 - ease((t - 7.0) / 3.9)) : 1.05 * (t - LOCKS) - .25 * (1 - Math.exp(-(t - LOCKS) * 4)), B = t > 7.5, d = B ? climb : slide; X.scroll(d);
  const all = t < 7.2 ? 1 : t < 7.7 ? 1 - ramp(t, 7.2, 7.6) : ramp(t, 12.35, 12.8), k = ramp(t, 2.0, 2.7); L.G.position.set(0, B ? 0 : .008 * Math.sin(t * 70), 0); X.xray(k, all); X.R.updateMatrixWorld(true); L.roll(B ? Math.max(0, climb) : -.4, B ? climb : slide);
  // the cog comes down spinning and drops between the teeth
  const dn = B ? 1.7 * (1 - ease((t - 9.3) / (LOCKS - 9.3))) : 0, hit = t > LOCKS ? Math.exp(-(t - LOCKS) * 9) * Math.sin((t - LOCKS) * 40) : 0; L.cog.visible = !B || t > 9.2; L.cog.position.y = X.cogY + dn + .03 * hit; if (B && t < LOCKS) L.cog.rotation.z = 2 * Math.PI / COG.teeth * 9 * (1 - ease((t - 9.7) / (LOCKS - 9.7))); L.G.children.forEach((o) => { if (o.geometry?.type === 'CylinderGeometry' && Math.abs(o.position.x - COG.x) < .001 && o !== L.cog && o.position.z === 0) o.visible = !B || all > .3; });
  X.gold.emissive.set('#7a3f00'); X.gold.emissiveIntensity = .10 + .35 * ramp(t, 7.7, 8.4) * (1 - ramp(t, 10.6, 11)) * (.6 + .4 * osc(t, 5));
  // teeth in mesh glow green
  X.lit.forEach((m, i) => { const ph = (((d % PITCH) + PITCH) % PITCH), x = COG.x + (i - 2 + .5) * PITCH - ph + PITCH * 0, w = clamp(1.25 - Math.abs(x - COG.x) / .30), a = B && t > LOCKS && L.cog.visible && camera.position.x > -9 ? w : 0; m.visible = a > .02; m.position.set(x, -.04, 0); m.material.color.setRGB(.25, 2.0, .75); m.material.opacity = .85 * a; });
  // a few weak sparks: the locked wheels only skate
  sparks(t, (i) => { if (t > 5.95 || t < .1) return null; const T = 2.4 + h(i), u = (t * T + h(i + 40)) % 1, a = u / T, k = L.AX[i % 3], s = i % 4 ? 1 : -1, vx = 2.4 + 3 * h(i + 7), vy = .7 + 1.6 * h(i + 11), vz = s * (.2 + 1.0 * h(i + 17)), p = X.r2w([k + .05 + vx * a, .02 + vy * a - 5 * a * a, s * (GZ + .06) + vz * a]), q = X.r2w([vx, vy - 10 * a, vz]); return [p[0], p[1], p[2], q[0], q[1], q[2], (.08 + .16 * h(i + 5)) * (1 - u * .6), 1 - u]; });
  // Victor, still hanging on to the wrong lever
  L.lev.brake.scale.y = .86; L.lev.brake.rotation.z = -.06; L.lev.throttle.rotation.z = -.42; L.lev.cog.rotation.z = -.15; L.door.rotation.y = 0; L.bolt.position.x = -.82; const p = L.at(-1.95 + .02 * Math.sin(t * 30), 1.14, .52); vic.show((t < 5.95 && k < .96) || t > 12.6 && t < 13.7); vic.set({ L: 'hold', R: t < 1.9 ? mix('hold', 'chin', ramp(t, .35, .8)) : 'hold', expr: t < .5 ? 'shock' : t < 2.0 ? 'think' : t > 12 ? 'shock' : 'nervous', look: t < .5 ? -1 : 1, headTilt: 8 * Math.sin(t * 3) }, p.x, p.y, p.z, camera, TH * .75);
  // the car spins slowly across the ice with its wheels locked
  const c = t - 6.0; X.car.position.set(CP.x - .9 + 1.1 * c, CP.y, CP.z - .3 + .5 * Math.sin(c * 1.5)); X.car.rotation.y = -.5 + 2.3 * c; X.zip(lerp(-2.3, .9, ease((t - 13.4) / .98)));
  return finish(WORDS, t);
};
window.ready = true;
