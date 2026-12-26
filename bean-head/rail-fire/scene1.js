// Scene 1: "He set the railroad on fire." All beats are word times measured from the voice track.
import * as THREE from 'three';
import * as X from '../textures.js';
import { makePost } from '../post.js';
import { buildYard } from './yard.js';
import { clamp, lerp, ease, ramp, toon, C, tm, add, box, cyl, ball, bar, board, bake, Actor, hand, flap } from '../lib.js';
await document.fonts.load('40px Lilita');
const q = new URLSearchParams(location.search), W = +(q.get('w') || 540), H = W * 16 / 9;
export const DUR = 9.7;
const B = { pourEnd: 1.85, lay: 2.18, laid: 3.3, match: 3.62, flick: 4.02, land: 4.5, fire: 4.66, boss: 5.0, shout: 5.32, shoutEnd: 6.35, flip: 6.75, warm: 7.95 };
const WORDS = [['A man', .02], ['soaks', .24], ['a rope', .66], ['in', 1.02], ['kerosene', 1.2], ['and lays', 1.9], ['it along', 2.38], ['the track', 2.78], ['Then', 3.5], ['he sets', 3.64], ['the', 3.96], ['railroad', 4.12], ['on fire!', 4.42], ['You\u2019re', 5.32], ['burning', 5.44], ['my', 5.66], ['railroad!', 5.84], ['screams', 6.66], ['his boss', 7.12], ['The man', 7.9], ['just', 8.14], ['warms', 8.38], ['his hands', 8.84], ['', 9.55]];

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true }); renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#e6bfd0', 16, 120); const camera = new THREE.PerspectiveCamera(46, W / H, .08, 500);
{ const c = document.createElement('canvas'); c.width = 16; c.height = 1024; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 1024); [[0, '#2a58b8'], [.3, '#5a8fdc'], [.48, '#f0a9b8'], [.58, '#ffcf8f'], [1, '#ffe6b8']].forEach((s) => l.addColorStop(...s)); g.fillStyle = l; g.fillRect(0, 0, 16, 1024); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.add(new THREE.HemisphereLight('#c4d2ff', '#9d9bdc', 1.65));
const sun = new THREE.DirectionalLight('#ffd09a', 2.3); sun.position.set(-9, 9, 11); sun.target.position.set(0, 0, -2); scene.add(sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2; sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 45 });

const { redLamp, greenLamp, safety, card, n365, n0, sm, smH, can, bucket, RX, ropeAt, ropeGeo, layRope, handRope, stream, drops, swap, match, mFlame, Z0, fires, embers, smokes, chim, glow, bangs, breath, flakes, fl, bird, wings } = buildYard(scene);

// ---------------------------------------------------------------- cast (kit characters, unmodified)
const man = new Actor(scene, { outfit: 'vest', top: '#34508f', hat: 'beanie', hatCol: '#2f8f86', beard: '#8a4a2a' }), boss = new Actor(scene, { outfit: 'suit', top: '#7a3f8c', shirt: '#fff6e2', tie: '#f0b93a', hairStyle: 'bald', hair: '#8d8a99', moustache: '#4a4a55' });
const ex1 = new Actor(scene, { outfit: 'vest', top: '#8a3a3a', hat: 'hardhat', hatCol: '#f5c02e' }), ex2 = new Actor(scene, { outfit: 'hoodie', top: '#d9713c', hat: 'beanie', hatCol: '#d9463a' });

// ---------------------------------------------------------------- camera: one flight. [arrive, position, look, roll, focus distance]
const K = [
  [0, [.62, 1.02, 3.0], [-.24, .98, .1], 2.2], [.55, [.55, 1.08, 3.25], [-.27, 1.0, .1], 1.2], [1.75, [.34, 1.2, 3.55], [-.25, 1.03, .1], -.6],
  [2.55, [.62, 1.5, 6.3], [-.05, 1.05, 1.2], -1.6], [3.35, [.42, 1.42, 6.2], [-.1, 1.08, 2.0], -.4], [3.75, [.18, 1.38, 4.75], [-.2, 1.2, 2.3], 1.2], [4.12, [.14, 1.36, 4.85], [-.16, 1.17, 2.3], 1.5],
  [4.72, [.35, 1.95, 6.3], [.12, .72, 1.6], .2], [5.12, [.62, 2.6, 6.9], [.42, .95, -2.6], -1.8], [5.5, [.72, 1.55, 5.35], [.66, 1.32, 1.5], -2.6], [6.45, [.6, 1.5, 5.15], [.68, 1.36, 1.5], 1.6],
  [6.95, [.05, 1.62, 6.6], [.12, 1.62, 1.2], .8], [7.8, [.16, 1.6, 6.6], [.14, 1.6, 1.2], -.6], [8.35, [.36, 1.42, 6.55], [.2, 1.34, 2.0], -1.4], [9.7, [.16, 1.5, 6.6], [.2, 1.52, 1.8], .8]];
function flight(t) { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), long = b[0] - a[0] > .7, e = long ? lerp(u, ease(u), .55) : ease(u) * .75 + u * .25;
  const v = (j) => a[j].map((x, k) => lerp(x, b[j][k], e)), p = v(1), l = v(2), sh = .055 * Math.exp(-Math.max(0, t - B.fire) * 5) * (t > B.fire) + .02 * (t > B.shout && t < B.shoutEnd);
  p[0] += .008 * Math.sin(t * 3.1) + sh * Math.sin(t * 71); p[1] += .007 * Math.sin(t * 2.3 + 1) + sh * Math.sin(t * 83); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...l); camera.rotateZ(lerp(a[3], b[3], e) * Math.PI / 180); }

const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) });
const M4 = new THREE.Matrix4(), post = makePost(renderer, W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d');

window.DUR = DUR;
window.renderAt = (t, captions = true) => {
  flight(t);
  // --- the man: pours, walks the rope out, strikes and flicks a match, then enjoys the heat
  const walkT = ramp(t, B.pourEnd + .1, B.laid), mz = lerp(0, 2.3, walkT), mx = lerp(-.6, -.42, walkT), walking = t > B.pourEnd + .1 && t < B.laid - .1;
  const w8 = ramp(t, B.warm, B.warm + .4); let ex, L = 'hang', R, tilt = 0, look = .7, walk;
  if (t < B.pourEnd) { ex = t < .45 ? 'smirk' : t < .95 ? 'think' : t < 1.4 ? 'smile' : 'sly'; R = mix('staff', 'point', .32 + .08 * Math.sin(t * 7)); L = mix('hang', 'hip', ramp(t, .1, .5)); tilt = 5 + 2 * Math.sin(t * 4); }
  else if (t < B.laid) { ex = t < 2.6 ? 'smile' : 'grin'; R = mix('point', 'hang', ramp(t, B.pourEnd, 2.15) * .75); L = mix('hip', 'hang', .5 + .4 * Math.sin(t * 9)); tilt = 5 * Math.sin(t * 9); walk = walking ? q2((t * 1.9) % 1) : undefined; look = t < 2.7 ? .8 : 0; }
  else if (t < B.flick) { ex = t < 3.75 ? 'sly' : 'smirk'; R = mix('hang', 'holdUp', ramp(t, B.laid, B.match)); look = t < 3.8 ? .6 : 0; tilt = -4; }
  else if (t < B.shout) { ex = t < B.land ? 'smirk' : t < 5 ? 'grin' : 'beam'; R = mix('holdUp', 'point', ramp(t, B.flick, B.flick + .13)); tilt = lerp(-4, 6, ramp(t, B.flick, 4.3)); }
  else { const br = .5 + .5 * Math.sin(t * 6); ex = t < 5.8 ? 'smile' : t < 6.4 ? 'bored' : t < 7.2 ? 'smugsmile' : t < B.warm ? 'think' : t < 8.4 ? 'smile' : t < 9.0 ? 'beam' : 'smugsmile'; look = t < 5.8 ? 1 : t < 6.6 ? .9 : .5; R = w8 > 0 ? mix('hang', 'point', w8 * (.8 + .2 * br)) : mix('point', 'hang', ramp(t, B.shout, 5.7)); L = w8 > 0 ? mix('hang', 'hold', w8 * (.8 + .2 * (1 - br))) : 'hang'; tilt = w8 * (4 + 3 * Math.sin(t * 5)); }
  const jump = t > B.fire && t < B.fire + .3 ? Math.sin((t - B.fire) / .3 * Math.PI) * .12 : 0;
  man.set({ expr: ex, look, L, R, headTilt: q2(tilt), blink: blink(t, .6), walk, squash: q2(.012 * Math.sin(t * 4.6)) }, mx, jump + (walking ? Math.abs(Math.sin(t * 12)) * .03 : 0), mz, camera, .02 * Math.sin(t * 3) + (walking ? .04 * Math.sin(t * 12) : 0), 0);
  const mh = hand(man, 1, R);
  // can: held, then dropped
  const dt = t - B.pourEnd; can.visible = true; if (dt < 0) { can.position.copy(mh); can.rotation.set(0, 0, -.62 - .1 * Math.sin(t * 7)); can.userData.p = null; } else { const u = clamp(dt / .34), y = lerp(1.1, .43, u * u); can.position.set(lerp(-.2, -.72, u), y + (u >= 1 ? Math.max(0, Math.sin((dt - .34) * 14)) * .07 * Math.exp(-(dt - .34) * 7) : 0), lerp(.05, -.35, u)); can.rotation.set(0, .3 * u, lerp(-.65, 0, u)); }
  if (t < B.pourEnd) { const s = new THREE.Vector3(.23, .035, 0).applyEuler(can.rotation).add(can.position), e = new THREE.Vector3(bucket.position.x, .4, bucket.position.z), m = s.clone().lerp(e, .4); m.x = lerp(s.x, e.x, .85) + .015 * Math.sin(t * 30); m.y = s.y - .06; swap(stream, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(s, m, e), 14, .021 + .004 * Math.sin(t * 40), 8)); } else stream.visible = false;
  drops.forEach((d, i) => { const u = (t * 2.6 + i / 12) % 1; d.visible = t < B.pourEnd + .15; d.position.set(bucket.position.x + Math.cos(i * 2.4) * .26 * u, .42 + .5 * u - .85 * u * u, bucket.position.z + Math.sin(i * 2.4) * .26 * u); });
  bucket.rotation.z = .03 * Math.sin(t * 17) * (t < B.pourEnd);
  // rope being laid
  layRope.visible = handRope.visible = false; const zEnd = lerp(.3, Z0, ramp(t, B.pourEnd + .3, B.laid)); if (zEnd > .42) { const p = []; for (let i = 0; i <= 10; i++) p.push(ropeAt(lerp(.28, zEnd, i / 10))); swap(layRope, ropeGeo(p, .03, 40)); }
  if (t > B.pourEnd + .12 && t < B.laid) { const e = ropeAt(zEnd), m = mh.clone().lerp(e, .5); m.y -= .22 + .05 * Math.sin(t * 11); swap(handRope, ropeGeo([mh, m, e], .03, 20)); }
  // match
  match.visible = t > B.match - .06 && t < B.fire + .02; if (t < B.flick + .08) { match.position.copy(mh); match.position.y += .1; match.rotation.z = -.2; } else { const u = clamp((t - B.flick - .08) / (B.land - B.flick - .08)), a = window.__mh ?? new THREE.Vector3(.12, 1.33, 2.35), e = ropeAt(Z0); match.position.set(lerp(.12, e.x, u), lerp(1.33, .2, u) + Math.sin(u * Math.PI) * .32, lerp(2.36, Z0, u)); match.rotation.z = -.2 - u * 9; }
  mFlame.scale.setScalar(.26 * ramp(t, B.match, B.match + .12) * (1 + .15 * Math.sin(t * 50)));
  // fire line
  const front = (t - B.land) * 21; fires.forEach((f) => { const a = clamp((front - (Z0 - f.z)) / 3.2), on = a > 0 && t > B.land; f.g.visible = on; if (!on) return; const pop = a < 1 ? 1 + .55 * Math.sin(a * Math.PI) : 1, y = f.k * pop * ease(Math.min(1, a * 1.6)) * (1 + .2 * Math.sin(t * f.sp + f.ph) + .1 * Math.sin(t * f.sp * 2.1)); f.g.scale.set(f.k * .95 * Math.min(1, a * 2), Math.max(.02, y), f.k * .95); f.g.rotation.z = .16 * Math.sin(t * f.sp * .7 + f.ph); });
  const lit = ramp(t, B.land, B.land + .35); glow.forEach((l, i) => { l.intensity = 4.2 * lit * (1 + .15 * Math.sin(t * 23 + i * 2)); });
  embers.forEach((e) => { const u = (t * e.v + e.ph) % 1; e.m.visible = front > Z0 - e.z + 1.5 && t > B.land; e.m.position.set(RX + e.x * .4 + .12 * Math.sin(t * 4 + e.ph * 9), .4 + u * 2.0, e.z); e.m.rotation.set(t * 5 + e.ph, t * 3, 0); e.m.scale.setScalar(1.5 * (1 - u) + .2); });
  smokes.forEach((s) => { const u = (t * s.v + s.ph) % 1; s.m.visible = front > Z0 - s.z + 3 && t > B.land; s.m.position.set(RX - .1 - u * .7, .75 + u * 2.6, s.z); s.m.scale.setScalar((.35 + u * 1.1) * Math.min(1, (1 - u) * 3)); });
  chim.forEach((c) => { const u = (t * .22 + c.ph) % 1; c.m.position.set(-3.7 - u * 1.4, 6 + u * 3, -7.8); c.m.scale.setScalar((.4 + u) * Math.min(1, (1 - u) * 3)); });
  // --- the boss storms in
  const run = ramp(t, B.boss - .12, B.shout + .12), bx = lerp(2.7, 1.02, run), bz = lerp(-4.2, 1.5, run), sh = t > B.shout - .05 && t < B.shoutEnd, st = t > B.shout ? Math.abs(Math.sin((t - B.shout) * 9.5)) : 0, storm = t < 7.8 ? 1 : .4;
  const bA = .5 + .5 * Math.sin(t * 15), bE = t < B.shout ? 'shock' : t < B.shoutEnd ? 'angry' : t < 6.9 ? 'stern' : t < 7.5 ? 'angry' : t < 8.2 ? 'shock' : t < 8.9 ? 'stern' : 'think';
  boss.set({ expr: bE, look: t < 5.2 ? -.4 : t < 7.6 ? -1 : t < 8.3 ? -.5 : -1, L: t < B.shoutEnd ? mix('point', 'up', sh ? bA : .8) : t < B.warm ? mix('point', 'up', .3 + .3 * bA) : mix('point', 'hip', ramp(t, B.warm, 8.3)), R: t < B.shoutEnd + .3 ? mix('wave', 'up', 1 - bA) : mix('up', 'hip', ramp(t, 6.65, 7)), headTilt: q2(-5 + (sh ? 5 * Math.sin(t * 26) : 2 * Math.sin(t * 4))), talk: sh ? flap(t) : undefined, blink: blink(t, 1.7), walk: run > 0 && run < 1 ? q2((t * 3.4) % 1) : undefined, squash: q2((t > B.shout ? .035 * (st - .5) * storm : 0)) }, bx, .14 + st * .09 * storm * (t < 7.8), bz, camera, -.05 * (sh ? 1 + bA : .3), .14); boss.m.visible = boss.b.visible = t > B.boss - .12;
  bangs.forEach((g, i) => { const u = clamp((t - B.shout - i * .06) / .16), o = 1 - ramp(t, 6.4, 6.65), s = ease(u) * (1 + .35 * Math.sin(Math.min(1, u) * Math.PI)) * o; g.visible = s > .02; const h = boss.at(-60 + i * 74, -790 - (i === 1 ? 22 : 0)); g.position.copy(h); g.position.y += .02 * Math.sin(t * 20 + i); g.rotation.z = .3 - i * .3; g.scale.setScalar(Math.max(.01, s * .62)); });
  // --- witnesses
  const pan = t > B.fire; ex1.set({ expr: !pan ? (t < 1 ? 'smile' : 'bored') : t < 7 ? 'shock' : 'nervous', look: .5, L: pan ? mix('up', 'wave', .5 + .5 * Math.sin(t * 13)) : 'hang', R: pan ? mix('wave', 'up', .5 + .5 * Math.sin(t * 13)) : 'holdUp', propR: pan ? null : 'coffee', blink: blink(t) }, -1.32, pan ? Math.abs(Math.sin(t * 9)) * .1 : 0, -4.6, camera, 0, 0);
  ex2.set({ expr: !pan ? 'laugh' : 'shock', look: .6, L: 'hip', R: pan ? 'chin' : mix('hang', 'thumb', .5 + .5 * Math.sin(t * 5)), blink: blink(t, 1) }, -.66, .0, -5.6, camera, .03 * Math.sin(t * 6), 0);
  // --- living background
  const f2 = clamp((t - B.flip) / .32); card.rotation.x = f2 * Math.PI * 2; card.material = f2 > .5 ? n0 : n365; safety.rotation.z = .05 * Math.sin(t * 16) * Math.exp(-Math.max(0, t - B.flip) * 3) * (t > B.flip);
  redLamp.scale.setScalar(t > B.fire && Math.sin(t * 16) > 0 ? 1.35 : .9); greenLamp.scale.setScalar(t < B.fire ? 1.15 : .7);
  const melt = ramp(t, B.fire + .5, DUR + .8); sm.scale.set(1 + melt * .25, 1 - melt * .42, 1 + melt * .25); smH.rotation.z = -melt * .5; smH.position.x = melt * .1;
  breath.forEach((b, i) => { const a = i < 5 ? man : boss, u = (t * .9 + (i % 5) * .09 + (i < 5 ? 0 : .4)) % 1; b.visible = u < .55 && a.m.visible && t < 8.2; const p = a.at((i < 5 ? 70 : -70) + (i < 5 ? 1 : -1) * u * 190, -486 - u * 25, .1); b.position.copy(p); b.scale.setScalar(Math.max(.01, Math.sin(u / .55 * Math.PI)) * (.6 + (i % 3) * .3)); });
  fl.forEach((f, i) => { const y = ((f[1] - t * f[4]) % 6 + 6) % 6; M4.makeTranslation(f[0] + .2 * Math.sin(t * 1.2 + f[3]), f[2] > camera.position.z - 1.7 ? -9 : y, f[2]); flakes.setMatrixAt(i, M4); }); flakes.instanceMatrix.needsUpdate = true;
  bird.position.set(-3 + t * .75, 4.6 + .25 * Math.sin(t * 2), -5); wings.forEach((w) => { w.rotation.x = w.userData.s * .8 * Math.sin(t * 17); });
  const fz = t < 4.45 ? mz : t < 5.15 ? .5 : t < 7.9 ? 1.6 : 2.1; post(scene, camera, camera.position.z - fz);
  og.drawImage(renderer.domElement, 0, 0);
  if (captions) { let i = WORDS.length - 1; while (i > 0 && t < WORDS[i][1]) i--; const [s, t0] = WORDS[i]; if (s) { const k = W / 1080, z = lerp(.86, 1, ease((t - t0) / .09)); og.save(); og.translate(W / 2, 1335 * k); og.scale(k * z, k * z); og.font = '96px Lilita'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round'; og.lineWidth = 24; og.strokeStyle = '#150e16'; og.strokeText(s, 0, 0); og.fillStyle = '#fff'; og.fillText(s, 0, 0); og.restore(); } }
  return out.toDataURL('image/jpeg', .95);
};
window.ready = true;
