// The golf club at golden hour: lawn, clubhouse, terrace, the rich man's gold car, the stump and the hammered ball.
import * as THREE from 'three';
import * as X from '../textures.js';
import { clamp, toon, C, tm, add, box, cyl, ball, bar, board, bake } from '../lib.js';
export const GOLFCAST = { man: { outfit: 'hoodie', top: '#e0663a', hat: 'cap', hatCol: '#2f8f9c', goatee: '#8a4a2a' }, rich: { outfit: 'suit', top: '#6b3fa0', shirt: '#fff6e2', tie: '#f0b93a', hat: 'tophat', moustache: '#4a4a55' }, ex1: { outfit: 'school', top: '#f7a8b8', hairStyle: 'bun', hair: '#8a4a2a' }, ex2: { outfit: 'tee', top: '#3f9fd0', pants: '#f0d9a0', hat: 'straw' } };
export const STUMP = { x: .16, z: .12, top: .8 }, R = .115;
const DENTS = [[.25, .72, .64, .4], [-.55, .3, .78, .37], [.1, -.12, .99, .36], [.76, .25, .6, .38], [-.35, .92, -.1, .36], [.85, .5, -.35, .36]].map(([x, y, z, w]) => [new THREE.Vector3(x, y, z).normalize(), w]);
/** a golf ball with the first n hammer dents */
export function dentGeo(n, r = R) { const g = new THREE.SphereGeometry(r, 120, 90), p = g.attributes.position, v = new THREE.Vector3(), col = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let k = 1, c = 0; for (const [d, w] of DENTS.slice(0, n)) { const a = v.angleTo(d) / w; if (a < 1) { k -= .27 * (1 - a ** 3); c = Math.max(c, Math.min(1, (1 - a) * 5)); } else if (a < 1.2) k += .02 * Math.sin((a - 1) / .2 * Math.PI); } k = Math.max(.66, k); col.set([1 - .42 * c, 1 - .5 * c, 1 - .22 * c], i * 3); v.multiplyScalar(r * k); p.setXYZ(i, v.x, v.y, v.z); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g; }
/** hammer: origin where the hand grips, handle along +y, striking face along +x */
export function makeHammer(p) { const g = new THREE.Group(); p.add(g); add(g, cyl(.022, .028, .5, 10), C('#c98a4a'), 0, .19, 0); add(g, cyl(.031, .031, .16, 10), C('#c8463a'), 0, 0, 0); add(g, box(.15, .085, .085), C('#8793ab'), .0, .43, 0); add(g, cyl(.062, .056, .06, 16), C('#a9b4c8'), .1, .43, 0, [0, 0, Math.PI / 2]); add(g, box(.09, .05, .06), C('#5d6880'), -.1, .445, 0, [0, 0, .25]); return g; }
export function makeCar(p) {
  const g = new THREE.Group(); p.add(g); const gold = toon({ color: '#ffc62e', emissive: '#a86a10', emissiveIntensity: .45 }), deep = C('#c98a1c'), dark = C('#2d3046'), chrome = C('#eef4ff'), red = C('#c23a4a');
  const s = new THREE.Shape(); s.moveTo(-1.85, .35); s.lineTo(-1.9, .75); s.quadraticCurveTo(-1.8, .98, -1.2, 1.0); s.lineTo(-.7, 1.02); s.lineTo(-.6, .82); s.lineTo(.5, .82); s.lineTo(.6, 1.02); s.lineTo(1.5, .95); s.quadraticCurveTo(1.95, .88, 1.95, .6); s.lineTo(1.9, .35); s.closePath();
  add(g, new THREE.ExtrudeGeometry(s, { depth: 1.4, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 }), gold, 0, 0, -.7);
  add(g, box(3.9, .1, 1.62), deep, 0, .36, 0); add(g, box(3.5, .05, .03), chrome, 0, .62, .78);
  for (const x of [-1.2, 1.25]) for (const z of [-.72, .72]) { add(g, cyl(.36, .36, .22, 24), dark, x, .36, z, [Math.PI / 2, 0, 0]); add(g, cyl(.2, .2, .24, 18), chrome, x, .36, z, [Math.PI / 2, 0, 0]); }
  for (const x of [-.32, .18]) { add(g, box(.36, .16, 1.1), red, x, .92, 0); add(g, box(.12, .5, 1.1), red, x - .2, 1.12, 0, [0, 0, .15]); }
  add(g, box(.05, .42, 1.3), C('#bfe6ff'), .68, 1.2, 0, [0, 0, .35]); add(g, new THREE.TorusGeometry(.15, .025, 8, 18), dark, .42, 1.12, .3, [0, Math.PI / 2, 0]);
  for (const z of [-.5, .5]) add(g, ball(.13), C('#fff6e2'), 1.95, .74, z); add(g, new THREE.ConeGeometry(.05, .2, 6), chrome, 1.7, 1.06, 0);
  board(g, X.sign(520, 200, (c, w, h) => X.fit(c, 'MR RICH', w / 2, h / 2 + 5, w * .82, 110, '#6b3fa0'), '#fff6e2', '#6b3fa0'), .7, .26, 0, .62, .79); return g;
}
export function buildCourse(scene) {
  const S = new THREE.Group(), white = C('#fff6e2'), roof = C('#d8584a'), dark = C('#2d3046'), wood = tm(X.wood(26, 44)), wall = tm(X.stucco('#f3c9a0', 6), 3, 1), hedge = C('#5f9a78'), hedge2 = C('#79b088'), plum = C('#a874b8'), pink = C('#f08aa8'), brick = C('#c98a6a');
  let sd = 11; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  { const c = X.stripes('#d6cf74', '#c2c265', 8), g = new THREE.PlaneGeometry(160, 120); g.rotateX(-Math.PI / 2); add(S, g, tm(c, 10, 1), 0, -.03, -40); }
  add(S, box(5.6, .06, 3.6, 2.4), tm(X.slabs(4), 1, 1), .3, -.01, .3); add(S, box(5.8, .05, 3.8), brick, .3, -.03, .3);
  add(S, box(60, .04, 2.6), C('#d8b8c4'), 0, -.01, -4.6); for (const z of [-3.25, -5.95]) add(S, box(60, .09, .14), white, 0, .02, z);
  // clubhouse
  { const h = new THREE.Group(); h.position.set(.6, 0, -13); S.add(h); add(h, box(15, 3.4, 4), wall, 0, 1.7, 0); { const q = new THREE.Shape(); q.moveTo(-8, 0); q.lineTo(8, 0); q.lineTo(6.2, 2); q.lineTo(-6.2, 2); add(h, new THREE.ExtrudeGeometry(q, { depth: 4.8, bevelEnabled: false }), roof, 0, 3.4, -2.4); }
    for (let i = -3; i <= 3; i++) { if (i) { add(h, box(1.1, 1.7, .1), white, i * 2, 1.75, 2.02); add(h, box(.9, 1.5, .1), C('#ffd98a'), i * 2, 1.75, 2.06); add(h, box(.06, 1.5, .1), white, i * 2, 1.75, 2.1); add(h, box(1.3, .16, .3), hedge, i * 2, .82, 2.2); add(h, box(1.2, .14, .26), pink, i * 2, .95, 2.24); } }
    add(h, box(3.2, .2, 2.4), white, 0, 3.0, 3); { const q = new THREE.Shape(); q.moveTo(-1.9, 0); q.lineTo(1.9, 0); q.lineTo(0, 1.3); add(h, new THREE.ExtrudeGeometry(q, { depth: 2.5, bevelEnabled: false }), roof, 0, 3.1, 1.8); } for (const x of [-1.4, -.6, .6, 1.4]) add(h, cyl(.13, .15, 2.9, 14), white, x, 1.45, 4); add(h, box(1, 2.2, .12), C('#6b3fa0'), 0, 1.1, 2.04);
    add(h, box(1.5, 2.4, 1.5), wall, 0, 6.0, 0); add(h, new THREE.ConeGeometry(1.35, 1.6, 4), roof, 0, 8.0, 0, [0, Math.PI / 4, 0]); add(h, cyl(.5, .5, .1, 24), white, 0, 6.3, .78, [Math.PI / 2, 0, 0]); add(h, box(.05, .36, .04), dark, 0, 6.44, .85); add(h, box(.26, .05, .04), dark, .1, 6.3, .85);
    board(h, X.sign(1300, 260, (c, w, v) => X.fit(c, 'THE FANCY CLUB', w / 2, v / 2 + 6, w * .86, 150, '#6b3fa0'), '#fff6e2', '#f0b93a'), 3.0, .6, 0, 2.62, 4.26); }
  // hedges, trees, hills
  for (let i = -9; i < 11; i++) if (Math.abs(i - .5) > 1) add(S, ball(.75 + r() * .3, 12), i % 2 ? hedge : hedge2, i * 1.25, .4, -8.8 + r() * .4);
  for (const [x, z, s, m] of [[-6.2, -9.5, 1.5, plum], [-9, -13, 1.9, hedge], [8.6, -10, 1.7, hedge2], [6.4, -8.8, 1.1, C('#f0a05a')], [11, -14, 2.1, plum], [-3.9, -8.4, .9, C('#f0a05a')]]) { add(S, cyl(.14 * s, .2 * s, 2 * s, 10), C('#7a4f3a'), x, s, z); for (const [a, b, c, k] of [[0, 2.5, 0, .95], [-.6, 2.1, .2, .7], [.6, 2.2, .1, .72], [.1, 3.1, -.1, .65]]) add(S, ball(k * s, 14), m, x + a * s, b * s, z + c * s); }
  for (const [x, z, s, c] of [[-24, -52, 14, '#b9a6d8'], [2, -62, 19, '#a998d4'], [27, -54, 15, '#c8a8cf']]) { const m = add(S, ball(s, 24), C(c), x, -s * .55, z); m.scale.y = .9; }
  // terrace: table, parasol, fence, signs
  { const t = new THREE.Group(); t.position.set(-2.75, 0, -2.3); S.add(t); add(t, cyl(.5, .5, .05, 24), white, 0, .76, 0); add(t, cyl(.035, .035, 2.6, 8), white, 0, 1.3, 0); add(t, cyl(.25, .28, .06, 16), white, 0, .03, 0); add(t, new THREE.ConeGeometry(1.25, .55, 10), tm(X.stripes('#e8604e', '#fff6e2', 10)), 0, 2.6, 0); add(t, cyl(.05, .04, .13, 12), C('#8fd0f5'), .25, .85, .15); add(t, cyl(.05, .04, .13, 12), C('#f7a8b8'), -.2, .85, .2); }
  for (let i = -8; i < 10; i++) { if (i > -1 && i < 3) continue; add(S, box(.09, .6, .09), white, i * .9 + .3, .3, -3.0); add(S, box(.9, .07, .05), white, i * .9 + .75, .48, -3.0); add(S, box(.9, .07, .05), white, i * .9 + .75, .25, -3.0); }
  const post = (x, z, h, w, hh, txt, col, rot = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; S.add(g); add(g, box(.08, h, .08), C('#6b4630'), 0, h / 2, 0); board(g, X.sign(720, Math.round(720 * hh / w), (c, W, H) => txt.forEach((s, i) => X.fit(c, s, W / 2, H * (i + .5 + .08) / (txt.length + .16), W * .82, H / (txt.length + .16) * .74, i ? col : '#2d3046'))), w, hh, 0, h, .06); };
  post(-1.32, -.72, 1.5, .82, .62, ['QUIET', 'PLEASE'], '#d9463a', .22); post(2.55, -2.75, 1.25, 1.0, .62, ['PARKING FOR', 'RICHEST ONLY'], '#6b3fa0', -.18);
  for (const [x, z] of [[-1.9, 1.0], [2.5, .9]]) { add(S, cyl(.24, .18, .42, 16), C('#d8744a'), x, .22, z); for (let i = 0; i < 9; i++) add(S, ball(.11, 10), i % 3 ? hedge2 : pink, x + (r() - .5) * .36, .5 + r() * .2, z + (r() - .5) * .3); }
  // the stump
  { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#f0c78a'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#b97a45'; g.lineWidth = 7; for (let i = 1; i < 8; i++) { g.beginPath(); g.ellipse(256 + i, 256, i * 31, i * 30, i, 0, 7); g.stroke(); } const top = new THREE.CircleGeometry(.345, 36); add(S, cyl(.35, .43, STUMP.top, 26), tm(X.wood(20, 34), 2, 1), STUMP.x, STUMP.top / 2, STUMP.z); add(S, top, toon({ map: X.tex(c) }), STUMP.x, STUMP.top + .004, STUMP.z, [-Math.PI / 2, 0, 0]); for (const a of [.6, 2.4, 4.2]) add(S, new THREE.ConeGeometry(.14, .42, 8), C('#7a4f3a'), STUMP.x + Math.cos(a) * .42, .08, STUMP.z + Math.sin(a) * .36, [Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1]); }
  scene.add(bake(S));
  // moving parts
  const flag = new THREE.Group(); flag.position.set(-3.1, 0, -6.9); scene.add(flag); add(flag, cyl(.035, .035, 3, 8), white, 0, 1.5, 0); const cloth = add(flag, new THREE.PlaneGeometry(.95, .55, 12, 1), C('#e8453c'), .5, 2.7, 0); const f0 = cloth.geometry.attributes.position.array.slice();
  const clouds = [[-9, 11, -40, 1.6], [6, 14, -46, 2.1], [16, 10, -42, 1.4], [-20, 15, -48, 2]].map(([x, y, z, s]) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g); for (const [a, b, k] of [[0, 0, 1], [-1.1, -.2, .7], [1.1, -.15, .75], [.3, .5, .7]]) { const m = add(g, ball(k, 16), new THREE.MeshBasicMaterial({ color: '#ffe6d6', fog: false }), a, b, 0); m.scale.y = .62; m.castShadow = false; m.userData.skip = true; } g.userData.x = x; return g; });
  const drops = Array.from({ length: 26 }, (_, i) => { const m = add(scene, ball(.03, 6), C('#cdeeff')); m.castShadow = false; m.userData.p = i / 26; return m; });
  const car = makeCar(scene); car.position.set(.75, 0, -4.55); car.rotation.y = -.12;
  const life = (t) => { const a = cloth.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = f0[i * 3] + .475; a.setZ(i, .12 * x * Math.sin(t * 7 - x * 7)); a.setY(i, f0[i * 3 + 1] + .04 * x * Math.sin(t * 5 - x * 5)); } cloth.geometry.computeVertexNormals(); clouds.forEach((g) => { g.position.x = g.userData.x + t * .35; }); drops.forEach((m, i) => { const u = (t * .9 + m.userData.p) % 1, d = (i % 13 - 6) * .16 + .5 * Math.sin(t * 2.2); m.position.set(4.6 + d * u * 2, .1 + 3.2 * u - 3.2 * u * u, -7 + (i % 3) * .2); }); };
  return { car, life, flag };
}
