// The morning train: a chunky toy steam engine. Origin on the track centre line, nose at z = 0, facing +z.
import * as THREE from 'three';
import * as X from '../textures.js';
import { toon, add, box, cyl, ball, bar, board, bake } from '../lib.js';
const C = (color) => toon({ color, fog: false }); // no haze, so it stands out
export function makeTrain(scene, cars = 4) {
  const g = new THREE.Group(), S = new THREE.Group(), red = C('#d9463a'), dark = C('#2d3046'), gold = C('#f0b93a'), green = C('#35b3a4'), snow = C('#f3f7ff'), H = Math.PI / 2;
  add(S, cyl(.92, .92, 4.6, 28), green, 0, 1.95, -2.6, [H, 0, 0]); for (const z of [-.35, -1.7, -3.1, -4.5]) add(S, cyl(.96, .96, .12, 28), gold, 0, 1.95, z, [H, 0, 0]);
  add(S, cyl(.86, .92, .16, 28), C('#4a5b9a'), 0, 1.95, -.24, [H, 0, 0]); add(S, cyl(.62, .62, .08, 28), red, 0, 1.95, -.14, [H, 0, 0]);
  add(S, cyl(.4, .22, .9, 20), C('#4a5b9a'), 0, 3.05, -.95); add(S, cyl(.46, .42, .16, 20), gold, 0, 3.5, -.95); add(S, ball(.34), gold, 0, 2.9, -2.4);
  add(S, box(2.3, .26, 1.0), red, 0, 1.0, -.1); for (let i = -4; i <= 4; i++) bar(S, [i * .13, .95, .35], [i * .27, .22, 1.0 - Math.abs(i) * .09], .045, red); bar(S, [-1.12, .22, .62], [0, .22, 1.02], .06, red); bar(S, [1.12, .22, .62], [0, .22, 1.02], .06, red);
  add(S, box(2.3, 1.9, 1.9), green, 0, 2.2, -5.6); add(S, box(2.6, .16, 2.3), dark, 0, 3.2, -5.6); add(S, box(2.45, .16, 2.1), snow, 0, 3.34, -5.6); for (const s of [-1, 1]) add(S, box(.42, .6, .06), toon({ color: '#ffd873', emissive: '#ffb743', emissiveIntensity: .7 }), s * .88, 2.65, -4.64);
  for (const s of [-1, 1]) { for (const z of [-1.2, -2.6, -4.0]) { add(S, cyl(.6, .6, .16, 24), red, s * .78, .92, z, [0, 0, H]); add(S, cyl(.2, .2, .2, 14), gold, s * .8, .92, z, [0, 0, H]); } add(S, box(.08, .12, 3.2), gold, s * .92, .85, -2.6); }
  ['#e0a33a', '#c8463a', '#3d6bb3', '#e0a33a'].slice(0, cars).forEach((c, i) => { const z = -9.6 - i * 6.2; add(S, box(2.4, 2.3, 5.7), C(c), 0, 2.1, z); add(S, box(2.5, .2, 5.8), snow, 0, 3.34, z); add(S, box(1.9, .5, 5), dark, 0, .7, z); for (const e of [-2, -1.05, 1.05, 2]) for (const s of [-1, 1]) { add(S, cyl(.4, .4, .14, 20), dark, s * .74, .72, z + e, [0, 0, H]); add(S, cyl(.14, .14, .18, 12), gold, s * .75, .72, z + e, [0, 0, H]); }
    board(S, X.sign(900, 380, (q, w, h) => X.fit(q, ['SHHH...', 'EGGS: FINE', 'NAP CAR', 'NO CLACK'][i], w / 2, h / 2 + 8, w * .84, 210, '#d9463a')), 2.9, 1.2, -1.24, 2.15, z, [0, -H, 0]); });
  board(S, X.sign(700, 220, (c, w, h) => X.fit(c, 'ON TIME', w / 2, h / 2 + 8, w * .84, 150, '#2d3046')), 1.25, .36, 0, 1.0, .43);
  const b = bake(S); g.add(b);
  const lamp = add(g, cyl(.3, .3, .1, 24), new THREE.MeshBasicMaterial({ color: '#fff3b0', fog: false }), 0, 2.02, .02, [H, 0, 0]); lamp.castShadow = false;
  const c = X.radial('255,240,170', .8), halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: X.tex(c), transparent: true, depthWrite: false, fog: false })); halo.position.set(0, 2.02, .3); halo.userData.skip = true; g.add(halo);
  const puffM = C('#d9d2ea'), puffs = Array.from({ length: 16 }, (_, i) => { const m = add(scene, ball(.42, 12), puffM); return { m, ph: i / 16 }; });
  scene.add(g);
  g.userData.tick = (t, z, on, speed = 1) => { g.visible = on; g.position.set(1.1, .3 - .12 + .03 * Math.abs(Math.sin(t * 22)) * speed, z); g.rotation.z = (.003 + .009 * speed) * Math.sin(t * 17); halo.scale.setScalar(1.7 + .2 * Math.sin(t * 30)); puffs.forEach(({ m, ph }) => { const u = (t * 1.1 + ph) % 1; m.visible = on; m.position.set(1.1 + .5 * Math.sin(ph * 40) * u, 3.9 + u * 2.6, z - .95 - u * 13 * speed); m.scale.setScalar((.5 + u * 2.1) * Math.min(1, (1 - u) * 3)); }); };
  return g;
}
