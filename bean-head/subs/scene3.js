// The double hull: a thick ring, a sleek shell closing round it, fuel and water moved from the crew's room into the gap, room for torpedoes and an engine, then two blasts that only crumple the outer shell.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { makeSea, caption } from './sea.js';
import { makeDouble } from './double.js';
import { makeCharge } from './steel.js';
import { sailorA, sailorB } from './cast.js';
import { CAPS, W3 as W } from './words3.js';
const S = await makeSea({ harbour: false }), { scene, camera, fly, finish, cast } = S, B = makeDouble(scene), X = makeCharge(scene), X2 = makeCharge(scene), [A1, A2] = cast(sailorA(scene, .43), sailorB(scene, .41)); window.DUR = W.end; const Y = -7, F = new THREE.Vector3(0, Y, 0), P1 = new THREE.Vector3(1.75, Y + 1.75, .3), P2 = new THREE.Vector3(-1.8, Y + 1.5, .3);
const K = [[0, [3.6, 1.3, 5.6], [.1, .1, -1.6], 0, 0], [W.thick, [3.2, 1.1, 5.6], [0, 0, -1.1], 0, 0], [W.sealed, [4.4, 1.9, 9.6], [.1, .1, -1.4], 0, 0], [W.shell + .25, [3.6, 1.7, 9.8], [.1, .15, -1.2], 0, 0], [W.moved + .1, [.5, .1, 9.0], [0, -.35, 0], 0, 0], [W.gap + .5, [-.4, .1, 8.5], [0, -.35, 0], 0, 0], [W.free + .3, [.1, .1, 6.6], [0, -.12, 0], 0, 0], [W.outer - .2, [0, .1, 6.1], [0, -.12, 0], 0, 0], [W.outer + .6, [.2, .3, 10.8], [0, .1, 0], 0, 0], [W.blasts + .5, [-.2, .3, 10.6], [0, .1, 0], 0, 0], [W.crew + .3, [0, .1, 9.3], [0, -.25, 0], 0, 0], [W.end, [0, .1, 8.5], [0, -.25, 0], 0, 0]].map(([a, p, l, r]) => [a, [p[0], p[1] + Y, p[2]], [l[0], l[1] + Y, l[2]], r, 0]);
const boing = (a) => (a < 0 ? 0 : 1 + .3 * Math.exp(-a * 7) * Math.cos(a * 26) * (a > .05 ? 1 : 0)) * clamp(a / .07);
window.renderAt = (t) => {
  const h1 = t - W.zone - .1, h2 = t - W.blasts - .34, hit = (h1 > 0 ? Math.exp(-h1 * 5) : 0) + (h2 > 0 ? Math.exp(-h2 * 5) : 0), snap = t > W.shell - .02 ? Math.exp(-(t - W.shell + .02) * 7) : 0; fly(K, t, .045 * hit + .02 * snap); S.tick(t, .3, F); S.surf.visible = false;
  B.g.position.set(0, Y + .03 * Math.sin(t * 1.5), 0); B.g.rotation.set(0, 0, .012 * Math.sin(t * 1.1) + .03 * hit * Math.sin(t * 38)); const f = ramp(t, W.fuel, W.fuel + .75), w = ramp(t, W.water, W.gap + .75);
  B.set({ t, close: clamp((t - W.sealed) / (W.shell - W.sealed)), f, w, tank: 1 - ramp(t, W.free - .75, W.free - .1), tp: clamp((t - W.torpedo + .35) / .8), eng: clamp((t - W.engine + .25) / .5), dn: [[.8, boing(h1)], [TAU(-.86), boing(h2)]] });
  X.set(t < W.outer ? 9 : h1 + .1, t, P1, camera, .75); X2.set(t < W.outer + 1 ? 9 : h2 + .08, t, P2, camera, .75);
  const gy = B.g.position.y - .57, wide = ramp(t, W.free - .3, W.free + .2), joy = t > W.free, boom = (h1 > -.2 && h1 < .55) || (h2 > -.1 && h2 < .5), end = t > W.crew - .2, wv = Math.round((.5 + .5 * Math.sin(t * 9)) * 6) / 6, x = lerp(.13, .27, wide), hop = joy && t < W.outer ? .03 * Math.abs(Math.sin(t * 7)) : 0;
  const ex = boom ? 'shock' : joy ? (end ? 'grin' : 'beam') : t > W.gap ? 'smile' : 'angry'; A2.set({ expr: boom ? 'shock' : joy ? 'grin' : t > W.gap ? 'neutral' : 'angry', look: boom ? 1 : 0, L: 'hang', R: end ? 'thumb' : joy && !boom ? { a: 'up', b: 'wave', t: wv } : 'hang' }, x, gy + hop, -.62, camera); A1.set({ expr: ex, look: 0, L: end ? 'thumb' : joy && !boom ? { a: 'up', b: 'wave', t: 1 - wv } : 'hang', R: 'hang' }, -x, gy + hop * .8, -.5, camera);
  S.bubbles(t, [{ t0: W.shell - .05, x: 0, y: Y + 1.4, z: .4, n: 30, v: 1.8, len: .3, s: .8 }, { t0: W.zone, x: 1.8, y: Y + 1.7, z: .4, n: 26, v: 1.4, len: .3, s: .9 }, { t0: W.blasts + .3, x: -1.8, y: Y + 1.5, z: .4, n: 26, v: 1.4, len: .3, s: .9 }]);
  return finish([['', 0]], t, (g, q) => caption(g, q, t, CAPS));
};
function TAU(a) { return a + Math.PI * 2; }
window.renderAt(0); window.ready = true;
