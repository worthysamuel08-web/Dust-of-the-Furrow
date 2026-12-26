// Scene 1: a man beats his golf ball with a hammer. Beats are word times from temp-voice1.mp3.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, lerp, ease, ramp, toon, C, add, box, cyl, ball, board, Actor, hand, flap } from '../lib.js';
import { makeStage } from '../rail-fire/stage.js';
import { buildCourse, dentGeo, makeHammer, GOLFCAST, STUMP, R } from './course.js';
export const DUR = 8.2;
const HITS = [.26, .84, 1.4, 1.8, 6.98, 7.5], B = { bet: 2.2, key: 3.12, coins: 3.3, purse: 3.55, rich: 4.0, shout: 4.2, shoutEnd: 5.05, brag: 5.4 };
const WORDS = [['A man', .02], ['beats', .24], ['his', .5], ['golf ball', .72], ['with a', 1.26], ['hammer', 1.62], ['In one', 2.19], ['minute', 2.38], ['he\u2019ll bet', 2.94], ['everything', 3.2], ['on it', 3.5], ['You\u2019re', 4.2], ['ruining', 4.36], ['it!', 4.72], ['says', 5.12], ['the richest', 5.24], ['man', 5.6], ['in the', 5.84], ['club', 6.14], ['The man', 6.72], ['hits it', 6.92], ['again', 7.3], ['', 8.0]];
const K = [
  [0, [.3, 1.36, 2.75], [-.24, 1.13, .05], 3, 2.5], [.9, [.16, 1.32, 2.95], [-.24, 1.13, .05], .5, 2.8], [1.85, [-.02, 1.34, 3.2], [-.2, 1.17, .05], -1.4, 3.05],
  [2.4, [.98, 1.2, 1.62], [-.2, 1.12, .1], -3, 1.75], [2.95, [.9, 1.2, 1.7], [-.2, 1.12, .1], -1, 1.75], [3.35, [.34, 1.42, 2.3], [-.17, 1.0, .1], 1.6, 2.2], [3.95, [.26, 1.4, 2.45], [-.18, 1.02, .1], .4, 2.3],
  [4.32, [.44, 1.5, 4.95], [.24, 1.14, 0], -2, 4.7], [5.02, [.4, 1.46, 4.75], [.24, 1.16, 0], .8, 4.5], [5.5, [.78, 1.12, 3.5], [1.0, 1.36, 0], 2.4, 3.2], [6.6, [.95, 1.08, 3.7], [1.02, 1.4, 0], -.6, 3.4],
  [6.95, [.34, 1.46, 4.9], [.24, 1.16, 0], -1.6, 4.7], [7.5, [.3, 1.42, 4.6], [.22, 1.14, 0], .4, 4.4], [8.2, [.96, 1.2, 1.7], [-.16, 1.1, .1], -2, 1.8]];
const { scene, camera, setNight, fly, finish } = await makeStage(); const G = buildCourse(scene);
const man = new Actor(scene, GOLFCAST.man), rich = new Actor(scene, GOLFCAST.rich), ex1 = new Actor(scene, GOLFCAST.ex1), ex2 = new Actor(scene, GOLFCAST.ex2);
const hammer = makeHammer(scene), geos = Array.from({ length: 7 }, (_, i) => dentGeo(i)), gb = add(scene, geos[0], toon({ color: '#ffffff', vertexColors: true }));
const gold = C('#ffcb3a'), hot = C('#ff8a3a'), white = C('#ffffff');
const chips = Array.from({ length: 14 }, (_, i) => { const m = add(scene, i % 2 ? new THREE.TetrahedronGeometry(.03) : ball(.02, 8), i % 3 ? white : gold); m.castShadow = false; return m; });
const rays = Array.from({ length: 9 }, () => { const m = add(scene, new THREE.ConeGeometry(.028, .17, 4), new THREE.MeshBasicMaterial({ color: '#ffd23a' })); m.castShadow = false; return m; });
// everything he owns
const key = new THREE.Group(); scene.add(key); add(key, new THREE.TorusGeometry(.045, .014, 8, 18), gold, -.02, .015, 0, [Math.PI / 2, 0, 0]); add(key, cyl(.012, .012, .14, 8), gold, .09, .015, 0, [0, 0, Math.PI / 2]); for (const x of [.12, .15]) add(key, box(.014, .02, .04), gold, x, .015, .02);
const tag = board(key, X.sign(520, 300, (c, w, h) => { X.fit(c, 'MY', w / 2, h * .3, w * .5, 110, '#2d3046'); X.fit(c, 'HOUSE', w / 2, h * .7, w * .8, 130, '#d9463a'); }), .2, .115, -.09, .075, .05, [-.5, .1, 0]); tag.scale.z = .3;
const coins = Array.from({ length: 6 }, () => add(scene, cyl(.042, .042, .014, 18), gold));
const purse = new THREE.Group(); scene.add(purse); add(purse, box(.19, .06, .13), C('#8a4a2a'), 0, .03, 0); add(purse, box(.05, .03, .02), gold, 0, .035, .07); add(purse, box(.13, .012, .09), C('#8fd0a0'), .03, .068, -.02, [0, .2, 0]);
const rain = Array.from({ length: 16 }, () => add(scene, cyl(.045, .045, .014, 14), gold)), bangs = [0, 1, 2].map(() => { const g = new THREE.Group(); scene.add(g); add(g, new THREE.CylinderGeometry(.075, .035, .3, 10), C('#e8352c'), 0, .1, 0); add(g, ball(.045), C('#e8352c'), 0, -.13, 0); return g; });
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) });
const since = (t) => { let s = 9; for (const h of HITS) if (t >= h) s = t - h; return s; };
/** 1 = hammer raised, 0 = on the ball */
const lift = (t) => { const nx = HITS.find((h) => h > t) ?? 99, s = since(t), up = ease((s - .05) / .3), dn = clamp((nx - t) / .1); return Math.min(up, 1 - (1 - dn) ** 2); };
const toss = (o, t, t0, to, rot = 0) => { const u = clamp((t - t0) / .24); o.visible = u > 0 && t < 99; const e = u, b = u >= 1 ? .035 * Math.abs(Math.sin((t - t0 - .24) * 16)) * Math.exp(-(t - t0 - .24) * 9) : 0; o.position.set(lerp(-.45, to[0], e), lerp(.95, to[1], e) + Math.sin(e * Math.PI) * .42 + b, lerp(.2, to[2], e)); o.rotation.set((1 - e) * 5, rot, (1 - e) * 7); };
setNight(0); window.DUR = DUR;
window.renderAt = (t) => {
  const s = since(t), nHit = HITS.filter((h) => t >= h).length, thump = Math.exp(-s * 9), focus = fly(K, t, .012 * Math.exp(-s * 14) + .009 * (t > B.shout && t < B.shoutEnd)), betting = t > 2.0 && t < 6.6;
  G.life(t); const T = STUMP.top;
  // the man
  const k = betting ? 1 : lift(t), sho = betting ? ramp(t, 2.0, 2.3) * (1 - ramp(t, 6.35, 6.65)) : 0, armR = sho > 0 ? mix('up', 'holdUp', sho) : mix('staff', 'up', k);
  const e = t < 2 ? (k > .75 ? 'angry' : 'grin') : t < 2.75 ? 'smile' : t < 3.1 ? 'sly' : t < 4.1 ? 'beam' : t < 4.6 ? 'shock' : t < 5.3 ? 'neutral' : t < 6.4 ? 'bored' : t < 6.85 ? 'sly' : t < 7.6 ? 'grin' : 'smugsmile';
  man.set({ expr: e, look: t < 4.05 ? .9 : t < 6.5 ? 1 : .8, R: armR, L: t < 2 ? mix('hold', 'hip', .5 + .3 * k) : t < 4 ? mix('hip', 'thumb', ramp(t, 3.0, 3.2) * (1 - ramp(t, 3.7, 3.9))) : 'hip', headTilt: q2(betting ? 4 + 2 * Math.sin(t * 3) : 10 * (1 - k) - 2), blink: blink(t, .9), squash: q2(betting ? .012 * Math.sin(t * 4.6) : .05 * (1 - k) - .015) }, -.56, betting ? 0 : .04 * k, .1, camera, betting ? .015 * Math.sin(t * 2.6) : -.05 * (1 - k), 0);
  hammer.position.copy(hand(man, 1, armR)); hammer.position.z += .04; hammer.rotation.set(0, 0, sho > 0 ? lerp(.12, -.28, sho) : lerp(-1.56, .12, k)); 
  // the ball: jumps and squashes at each blow
  gb.geometry = geos[Math.min(6, nHit)]; const hop = betting ? 0 : Math.max(0, Math.sin(Math.min(1, s / .26) * Math.PI)) * .06, sq = 1 - .22 * Math.exp(-s * 26); gb.position.set(STUMP.x, T + R * .97 * sq + hop, STUMP.z); gb.scale.set(1 + (1 - sq) * .6, sq, 1 + (1 - sq) * .6); gb.rotation.set(0, .12 * Math.sin(t * 1.6) * (betting ? 1 : 0), betting ? 0 : .3 * thump * (nHit % 2 ? 1 : -1));
  rays.forEach((m, i) => { const a = -.15 + i / 8 * (Math.PI + .3), u = clamp(s / .16), d = .15 + .2 * u; m.visible = s < .16; m.position.set(STUMP.x + Math.cos(a) * d, T + .16 + Math.sin(a) * d, STUMP.z + .1); m.rotation.z = a - Math.PI / 2; m.scale.set(1.2 - u * .7, 1.1 - u * .5, 1); });
  chips.forEach((m, i) => { const u = s / .5, a = i * 2.4 + nHit, v = .5 + (i % 4) * .22; m.visible = u < 1; m.position.set(STUMP.x + Math.cos(a) * v * s * 2.2, T + .2 + (1.4 + (i % 3) * .5) * s - 4.6 * s * s, STUMP.z + .05 + Math.sin(a) * v * s * 1.6); m.rotation.set(t * 11 + i, t * 9, 0); m.scale.setScalar(Math.max(.01, 1.2 - u)); });
  toss(key, t, B.key, [STUMP.x - .1, T + .008, STUMP.z + .22], -.15); coins.forEach((c, i) => toss(c, t, B.coins + i * .05, [STUMP.x + .16 + (i % 2) * .06, T + .012 + Math.floor(i / 2) * .016, STUMP.z + .16 - (i % 2) * .05])); toss(purse, t, B.purse, [STUMP.x - .19, T + .004, STUMP.z - .02], .35);
  if (!betting && s < .3 && t > 5) { const j = Math.sin(s / .3 * Math.PI) * .05; key.position.y += j; purse.position.y += j * .8; coins.forEach((c, i) => { c.position.y += j * (1 + i * .3); }); }
  // the richest man in the club
  const run = ramp(t, B.rich - .1, B.shout + .16), rx = lerp(2.6, 1.0, run), rz = lerp(-1.9, .15, run), sh = t > B.shout && t < B.shoutEnd, st = Math.abs(Math.sin((t - B.shout) * 10)), jump = t > 6.9 ? Math.sin(clamp(s / .34) * Math.PI) * .17 : 0, bA = .5 + .5 * Math.sin(t * 17), br = ramp(t, B.brag - .1, B.brag + .15) * (1 - ramp(t, 6.5, 6.75));
  rich.set({ expr: t < B.shout ? 'shock' : t < 5.1 ? 'angry' : t < 5.45 ? 'stern' : t < 6.55 ? (t < 6 ? 'smirk' : 'smugsmile') : t < 6.95 ? 'stern' : 'shock', look: t < 5.45 || t > 6.4 ? -1 : 0, L: sh ? mix('point', 'up', bA * .6) : t > 6.85 ? mix('up', 'wave', bA) : mix('hip', 'hold', br), R: sh ? mix('up', 'wave', bA) : t > 6.85 ? mix('wave', 'up', bA) : mix('hip', 'wave', br * (.75 + .25 * Math.sin(t * 6))), headTilt: q2(sh ? -6 + 5 * Math.sin(t * 26) : br * 5 * Math.sin(t * 4)), talk: sh ? flap(t) : undefined, blink: blink(t, 1.7), walk: run > 0 && run < 1 ? q2((t * 3.4) % 1) : undefined, squash: q2(sh ? .035 * (st - .5) : .012 * Math.sin(t * 5)) }, rx, (sh ? st * .07 : 0) + jump, rz, camera, sh ? -.06 * (1 + bA) : .02 * Math.sin(t * 3), 0); rich.m.visible = rich.b.visible = t > B.rich - .1;
  bangs.forEach((g, i) => { const u = clamp((t - B.shout - i * .06) / .16), o = 1 - ramp(t, 5.0, 5.2), z = ease(u) * (1 + .35 * Math.sin(u * Math.PI)) * o; g.visible = z > .02; g.position.copy(rich.at(-190 + i * 28, -720 - i * 62)); g.rotation.z = .5 - i * .16; g.scale.setScalar(Math.max(.01, z * .8)); });
  rain.forEach((c, i) => { const u = (t - B.brag - (i % 8) * .07) * 1.15 - Math.floor(i / 8) * .42; c.visible = u > 0 && u < 1 && t < 6.75; const a = i * 2.4, w = .62 + (i % 4) * .1; c.position.set(rx + Math.cos(a) * w * (.35 + u), .012 + Math.max(0, 1.25 + 1.9 * u - 3.15 * u * u), rz - .3 + Math.sin(a) * w * .3); c.rotation.set(t * 9 + i, i, t * 7); });
  // members on the terrace jump at every blow
  const fl = Math.exp(-s * 7) * .12; ex1.set({ expr: t < .3 ? 'smile' : t < 5.2 ? 'shock' : t < 6.9 ? 'laugh' : 'shock', look: .7, L: 'hip', R: 'holdUp', propR: 'coffee', blink: blink(t) }, -1.75, fl, -2.1, camera, 0, 0); ex2.set({ expr: t < .3 ? 'bored' : t < 5.2 ? 'nervous' : t < 6.9 ? 'grin' : 'nervous', look: .8, L: t < 5.2 || t > 6.9 ? mix('up', 'wave', bA) : 'hang', R: 'chin', blink: blink(t, 1) }, -1.05, fl * .8, -3.5, camera, 0, 0);
  return finish(focus, WORDS, t);
};
window.ready = true;
