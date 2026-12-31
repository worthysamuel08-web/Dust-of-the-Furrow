// The oak egg: riding low in a harbour in 1776 beside a warship; it slips under and a cutaway shows the crank being turned by hand; then the empty hull sinks into the dark, the staves give way, and a soda can beside it folds the same way. Forces are shown by what they do, never by arrows (owner's note, 31 Dec).
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { makeSea, wave, caption } from './sea.js';
import { makeTurtle, makeCan, eggR } from './turtle.js';
import { pilot } from './cast.js';
import { CAPS, W1 as W } from './words1.js';
const S = await makeSea(), { scene, camera, fly, finish, cast } = S, B = await makeTurtle(scene), can = makeCan(scene), A = cast(pilot(scene, .85)); window.DUR = W.end;
const TOP = -.2, UNDER = -1.75, XD = 13, YD = -13, F = new THREE.Vector3(), dive = (t) => ramp(t, W.sub + .5, W.hand), sink = (t) => ramp(t, W.until, W.crushes - .1);
const at = (t) => { const k = sink(t), d = dive(t); return [XD * ease(clamp(k * 1.7)), lerp(TOP + 1.3 * wave(0, 0, t), UNDER + .05 * Math.sin(t * 1.6), d) + (YD - UNDER) * k ** 2.1]; };
const HIT = [W.crushes + .02, W.wooden, W.inward + .02], K = [[0, [-1.5, .42, 3.9], [.1, .42, 0], 2, 0], [W.iron + .7, [.5, .5, 3.5], [.1, .4, 0], 0, 0], [W.sub - .1, [1.5, .8, 6.6], [.35, .75, 0], -1, 0], [W.sub + .55, [1.2, .55, 5.6], [.2, .45, 0], 0, 0], [W.hand, [.35, .05, 4.4], [.05, .15, 0], 0, 0], [W.waves + .4, [.1, -.6, 4.6], [.05, .4, 0], 0, 0], [W.shallow + .4, [-1.4, .45, 7.8], [0, 0, 0], 0, 0], [W.deeper + .4, [-1.0, .7, 6.2], [.1, .1, 0], 2, 0], [W.press + .3, [.5, .25, 4.2], [.05, .1, 0], 0, 0], [W.inward + .25, [-.2, .1, 5.0], [0, .1, 0], 0, 0], [W.can - .05, [1.12, .1, 10.2], [1.12, .1, 0], 0, 0], [W.end, [1.12, .1, 9.4], [1.12, .08, 0], 0, 0]];
window.renderAt = (t) => {
  const [x, y] = at(t), deep = ramp(t, W.until + .1, W.crushes - .2), crush = clamp(.05 * ramp(t, W.press + .1, W.press + .5) + .25 * ramp(t, HIT[0], HIT[0] + .16) + .3 * ramp(t, HIT[1], HIT[1] + .18) + .45 * ramp(t, HIT[2], HIT[2] + .22)), hit = HIT.reduce((a, s) => a + (t > s ? Math.exp(-(t - s) * 6) : 0), 0), strain = ramp(t, W.press, W.press + .3) * (1 - ramp(t, W.inward + .3, W.inward + .7));
  const above = clamp((t - W.sub - .5) / .01), by = lerp(TOP, y, ramp(t, W.sub, W.sub + .5)); fly(K.map(([a, p, l, r]) => [a, [p[0] + x, p[1] + by, p[2]], [l[0] + x, l[1] + by, l[2]], r, 0]), t, .02 * hit + .003 * strain); F.set(x, y, 0); S.tick(t, deep, F); S.foam(t, y > -.95, x, eggR(wave(x, .8, t) - y));
  const open = ramp(t, W.egg + .3, W.hand + .05) * (1 - ramp(t, W.shallow + .2, W.shallow + .7)), front = Math.atan2(camera.position.z, camera.position.x - x), spin = 1.15 * t * (1 - .0) ; B.g.position.set(x, y, 0); B.g.rotation.set(.04 * Math.sin(t * 1.7) * (1 - deep), 0, .05 * Math.sin(t * 1.3) * (1 - deep) + .1 * deep * (1 - crush) - .13 * crush);
  B.set({ t, front, open, crush, spin: spin * (t < W.until ? 1 : 0), shake: .025 * hit + .005 * strain }); B.splinters(t, HIT, x, y);
  const vis = open > .35, a = spin * Math.PI * 2, hy = Math.cos(a); A.m.visible = vis; if (vis) A.set({ pose: 'sit', expr: t > W.waves + .3 ? 'grin' : 'stern', look: .5, R: { a: 'point', b: 'wave', t: Math.round(.62 * hy * 24) / 24 }, L: 'hold' }, x - .17, y - .57 + .012 * Math.sin(a * 2), .16, camera, .035 * Math.sin(a));
  const canK = ramp(t, W.empty - .15, W.can - .02), fold = .14 * ramp(t, W.can + .02, W.can + .14) + .86 * ease(clamp((t - W.can - .22) / .36)); can.g.visible = canK > 0; can.g.position.set(x + 1.98 + 3 * (1 - canK), y - .02, .55); can.g.rotation.set(.06, -1.5 + .8 * (1 - canK), .05 * Math.sin(t * 2) - .1 * fold); can.g.scale.setScalar(1.36); can.set(fold);
  const cam = camera.position; S.bubbles(t, [{ t0: W.sub + .62, x: cam.x, y: cam.y - .5, z: cam.z - 1.6, n: 26, v: .9, len: .3, s: .8 }, { t0: W.press, x, y: y + .5, z: .75, n: 22, v: .5, len: 1.0, s: .55 }, ...HIT.map((h, i) => ({ t0: h, x, y, z: .7, n: 24, v: 1.1 + .3 * i, s: .8 + .2 * i })), { t0: W.can + .24, x: x + 2, y, z: 1, n: 18, v: 1, s: 1 }]);
  return finish([['', 0]], t, (g, w) => { caption(g, w, t, CAPS); });
};
window.renderAt(0); window.ready = true;
