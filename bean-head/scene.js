// Test still: "The man who sold the Eiffel Tower" (Victor Lustig, Paris, 1925).
// Characters come straight from vendor/rick.js, which is used unmodified. Everything else is 3D.
import * as THREE from 'three';
import { rick } from './vendor/rick.js';
import * as X from './textures.js';
import { makePost, cardNd } from './post.js';

const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true });
renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#c4dcf2', 30, 420);
const camera = new THREE.PerspectiveCamera(46, W / H, 0.1, 900);
await document.fonts.load('40px Lilita');

// ---- materials
const grad = new THREE.DataTexture(new Uint8Array([95, 95, 95, 255, 185, 185, 185, 255, 255, 255, 255, 255, 255, 255, 255, 255]), 4, 1); grad.needsUpdate = true;
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: grad, side: THREE.DoubleSide, ...o });
const cache = {}; const C = (c) => (cache[c] ??= toon({ color: c }));
const tm = (c, rx, ry) => toon({ map: X.tex(c, rx, ry) });
const M = { trim: C('#fff3d8'), iron: C('#2d3046'), glass: C('#6fa9c9'), glassDark: C('#3d6484'), slate: tm(X.slate()), wood: tm(X.wood()), woodD: tm(X.wood(18, 28, 9)), gold: C('#f0b93a') };

// ---- helpers
const add = (geo, mat, x, y, z, p = scene, rot) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (rot) m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const box = (w, h, d, t) => { const g = new THREE.BoxGeometry(w, h, d); if (t) { const u = g.attributes.uv, s = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < u.count; i++) { const f = s[i >> 2]; u.setXY(i, u.getX(i) * f[0] / t, u.getY(i) * f[1] / t); } } return g; };
const cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const ball = (r) => new THREE.SphereGeometry(r, 24, 16);
const bar = (a, b, r, mat, p) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = add(cyl(r, r, A.distanceTo(B), 8), mat, 0, 0, 0, p); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return m; };
const board = (canvas, w, h, x, y, z, p, rot, d = .06) => { const g = new THREE.Group(); g.position.set(x, y, z); if (rot) g.rotation.set(...rot); p.add(g); add(box(w, h, d), M.woodD, 0, 0, 0, g); const f = add(new THREE.PlaneGeometry(w * .97, h * .95), toon({ map: X.tex(canvas) }), 0, 0, d / 2 + .004, g); f.castShadow = false; return g; };

// ---- sky and light
{ const c = document.createElement('canvas'); c.width = 16; c.height = 1024; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, '#2f86dc'); q.addColorStop(.45, '#6db5ee'); q.addColorStop(.75, '#c9e6f7'); q.addColorStop(1, '#fdeccb'); g.fillStyle = q; g.fillRect(0, 0, 16, 1024); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
scene.add(new THREE.HemisphereLight('#c6d8ff', '#a08fb8', 1.55));
const sun = new THREE.DirectionalLight('#ffe3ad', 2.7); sun.position.set(9, 17, 13); sun.target.position.set(0, 0, -6); scene.add(sun, sun.target);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 2.2; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 18, bottom: -16, near: 1, far: 70 });

// ---- ground
const flat = (w, d, mat, x, y, z) => add(new THREE.PlaneGeometry(w, d), mat, x, y, z, scene, [-Math.PI / 2, 0, 0]);
flat(400, 400, C('#8fbf62'), 0, -.03, -240);
flat(9, 56, tm(X.cobbles(), 5, 31), 0, 0, -18);
flat(60, 16, tm(X.cobbles(7), 33, 9), 0, -.01, -52);
for (const s of [-1, 1]) { add(box(1.9, .14, 44, 1.6), tm(X.slabs(s + 3)), s * 3.15, .07, -14); add(box(.14, .17, 44), C('#d9cdb8'), s * 2.17, .085, -14); }

// ---- Paris buildings: facade faces local +z
const shutters = ['#2f8f86', '#c8503c', '#3d6bb3', '#7a9a3d'];
function building(o) {
  const g = new THREE.Group(); scene.add(g); g.position.set(o.x, 0, o.z); g.rotation.y = o.ry;
  const { w, floors = 3, col, sh } = o, gf = 3.1, fh = 2.7, h = gf + floors * fh, r = X.rng(o.seed), wall = tm(X.stucco(col, o.seed));
  add(box(w, h, 5, 4), wall, 0, h / 2, -2.5, g);
  add(box(w + .12, .4, .12), C('#b9a58c'), 0, .2, .02, g);
  for (const y of [gf, h]) { add(box(w + .3, .18, .34), M.trim, 0, y, .1, g); add(box(w + .14, .12, .2), C('#e8d5b0'), 0, y - .15, .06, g); }
  for (const s of [-1, 1]) for (let i = 0; i < Math.floor(h / .5); i++) add(box(i % 2 ? .34 : .5, .44, .07), M.trim, s * (w / 2 - (i % 2 ? .17 : .25)), .45 + i * .5, .02, g);
  const n = Math.max(2, Math.round(w / 1.75));
  for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w - .8) / n, y = gf + f * fh + 1.35;
    add(box(1.0, 1.84, .1), M.trim, x, y, .03, g); add(box(.78, 1.62, .04), r() > .5 ? M.glass : M.glassDark, x, y, .085, g);
    add(box(.05, 1.62, .05), M.trim, x, y, .11, g); for (const dy of [-.27, .27]) add(box(.78, .05, .05), M.trim, x, y + dy, .11, g);
    add(box(1.2, .14, .26), M.trim, x, y + 1.02, .1, g); add(box(.22, .24, .3), M.trim, x, y + 1.02, .1, g); add(box(1.14, .1, .28), M.trim, x, y - .97, .12, g);
    for (const s of [-1, 1]) { const S = new THREE.Group(); S.position.set(x + s * .68, y, .1); S.rotation.y = -s * .18; g.add(S); add(box(.36, 1.7, .05), C(sh), 0, 0, 0, S); for (let k = 0; k < 8; k++) add(box(.27, .05, .05), C(sh), 0, -.7 + k * .2, .03, S); }
    if (f % 2 === 0) { add(box(1.6, .08, .5), M.trim, x, y - 1.0, .28, g); add(box(1.6, .05, .05), M.iron, x, y - .42, .5, g); for (let k = 0; k <= 9; k++) add(box(.03, .55, .03), M.iron, x - .77 + k * .171, y - .69, .5, g);
      if (r() > .3) for (let k = 0; k < 7; k++) add(ball(.1 + r() * .06), C(['#e2483d', '#ff8fae', '#5f9a3c', '#ffd34d'][k % 4]), x - .6 + k * .2, y - .82 + r() * .1, .56, g); }
    else { add(box(.95, .18, .2), C('#a9603a'), x, y - .82, .25, g); for (let k = 0; k < 5; k++) add(ball(.1 + r() * .05), C(k % 2 ? '#5f9a3c' : '#ff8fae'), x - .36 + k * .18, y - .68, .27, g); }
  }
  // mansard roof, dormers, chimneys
  const rg = box(w, 1.9, 5, 1.6), pa = rg.attributes.position; for (let i = 0; i < pa.count; i++) if (pa.getY(i) > 0) pa.setZ(i, pa.getZ(i) * .62); rg.computeVertexNormals();
  add(rg, M.slate, 0, h + 1.0, -2.5, g); add(box(w, .14, 3.3), M.trim, 0, h + 1.98, -2.5, g);
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (w - .8) / n; add(box(.86, 1.2, .9), M.trim, x, h + .72, -.4, g); add(box(.56, .84, .05), M.glass, x, h + .72, .07, g); add(box(.05, .84, .06), M.trim, x, h + .72, .09, g); add(box(1.05, .14, 1.1), M.slate, x, h + 1.38, -.38, g); }
  for (const s of [-1, 1]) { add(box(.8, 1.4, .6, 1), tm(X.stucco('#c9694a', 11)), s * w * .32, h + 2.5, -2.5, g); for (const d of [-.2, .2]) add(cyl(.09, .12, .45), C('#d98352'), s * w * .32 + d, h + 3.4, -2.5, g); }
  // shop front
  if (o.shop) { const b = C(o.shopCol);
    add(box(w - .5, 2.5, .22), b, 0, 1.4, .06, g);
    for (let i = 0; i < 3; i++) { const x = (i - 1) * (w - .7) / 3, dw = (w - .7) / 3 - .22; add(box(dw, i === 1 ? 2.1 : 1.45, .06), M.glassDark, x, i === 1 ? 1.25 : 1.62, .18, g); add(box(.06, i === 1 ? 2.1 : 1.45, .08), M.trim, x, i === 1 ? 1.25 : 1.62, .2, g); add(box(dw, .06, .08), M.trim, x, 1.95, .2, g);
      if (i !== 1) { add(box(dw - .1, .5, .06), C(o.shopTrim), x, .5, .19, g); for (let k = 0; k < 5; k++) add(ball(.11), C(['#e6a64a', '#f3cf7a', '#d9713c'][k % 3]), x - dw / 2 + .2 + k * (dw - .3) / 4.5, 1.02, .28, g); } }
    board(X.sign(1024, 150, (q, a, b2) => X.fit(q, o.shop, a / 2, b2 / 2 + 6, a * .86, 112, '#fff2cf'), o.shopTrim, '#f0b93a'), w - .5, .56, 0, 2.95, .24, g);
    const A = new THREE.Group(); A.position.set(0, 2.62, .2); A.rotation.x = .42; g.add(A); const aw = tm(X.stripes(o.awn, '#fff6e2', 14), 1, 1); add(box(w - .5, .05, 1.35), aw, 0, 0, .67, A);
    for (let k = 0; k < 14; k++) add(cyl((w - .5) / 28, (w - .5) / 28, .05, 16), C(k % 2 ? '#fff6e2' : o.awn), -(w - .5) / 2 + (k + .5) * (w - .5) / 14, -.03, 1.35, A, [Math.PI / 2 - .42, 0, 0]);
  }
  return g;
}
const L = (o) => building({ x: -4.05, ry: Math.PI / 2, ...o }), R = (o) => building({ x: 4.05, ry: -Math.PI / 2, ...o });
L({ z: 0, w: 6.4, col: '#f2c98c', sh: '#2f8f86', seed: 3, shop: 'CAFÉ DU PIGEON', shopCol: '#20655f', shopTrim: '#1d4f57', awn: '#d9463a' });
L({ z: -6.6, w: 6.6, col: '#e99a7c', sh: '#3d6bb3', seed: 8, shop: 'BOULANGERIE', shopCol: '#e0a33a', shopTrim: '#a7432f', awn: '#3b77c2', floors: 2 });
L({ z: -13.4, w: 6.8, col: '#f6e2b4', sh: '#7a9a3d', seed: 14, shop: 'CHAPEAUX', shopCol: '#6a4a94', shopTrim: '#513779', awn: '#f0b93a' });
L({ z: -20.4, w: 7, col: '#c3d2cf', sh: '#c8503c', seed: 21, shop: 'LIVRES', shopCol: '#a7432f', shopTrim: '#7a2f25', awn: '#4f9a6a', floors: 2 });
R({ z: 0, w: 6.4, col: '#a9c9cf', sh: '#c8503c', seed: 5, shop: 'SCRAP METAL', shopCol: '#8b4a35', shopTrim: '#5c3226', awn: '#f0b93a' });
R({ z: -6.6, w: 6.6, col: '#f3d79a', sh: '#2f8f86', seed: 9, shop: 'FROMAGES', shopCol: '#3d6bb3', shopTrim: '#284a86', awn: '#d9463a' });
R({ z: -13.4, w: 6.8, col: '#eba98f', sh: '#3d6bb3', seed: 17, shop: 'FLEURS', shopCol: '#4f9a6a', shopTrim: '#2f6b4b', awn: '#ff8fae', floors: 2 });
R({ z: -20.4, w: 7, col: '#f2e3c2', sh: '#7a9a3d', seed: 25, shop: 'TABAC', shopCol: '#c8503c', shopTrim: '#8a2f28', awn: '#3b77c2' });

// ---- the tower (lattice, all real bars)
{ const T = new THREE.Group(); T.position.set(3.4, 0, -168); scene.add(T); const br = C('#a85f34'), brD = C('#85472c');
  const half = (y) => 13.5 * Math.pow(1 - y / 78, 2.1) + .75, lv = [0, 4, 8, 12.5, 17, 21, 25, 29, 33, 37.5, 42, 47, 52, 57, 62, 67, 72];
  const leg = (y) => (y < 21 ? half(y) * .36 : half(y));
  for (let i = 0; i < lv.length - 1; i++) { const a = lv[i], b = lv[i + 1], ha = half(a), hb = half(b), t = .36 - i * .012;
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { bar([sx * ha, a, sz * ha], [sx * hb, b, sz * hb], t, br, T);
      if (a < 21) { const la = ha - leg(a) * 1.3, lb = hb - leg(b) * 1.3; bar([sx * la, a, sz * ha], [sx * lb, b, sz * hb], t * .8, br, T); bar([sx * ha, a, sz * la], [sx * hb, b, sz * lb], t * .8, brD, T); bar([sx * ha, a, sz * ha], [sx * lb, b, sz * hb], t * .5, br, T); bar([sx * la, a, sz * ha], [sx * hb, b, sz * hb], t * .5, br, T); bar([sx * la, b, sz * hb], [sx * hb, b, sz * hb], t * .5, br, T); } }
    if (a >= 21) for (const s of [-1, 1]) { bar([-ha, a, s * ha], [hb, b, s * hb], t * .5, br, T); bar([ha, a, s * ha], [-hb, b, s * hb], t * .5, br, T); bar([-hb, b, s * hb], [hb, b, s * hb], t * .5, br, T); bar([s * ha, a, -ha], [s * hb, b, hb], t * .45, brD, T); } }
  for (const [y, k] of [[21, 1.18], [37.5, 1.3]]) { const q = half(y) * 2 * k; add(box(q, 1.5, q), br, 0, y, 0, T); add(box(q + .8, .4, q + .8), C('#c98a57'), 0, y + .9, 0, T); }
  const arch = add(new THREE.TorusGeometry(half(8) * .66, .42, 8, 32, Math.PI), br, 0, 10.5, half(14), T); arch.scale.y = 1.05;
  add(box(3, 1.8, 3), br, 0, 73, 0, T); add(cyl(.2, .7, 6), br, 0, 77, 0, T); ['#2c55a8', '#f4f1ea', '#d9463a'].forEach((c, i) => add(box(1.7, 3.2, .1), C(c), 1.1 + i * 1.7, 78.6, 0, T));
}
// trees, distance, clouds
const r0 = X.rng(77);
const tree = (x, z, s) => { add(cyl(.13 * s, .2 * s, 2.4 * s), C('#7b5237'), x, 1.2 * s, z); for (let i = 0; i < 9; i++) add(new THREE.IcosahedronGeometry((.75 + r0() * .4) * s, 2), C(['#5f9a3c', '#76b04a', '#4c8540'][i % 3]), x + (r0() - .5) * 1.9 * s, (2.7 + r0() * 1.5) * s, z + (r0() - .5) * 1.5 * s); };
for (let i = 0; i < 16; i++) tree(-20 + i * 2.7, -62 - (i % 3) * 3, 1.15 + (i % 4) * .15);
for (const s of [-1, 1]) for (let i = 0; i < 3; i++) tree(s * (6.4 + i * 3), -34 - i * 4, 1.4);
for (let i = 0; i < 26; i++) { const h = 5 + r0() * 6; add(box(7, h, 5), C(['#ead3b0', '#dcb79a', '#c9cfd6'][i % 3]), -90 + i * 7.1, h / 2, -195); add(cyl(0, 5, 3, 4), C('#6b7593'), -90 + i * 7.1, h + 1.5, -195, scene, [0, .78, 0]); }
const cm = new THREE.MeshToonMaterial({ color: '#ffffff', emissive: '#aebfe0', emissiveIntensity: .42, gradientMap: grad, fog: false });
for (const [x, y, s] of [[-29, 96, 7], [30, 78, 6], [-30, 58, 4.6], [27, 118, 5]]) for (let i = 0; i < 9; i++) { const m = add(ball(s * (.55 + r0() * .5)), cm, x + (i - 4) * s * .52, y + (i % 3) * s * .42, -230 + r0() * 6); m.castShadow = m.receiveShadow = false; }
for (let i = 0; i < 5; i++) { const x = -7 + i * 2.6, y = 21 + (i % 3) * 1.9; for (const s of [-1, 1]) bar([x, y, -46], [x + s * .75, y + .42, -46], .07, M.iron, scene); }

// ---- street furniture
function lamp(x, z) { const g = new THREE.Group(); g.position.set(x, .14, z); scene.add(g); add(cyl(.2, .26, .35, 8), M.iron, 0, .17, 0, g); add(cyl(.05, .08, 3.3, 10), M.iron, 0, 1.9, 0, g); for (const y of [.5, 1.3, 3.2]) add(cyl(.1, .1, .1, 12), M.gold, 0, y, 0, g); add(cyl(.24, .15, .5, 6), toon({ color: '#ffe9a0', emissive: '#ffd766', emissiveIntensity: .5 }), 0, 3.8, 0, g); add(cyl(.04, .3, .26, 6), M.iron, 0, 4.16, 0, g); add(ball(.06), M.gold, 0, 4.33, 0, g); }
lamp(-2.42, -3.2); lamp(2.42, -7.5); lamp(-2.42, -13); lamp(2.42, -18);
for (let j = 0; j < 3; j++) { const z = -5.2 - j * 6.5, n = 15; let prev; for (let i = 0; i <= n; i++) { const t = i / n, p = [-4 + 8 * t, 6.1 - Math.sin(t * Math.PI) * .75, z]; if (prev) { bar(prev, p, .012, M.iron, scene); const s = new THREE.Shape([new THREE.Vector2(-.15, 0), new THREE.Vector2(.15, 0), new THREE.Vector2(0, -.36)]); add(new THREE.ExtrudeGeometry(s, { depth: .015, bevelEnabled: false }), C(['#2c55a8', '#fff6e2', '#d9463a', '#f0b93a'][i % 4]), (p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2, z); } prev = p; } }
function cafe(x, z) { add(cyl(.38, .38, .05, 28), C('#fff3d8'), x, .92, z); add(cyl(.035, .035, .78), M.iron, x, .53, z); add(cyl(.22, .25, .05), M.iron, x, .17, z); add(cyl(.055, .04, .1), C('#ffffff'), x - .12, 1.0, z + .1); add(cyl(.05, .06, .26), C('#2f7d4f'), x + .12, 1.07, z - .05); add(cyl(.02, .03, .12), C('#2f7d4f'), x + .12, 1.24, z - .05);
  const c = new THREE.Group(); c.position.set(x + .1, .14, z - .68); scene.add(c); add(cyl(.22, .22, .05, 20), C('#d9463a'), 0, .48, 0, c); for (const a of [.8, 2.4, 3.9, 5.5]) bar([Math.cos(a) * .17, .48, Math.sin(a) * .17], [Math.cos(a) * .22, 0, Math.sin(a) * .22], .018, M.iron, c); const t = add(new THREE.TorusGeometry(.2, .02, 8, 20, Math.PI), M.iron, 0, .72, -.2, c); t.scale.y = 1.6; }
cafe(-2.75, -1.7); cafe(-2.8, -4.6);
const crate = (x, y, z, s, ry) => { const g = new THREE.Group(); g.position.set(x, y + s / 2, z); g.rotation.y = ry; scene.add(g); add(box(s, s, s, s), M.wood, 0, 0, 0, g); for (const a of [-1, 1]) for (const b of [-1, 1]) { add(box(s * 1.06, s * .14, .05), M.woodD, 0, a * s * .43, b * s * .5, g); add(box(.05, s * .14, s * 1.06), M.woodD, b * s * .5, a * s * .43, 0, g); } return g; };
crate(2.75, .14, -2.4, .72, .2); crate(2.95, .86, -2.45, .5, -.3); crate(2.6, .14, -3.5, .6, -.15);
const barrel = (x, z) => { const p = [[0, 0], [.24, 0], [.3, .22], [.32, .4], [.3, .58], [.24, .8], [0, .8]].map((a) => new THREE.Vector2(...a)); add(new THREE.LatheGeometry(p, 24), M.wood, x, .14, z); for (const y of [.16, .64]) add(cyl(.305, .305, .06, 24), C('#7d8ba3'), x, .14 + y, z); };
barrel(2.6, -5); barrel(3.1, -5.4);
// scrap pile outside the dealer's shop
{ const g = add(new THREE.TorusGeometry(.3, .08, 8, 14), C('#8794a8'), 2.42, .5, -1.75, scene, [0, .5, .3]); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; add(box(.12, .12, .13), C('#8794a8'), Math.cos(a) * .4, Math.sin(a) * .4, 0, g, [0, 0, a]); } bar([2.3, .16, -1.35], [3.2, .9, -1.9], .05, C('#b5673f'), scene); }
const pigeon = (x, y, z, ry, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); scene.add(g); const b = add(ball(.13), C('#8c9bb8'), 0, .17, 0, g); b.scale.set(1.35, .9, .85); add(cyl(.05, .085, .16), C('#5f9a94'), .13, .27, 0, g, [0, 0, -.3]); add(ball(.075), C('#74849f'), .17, .37, 0, g); add(new THREE.ConeGeometry(.025, .08, 8), M.gold, .26, .365, 0, g, [0, 0, -1.57]); add(ball(.016), C('#1d1620'), .2, .39, .064, g); add(box(.2, .03, .1), C('#5d6a86'), -.22, .17, 0, g, [0, 0, .15]); for (const d of [-.04, .04]) bar([.02, .08, d], [.03, 0, d], .012, C('#d9713c'), g); };
pigeon(.15, 0, 1.05, .5); pigeon(.95, 0, .75, 2.7, .92); pigeon(.8, 0, -7, 2.2);
for (let i = 0; i < 26; i++) add(ball(.022), C('#e6b660'), -.55 + r0() * 1.1, .012, .7 + r0() * .75);

// ---- the joke: a tower with a price tag
{ const g = new THREE.Group(); g.position.set(1.2, 0, -.5); g.rotation.set(0, -.2, -.035); scene.add(g);
  for (const s of [-1, 1]) add(box(.09, 1.95, .08, .6), M.wood, s * .42, .97, -.05, g);
  board(X.sign(1000, 860, (q, w, h) => { X.fit(q, 'EIFFEL TOWER', w / 2, 170, w * .82, 150, '#2d3046'); X.fit(q, 'FOR SALE', w / 2, 390, w * .86, 260, '#d9463a'); X.fit(q, 'SLIGHTLY RUSTY', w / 2, 595, w * .74, 112, '#2d3046'); q.fillStyle = '#2f8f86'; q.fillRect(120, 672, w - 240, 112); X.fit(q, 'NO REFUNDS', w / 2, 732, w * .62, 96, '#fff6e2'); }), 1.2, 1.03, 0, 1.5, 0, g);
  for (const a of [-.525, .525]) for (const b of [-.44, .44]) add(ball(.024), M.gold, a, 1.5 + b, .05, g); }
// ---- characters: flat cards, unlit so faces stay white
const blob = X.tex(X.radial('32,18,52', .62)), PX = 2, CW = 760, CH = 900, UNIT = 1.85 / 640;
function actor(outfit, opts, x, y, z, s = 1, flip = false) {
  const c = document.createElement('canvas'); c.width = CW * PX; c.height = CH * PX; const g = c.getContext('2d'); g.scale(PX, PX); g.translate(CW / 2, CH - 20); if (flip) g.scale(-1, 1); rick(g, outfit, opts);
  const t = X.tex(c), geo = new THREE.PlaneGeometry(CW * UNIT * s, CH * UNIT * s); geo.translate(0, (CH / 2 - 20) * UNIT * s, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .03, side: THREE.DoubleSide, fog: false })); m.position.set(x, y, z); m.castShadow = true; m.userData.nd = cardNd(t);
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5, side: THREE.DoubleSide });
  m.rotation.y = Math.atan2(camera.position.x - x, camera.position.z - z); scene.add(m);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(.95 * s, .42 * s), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.set(x, y + .012, z); b.userData.skip = true; scene.add(b);
}
camera.position.set(.12, 1.78, 7.2); camera.lookAt(.1, 2.12, 0);
actor({ outfit: 'suit', top: '#34508f', shirt: '#fff6e2', tie: '#d9463a', hat: 'fedora', hatCol: '#4a4458', band: '#d9463a', moustache: '#3a2a22' }, { expr: 'sly', look: .5, L: 'hip', R: 'point', headTilt: -4 }, -.62, 0, .15);
actor({ outfit: 'overalls', top: '#d9713c', pants: '#4f7f78', hat: 'hardhat' }, { expr: 'shock', look: -.4, L: 'holdUp', R: 'hang', propL: 'coin', headTilt: 5 }, .42, 0, -2.3, 1);
actor({ kid: true, outfit: 'school', top: '#fff', tie: '#2f8f86', hairStyle: 'pigtails', hair: '#8a4a2a' }, { expr: 'laugh', look: .4, L: 'hang', R: 'point' }, -1.6, 0, -1.9, .95);
actor({ outfit: 'lab' , hairStyle: 'bald', hair: '#f2f0ea' }, { expr: 'grin', L: 'hold', R: 'wave', propL: 'coffee' }, -.42, 0, -8.2);

const post = makePost(renderer, W, H);
try { post(scene, camera, 7.1); window.ready = true; } catch (e) { console.error(e.stack); window.err = String(e); }
