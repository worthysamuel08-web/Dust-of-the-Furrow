// Renderer, lights, day/night sky, camera flight and captions shared by the later Rail Fire scenes.
import * as THREE from 'three';
import { makePost } from '../post.js';
import { clamp, lerp, ease } from '../lib.js';
await document.fonts.load('40px Lilita');
export async function makeStage() {
  const W = +(new URLSearchParams(location.search).get('w') || 540), H = W * 16 / 9;
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true }); renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, W / H, .08, 500); scene.fog = new THREE.Fog('#e6bfd0', 16, 120);
  const sc = document.createElement('canvas'); sc.width = 16; sc.height = 512; const sg = sc.getContext('2d'), st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace; scene.background = st;
  const hemi = new THREE.HemisphereLight('#c4d2ff', '#9d9bdc', 1.65), sun = new THREE.DirectionalLight('#ffd09a', 2.3); sun.position.set(-9, 9, 11); sun.target.position.set(0, 0, -2); scene.add(hemi, sun, sun.target); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2; sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 45 });
  const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);
  const SKY = [[0, '#2a58b8', '#141a5c'], [.3, '#5a8fdc', '#2b3796'], [.48, '#f0a9b8', '#5a5cc4'], [.58, '#ffcf8f', '#8f86dd'], [1, '#ffe6b8', '#a79be6']]; let last = -1;
  /** 0 = dawn, 1 = moonlit night */
  const setNight = (n) => { if (n === last) return; last = n; const l = sg.createLinearGradient(0, 0, 0, 512); SKY.forEach(([s, a, b]) => l.addColorStop(s, '#' + mix(a, b, n).getHexString())); sg.fillStyle = l; sg.fillRect(0, 0, 16, 512); st.needsUpdate = true; scene.fog.color.copy(mix('#e6bfd0', '#6a68c8', n)); hemi.color.copy(mix('#c4d2ff', '#8f9cff', n)); hemi.groundColor.copy(mix('#9d9bdc', '#5a58b8', n)); hemi.intensity = lerp(1.65, 1.35, n); sun.color.copy(mix('#ffd09a', '#b9ccff', n)); sun.intensity = lerp(2.3, 1.5, n); };
  /** keys: [arrive, position, look, roll, focus distance]; long moves drift, short ones ease */
  const fly = (K, t, shake = 0) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])), e = b[0] - a[0] > .7 ? lerp(u, ease(u), .55) : ease(u) * .75 + u * .25, v = (j) => a[j].map((x, k) => lerp(x, b[j][k], e)), p = v(1), l = v(2);
    p[0] += .006 * Math.sin(t * 3.1) + shake * Math.sin(t * 71); p[1] += .005 * Math.sin(t * 2.3 + 1) + shake * Math.sin(t * 83); camera.position.set(...p); camera.up.set(0, 1, 0); camera.lookAt(...l); camera.rotateZ(lerp(a[3], b[3], e) * Math.PI / 180); return lerp(a[4], b[4], e); };
  const post = makePost(renderer, W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d');
  const finish = (focus, words, t) => { post(scene, camera, focus); og.drawImage(renderer.domElement, 0, 0); let i = words.length - 1; while (i > 0 && t < words[i][1]) i--; const [s, t0] = words[i]; if (s) { const k = W / 1080, z = lerp(.86, 1, ease((t - t0) / .09)); og.save(); og.translate(W / 2, 1335 * k); og.scale(k * z, k * z); og.font = '96px Lilita'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round'; og.lineWidth = 24; og.strokeStyle = '#150e16'; og.strokeText(s, 0, 0); og.fillStyle = '#fff'; og.fillText(s, 0, 0); og.restore(); } return out.toDataURL('image/jpeg', .95); };
  return { W, H, renderer, scene, camera, sun, setNight, fly, finish };
}
export const CAST = { man: { outfit: 'vest', top: '#34508f', hat: 'beanie', hatCol: '#2f8f86', beard: '#8a4a2a' }, boss: { outfit: 'suit', top: '#7a3f8c', shirt: '#fff6e2', tie: '#f0b93a', hairStyle: 'bald', hair: '#8d8a99', moustache: '#4a4a55' }, ex1: { outfit: 'vest', top: '#8a3a3a', hat: 'hardhat', hatCol: '#f5c02e' }, ex2: { outfit: 'hoodie', top: '#d9713c', hat: 'beanie', hatCol: '#d9463a' } };
/** the running flames, embers and smoke of Scene 1; f = 0..1 how much is alight */
export function burn(Y, t, f) {
  Y.fires.forEach((q, i) => { const a = clamp(f * 1.6 - (i / Y.fires.length) * .6); q.g.visible = a > .02; if (!q.g.visible) return; const y = q.k * a * (1 + .2 * Math.sin(t * q.sp + q.ph) + .1 * Math.sin(t * q.sp * 2.1)); q.g.scale.set(q.k * .95 * Math.min(1, a * 2), Math.max(.02, y), q.k * .95); q.g.rotation.z = .16 * Math.sin(t * q.sp * .7 + q.ph); });
  Y.glow.forEach((l, i) => { l.intensity = 4.2 * f * (1 + .15 * Math.sin(t * 23 + i * 2)); });
  Y.embers.forEach((e) => { const u = (t * e.v + e.ph) % 1; e.m.visible = f > .6; e.m.position.set(Y.RX + e.x * .4 + .12 * Math.sin(t * 4 + e.ph * 9), .4 + u * 2, e.z); e.m.rotation.set(t * 5 + e.ph, t * 3, 0); e.m.scale.setScalar(1.5 * (1 - u) + .2); });
  Y.smokes.forEach((s) => { const u = (t * s.v + s.ph) % 1; s.m.visible = f > .6; s.m.position.set(Y.RX - .1 - u * .7, .75 + u * 2.6, s.z); s.m.scale.setScalar((.35 + u * 1.1) * Math.min(1, (1 - u) * 3)); });
}
