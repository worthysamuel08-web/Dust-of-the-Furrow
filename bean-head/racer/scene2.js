// Scene 2: race morning, across the track. The champion shows off his thick clear glass; his sponsor won't spend a dime on Leo's coating. Beats are word times from temp-voice2.mp3.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp, Actor, hand, flap } from '../lib.js';
import { pbr } from '../golf/real.js';
import { makeTrack } from './track.js';
import { makeCar, makeThick } from './car.js';
import { makeBrush } from './glue.js';
import { CAST } from './cast.js';
export const DUR = 9.6;
const WORDS = [['Across', .02], ['the track', .24], ['', .85], ['the reigning', .98], ['champion', 1.22], ['boasted a', 1.68], ['crystal-clear', 2.24], ['', 2.92], ['extra-thick', 3.1], ['glass', 3.64], ['windshield', 3.88], ['', 4.42], ['Pure', 4.64], ['glass', 4.86], ['is', 5.14], ['unbeatable!', 5.3], ['', 5.95], ['his sponsor', 6.08], ['bragged', 6.42], ['', 6.9], ['refusing', 7.0], ['to waste', 7.34], ['a dime', 7.7], ['on Leo\u2019s', 8.06], ['strange', 8.5], ['coating', 8.76], ['', 9.3]];
const B = { knock: [2.5, 2.74, 3.5], flip: 7.2, catch: 7.95 };
const K = [
  [0, [1.6, .75, 6.8], [-.2, 1.2, -1.5], -3, 0], [.95, [.9, 1.3, 4.3], [-.2, 1.15, -.4], -1, 0], [2.2, [.1, 1.55, 2.7], [-.5, 1.32, 0], 1.5, 0], [3.0, [.16, 1.64, 2.3], [-.44, 1.36, 0], 3, 0], [4.2, [.72, 1.8, 1.2], [.1, 1.4, -.05], 2, 0],
  [4.85, [.75, 1.6, 3.0], [.98, 1.38, .5], -1.5, 0], [6.3, [.95, 1.56, 2.7], [1.04, 1.4, .5], 1, 0], [7.15, [1.45, 1.6, 3.7], [1.56, 1.34, .5], 0, 0], [7.75, [1.5, 1.6, 3.6], [1.54, 1.36, .5], -1.4, 0], [9.6, [1.42, 1.58, 3.4], [1.52, 1.34, .5], 1, 0]];
const { scene, camera, fly, add, put, cheer, finish } = await makeTrack({ x0: -26, x1: 26, stands: [-6, 11] });
const { car, glass } = await makeCar({ paint: '#8c0c18', no: '1', chrome: true }), { glint } = makeThick(glass); car.rotation.y = -1.98; scene.add(car); car.updateMatrixWorld(true);
// the champion's pit: striped awning, carpet, table of trophies
const red = pbr('#9c1f22', .85), cream = pbr('#f0e6cc', .85), brassy = pbr('#d0a050', .3, 1); red.side = cream.side = THREE.DoubleSide; const Q = Math.PI / 2;
add(new THREE.PlaneGeometry(3.6, 4.6), pbr('#7c1a20', .98), .1, .015, .2, [-Q, 0, 0]); for (const x of [-1.62, 1.82]) add(new THREE.PlaneGeometry(.07, 4.5), brassy, x, .02, .2, [-Q, 0, 0]);
for (let i = 0; i < 9; i++) { add(new THREE.PlaneGeometry(.52, 2.2), i % 2 ? cream : red, -2.6 + i * .52, 2.75, -1.5, [-Q + .22, 0, 0]); const s = new THREE.Shape(); s.moveTo(-.26, 0); s.lineTo(.26, 0); s.lineTo(.26, -.14); s.quadraticCurveTo(0, -.34, -.26, -.14); s.closePath(); add(new THREE.ShapeGeometry(s), i % 2 ? cream : red, -2.6 + i * .52, 2.5, -.42); } for (const [x, z, h] of [[-2.8, -.45, 2.5], [1.75, -.45, 2.5], [-2.8, -2.5, 2.98], [1.75, -2.5, 2.98]]) add(new THREE.CylinderGeometry(.03, .03, h, 14), brassy, x, h / 2, z);
await Promise.all([put('wooden_table_02', .8, -1.75, 0, -1.6, 0), put('brass_vase_01', .42, -2.05, .8, -1.6), put('brass_vase_01', .3, -1.72, .8, -1.5, 1), put('wine_barrel_01', .85, 2.35, 0, -1.6), put('old_tyre', .22, 2.9, 0, -.7), put('old_tyre', .22, 2.92, .22, -.72, 1), put('metal_jerrycan', .44, 2.3, 0, -.75, .5)]);
const pail = await put('wooden_bucket_01', .26, 0, 0, 0), milk = new THREE.Mesh(new THREE.CircleGeometry(.082, 40), new THREE.MeshPhysicalMaterial({ color: '#e6e8da', roughness: .15, clearcoat: 1 })); milk.rotation.x = -Q; scene.add(milk); const brush = makeBrush(); brush.scale.setScalar(1.4); scene.add(brush);
// a dime: silver, reeded edge, relief face
const face = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#cfd2d4'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#8d9194'; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.stroke(); g.fillStyle = '#74787c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 62px Georgia, serif'; g.fillText('ONE', 128, 98); g.fillText('DIME', 128, 160); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })(), silver = pbr('#dfe2e4', .22, 1), fm = new THREE.MeshStandardMaterial({ map: face, bumpMap: face, bumpScale: 2, roughness: .25, metalness: .9 }), coin = add(new THREE.CylinderGeometry(.052, .052, .008, 60), [silver, fm, fm]);
const [champ, sponsor, leo] = ['champ', 'sponsor', 'leo'].map((k) => new Actor(scene, CAST[k])); for (const a of [champ, sponsor, leo]) { a.m.material.toneMapped = false; a.b.material.toneMapped = false; }
const q2 = (v) => Math.round(v * 60) / 60, blink = (t, o = 0) => ((t + o) % 2.3) < .11, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), up = new THREE.Vector3(0, 1, 0);
window.DUR = DUR;
window.renderAt = (t) => {
  fly(K, t); cheer(t, .05); glint(t < 2.2 ? clamp((t - 1.0) / .9) : clamp((t - 3.5) / .8));
  const kn = B.knock.reduce((a, k) => a + Math.exp(-(((t - k) / .05) ** 2)), 0), reach = ramp(t, 1.9, 2.3), cR = t < 1.9 ? 'hip' : mix('hold', 'point', reach * .82 + kn * .18);
  champ.set({ expr: t < 1.0 ? 'smirk' : t < 2.2 ? 'smugsmile' : t < 4.6 ? 'sly' : 'smirk', look: t < 1.9 ? 0 : .9, L: 'hip', R: cR, blink: blink(t, .5), headTilt: q2(3 * Math.sin(t * 3) + 3 * kn), squash: q2(.012 * Math.sin(t * 5)) }, lerp(-.9, -.72, reach) + .03 * kn, 0, .34, camera, 0, 0);
  const talk = t > 4.62 && t < 5.85, refuse = t > 8.05, sL = talk ? mix('up', 'wave', .5 + .5 * Math.sin(t * 9)) : 'hip', fl = ramp(t, 6.75, 7.1), sR = refuse ? mix('hold', 'hip', ramp(t, 8.1, 8.45)) : mix('hip', 'hold', fl);
  sponsor.set({ expr: talk ? 'smirk' : t < 4.6 ? 'smile' : t < 6.9 ? 'smugsmile' : t < 8.0 ? 'sly' : t < 8.6 ? 'stern' : 'smirk', look: talk ? -.2 : t < 6.9 ? 0 : .8, L: refuse ? mix('hip', 'wave', ramp(t, 8.2, 8.5) * (.75 + .25 * Math.sin(t * 15))) : sL, R: sR, talk: talk ? flap(t) : undefined, blink: blink(t, 1.2), headTilt: q2(talk ? 5 * Math.sin(t * 13) : refuse ? 7 * Math.sin(t * 11) * (t < 9) : 3 * Math.sin(t * 3)), squash: q2(.012 * Math.sin(t * 4.4)) }, 1.02, .02 * Math.abs(Math.sin(t * 9)) * talk, .5, camera, 0, 0);
  const inn = ramp(t, 5.9, 6.95), offer = ramp(t, 7.0, 7.3) * (1 - ramp(t, 8.4, 8.8)), lL = mix('hang', 'hold', offer); leo.set({ expr: t < 8.2 ? 'smile' : t < 8.7 ? 'neutral' : 'bored', look: -.8, L: lL, R: 'hold', walk: inn > 0 && inn < 1 ? q2((t * 2.6) % 1) : undefined, blink: blink(t, .2), headTilt: q2(t > 8.3 ? 6 : 3 * Math.sin(t * 4)), squash: q2(.012 * Math.sin(t * 5)) }, lerp(3.6, 1.98, inn), 0, .62, camera, 0, 0);
  const lh = hand(leo, -1, lL); pail.position.set(lh.x, lh.y - .27, lh.z + .05); milk.position.set(lh.x, lh.y - .27 + .2, lh.z + .05); const rh = hand(leo, 1, 'hold'); brush.position.set(rh.x + .06, rh.y + .34, rh.z + .03); brush.quaternion.setFromUnitVectors(up, rh.clone().sub(brush.position).normalize());
  const sh = hand(sponsor, 1, sR), u = clamp((t - B.flip) / (B.catch - B.flip)); coin.visible = t > 6.95 && t < 8.3; coin.position.copy(sh).add(new THREE.Vector3(1.3 * u * (1 - u), .06 + 1.9 * u * (1 - u), .06)); coin.rotation.set(u > 0 && u < 1 ? Q + u * Math.PI * 8 : Q, 0, .15);
  return finish(WORDS, t);
};
window.renderAt(0); window.ready = true;
