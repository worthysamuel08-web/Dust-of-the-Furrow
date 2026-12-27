// The tee and the long fairway (runs along -z): the gold car, the man's little house, distance boards, the flag.
import * as THREE from 'three';
import * as X from '../textures.js';
import { rick } from '../vendor/rick.js';
import { toon, C, tm, add, box, cyl, ball, bar, board, bake } from '../lib.js';
import { makeCar } from './course.js';
/** the mirror ball's painted reflection: the rich man in his fancy shop or outside */
export const mirrorEnv = (expr, outfit, stops = [[0, '#3f78d8'], [.36, '#a9d4ff'], [.5, '#ffe3c0'], [.53, '#a7b45a'], [1, '#5f7a3e']]) => { const c = document.createElement('canvas'); c.width = 1536; c.height = 768; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 768); stops.forEach((s) => l.addColorStop(...s)); g.fillStyle = l; g.fillRect(0, 0, 1536, 768); g.fillStyle = '#fff'; for (const x of [800, 1370]) { g.beginPath(); g.ellipse(x, 230, 90, 60, 0, 0, 7); g.fill(); } if (expr) { g.save(); g.translate(1152, 1090); g.scale(1.3, 1.3); rick(g, outfit, { expr, L: 'up', R: 'up' }); g.restore(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; return new THREE.MeshBasicMaterial({ envMap: t }); };
export const textSign = (p, w, h, x, y, z, txt, cols, rot, bg, edge, frame) => board(p, X.sign(720, Math.round(720 * h / w), (c, W, H) => txt.forEach((s, i) => X.fit(c, s, W / 2, H * (i + .58) / (txt.length + .16), W * .82, H / (txt.length + .16) * .74, cols[i % cols.length])), bg, edge), w, h, x, y, z, rot, frame);
export function makeHouse(p) {
  const g = new THREE.Group(); p.add(g); const wall = C('#8fd0d8'), wall2 = C('#79bcc8'), roof = C('#a8486a'), white = C('#fff6e2'), wood = C('#8a5a34'), dark = C('#2d3046');
  for (let i = 0; i < 6; i++) add(g, box(1.7, .27, 1.3), i % 2 ? wall : wall2, (i % 3 - 1) * .015, .14 + i * .26, 0);
  { const q = new THREE.Shape(); q.moveTo(-.85, 0); q.lineTo(.85, 0); q.lineTo(.06, .8); add(g, new THREE.ExtrudeGeometry(q, { depth: 1.3, bevelEnabled: false }), wall, 0, 1.56, -.65); }
  for (const s of [-1, 1]) add(g, box(1.28, .1, 1.62), roof, s * .47 + .03, 1.98, 0, [0, 0, -s * .74]); add(g, box(.24, .7, .24), C('#c98a6a'), .5, 2.35, -.2, [0, 0, .1]);
  add(g, box(.46, .95, .06), wood, -.38, .48, .67, [0, 0, .02]); add(g, ball(.03), C('#ffc62e'), -.24, .48, .72); add(g, box(.5, .46, .05), white, .38, .92, .67); add(g, box(.4, .36, .06), C('#ffd98a'), .38, .92, .675); add(g, box(.03, .36, .07), white, .38, .92, .68); add(g, box(.4, .03, .07), white, .38, .92, .68);
  for (const [x, y, r] of [[.72, .4, .5], [-.1, 1.3, -.3]]) add(g, box(.4, .1, .03), wood, x - .15, y, .67, [0, 0, r]); add(g, cyl(.09, .07, .14, 10), C('#d8744a'), .38, .66, .74); add(g, ball(.08), C('#f08aa8'), .38, .78, .74);
  textSign(g, .56, .2, -.38, 1.14, .7, ['HOME'], ['#d9463a']); return g;
}
export const FLAG = [1.2, -66];
export function buildFairway(scene, { house = true } = {}) {
  const S = new THREE.Group(), white = C('#fff6e2'), hedge = C('#5f9a78'), hedge2 = C('#79b088'), plum = C('#a874b8'), amber = C('#f0a05a'), sand = C('#f7dfae'), rough = C('#b3b45c'); let sd = 23; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  { const g = new THREE.PlaneGeometry(260, 200); g.rotateX(-Math.PI / 2); add(S, g, rough, 0, -.05, -80); }
  for (let i = 0; i < 26; i++) add(S, box(13 + 2 * Math.sin(i * .7), .03, 3.02), C(i % 2 ? '#d6cf74' : '#c6c566'), 1.2 * Math.sin(i * .35), -.03, 2.5 - i * 3);
  add(S, box(4.4, .07, 3), C('#e3dc88'), .2, 0, .3); for (const x of [-1.7, 2.1]) add(S, ball(.08), C('#d9463a'), x, .1, 1.0);
  for (const [x, z, a, b] of [[-4.2, -21, 2, 1.2], [5.6, -30, 2.4, 1.4], [-3.4, -46, 2.2, 1.3], [5, -58, 2.2, 1.2]]) { const m = add(S, cyl(1, 1, .05, 28), sand, x, 0, z); m.scale.set(a, 1, b); }
  { const m = add(S, cyl(1, 1, .04, 30), C('#d9e27e'), FLAG[0], 0, FLAG[1]); m.scale.set(4.2, 1, 3); }
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, z = -5 - i * 1.7, x = side * (8.4 + r() * 5), s = .8 + r() * 1.1, m = [hedge, hedge2, plum, amber][Math.floor(r() * 4)]; add(S, cyl(.14 * s, .2 * s, 2 * s, 8), C('#7a4f3a'), x, s, z); for (const [a, b, c, k] of [[0, 2.5, 0, .95], [-.6, 2.1, .2, .7], [.6, 2.2, .1, .72]]) add(S, ball(k * s, 12), m, x + a * s, b * s, z + c * s); }
  for (const [x, z, s, c] of [[-34, -92, 20, '#b9a6d8'], [4, -108, 26, '#a998d4'], [38, -96, 21, '#c8a8cf'], [-12, -100, 15, '#d0b4d4']]) { const m = add(S, ball(s, 24), C(c), x, -s * .5, z); m.scale.y = .85; }
  for (const [z, n, x] of [[-17, '75', -2.8], [-34, '150', 1.35], [-50, '225', -2.6], [-65, '300', 3.6]]) { for (const q of [-.5, .5]) add(S, box(.09, 1.1, .09), C('#6b4630'), x + q, .5, z); textSign(S, 1.5, .8, x, 1.2, z + .06, [n, 'YARDS'], ['#d9463a', '#2d3046']); }
  scene.add(bake(S));
  const flag = new THREE.Group(); flag.position.set(FLAG[0], 0, FLAG[1]); scene.add(flag); add(flag, cyl(.05, .05, 4, 8), white, 0, 2, 0); const cloth = add(flag, new THREE.PlaneGeometry(1.5, .9, 12, 1), C('#e8453c'), .8, 3.5, 0); const f0 = cloth.geometry.attributes.position.array.slice();
  const clouds = [[-7, 15, -52, 1.8], [8, 19, -60, 2.4], [18, 13, -50, 1.6], [-19, 20, -62, 2.4], [1, 25, -66, 2]].map(([x, y, z, s]) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g); for (const [a, b, k] of [[0, 0, 1], [-1.1, -.2, .7], [1.1, -.15, .75], [.3, .5, .7]]) { const m = add(g, ball(k, 16), new THREE.MeshBasicMaterial({ color: '#ffe6d6', fog: false }), a, b, 0); m.scale.y = .62; m.castShadow = false; m.userData.skip = true; } g.userData.x = x; return g; });
  const car = makeCar(scene); car.position.set(-1.75, 0, -2.5); car.rotation.y = .42; const home = house ? makeHouse(scene) : null; if (home) { home.position.set(2.25, 0, -2.6); home.rotation.y = -.3; }
  const life = (t) => { const a = cloth.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = f0[i * 3] + .75; a.setZ(i, .14 * x * Math.sin(t * 7 - x * 5)); a.setY(i, f0[i * 3 + 1] + .05 * x * Math.sin(t * 5 - x * 4)); } cloth.geometry.computeVertexNormals(); clouds.forEach((g) => { g.position.x = g.userData.x + t * .35; }); };
  return { car, home, life };
}
/** golf club: origin at the grip, shaft along +y, head at the far end */
export function makeClub(p, len = 1.14) { const g = new THREE.Group(); p.add(g); add(g, cyl(.018, .014, len, 8), C('#c8d2e4'), 0, len / 2, 0); add(g, cyl(.03, .026, .26, 10), C('#6b3fa0'), 0, .04, 0); const h = add(g, ball(.11, 18), C('#ffc62e'), -.05, len, .02); h.scale.set(1.15, .62, .85); return g; }
