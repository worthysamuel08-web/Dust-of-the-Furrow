// Props used by more than one Rail Fire scene.
import * as THREE from 'three';
import * as X from '../textures.js';
import { C, toon, add, box, cyl, ball, board, clamp, ease } from '../lib.js';
/** the joke thermometer; set merc with level(merc, 0.14 .. 1.16) */
export function makeThermo(D) {
const th = new THREE.Group(); D.add(th); add(th, box(.1, 1.0, .1), C('#6b4630'), 0, .5, 0);
board(th, X.sign(520, 1100, (c, w) => [['TOASTY', '#d9463a'], ['CHILLY', '#2f8f86'], ['BRRR', '#3b77c2'], ['NOPE', '#2d3046']].forEach(([s, k], i) => X.fit(c, s, w * .62, 190 + i * 235, w * .52, 120, k))), .84, 1.78, 0, 1.62, .06);
add(th, cyl(.05, .05, 1.36, 14), C('#ffffff'), -.27, 1.66, .13); add(th, ball(.095), C('#e03a2f'), -.27, .94, .14); const merc = add(th, cyl(.034, .034, 1, 12), new THREE.MeshBasicMaterial({ color: '#ff3b2a' }), -.27, 1.5, .165); add(th, box(.95, .1, .22), C('#f3f7ff'), 0, 2.55, .06);
return { th, merc };
}
export const level = (merc, v) => { merc.scale.y = v; merc.position.y = .98 + v / 2; };
export function makeArrow(D) { const g = new THREE.Group(); D.add(g); const m = C('#ffd23a'); add(g, box(.09, .24, .09), m, 0, .26, 0); add(g, new THREE.ConeGeometry(.13, .19, 4), m, 0, .06, 0, [Math.PI, Math.PI / 4, 0]); return g; }
/** 0 to 1 with a springy overshoot, starting at t0 */
export const pop = (t, t0, d = .16) => { const u = clamp((t - t0) / d); return ease(u) * (1 + .35 * Math.sin(clamp((t - t0) / (d * 1.8)) * Math.PI)); };
