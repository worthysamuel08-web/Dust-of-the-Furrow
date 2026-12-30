// Scene 4: homework at night; then on her desk model: straight wind = one wall, bolts green, tube at the ring. Diagonal wind = two walls, bolts red, the tube climbs to twice the ring.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { makeStudy, DT, MX, MZ } from './study.js';
import { makeTower, TW, BASE, TOP } from './citi.js';
import { makeFrame, xray, TIERS, TH } from './frame.js';
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAST, dressed } from './cast.js';
import { WORDS, W4 } from './words4.js';
const S = await makeStudy(), { scene, camera, fly, finish, cast } = S, T = makeTower(scene), F = makeFrame(T.g), k = .085, H = TW / 2; T.g.scale.setScalar(k); T.g.position.set(MX, DT, MZ); T.place(undefined, () => null, 0); xray(T, .93); T.under.visible = false; F.outline(1); F.arrows.end();
const st = cast(dressed(scene, CAST.student, .78)), q2 = (v) => Math.round(v * 60) / 60, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), osc = (t, s, o = 0) => .5 + .5 * Math.sin(t * s + o), blink = (t, o = 0) => ((t + o) % 2.3) < .11;
const { math: tM, real: tR, model: tO, normal: tN, diag: tD, two: t2, dbl: tX, end } = W4; window.DUR = end;
// big bolts at the joints, and a glowing sheet on each wall the wind hits
const GREEN = new THREE.Color('#2fe070'), RED = new THREE.Color('#ff2a18'), YEL = new THREE.Color('#ffd21a'), bm = [0, 1].map(() => new THREE.MeshBasicMaterial({ color: YEL.clone(), toneMapped: false })), bg = new THREE.CylinderGeometry(.17, .17, .14, 6).rotateX(Math.PI / 2), bolts = []; for (const f of [0, 1]) for (let i = 0; i < TIERS; i++) for (const s of [-1, 1]) { const o = new THREE.Mesh(bg, bm[f]), u = s * H * .5, y = BASE + TH * (i + .5); f ? (o.position.set(H + .2, y, u), o.rotation.y = Math.PI / 2) : o.position.set(u, y, H + .2); o.userData = { p: o.position.clone(), i, s, f }; T.g.add(o); bolts.push(o); }
const walls = [0, 1].map((f) => { const m = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }), o = new THREE.Mesh(new THREE.PlaneGeometry(TW, TOP - BASE), m); f ? (o.position.set(H + .03, (TOP + BASE) / 2, 0), o.rotation.y = Math.PI / 2) : o.position.set(0, (TOP + BASE) / 2, H + .03); o.renderOrder = 3; T.g.add(o); return m; });
// wind arrows: solid and fat, tip at the origin, pointing down -z
const ag = mergeGeometries([new THREE.ConeGeometry(.36, .62, 20).rotateX(-Math.PI / 2).translate(0, 0, .31), new THREE.CylinderGeometry(.15, .15, 1.0, 16).rotateX(Math.PI / 2).translate(0, 0, 1.1)]), N = 60, am = [new THREE.MeshStandardMaterial({ color: '#1f86e8', emissive: '#1273d8', emissiveIntensity: .55, roughness: .5 }), new THREE.MeshStandardMaterial({ color: '#e8230f', emissive: '#d81404', emissiveIntensity: .5, roughness: .5 })], AR = am.map((m) => { const o = new THREE.InstancedMesh(ag, m, N); o.frustumCulled = false; T.g.add(o); return o; }), D = new THREE.Object3D();
const wind = (a, L) => { a.count = L.length; a.visible = L.length > 0; L.forEach(([x, y, z, r, s], i) => { D.position.set(x, y, z); D.rotation.set(0, r, 0); D.scale.setScalar(Math.max(.001, s)); D.updateMatrix(); a.setMatrixAt(i, D.matrix); }); a.instanceMatrix.needsUpdate = true; }, HS = [4.0, 6.0, 8.0, 10.0];
const C = (r, el, az, y) => [MX + r * Math.cos(el) * Math.sin(az), DT + y + r * Math.sin(el), MZ + r * Math.cos(el) * Math.cos(az)], A = (y) => [MX, DT + y, MZ], P = Math.PI / 4;
const K = [[0, [-.1, 1.5, 3.2], [-.2, 1.14, 0], 0, 0], [tM, [-.15, 1.45, 2.95], [-.2, 1.1, 0], 0, 0], [tM + .45, [-.3, 1.5, 1.05], [-.42, .72, .12], 0, 0], [tR - .12, [-.32, 1.42, .98], [-.42, .72, .14], 0, 0], [tR + .22, [-.55, 1.5, 1.7], [-.72, 1.34, -.5], 0, 0], [tO - .1, [-.55, 1.5, 1.55], [-.72, 1.36, -.5], 0, 0], [tO + .4, C(1.75, .42, P - .42, .58), A(.56), 0, 0], [tD - .02, C(1.7, .42, P - .38, .58), A(.56), 0, 0], [tD + .5, C(1.95, .66, P + .24, .5), A(.5), 0, 0], [tX, C(1.9, .64, P + .24, .5), A(.5), 0, 0], [end, C(1.75, .58, P + .2, .52), A(.52), 0, 0]];
window.renderAt = (t) => {
  const bad = ramp(t, t2, t2 + .2), dbl = ramp(t, tX, tX + .4); fly(K, t, t > t2 ? .003 + .004 * dbl : 0); S.beam.material.uniforms.t.value = t;
  const foc = ramp(t, tO, tO + .3), fl = t > tD ? .75 + .25 * h(t) : 1; S.bulb.intensity = 6 * lerp(1, .4, foc) * fl; S.fillL.intensity = 3.4 * lerp(1, .4, foc); S.fillL.color.set('#ffd7a2').lerp(RED, .55 * bad); S.moon.intensity = lerp(.5, .9, foc);
  // homework
  const w = ramp(t, tM + .2, tR); S.cover.scale.y = Math.max(.001, 1 - w); S.cover.position.y = .246 - .492 * w; S.cover.visible = w < .99; const px = .13 * Math.sin(t * 21), py = .246 - .492 * w; S.sheet.updateWorldMatrix(true, false); const p = new THREE.Vector3(px, py, .004); S.sheet.localToWorld(p); S.pen.position.copy(p); S.pen.position.y += .008 * osc(t, 42); S.pen.visible = t < tO;
  // wind
  const n1 = ramp(t, tN - .3, tN - .1) * (1 - ramp(t, tD - .05, tD + .2)), n2 = ramp(t, tD + .25, tD + .5), L1 = [], L2 = []; if (n1 > .01) for (const y of HS) for (const u of [-.75, .75]) for (let i = 0; i < 2; i++) { const v = ((t - tN) * 1.15 + i / 2 + (y % 4) * .06 + 2) % 1; L1.push([u, y, H + .3 + 5.5 * (1 - v), 0, .85 * n1 * Math.min(1, v * 5, (1 - v) * 6)]); }
  if (n2 > .01) for (const y of [4.4, 7.6, 10.8]) for (const f of [0, 1]) for (let i = 0; i < 2; i++) { const v = ((t - tD) * 1.5 + i / 2 + (y % 4) * .06) % 1, d = 5 * (1 - v) + .25, a = .1, x = f ? H : a, z = f ? a : H; L2.push([x + d * .707, y, z + d * .707, P, (1 + .5 * dbl) * n2 * Math.min(1, v * 5, (1 - v) * 6)]); } wind(AR[0], L1); wind(AR[1], L2);
  // walls and bolts
  walls[0].color.copy(GREEN).lerp(RED, bad); walls[0].opacity = (.34 * n1 + .5 * bad) * (.75 + .25 * osc(t, t > t2 ? 26 : 9)); const b2 = ramp(t, t2 + .28, t2 + .45); walls[1].color.copy(RED); walls[1].opacity = .5 * b2 * (.75 + .25 * osc(t, 26, 2));
  const ok = ramp(t, tN - .05, tN + .15); bm[0].color.copy(YEL).lerp(GREEN, ok).lerp(RED, bad); bm[1].color.copy(YEL).lerp(GREEN, ok).lerp(RED, b2); bolts.forEach((o) => { const { p, i, s, f } = o.userData, sh = (.03 * bad + .06 * dbl), pop = 1 + .5 * ramp(t, tO + .3, tO + .5) * (1 - ramp(t, tO + .5, tO + .75)); o.position.set(p.x + sh * Math.sin(t * 91 + i * 5 + s), p.y + sh * Math.sin(t * 83 + i * 3 + f), p.z + sh * Math.sin(t * 97 + i)); o.scale.setScalar(pop * (1 + .3 * dbl)); });
  T.g.rotation.z = -(.012 * bad + .02 * dbl) * (.6 + .4 * Math.sin(t * 31)); T.g.rotation.x = -T.g.rotation.z * -1;
  // tube: ring = what the bolts were built for
  const lv = .33 * ramp(t, tN - .05, tN + .35) * (1 + .12 * bad * (1 - dbl) + dbl) * (1 + .015 * Math.sin(t * 40) * bad); S.fill.scale.y = Math.max(.004, lv); S.liq.color.copy(GREEN).lerp(RED, Math.max(bad * .6, dbl)); S.tube.visible = t > tO;
  const wr = t < tR; st.set({ expr: wr ? 'think' : t < tN - .3 ? 'shock' : t < tD ? 'smile' : 'shock', look: wr ? .25 : t < tO ? 0 : .8, L: t < tR ? 'hold' : t < tN - .3 ? mix('mouth', 'up', osc(t, 9)) : t < tD ? 'hip' : 'mouth', R: wr ? mix('hold', 'point', .3 * osc(t, 21)) : t < tN - .3 ? 'mouth' : t < tD ? 'point' : mix('up', 'holdUp', osc(t, 13)), headTilt: q2(wr ? 5 * Math.sin(t * 3) + 4 : 3 * Math.sin(t * 7)), blink: blink(t, .3), squash: q2(t > tR && t < tR + .5 ? .09 * Math.exp(-(t - tR) * 6) * Math.cos((t - tR) * 20) : .012 * Math.sin(t * 9)) }, lerp(-.85, -1.42, ramp(t, tD - .05, tD + .35)), .02, -.62, camera);
  return finish(WORDS, t);
}; function h(t) { const x = Math.sin(Math.floor(t * 12) * 91.7) * 4375.8; return x - Math.floor(x); }
window.renderAt(0); window.ready = true;
