// Scene 1: a forty-gun warship hangs over a tiny sloop; the first mate grabs the captain, who is calmly pouring the cargo of whale oil down the deck drain and points at the sandbar.
import * as THREE from 'three';
import { clamp, lerp, ease, ramp } from '../lib.js';
import { q2, mix, osc, blink } from '../stairs/fight.js';
import { makeWorld, wash, swell, WL } from './world.js';
import { makeLantern, makeShip, makeBarrel, makePour, put as mk } from './ship.js';
import { barWaves } from './sea.js';
import { makeWarship, makeBar, FD } from './warship.js';
import { mat, woodTex, label } from '../subs/paint.js';
import { person, CAST } from './cast.js';
import { rain } from '../oil/storm.js';
import WORDS from './words1.js';
window.DUR = 20.2083;
const S = await makeWorld({ look: 'night' }), { scene, camera, fly, finish, cast, sun } = S, sloop = makeShip(scene, { L: 13, jib: true, cab: [-3.7, 2.6], masts: [[3.1, 9.5, .72]] }), war = makeWarship(scene), bar = makeBar(scene, 27), wet = rain(scene, camera, 700, { k: 1.15 });
const [cap, mate, da, db, adm, ga, gb] = cast(...['captain', 'mate', 'deckA', 'deckB', 'admiral', 'gunA', 'gunB'].map((k) => person(scene, CAST[k]))), ALL = [cap, mate, da, db, adm, ga, gb];
const B = makeBarrel(scene, { open: true }), PR = [0, 1, 2].map(() => makePour(scene, .12)), more = [[-2.75, .53, 1.75, .4], [-2.0, .53, -2.0, 2], [-2.9, .53, -1.7, 1]].map(([x, y, z, r]) => { const b = makeBarrel(scene); b.position.set(x, y, z); b.rotation.y = r; return b; });
const iron = mat({ color: '#3a3f52', roughness: .35, metalness: .3, clearcoat: .6 }), brass = mat({ color: '#e0a83a', roughness: .3, metalness: .3, clearcoat: .8 }), wood = mat({ map: woodTex('#a97650', '#704a33', '#c99a70', 0, 7) });
const DX = .62, DZ = -.5, drain = new THREE.Group(); drain.position.set(DX, .02, DZ); scene.add(drain); mk(drain, new THREE.TorusGeometry(.36, .06, 12, 40), brass, 0, .03, 0, [Math.PI / 2, 0, 0]); mk(drain, new THREE.CircleGeometry(.36, 40), new THREE.MeshBasicMaterial({ color: '#1b1420' }), 0, .012, 0, [-Math.PI / 2, 0, 0]); const pool = mk(drain, new THREE.CircleGeometry(.33, 40), mat({ color: '#ffb21c', roughness: .12, clearcoat: 1 }), 0, .025, 0, [-Math.PI / 2, 0, 0]); for (let i = -2; i <= 2; i++) mk(drain, new THREE.BoxGeometry(.05, .04, 2 * Math.sqrt(.36 ** 2 - (i * .12) ** 2)), iron, i * .12, .05, 0);
const plate = new THREE.Group(); mk(plate, new THREE.BoxGeometry(.03, .22, .72), mat({ map: label('DECK DRAIN', 1024, 312, '#f3e3bb', '#0d1a45', 165), color: '#cfc8bb', clearcoat: 0 })); plate.position.set(.52, .13, .13); plate.rotation.set(0, 0, .5); drain.add(plate);
for (const s of [-1, 1]) mk(scene, new THREE.BoxGeometry(.8, .22, .1), wood, -.42, .11, DZ + s * .24);
const shot = mk(scene, new THREE.SphereGeometry(.15, 24, 18), iron), ram = new THREE.Group(); mk(ram, new THREE.CylinderGeometry(.03, .03, 2.1, 10), wood); mk(ram, new THREE.CylinderGeometry(.13, .13, .28, 16), brass, 0, 1.05, 0); scene.add(ram);
const LN = [makeLantern(scene, -3.42, 2.12, -.02, 1, 6), makeLantern(scene, -3.42, 2.1, 1.55, 1), makeLantern(scene, -3.42, 2.1, -1.5, 1), makeLantern(war.G, 15.6, FD + 3.6, .5, 1.7, 15), makeLantern(war.G, 20.3, FD + 1.2, 1.5, 1.6), makeLantern(war.G, 20.3, FD + 1.2, -1.5, 1.6)], warm = new THREE.PointLight('#ffb868', 4.2, 9, 1.4); warm.position.set(.4, 2.3, .9); scene.add(warm); ALL.forEach((a) => a.tint(.93, .90, .95));
const C1 = 5.12, C2 = 17.8, W0 = (t) => -35.5 + 2.6 * clamp(t / 5) + .35 * Math.sin(t * 1.3), WZ = -1.2;
const D0 = W0(4.5);
const K = [[0, [2.0, 1.25, .75], [-5, 3.3, -.35], -4, 0], [.95, [2.35, 1.35, .95], [-6, 3.8, -.4], -1, 0], [1.75, [21, 7, 21], [-6, 5.2, 0], 3, 0], [2.6, [18, 5.4, 18.5], [-4.6, 4.2, 0], 1, 0], [3.3, [11, 4.6, 15], [-3.5, 3.4, 0], -1, 0], [4.05, [D0 + 20.6, FD + 2.9, 3.9], [D0 + 16.7, FD + 1.95, .55], 2, 0], [C1, [D0 + 20.0, FD + 2.7, 3.4], [D0 + 16.6, FD + 1.98, .7], 4, 0],
  [C1 + .001, [2.5, 1.9, .45], [-1.4, 1.45, .15], -3, 0], [6.3, [2.45, 1.75, .1], [-1.3, 1.42, .0], 0, 0], [7.3, [1.95, 1.7, .15], [-1.3, 1.45, -.03], 2, 0], [8.1, [1.45, 1.62, .4], [-1.3, 1.55, .06], 3, 0], [8.75, [1.7, 1.35, .25], [-3.5, 2.2, -.04], -2, 0], [9.5, [1.9, 1.6, .1], [-1.3, 1.45, -.05], 0, 0], [10.2, [2.45, 1.75, -.35], [.3, .40, -.46], -3, 0], [11.0, [2.42, 1.6, -.35], [.38, .30, -.46], -2, 0], [11.6, [2.1, 1.7, .0], [-1.3, 1.38, -.05], 2, 0], [12.4, [.75, 1.68, -.3], [-1.35, 1.56, -.33], 1, 0], [13.2, [.5, 1.66, -.35], [-1.35, 1.57, -.36], -1, 0],
  [13.72, [1.5, 1.72, -.15], [-1.2, 1.45, -.55], -3, 0], [13.95, [1.5, 1.8, .1], [-.6, 1.5, -1.1], -3, 0], [14.4, [1.2, 2.4, 1.4], [9, 1.2, -7], -2, 0], [14.85, [7.5, 2.9, 2.0], [22, .3, .5], 3, 0], [15.8, [11, 1.8, 2.9], [25.6, 1.0, 2.9], 1, 0], [16.6, [12.6, 1.5, 3.4], [25.6, 1.2, 3.6], -2, 0], [C2, [13.6, 1.4, 3.6], [25.6, 1.2, 3.6], -3, 0],
  [C2 + .001, [1.5, 1.75, .1], [-1.35, 1.45, .0], 3, 0], [18.7, [.95, 1.7, -.05], [-1.35, 1.48, -.15], 1, 0], [19.3, [.85, 1.66, -.2], [-1.35, 1.5, -.3], -1, 0], [20.3, [.62, 1.64, -.3], [-1.35, 1.52, -.36], -2, 0]];
const act = (a, o, x, y, z, r = 0, gr = y) => { a.show(true); a.set(o, x, y, z, camera, r, gr); }, yell = (t, s = 23, o = 0) => (Math.sin(t * s + o) > -.25 ? 1 : .25), V = (...a) => new THREE.Vector3(...a);
window.renderAt = (t) => {
  ALL.forEach((a) => a.show(false)); shot.visible = ram.visible = false; PR.forEach((p) => p.show(0, [0, 0, 0], [0, 0, 0], [0, 0, 0], 0, 0)); const wx = W0(Math.min(t, 5)) + (t > C1 ? .4 * Math.sin(t * .9) : 0), onWar = t > 3.75 && t < C1;
  sloop.tick(t); const tremble = t > 7.95 && t < 9.2 ? .010 : t < .6 ? .01 : 0; fly(K, t, tremble); camera.rotateZ(.04 * Math.sin(t * 1.7 + .5)); war.G.position.set(wx, .35 * Math.sin(t * 1.1), WZ); war.G.rotation.set(.02 * Math.sin(t * 1.2), 0, .025 * Math.sin(t * 1.1 + 1)); war.G.updateMatrixWorld(); war.tick(t, camera.position); const rise = barWaves(t, 27); bar.tick(t, camera.position, rise);
  const sx = onWar ? wx + 16 : t > 14.6 && t < C2 ? 23 : 0, sy = onWar ? FD : 0; sun.target.position.set(sx, sy, 0); sun.position.set(sx + (sx === 23 ? -7 : 5), sy + 13, 9); sun.target.updateMatrixWorld();
  // the barrel never stops running
  B.visible = true; B.lid.visible = false; B.oil.visible = true; B.position.set(-.4, .70, DZ); B.rotation.set(0, 0, -1.78 + .03 * Math.sin(t * 6)); PR[0].show(t, [.14, .56, DZ], [DX - .05, .04, DZ], [.9, .1, 0], 0, 1, 1); pool.position.y = .03 + .008 * Math.sin(t * 9);
  LN.forEach((l) => l.tick(t)); let oil = [];
  if (t < 5.12) { // the chase
    const out = [-1.2, 1.4]; out.forEach((x, i) => { const y = swell(x, 4.4, t); PR[i + 1].show(t, [x, -.55, 3.06], [x - .1, y - .1, 4.0], [0, .6, 1.4], 0, 1, .9); }); oil = [[-1.4, 4.6, 1.5], [1.2, 4.6, 1.3], [-4.6, 4.8, 1.7]];
    act(mate, { expr: 'shock', talk: yell(t, 21), look: -.4, L: mix('up', 'wave', osc(t, 15)), R: mix('up', 'wave', osc(t, 14, 1)), headTilt: q2(9 * Math.sin(t * 9)), squash: q2(.03 * Math.sin(t * 18)) }, -.75, .05 * Math.abs(Math.sin(t * 13)), .62, .06 * Math.sin(t * 11), 0);
    act(cap, { expr: 'neutral', look: .5, L: 'hold', R: 'hip', headTilt: q2(4 * Math.sin(t * 3)), blink: blink(t) }, -1.35, 0, -.42, .02 * Math.sin(t * 3)); act(da, { expr: 'nervous', look: .7, L: 'mouth', R: mix('hang', 'up', osc(t, 9)), headTilt: q2(6 * Math.sin(t * 7)) }, -2.2, 0, 1.2, .04 * Math.sin(t * 8)); act(db, { expr: 'shock', look: .6, L: mix('up', 'wave', osc(t, 12)), R: 'mouth', headTilt: q2(6 * Math.sin(t * 8)) }, -2.35, 0, -.95, .04 * Math.sin(t * 9 + 1));
    // gunners on the big ship
    const loc = (x, y, z) => war.G.localToWorld(V(x, y, z)), dy = FD + .72, push = ease((t - 4.12) / .3), g = war.guns[0], h2 = ease((t - 4.45) / .18), run = ease((t - 4.62) / .3); g.position.x = 14.6 + .0 * run; g.b.rotation.z = .02 * Math.sin(t * 9); const at = (a, o, x, z, hop = 0) => { const p = loc(x, dy + hop, z), q = loc(x, dy, z); act(a, o, p.x, p.y, p.z, .04 * Math.sin(t * 9 + x), q.y); };
    at(ga, { expr: push > .9 ? 'grin' : 'angry', look: -.5, L: mix('up', 'point', push), R: mix('wave', 'up', push), headTilt: q2(7 * Math.sin(t * 7)), squash: q2(.04 * Math.sin(t * 9)) }, 17.6 - .5 * push, .9, .04 * Math.abs(Math.sin(t * 9)));
    at(gb, { expr: t < 4.4 ? 'sly' : 'laugh', look: .5, L: 'hip', R: mix('up', 'wave', osc(t, 11)), headTilt: q2(8 * Math.sin(t * 6)) }, 15.3, .15); at(adm, { expr: t < 4.3 ? 'smirk' : 'laugh', look: .4, L: 'hip', R: mix('point', 'up', osc(t, 5) * .5), headTilt: q2(5 * Math.sin(t * 5)) }, 12.6, .6);
    if (t > 3.4) { shot.visible = true; const p = loc(lerp(17.25, 16.42, push) - .5 * h2, lerp(dy + 1.62, FD + 2.12, push), lerp(1.2, 1.55, push)); shot.position.copy(p); shot.scale.setScalar(1.35); }
  } else {
    war.guns[0].position.x = 17.1; const grab = ease((t - 5.95) / .3) * (1 - ramp(t, 13.3, 13.6)), late = t > C2, shk = grab * (t > 7.9 && t < 11.95 ? 1 : t < 7.9 ? .45 : .55), j = Math.sin(t * 13.5) * shk, run = clamp((t - 5.12) / .85), yl = t > 7.98 && t < 11.72, down = t > 10 && t < 11.3;
    // first mate
    const mz = lerp(2.0, .40, ease(run)), mx = lerp(-1.9, -1.2, ease(run)); if (t < 14.2 || late) act(mate, late ? { expr: t < 18.75 ? 'nervous' : t < 19.4 ? 'think' : 'shock', look: .7, L: t < 19.3 ? 'chin' : 'mouth', R: 'hang', headTilt: q2(8 + 5 * Math.sin(t * 5)), blink: blink(t, .6) } : { expr: t < 7.95 ? 'shock' : yl ? 'angry' : t < 13.3 ? 'nervous' : 'confused', talk: yl ? yell(t, 25) : t < 5.95 ? yell(t, 19) : undefined, look: down ? .4 : .8, L: yl ? mix('up', 'wave', osc(t, 15)) : t < 5.95 ? mix('up', 'wave', osc(t, 17)) : 'hip', R: mix('up', 'point', grab), headTilt: q2(6 * j + (yl ? 5 * Math.sin(t * 8) : 0)), walk: run < 1 ? q2((t * 2.6) % 1) : undefined, squash: q2(.035 * j) }, mx, run < 1 ? .09 * Math.abs(Math.sin(t * 16)) : .02 * Math.abs(j), late ? .52 : mz - .05 * j, late ? .03 * Math.sin(t * 7) : -.07 * j - .05 * grab, 0);
    // the captain: shaken like a rug, never blinks
    const pt = ramp(t, 13.38, 13.58), pat = late && t > 18.9; if (t < 14.35 || late) act(cap, { expr: late ? (t < 18.8 ? 'neutral' : t < 19.75 ? 'smirk' : 'sly') : t < 13.3 ? 'neutral' : 'stern', talk: (t > 17.92 && t < 18.72) || (t > 19.06 && t < 19.85) ? yell(t, 27) : undefined, look: late ? (pat ? -.1 : -.5) : t < 13.2 ? (t < 8 ? .2 : 0) : .8, L: late ? (pat ? mix('hold', 'thumb', .4 + .3 * Math.sin(t * 12)) : 'hip') : t > 13.3 ? 'hip' : 'hold', R: late ? mix('point', 'thumb', pat ? 1 : 0) : pt > .02 ? mix('hold', 'point', pt) : 'hang', headTilt: q2(late ? 4 * Math.sin(t * 4) : 9 * Math.sin(t * 13.5 - .8) * shk) }, -1.35, 0, -.42 - .07 * j, late ? .02 * Math.sin(t * 4) : -.09 * j, 0);
    act(da, { expr: t < 8 ? 'nervous' : late ? 'think' : 'shock', look: -.5, L: 'mouth', R: mix('hang', 'up', osc(t, 7)), headTilt: q2(6 * Math.sin(t * 5)), blink: blink(t, .3) }, -2.7, 0, 1.0, .04 * Math.sin(t * 6)); if (t < 14.2 || late) act(db, { expr: down ? 'cry' : 'nervous', look: .5, L: mix('hang', 'up', osc(t, 8)), R: 'mouth', headTilt: q2(6 * Math.sin(t * 6 + 1)), blink: blink(t, 1) }, -2.6, 0, -1.0 + (late ? 0 : .75 * ramp(t, 13.05, 13.45)), .04 * Math.sin(t * 6 + 1));
    oil = [[3, 4.6, 1.5]];
  }
  if (t > 13.9 && t < C2) da.show(false);
  S.tick(t, { oil, rise, hulls: [[0, 0, 6.4, 2.9], [wx - 1, WZ, 19, 5.0]], bolts: [[.1, -40, -50, 2.6], [1.7, -30, -60, 3.2], [8.05, -60, 10, 2.8], [12.1, -60, -8, 2.6], [14.75, 78, 6, 3.4], [15.9, 80, -8, 3.4], [16.9, 78, 12, 3], [18.9, -60, 8, 2.6]] }); wet(t, .7);
  return finish(WORDS, t, (g, W, H) => { wash(g, W, H, t, C1, 1); wash(g, W, H, t, C2, -1); });
};
void WL; window.renderAt(0); window.ready = true;
