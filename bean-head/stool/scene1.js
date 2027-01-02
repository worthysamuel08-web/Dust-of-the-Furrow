// Scene 1: the governor runs for his life, spears raining round him; the golden stool; the army. Then back to where it began: he struts into the palace court, sees everybody sitting, and demands the gold stool be put on the dirt for him.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { mix, osc, grip, sparks } from '../stairs/fight.js';
import { makeKingdom, SHR, h } from './kingdom.js';
import { makeArmy, makeSpear, makeShield } from './army.js';
import { makePuffs } from '../caisson/puffs.js';
import { person, CAST } from './cast.js';
import { shaft } from '../chips/stage.js';
import { atmos } from './atmos.js';
import WORDS from './words1.js';
const at = (w, n = 1) => { for (const [s, t] of WORDS) if (s.replace(/[^\w’' -]/g, '').toLowerCase() === w && !--n) return t; throw new Error('no word ' + w); };
window.DUR = Math.round((WORDS.at(-1)[1] + .15) * 30) / 30;
const R = await makeKingdom(), { scene, camera, fly, finish } = R;
const T = { chair: at('asked for') - .05, war: at('and') - .04, he: at('he saw') - .06, look: at('he saw') + .36, saw: at('he saw') + .34, sit: at('the tribal') + .2, yell: at('and yelled') - .05, q1: at('where is') - .05, rep: at('i represent') - .05, you: at('you expect me') - .05, put: at('put that') - .05, dirt: at('on the dirt'), so: at('so i can') - .03, down: at('sit down') + .22, end: window.DUR };
const gov = person(scene, CAST.gov), EL = ['elderA', 'elderB', 'elderC', 'elderD', 'elderE'].map((k) => person(scene, CAST[k])), WR = ['warA', 'warB', 'warC', 'warB', 'warA', 'warC'].map((k) => person(scene, CAST[k])), SP = WR.map(() => makeSpear(scene)), SH = WR.map((_, i) => makeShield(scene, i)), army = makeArmy(scene, 210); R.cast(...army.cards, gov, ...EL, ...WR);
const FS = Array.from({ length: 7 }, () => makeSpear(scene)), dust = makePuffs(scene, 110, '#fff', true, ['#a8583a', '#e0935c', '#ffd2a0']), glint = sparks(scene, 70), dirtStool = R.makeStool(); dirtStool.scale.setScalar(1.0); scene.add(dirtStool);
// god rays: slanting beams behind the people, one set in the court and one on the road
const RAYS = [[-3.4, -2.8, .7, 0], [.8, -3.6, .9, 0], [4.0, -2.4, .6, 0], [-3.6, 13, 1.1, 1], [1.2, 11, 1.3, 1], [4.4, 14, .9, 1]].map(([x, z, w, k]) => { const m = shaft(scene, [x + 3.6, 9, z], [x, 0, z + .8], w * .6, w * 1.7, '#ffe0a0', k ? .2 : .15); m.userData.k = k; return m; });
// [time, x, z] where each thrown spear lands
const LAND = [[.16, -.62, 30.6], [.5, .74, 30.2], [.8, -.95, 31.5], [1.05, .5, 31.9], [1.3, -.5, 32.6], [1.5, 1.05, 32.8], [1.68, -1.0, 33.3]];
const gz = (t) => 30.2 + 1.9 * t, cut = (a) => a - 1e-3, S = SHR, K = [
  [0, [-.25, 1.52, 32.42], [.05, 1.52, 30], -6, 0], [T.chair * .5, [.2, 1.42, 34.2], [0, 1.42, 32], 5, 0], [cut(T.chair), [-.1, 1.36, 36.3], [0, 1.36, 34], -4, 0],
  [T.chair, [S[0] + 1.0, 2.15, S[2] + 4.4], [S[0], 1.85, S[2]], 3, 0], [cut(T.war), [S[0] + .35, 2.0, S[2] + 3.0], [S[0], 1.86, S[2]], -1, 0],
  [T.war, [0, .55, 22], [0, 2.1, 10], -4, 0], [cut(T.he), [.5, 2.6, 24.4], [0, 1.9, 10], 3, 0],
  [T.he, [-.5, 1.15, 4.3], [-.05, 1.5, 1.2], -4, 0], [cut(T.sit), [.15, 1.5, 3.3], [0, 1.52, .6], 2, 0], [T.sit, [-.9, 1.1, 2.1], [-.1, .78, -2.9], 2, 0], [cut(T.yell), [.6, .95, 1.5], [.05, .74, -2.9], -2, 0],
  [T.yell, [-.3, 1.4, 3.5], [0, 1.52, .6], 4, 0], [cut(T.q1), [.1, 1.3, 2.95], [0, 1.55, .6], -2, 0],
  [T.q1, [.1, 1.3, 2.75], [0, 1.55, .6], -5, 0], [T.q1 + .55, [-.1, 1.4, 2.25], [0, 1.55, .6], 4, 0], [T.rep, [.5, .75, 3.1], [0, 1.45, .6], 5, 0], [T.you - .05, [.9, .7, 3.3], [0, 1.5, .6], -3, 0],
  [T.you + .35, [-.2, 1.9, 4.5], [0, .95, -1.2], 2, 0], [cut(T.put), [-.65, 1.75, 4.1], [0, .95, -1.2], -2, 0],
  [T.put, [.75, 1.0, 6.2], [0, 1.25, 1.2], 2, 0], [T.so, [.35, 1.1, 5.9], [.12, 1.3, 1.2], -1, 0], [cut(T.down), [.3, .9, 5.3], [.33, 1.3, 1.4], -3, 0],
  [T.down, [.1, .85, -.15], [0, .68, -2.9], 4, 0], [T.end, [-.1, .85, -.75], [0, .68, -2.9], -3, 0]].sort((a, b) => a[0] - b[0]);
window.renderAt = (t) => {
  const A = t < T.chair, B = t >= T.chair && t < T.war, C = t >= T.war && t < T.he, court = t >= T.he, shout = t >= T.q1 && t < T.down, fan = t >= T.put && t < T.down, shock = t >= T.down, yel = [T.q1, T.rep, T.you, T.put, T.so].some((x) => t >= x && t < x + .16);
  R.tick(t, { at: A ? [0, 30] : B ? [S[0], S[2]] : C ? [0, 14] : [0, 0], ext: A || C ? 15 : B ? 7 : 11, dir: B ? [7, 12, 9] : [9, 13, 12] });
  fly(K, t, A ? .022 : C ? .016 : yel ? .02 : 0); R.umb.forEach((u) => { u.visible = !A; }); R.puds[0].visible = court; R.puds[1].visible = A || C;
  // the governor
  const sw = Math.abs(Math.sin(t * 7.2)), z = A ? gz(t) : lerp(1.5, .6, clamp((t - T.he) / (T.look - T.he))), say = shout ? osc(t, 25) : undefined, br = ramp(t, T.yell, T.q1);
  gov.show(A || (court && !shock && !(t >= T.sit && t < T.yell)));
  if (A) gov.set({ L: mix('up', 'wave', osc(t, 17)), R: mix('wave', 'up', osc(t, 17)), expr: 'shock', look: Math.sin(t * 7) > .2 ? -1 : 1, talk: .6 + .4 * osc(t, 23), walk: (t * 3.4) % 1, headTilt: 9 * Math.sin(t * 10.6), squash: .06 * Math.sin(t * 21.2) }, .12 * Math.sin(t * 5.3), .13 * Math.abs(Math.sin(t * 10.6)), z, camera, .07 * Math.sin(t * 10.6), 0);
  else if (fan) { const q = ease((t - T.so) / .35), sit = t > T.so + .3, d = clamp((t - T.so - .3) / (T.down - T.so - .3)); gov.set({ pose: sit ? 'sit' : 'stand', L: sit ? mix('wave', 'up', osc(t, 10)) : t > T.so ? 'hip' : mix('point', 'wave', osc(t, 11)), R: sit ? mix('up', 'wave', osc(t, 10)) : mix('hip', 'point', osc(t, 11)), expr: t > T.so ? 'beam' : 'angry', look: t > T.so ? 0 : 1, talk: say, headTilt: (t > T.so ? 6 : 8) * Math.sin(t * 10), squash: .05 * osc(t, 14) }, lerp(-.62, .36, q), sit ? lerp(1.5, .92, d * d) : .07 * sw + .9 * Math.sin(Math.PI * q * .5) * q, lerp(.9, 1.5, q), camera, .05 * Math.sin(t * 9), 0); }
  else if (court) { const a = t > T.look, p = a && !shout ? 0 : 1; gov.set({ L: t > T.you ? mix('point', 'wave', osc(t, 10)) : t > T.rep ? 'hip' : t > T.q1 ? mix('point', 'wave', osc(t, 13)) : t > T.yell ? mix('hip', 'wave', br) : 'hip', R: t > T.you ? mix('wave', 'point', osc(t, 10)) : t > T.rep ? mix('wave', 'point', osc(t, 6) * .6) : t > T.q1 ? mix('wave', 'point', osc(t, 13)) : t > T.yell ? mix('hip', 'wave', br) : 'hip', expr: shout ? (t > T.rep && t < T.you ? 'stern' : 'angry') : t > T.yell ? 'angry' : t > T.saw ? 'shock' : a ? 'stern' : 'smugsmile', look: a && t < T.saw ? (t < T.look + .5 ? -1 : 1) : 0, talk: say, walk: a ? undefined : (t * 2.6) % 1, headTilt: shout ? 9 * Math.sin(t * 11) : a ? 5 * Math.sin(t * 4) : 6 * Math.sin(t * 7.2), squash: shout ? .07 * osc(t, 15) : t > T.yell ? -.07 * br : .03 * osc(t, 7) }, 0, (a ? .05 * shout * sw : .07 * sw) * p, z, camera, a ? .05 * shout * Math.sin(t * 11) : .06 * Math.sin(t * 7.2), 0); }
  // the elders, calm until the last words
  EL.forEach((e, i) => { const j = [1, 3, 0, 4, 2][i], x = [0, -.98, .98, -1.95, 1.95][j], off = t > T.you && t < T.put; e.show(court); e.set({ pose: 'sit', L: shock ? (i % 2 ? 'up' : 'mouth') : 'hang', R: shock ? (i % 2 ? 'up' : 'mouth') : 'hang', expr: shock ? 'shock' : t > T.q1 ? ['shock', 'shock', 'neutral', 'stern', 'shock'][i] : ['neutral', 'smile', 'neutral', 'stern', 'neutral'][i], look: shock ? 0 : t > T.q1 ? (x < 0 ? 1 : -1) : Math.sin(t * 1.3 + i * 2) > .5 ? -1 : 0, blink: !shock && ((t + i * .7) % 2.1) < .12, headTilt: shock ? 7 * Math.sin(t * 20 + i) : 4 * Math.sin(t * 2.4 + i * 1.7) + (off ? 5 * Math.sin(t * 7 + i) : 0), squash: shock ? -.06 * Math.exp(-(t - T.down) * 6) : .02 * osc(t, 3.5, i) }, x, .05 + (shock ? .12 * Math.exp(-(t - T.down) * 7) : 0), -2.9 - .35 * Math.abs(x), camera, 0, .0); });
  // warriors: six with real spears in front, two hundred behind
  const run = A ? gz(t) : 0, w = A || C; army.show(w); WR.forEach((a, i) => { a.show(w); SP[i].visible = SH[i].visible = w; if (!w) return; const sd = i % 2 ? 1 : -1, ph = t * 11 + i * 1.3, x = A ? sd * (.85 + .55 * (i >> 1)) + .1 * Math.sin(ph * .5) : sd * (.62 + 1.02 * (i >> 1)), Z = A ? run - 1.9 - .65 * (i >> 1) - .2 * h(i) : 15.6 + 1.0 * (t - T.war) - .55 * (i >> 1), y = .14 * Math.abs(Math.sin(ph)); a.set({ L: 'holdUp', R: mix('up', 'wave', osc(t, 9, i)), expr: i % 3 === 1 ? 'shock' : 'angry', talk: .35 + .65 * osc(t, 17, i * 2), walk: (t * 2.6 + i * .3) % 1, headTilt: 7 * Math.sin(ph), squash: .05 * Math.sin(ph * 2) }, x, y, Z, camera, .05 * Math.sin(ph), 0); grip(SP[i], a, mix('up', 'wave', osc(t, 9, i)), .18 * Math.sin(ph) - .16, 1); const p = a.at(-100, -402, .12); SH[i].position.copy(p); SH[i].rotation.set(0, a.m.rotation.y, .12 * Math.sin(ph), 'YXZ'); });
  if (w) army.set(t, camera, (i, t) => { const r = Math.floor(i / 10), c = i % 10, ph = t * (9 + 3 * h(i)) + i, x = (c - 4.5) * .9 + .5 * (h(i + 40) - .5) + (r % 2) * .4, Z = A ? run - 4.1 - r * 1.0 - .5 * h(i + 7) : 13.2 - r * .95 + 1.0 * (t - T.war); return [x, .16 * Math.abs(Math.sin(ph)), Z, .94 + .14 * h(i + 3), .07 * Math.sin(ph)]; });
  // thrown spears: fly in over his head and stick in the road, quivering
  FS.forEach((s, i) => { const [t0, x, z1] = LAND[i], u = (t - t0 + .34) / .34; s.visible = A && u > 0; if (!s.visible) return; const k = clamp(u), v = u > 1 ? .12 * Math.exp(-(t - t0) * 9) * Math.sin((t - t0) * 60) : 0, a = lerp(-1.25, -2.65, k); s.position.set(x + .3 * (1 - k), lerp(3.4, .92, k * k), z1 - 7 * (1 - k)); s.rotation.set(0, 0, 0); s.rotation.set(-a + v, 0, .12 * (x > 0 ? 1 : -1)); });
  // the stool he imagines, dropped on the bare earth
  const land = T.dirt + .2, up = ease((t - T.put - .05) / .3), fall = clamp((t - T.dirt) / .2); dirtStool.visible = fan && t > T.put + .05; dirtStool.scale.setScalar(Math.max(.01,   .76 * up)); dirtStool.position.set(.36, (1.15 + .06 * Math.sin(t * 6)) * (1 - fall * fall) + .08 * Math.abs(Math.sin((t - land) * 16)) * Math.exp(-Math.max(0, t - land) * 7) * (t > land), 1.35); dirtStool.rotation.z = .12 * (1 - fall) * Math.sin(t * 7);
  glint(t, B ? T.chair + .22 : land + .12, B ? [S[0] - .5, 2.2, S[2] + .5] : [.72, .75, 1.8], .55);
  dust(t, camera.position, (i) => { if (A) { if (i < 60) { const u = (t * 1.5 + h(i)) % 1, t1 = t - u / 1.5; return [(h(i + 9) - .5) * 3.4, .24 + .5 * u, gz(t1) - .7 - 2.6 * h(i + 3), (.1 + .3 * u) * Math.sin(Math.PI * clamp(u * 1.1))]; } const k = (i - 60) % 7, u = (t - LAND[k][0]) / .5, a = i * 2.4; return u > 0 && u < 1 ? [LAND[k][1] + Math.cos(a) * .5 * u, .15 + .3 * u * h(i), LAND[k][2] + Math.sin(a) * .3 * u, .17 * Math.sin(Math.PI * u)] : null; }
    if (C) { const u = (t * 1.3 + h(i)) % 1; return [(h(i + 9) - .5) * 9, .24 + .6 * u, 16.4 + (t - T.war) + .8 * h(i + 3) - 5 * h(i + 30), (.14 + .3 * u) * Math.sin(Math.PI * u)]; }
    if (fan && i < 30) { const u = (t - land) / .6, a = i * 2.4; return u > 0 && u < 1 ? [.5 + Math.cos(a) * (.6 + 1.1 * u), .2 + .3 * u * h(i), 1.4 + Math.sin(a) * (.35 + .6 * u), .19 * Math.sin(Math.PI * (.15 + .85 * u))] : null; }
    if (court && t < T.look && i < 12) { const u = (t * 2.29 + i / 12) % 1; return [(i % 2 ? .22 : -.22) + .2 * (h(i) - .5), .03 + .15 * u, z + .1, .09 * Math.sin(Math.PI * u)]; } return null; });
  for (const m of RAYS) { m.visible = m.userData.k ? A || C : court; m.material.uniforms.t.value = t; if (m.userData.k) m.position.z = A ? gz(t) - 20 : 0; }
  return finish(WORDS, t, atmos(t, { leak: B ? .9 : .6 }));
};
window.ready = true;
