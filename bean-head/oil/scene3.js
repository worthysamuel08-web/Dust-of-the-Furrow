// Scene 3: minutes later a wall of black water rises behind both ships, curls over them, and its lip turns to concrete as it starts to fall.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { makeStage } from '../chips/stage.js';
import { q2, mix, osc, blink } from '../stairs/fight.js';
import { makeOcean } from './ocean.js';
import { makeSky, lightning, rain, spray } from './storm.js';
import { merchant, pirate, lanterns } from './ship.js';
import { person, CAST } from './cast.js';
import { makeBreaker, debris } from './breaker.js';
import { glides, turn } from './glide.js';
import WORDS from './words3.js';
const S = await makeStage({ hdr: 'kloofendal_overcast_puresky_4k', env: .5, exposure: 1.16, bloom: [.3, .5, 1.3], fov: 46, grade: { sat: 1.18, con: .24 } }), { scene, camera, fly, cast } = S; scene.fog = new THREE.FogExp2('#2c435c', .006);
const sky = await makeSky(scene, { lo: '#33506b', mid: '#0b1626', hi: '#8ba6c0' }), sea = makeOcean(scene, { deep: '#06192a' }), V = await merchant(scene), P = await pirate(scene), B = makeBreaker(scene), foam = debris(scene, 420), rock = debris(scene, 90, { color: '#6d6e70', size: .7, rough: .95 });
const key = new THREE.DirectionalLight('#cfe0f2', 1.7); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -14, right: 14, top: 16, bottom: -10, near: 1, far: 90 }); key.shadow.bias = -.0005; key.shadow.normalBias = .03; key.shadow.radius = 3; scene.add(key, key.target);
const warm = new THREE.SpotLight('#ffb45a', 0, 18, .75, .7, 1.2), cy = new THREE.PointLight('#5fd8ff', 0, 120, 1.3); scene.add(warm, warm.target, cy);
const LV = await lanterns(scene, [[3.42, 4.24, -1.15, 9, 1.7], [3.42, 4.24, 3.6, 9, 1.7], [-1.3, 5.02, -5.6, 30, 1.8, 14], [1.3, 5.02, -5.6, 30, 1.8, 14]]), LP = await lanterns(scene, [[-2.1, 5.24, 2.35, 9, 1.7], [-5.35, 5.1, 2.15, 9, 1.7]]);
const flash = lightning(scene, sky, [[.12, -30, 80, -150, .9], [1.36, 26, 80, -150, .8], [2.9, -60, 80, -160, .55], [4.7, 60, 80, -120, .5], [6.7, 80, 70, 60, .35], [7.95, -45, 85, -160, .7], [8.6, 60, 85, 130, .3]]), wet = rain(scene, camera, 900), burst = spray(scene, [[.4, [-5, 1, 22], [2, 7, 4], 3], [2.2, [3, 1, 14], [2, 9, 4], 3.4]]);
const [va, ca, bw, pc] = cast(...['vance', 'crewA', 'blackwood', 'pirC'].map((k) => person(scene, CAST[k]))), ALL = [va, ca, bw, pc];
const J = [1.9, 4.36, 6.02, 6.9, 7.74], sway = (t) => 5 * Math.sin(t * 1.35 + .6), D = 2.98, HD = 4.52;
const K = [
  [[0, [3, 1.9, 62], [-1, 7.5, 0], 0, 0], [.55, [1.2, 3.0, 50], [-1, 7.5, 0], 0, 0], [2.2, [.2, 4.6, 41], [-1, 8.5, -10], 0, 0]],
  [[1.6, [0, 2.6, 37], [.5, 5, -20], 0, 0], [2.6, [-.1, 3.0, 35], [.6, 8, -20], 0, 0], [3.5, [.2, 3.0, 35], [.8, 19, -20], 0, 0], [4.7, [.3, 3.2, 33], [.8, 21, -20], 0, 0]],
  [[4.0, [22, 5, 24], [-14, 16, 2], 0, 0], [5.0, [20, 5, 19], [-16, 15, 4], 0, 0], [5.5, [18, 5, 17], [-16, 13, 6], 0, 0], [6.3, [16, 4.6, 16], [-16, 11, 8], 0, 0]],
  [[5.7, [-2.9, 4.5, .95], [2, 4.35, .8], 0, 0], [6.4, [-2.4, 4.35, .92], [2, 4.5, .8], 0, 0], [7.3, [-2.1, 4.3, .9], [2, 4.6, .8], 0, 0]],
  [[6.6, [-4.1, 5.95, -2.1], [-4.2, 5.85, 1.3], 0, 0], [7.25, [-4.15, 5.8, -1.75], [-4.12, 5.95, 1.3], 0, 0], [8.1, [-4.2, 5.75, -1.6], [-4.1, 6.0, 1.3], 0, 0]],
  [[7.4, [2, 4.6, 46], [.5, 11, -10], 0, 0], [8.2, [1.6, 5.2, 41], [.8, 16.5, -8], 0, 0], [9.3, [1.2, 5.6, 36], [.8, 17.5, -6], 0, 0]]];
window.DUR = 9.35; const put = (a, o, x, y, z, roll = 0) => { a.show(true); a.set(o, x, y, z, camera, roll, y); };
const draw = (t, sh, whip) => {
  sea.tick(t); P.tick(t); const f = flash(t), deckV = sh === 3, deckP = sh === 4, sea2 = !deckV && !deckP; ALL.forEach((a) => a.show(false)); fly(K[sh], t, sh === 5 && t > 8.45 ? .05 : sh === 1 && t > 2.4 && t < 3.6 ? .03 : 0);
  V.visible = !deckP; P.g.visible = !deckV; LV.forEach((l) => { l.g.visible = l.p.visible = deckV; l.tick(t); }); LP.forEach((l) => { l.g.visible = l.p.visible = deckP; l.tick(t); });
  // wave: wall -> curl -> slam
  let H = 0, c = 0, st = 0; if (sh === 0) { H = 7 * ease((t - .7) / 1.4); B.G.position.set(0, -1.5, -62); B.G.rotation.y = 0; } if (sh === 1) { H = lerp(3, 35, ease((t - 1.9) / 1.9)); c = .32 * ease((t - 3.3) / 1.1); B.G.position.set(0, -1.6, -40 + 3 * (t - 2)); B.G.rotation.y = 0; } if (sh === 2) { H = 24; c = lerp(.2, 1.12, ease((t - 4.5) / 1.5)); B.G.position.set(0, -1.6, -12); B.G.rotation.y = 0; } if (sh === 3) { H = lerp(12, 20, ease((t - 5.8) / 1.1)); c = lerp(.3, .8, clamp((t - 5.9) / 1.1)); B.G.position.set(36, -1.5, 0); B.G.rotation.y = -Math.PI / 2; } if (sh === 4) { H = lerp(13, 23, ease((t - 6.75) / .95)); c = lerp(.35, .9, clamp((t - 6.8) / 1.1)); B.G.position.set(-4, -1.5, 38); B.G.rotation.y = Math.PI; } if (sh === 5) { H = 35; c = lerp(.8, 1.4, clamp((t - 7.6) / 1.75) ** 1.7); st = ease((t - 7.95) / .6); B.G.position.set(0, -1.6, -27 + 2 * (t - 7.6)); B.G.rotation.y = 0; }
  B.G.visible = H > .5; B.G.updateMatrixWorld(true); if (B.G.visible) B.set(t, H, c, st); const dir = deckV ? [-1, 0, 0] : deckP ? [0, 0, -1] : [0, 0, 1]; foam.show(t, B, H, c, H > 8 ? 1 - .6 * st : 0, { span: sh === 2 ? 60 : 80, dir, v: 6, k: sh === 2 ? .55 : 1 }); rock.show(t, B, H, c, st, { span: 44, dir, v: 3, life: 1.3 });
  sea.U.uAmp.value = sh === 0 ? 1.5 + .5 * clamp(t / 2) : 1.6; sea.U.uLace.value = 1; sea.U.uHullK.value = sea2 ? .55 : .5; sea.U.uHull.value.set(0, sea2 ? 6 : 0, sea2 ? 16 : deckP ? 17 : 4.4, sea2 ? 22 : deckP ? 4.6 : 20);
  // ships: sterns to us, bows up the face of the wave
  if (sea2) { const r = sh === 5 ? ease((t - 7.6) / 1.6) : sh === 2 ? .7 : sh === 1 ? .7 * ease((t - 2.4) / 1.5) : 0, bob = Math.sin(t * 1.5); V.scale.setScalar(.82); P.g.scale.setScalar(.82); V.position.set(sh === 2 ? -15 : -4.9, -.9 + .5 * bob, sh === 2 ? 11 : 2); V.rotation.set(-(.05 * Math.sin(t * 1.5 + 1) + .16 * r), Math.PI + .16, .07 * Math.sin(t * 1.3), 'YXZ'); P.g.position.set(sh === 2 ? -36 : 6.4, -.9 + .5 * Math.sin(t * 1.5 + 1), sh === 2 ? 8 : -7); P.g.rotation.set(.07 * Math.sin(t * 1.25 + 1), Math.PI / 2 - .14, .05 * Math.sin(t * 1.4) + .16 * r, 'YXZ'); }
  else { for (const o of [V, P.g]) { o.scale.setScalar(1); o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); } }
  warm.intensity = deckV ? 60 : deckP ? 40 : 0; if (deckV) { warm.position.set(-1.5, 7.4, 4.5); warm.target.position.set(2.4, 3.2, .6); key.position.set(-14, 20, 8); key.target.position.set(1, 3, 1); } else if (deckP) { warm.position.set(-1.5, 8.9, -2.5); warm.target.position.set(-4, 5, 1.2); key.position.set(-10, 24, -16); key.target.position.set(-4, 4, 0); } else { key.position.set(14, 26, 40); key.target.position.set(0, 4, 4); } key.intensity = sea2 ? 1.0 : 1.5; cy.intensity = sea2 && H > 8 ? 26 * (1 - .7 * st) * (.5 + .5 * clamp(H / 20)) : (H > 8 ? 14 : 0); if (sea2) cy.position.set(0, 12, B.G.position.z + H * .75); else if (deckV) cy.position.set(22, 12, 0); else cy.position.set(-4, 13, 24);
  if (deckV) { const u = t - 6.02, w = Math.sin(t * 13); put(ca, { expr: 'shock', talk: Math.sin(t * 24) > -.2 ? 1 : .2, look: .4, L: mix('up', 'wave', osc(t, 15)), R: mix('up', 'wave', osc(t, 14, 1)), headTilt: q2(8 * Math.sin(t * 9)), squash: q2(.03 * w) }, 1.9, D, .3, .04 * w); put(va, { expr: u < .3 ? 'stern' : 'angry', look: .75, L: 'hip', R: mix('hip', 'point', ramp(t, 6.3, 6.5)), headTilt: q2(4 * Math.sin(t * 4)), blink: blink(t) }, 2.05, D, 1.32, .02 * Math.sin(t * 5)); }
  if (deckP) { const s = ramp(t, 7.05, 7.2), w = Math.sin(t * 14); put(bw, { expr: s < .5 ? 'smirk' : 'shock', look: s < .5 ? .1 : -.3, L: mix('hip', 'up', s * .55), R: mix('hip', 'up', s * .5), headTilt: q2(s < .5 ? 4 : 7 * Math.sin(t * 16)), squash: q2(s < .5 ? 0 : .04 * w), talk: s > .5 ? .9 : undefined }, -3.86, HD, 1.2, s * .03 * w); put(pc, { expr: 'shock', look: .5, L: mix('up', 'wave', osc(t, 16)), R: mix('point', 'up', .4), headTilt: q2(7 * Math.sin(t * 12)), squash: q2(.03 * w) }, -4.66, HD, 1.6, .05 * w); }
  camera.rotateZ((sea2 ? .75 : 1) * sway(t) * Math.PI / 180); turn(camera, whip); sky.s.position.copy(camera.position); camera.updateMatrixWorld(); const b = .9 + .3 * f; ALL.forEach((a) => a.tint(b, b * .985, b * .97)); wet(t, .85); burst(t);
};
window.renderAt = glides(S, [[J[0], 0, .35], [J[1], .5], [J[2], -.5], [J[3], .5], [J[4], -.5]], draw, WORDS); window.renderAt(0); window.ready = true;
