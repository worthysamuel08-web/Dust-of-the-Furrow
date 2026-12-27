// Scene 3: the bet, the perfect swing, and a ball that gives up. Beats are word times from temp-voice3.mp3.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor, hand, flap } from '../lib.js';
import { GOLFCAST } from './course.js';
import { bx, makeCar, makeTurf, marker, mesh, paint, wh } from './props.js';
import { realStage, trees, makeCottage, makeIron, dentBall, ballMat, pbr } from './real.js';
export const DUR = 9.7;
const B = { slap: 1.2, lose: 2.92, get: 3.7, sign: 4.06, back: 4.8, hit: 5.72, apex: 7.5, quit: 7.62, drop: 8.38, land: 8.86 };
const WORDS = [['Longest', .02], ['shot', .4], ['wins', .82], ['my car', 1.14], ['says', 1.9], ['the rich', 2.08], ['man', 2.38], ['Lose', 2.94], ['and I get', 3.44], ['your', 3.9], ['house', 4.08], ['He swings', 4.72], ['first', 5.0], ['A perfect', 5.94], ['hit!', 6.24], ['Then', 7.05], ['his ball', 7.2], ['gives up', 7.58], ['and', 8.16], ['drops', 8.42], ['', 9.3]];
const K = [
  [0, [-.42, 1.12, 3.3], [-.9, 1.2, -.4], 2, 0], [1.05, [-.72, 1.16, 4.0], [-1.06, 1.1, -.5], -.6, 0], [1.85, [-.78, 1.18, 3.8], [-1.08, 1.12, -.5], .4, 0], [2.3, [.22, 1.32, 4.9], [.1, 1.2, 0], -1, 0], [2.85, [.2, 1.3, 4.7], [.12, 1.22, 0], .4, 0],
  [3.35, [.62, 1.24, 4.2], [1.05, 1.3, -.5], 1.4, 0], [4.0, [.64, 1.22, 4.35], [1.14, 1.3, -.6], -.2, 0], [4.6, [.7, 1.24, 4.1], [1.16, 1.3, -.6], -.6, 0], [5.05, [.2, .7, 4.4], [-.12, 1.2, 0], 2, 0], [5.6, [.26, .6, 4.1], [-.08, 1.18, 0], .6, 0], [9.7, [.5, .8, 3.6], [.1, 1.3, 0], 0, 0]];
const { scene, camera, contact, fly, finish, flagAt, goTo, env } = await realStage({ lawnR: 130 });
trees(scene, Array.from({ length: 34 }, (_, i) => { const s = i % 2 ? 1 : -1, r = (n) => Math.abs(Math.sin(i * n + 1.7)); return [s * (9.5 + r(12.9) * 13) + 1, -13 - (i >> 1) * 5.2 - r(7.1) * 3, 7.5 + r(3.3) * 5, i % 3 ? 0 : 1]; }).sort((a, b) => a[1] - b[1])); const flutter = flagAt(1.2, -52, 3.4);
const home = await makeCottage(); home.position.set(4.3, 0, -14); home.rotation.y = -.16; scene.add(home);
// the rich man's car
const { car, lamps } = await makeCar(); car.position.set(-1.95, .13, -3.5); car.rotation.y = .42; scene.add(car); contact(-1.95, -3.5, 2.1); const lamp0 = lamps.map((m) => [m.emissive.clone(), m.emissiveIntensity]);
const rich = new Actor(scene, GOLFCAST.rich), man = new Actor(scene, GOLFCAST.man);
for (const a of [rich, man]) { a.m.material.toneMapped = false; a.b.material.toneMapped = false; }
const club = new THREE.Group(); { const k = makeIron(pbr('#d4d8dd', .22, 1), pbr('#17181b', .8)); k.rotation.z = Math.PI; k.position.y = 1.0; club.add(k); club.scale.setScalar(1.08); scene.add(club); }
const chrome = new THREE.MeshBasicMaterial({ envMap: env, color: '#e8ecf2' }), mb = mesh(scene, new THREE.SphereGeometry(.13, 72, 48), chrome), tee = mesh(scene, new THREE.CylinderGeometry(.045, .012, .15, 20), pbr('#e8dcc0', .6)), pal = mesh(scene, dentBall(79, .11), ballMat(true));
const P0 = new THREE.Vector3(.2, .3, .35), P1 = new THREE.Vector3(1.9, 9.6, -31.6);
/** where the ball is at time t */
const path = (t, v = new THREE.Vector3()) => { if (t < B.hit) return v.copy(P0); const u = clamp((t - B.hit) / (B.apex - B.hit)), e = 1 - (1 - u) ** 1.9, k = Math.max(0, t - B.drop) / (B.land - B.drop); v.set(lerp(P0.x, P1.x, e), lerp(P0.y, P1.y, Math.sin(e * Math.PI / 2)), lerp(P0.z, P1.z, e)); if (u >= 1) v.y += .09 * Math.sin((t - B.apex) * 9) * (t < B.drop); if (k > 0) v.y = lerp(P1.y, .16, Math.min(1, k * k)) + (k > 1 ? Math.abs(Math.sin((t - B.land) * 13)) * .2 * Math.exp(-(t - B.land) * 7) : 0); return v; };
// TV-style shot tracer, one tube up and one straight down
const tube = (a, b, n) => { const c = new THREE.Curve(); c.getPoint = (u, v = new THREE.Vector3()) => path(lerp(a, b, u), v); c.getPointAt = c.getPoint; c.getTangentAt = c.getTangent; const m = new THREE.Mesh(new THREE.TubeGeometry(c, n, .011, 8), new THREE.MeshBasicMaterial({ color: '#ff5a2a', toneMapped: false, transparent: true, opacity: .85, depthWrite: false })); m.frustumCulled = false; scene.add(m); return (t) => { const u = clamp((t - .003 - a) / (b - a)); m.visible = u > 0; m.material.opacity = .85 * (b > B.drop ? 1 - ramp(t, B.land, B.land + .35) : 1 - ramp(t, 6.65, 7.1)); m.geometry.setDrawRange(0, Math.floor(u * n) * 48); }; }, up = tube(B.hit, B.apex - .02, 400), dn2 = tube(B.drop + .03, B.land, 240);
const turf = makeTurf(scene);
// estate agent's sign and distance marker
const mine = new THREE.Group(); scene.add(mine); mesh(mine, bx(.07, 1.5, .07), wh, -.42, .75, 0); mesh(mine, bx(.98, .06, .06), wh, .03, 1.36, 0); for (const x of [-.22, .38]) mesh(mine, new THREE.CylinderGeometry(.004, .004, .08, 6), pbr('#777', .4, 1), x, 1.29, 0); mesh(mine, bx(.74, .52, .025), [wh, wh, wh, wh, paint(.74, .52, [['HOUSE', .25, .3, '#1f2a44'], ['SOLD', .68, .56, '#b3201f']], '#f6f3ea'), wh], .08, .99, 0);
marker(scene, '150', P1.x + .5, P1.z - .5);
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), tp = new THREE.Vector3(), cp = new THREE.Vector3(), cl = new THREE.Vector3();
const bang = (g, t, t0, d = .16) => { const u = clamp((t - t0) / d); return ease(u) * (1 + .35 * Math.sin(clamp((t - t0) / (d * 1.8)) * Math.PI)); };
window.DUR = DUR;
window.renderAt = (t) => {
  let focus = 0; fly(K, Math.min(t, 6.2), .03 * Math.exp(-Math.max(0, t - B.hit) * 9) * (t > B.hit) + .012 * Math.exp(-Math.max(0, t - B.slap) * 12) * (t > B.slap)); const p = path(t).clone();
  // the camera leaves with the ball, waits with it, then falls after it
  const w = ramp(t, B.hit + .06, B.hit + .62); if (w > 0) { const lag = path(t - .07), side = ramp(t, 6.6, 7.6), fall = ramp(t, B.land - .1, B.land + .35); cp.set(lag.x - lerp(.1, .75, side) + .62 * fall, lag.y + lerp(.5, .16, side), lag.z + lerp(2.5, 2.35, side) + 1.95 * fall); if (t > B.drop) cp.y = Math.max(lerp(cp.y, 1.0, fall), .7); cl.set(p.x + .1 - .24 * fall, p.y - .2 + .42 * fall, p.z - .4 * (1 - fall)); const q0 = camera.quaternion.clone(), s0 = camera.position.clone(); camera.position.copy(cp); camera.position.y += .012 * Math.sin(t * 5) + .05 * Math.exp(-Math.max(0, t - B.land) * 9) * Math.sin(t * 80) * (t > B.land); camera.lookAt(cl); camera.rotateZ(.06 * Math.sin(t * 1.7) * (1 - fall)); const q1 = camera.quaternion.clone(); camera.position.lerpVectors(s0, camera.position.clone(), w); camera.quaternion.copy(q0).slerp(q1, w); camera.updateMatrixWorld(); focus = lerp(focus, camera.position.distanceTo(p), w); }
  flutter(t); { const far = t > 6.7; goTo(far ? P1.x : 0, far ? P1.z : 0); }
  // ---- the rich man: slaps his car, wants a house, swings
  const talk1 = t < 1.74, talk2 = t > 2.94 && t < 4.4, go = ramp(t, 2.0, 2.35), sp = t > 4.6, rx = sp ? -.45 : lerp(-.62, -.5, go), slap = Math.exp(-Math.max(0, t - B.slap) * 6) * (t > B.slap);
  const back = ramp(t, B.back, B.back + .5), dn = clamp((t - B.hit + .13) / .13), th = clamp((t - B.hit) / .24);
  let R, L, rot; if (!sp) { R = talk2 ? mix('up', 'point', ramp(t, 3.4, B.get) * (.9 + .1 * Math.sin(t * 9))) : t > 2 ? mix('hip', 'up', ramp(t, 2.8, 3.0)) : mix('hang', 'hip', ramp(t, .2, .5)); L = talk1 || t < 2.1 ? mix('wave', 'point', clamp(ramp(t, B.slap - .16, B.slap))) : 'hip'; rot = 0; }
  else { L = 'hip'; if (t < B.hit) { R = dn > 0 ? mix('up', 'staff', dn * dn) : mix('staff', 'up', back); rot = dn > 0 ? lerp(.25, 3.5, dn * dn) : lerp(3.5, .25, back); } else { R = mix('staff', 'wave', ease(th)); rot = lerp(3.5, 6.0, 1 - (1 - th) ** 2); } }
  rich.set({ expr: talk1 ? 'smirk' : t < 2.9 ? 'smugsmile' : t < 4.6 ? 'sly' : t < 5.55 ? 'think' : t < B.hit ? 'angry' : 'beam', look: talk1 ? .5 : t < 4.6 ? 1 : t < 5.5 ? .8 : 0, L, R, talk: talk1 || talk2 ? flap(t) : undefined, headTilt: q2((talk1 || talk2 ? 4 * Math.sin(t * 13) : 3 * Math.sin(t * 3)) + (sp ? -8 * back + 14 * dn : 0)), blink: blink(t, .3), squash: q2(.012 * Math.sin(t * 4.6) + .04 * dn * (th < 1)) }, rx, .02 * Math.abs(Math.sin(t * 9)) * (talk1 || talk2), .05, camera, sp ? .1 * back - .2 * dn : .02 * Math.sin(t * 3), 0);
  club.visible = sp; club.position.copy(hand(rich, 1, R)); club.position.z += .06; club.rotation.set(sp && t < B.hit ? -.16 * (1 - back) : 0, 0, rot);
  { const f = t > B.slap && t < B.slap + .16 || t > B.slap + .3 && t < B.slap + .46; lamps.forEach((m, i) => { m.emissive.set(f ? '#ffb43a' : lamp0[i][0]); m.emissiveIntensity = f ? 6 : lamp0[i][1]; }); }
  // ---- the man
  man.set({ expr: t < 2 ? 'smile' : t < 2.9 ? 'think' : t < 4.0 ? 'neutral' : t < 4.7 ? 'nervous' : t < B.hit ? 'smile' : 'shock', look: t < 3.9 ? -1 : t < 4.6 ? .8 : -.8, L: 'hip', R: t > 4.05 && t < 4.7 ? mix('hip', 'up', .5 + .5 * Math.sin(t * 19)) : 'holdUp', headTilt: q2(3 * Math.sin(t * 2.3)), blink: blink(t, 1.2), squash: q2(.012 * Math.sin(t * 5)) }, sp ? 1.15 : .72, .08 * Math.exp(-Math.max(0, t - B.sign) * 8) * (t > B.sign), sp ? -.5 : -.05, camera, .015 * Math.sin(t * 2.7), 0);
  { const h = hand(man, 1, 'holdUp'); pal.visible = !(t > 4.05 && t < 4.7); pal.position.set(h.x, h.y + .1, h.z + .05); pal.rotation.y = t; }
  // ---- his house is as good as sold
  { const s = Math.max(0, t - B.sign), k = Math.exp(-s * 6) * (t > B.sign), u = clamp((t - B.sign + .16) / .16); mine.visible = u > 0 && t < 6.3; mine.position.set(1.62, lerp(2.4, 0, u * u), -.6); mine.rotation.set(0, -.12, .05 + .07 * k * Math.sin(s * 26)); }
  // ---- the ball
  mb.visible = t > 4.5; tee.visible = mb.visible; mb.position.copy(p); tee.position.set(P0.x, P0.y - .19, P0.z); tee.rotation.z = t > B.hit ? (t - B.hit) * 14 : 0; if (t > B.hit) tee.position.y += (t - B.hit) * 1.6 - (t - B.hit) ** 2 * 5; const grow = lerp(1, 1.75, ramp(t, B.hit + .1, 6.6)); mb.scale.setScalar(grow); if (t > B.hit && t < B.hit + .12) mb.scale.set(.8, 1.2, 1.3); if (t > B.land && t < B.land + .06) mb.scale.set(1.85, 1.6, 1.85); 
  up(t); dn2(t);
  const s = t - B.hit; 
  { const l = t > B.land, w0 = l ? t - B.land : s, o = l ? P1 : P0; turf.forEach((m, i) => { const a = i * 2.4, v = .3 + (i % 5) * .22; m.visible = w0 > 0 && w0 < .85; m.position.set(o.x + Math.cos(a) * v * w0, Math.max(.01, .03 + (1.3 + (i % 4) * .55) * w0 - 5 * w0 * w0), o.z + (l ? Math.sin(a) : -Math.abs(Math.sin(a)) * 2) * v * w0); m.rotation.set(t * 9 + i, t * 11, i); }); }
  return finish(WORDS, t);
};
window.ready = true;
