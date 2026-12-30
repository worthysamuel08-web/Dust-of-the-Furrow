// Scene 1: rounds hammer out of a cutaway chamber; the dial slams into the red; then, inside, the brass case swells until it touches the steel all the way along.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { sparks, mix, osc, blink, q2 } from '../stairs/fight.js';
import { puffs, OVER } from '../chips/stage.js';
import { makeLab, makeDial, CY, h01 } from './lab.js';
import { makeSteel, makeCase, makeArrows, caseGeo, caseR, wallR, LC } from './chamber.js';
import { CAST } from './cast.js';
import { Actor } from '../lib.js';
import { WORDS, W1 } from './words1.js';
const L = await makeLab(), { scene, camera, fly, finish, cast } = L, GAP = .085, M = new THREE.Group(); M.position.set(0, CY, 0); scene.add(M);
const steel = makeSteel(M, L.plate, { gap: GAP }), K = makeCase(M), dial = makeDial(L, 2.75, 2.2, .3, .84), you = cast(new Actor(scene, CAST.you, .82)); window.DUR = W1.end; const { hits: tH, fifty: tF, soft: tS, swell: tW, balloon: tB, end } = W1;
// 600 rounds a minute = 10 a second: spent cases stream out of the open breech
const RATE = 10, NB = Math.ceil(tH * RATE), spent = new THREE.InstancedMesh(caseGeo(), K.brass.clone(), NB), D = new THREE.Object3D(); spent.material.onBeforeCompile = () => {}; spent.castShadow = true; spent.frustumCulled = false; scene.add(spent);
const flash = new THREE.PointLight('#ff9a3a', 0, 7, 1.6); flash.position.set(-.8, CY + .1, .9); scene.add(flash); const inner = new THREE.PointLight('#ff4a1a', 0, 4, 1.7); inner.position.set(-1.0, CY, .7); scene.add(inner);
const smoke = puffs(scene, 20, '#b9c6da', (i, t) => { const s = .15 + i * .15, u = (t - s) / 1.1; return u < 0 || u > 1 ? null : [.15 + .5 * u + .1 * Math.sin(i * 3), CY + .1 + .7 * u, .2, .25 + .7 * u, .13 * (1 - u)]; }), fx = [0, 1].map(() => sparks(scene, 44));
// pressure arrows inside the case (they push the brass outwards) and the glowing line where brass meets steel
const AS = [.55, .8, 1.05, 1.3, 1.52], arr = makeArrows(M, AS.length * 2, new THREE.Color(1.0, .98, .92));  const touch = [1, -1].map((k) => { const p = []; for (let s = .22; s <= LC; s += .03) p.push(new THREE.Vector3(-s, k * wallR(s, GAP), .03)); const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 90, .017, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, .28, .2) })); M.add(o); return o; });
const pipe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.9, CY + .72, -.3], [-.9, CY + 1.05, -.45], [.4, CY + 1.12, -.6], [1.9, CY + 1.3, -.3], [2.75, CY + 1.1, .16]].map((p) => new THREE.Vector3(...p))), 80, .035, 12), new THREE.MeshPhysicalMaterial({ color: '#c8713c', metalness: 1, roughness: .22, clearcoat: 1 })); pipe.castShadow = true; scene.add(pipe);
const KF = [[0, [2.7, 2.35, 6.6], [-.12, 1.8, 0], 0, 0], [tH - .1, [2.3, 2.25, 6.1], [-.1, 1.8, 0], 0, 0], [tF - .1, [2.75, 1.95, 6.0], [2.28, 1.72, .4], 0, 0], [tS - .25, [2.8, 1.95, 5.3], [2.3, 1.76, .4], 1, 0], [tS + .5, [-.9, 2.35, 5.0], [-1.05, 1.72, 0], 0, 0], [tW, [-.95, 2.3, 4.7], [-1.06, 1.76, 0], 0, 0], [end, [-1.0, 2.2, 3.9], [-1.08, 1.8, 0], 0, 0]];
window.renderAt = (t) => {
  L.tick(t); const rap = t < tH - .1, n = Math.floor(t * RATE), u = t * RATE - n, kick = rap ? Math.exp(-u * 5) : 0, big = t > tF ? Math.exp(-(t - tF) * 6) : 0, macro = t > tS; fly(KF, t, .006 * kick + .02 * big);
  // fast fire: each round is pushed in, flashes and leaves
  const sw = ramp(t, tW - .15, tB + .25), pulse = 1 + .06 * Math.sin(t * 38) * (1 - ramp(t, tB, tB + .3)); if (rap) { K.shape(); K.state({ hot: .55 * kick, shot: u > .1 ? 40 : 0, bulletOn: u <= .1, t }); K.g.position.x = u > .45 ? lerp(0, 1.1, (u - .45) / .3) : 0; K.g.visible = u < .7; M.position.x = .03 * kick; }
  else { K.g.visible = true; K.g.position.x = 0; M.position.x = 0; const ig = ramp(t, tS + .15, tW + .1); K.shape((s) => { const w = wallR(s, GAP) - caseR(s), e = clamp(sw * 1.5 - .5 * Math.abs(s - .95)); return s < .24 ? 0 : w * e * (s < .4 ? (s - .24) / .16 : 1) * (sw < 1 ? pulse * .97 : 1); }); K.state({ open: 1, hot: macro ? .25 + .75 * ig : .3, lit: ig, t, shot: macro ? .75 * ramp(t, tS + .5, end) : 0 }); }
  // spent cases
  for (let i = 0; i < NB; i++) { const a = t - (i + .55) / RATE; if (a < 0) { D.position.set(0, -9, 0); D.scale.setScalar(0); } else { const vx = 2.3 + 1.3 * h01(i), vy = 1.5 + 1.2 * h01(i + 40), vz = .5 - 1.9 * h01(i + 80), g = 8.5, r = .1, T1 = (vy + Math.sqrt(vy * vy + 2 * g * (CY - r))) / g, b = a - T1, f = clamp(b / .5), y = b < 0 ? CY + vy * a - .5 * g * a * a : r + .28 * (1 - f) * Math.abs(Math.sin(f * 9)), k = b < 0 ? a : T1 + .22 * (1 - (1 - f) ** 2); D.position.set(.35 + vx * k * .8, y, .1 + vz * k); D.rotation.set(b < 0 ? a * 5 + i : 0, h01(i + 9) * 6 + k * 3, Q2 + (b < 0 ? a * 13 : T1 * 0)); D.scale.setScalar(.36); } D.updateMatrix(); spent.setMatrixAt(i, D.matrix); } spent.instanceMatrix.needsUpdate = true; spent.visible = !macro;
  flash.intensity = 16 * kick; inner.intensity = macro ? 5 * ramp(t, tS + .15, tW) * (.85 + .15 * Math.sin(t * 31)) : 0; smoke(t); fx[0](t, tF + .02, [3.05, 2.35, .5], .7); fx[1](t, 99, [0, 0, 0]); L.key.intensity = macro ? 17 : 50;
  L.front.intensity = macro ? 6 : 14; touch.forEach((o) => { o.visible = t > tB - .05; o.material.color.setRGB(2.1 * (.75 + .25 * Math.sin(t * 16)), .06, .04); }); AS.forEach((s, i) => [1, -1].forEach((k, j) => { const g = ramp(t, tW - .3 + i * .05, tW + .1 + i * .05), y = .02 + .035 * osc(t, 13, i); arr.put(i * 2 + j, -s, k * y, .06, k > 0 ? 0 : Math.PI, .92 * g + .0001); }));
  dial.set(t < tH ? .3 + .05 * kick + .02 * Math.sin(t * 40) : t < tF ? lerp(.34, .5, ramp(t, tH, tF)) : .5 + .39 * (1 - Math.exp(-(t - tF) * 16)) + .012 * Math.sin(t * 60), t > tF + .06 ? 1 : 0);
  const hit = t > tF; you.m.visible = you.b.visible = !macro || t < tS + .3; you.set({ expr: rap ? 'grin' : hit ? 'shock' : 'nervous', look: rap ? -.8 : .7, L: rap ? mix('up', 'holdUp', osc(t, 20)) : hit ? 'up' : 'hold', R: rap ? 'hip' : hit ? mix('up', 'holdUp', osc(t, 15)) : mix('hip', 'point', ramp(t, tH - .1, tH + .3)), headTilt: q2(4 * Math.sin(t * (rap ? 19 : 9))), blink: !hit && blink(t), squash: q2(rap ? .02 * kick : .05 * big) }, lerp(1.25, 1.62, ramp(t, tH - .2, tH + .4)) - .1 * big, 0, 1.45, camera, .02 * Math.sin(t * 22) * (rap ? 1 : .4));
  return finish(WORDS, t);
};
const Q2 = Math.PI / 2; window.renderAt(0); window.ready = true;
