// Bolt the goat and Pip the owl. Both are drawn from pose numbers, so every part can stretch and move.
import { path, oval, tube, paint, lin, rad, stroke, at } from './ink.js';
const RIM = 'rgba(255,214,140,.95)', INK = '#2b1531';
function eye(g, x, y, a, b, px, py, pr, rot = 0) { paint(g, oval(x, y, a, b, rot), { fill: '#fffdf4', line: INK, lw: 6, shade: 'rgba(120,120,200,.35)', sd: [-5, 14], sb: 6 }); g.fillStyle = INK; g.fill(oval(x + px, y + py, pr, pr * 1.12)); g.fillStyle = '#fff'; g.fill(oval(x + px + pr * .35, y + py - pr * .4, pr * .32)); }
function hoof(g, x, y, r, s = 1) { at(g, x, y, r, s, () => { paint(g, path([[-44, 26, 1], [-50, -26], [-34, -72], [-6, -66], [-2, -30, 1], [4, -66], [32, -74], [50, -28], [44, 26, 1]]), { fill: '#5b4350', shade: 'rgba(30,12,60,.5)', sd: [-12, -10], light: 'rgba(255,205,150,.6)', ld: [-7, 9] }); }); }
const cuff = (g, x, y, r, s = 1) => at(g, x, y, r, s, () => paint(g, path([[-66, 24], [-70, -14], [0, -26], [70, -14], [66, 24], [0, 14]]), { fill: '#ffd23c', shade: 'rgba(190,70,40,.4)', sd: [-16, -8], light: '#fff0a8', ld: [-6, 8] }));
const COAT = { fill: '#ffc21f', shade: 'rgba(196,62,48,.5)', sd: [-34, -26], sb: 14, light: '#fff0a0', ld: [-9, 9], lb: 2 };
export function wheel(g, x, y, r, R = 150) { at(g, x, y, r, 1, () => { const ring = new Path2D(); ring.ellipse(0, 0, R, R * .93, 0, 0, 7); stroke(g, ring, INK, 50); stroke(g, ring, '#c8402f', 38); g.save(); g.translate(-3, -4); stroke(g, ring, 'rgba(255,150,100,.75)', 9); g.restore(); for (const a of [.35, 2.45, 4.7]) { const s = new Path2D(); s.moveTo(0, 0); s.lineTo(Math.cos(a) * (R - 18), Math.sin(a) * (R - 18) * .93); stroke(g, s, INK, 34); stroke(g, s, '#b9c4d6', 21); } paint(g, oval(0, 0, 44, 41), { fill: '#e9dcc0', shade: 'rgba(80,40,110,.4)', sd: [-9, -9] });
  // the broken column it came off with, spring and wires
  const sp = new Path2D(); sp.moveTo(0, 30); for (let i = 0; i < 40; i++) sp.lineTo(30 * Math.sin(i * .95), 44 + i * 3.4); stroke(g, sp, INK, 15); stroke(g, sp, '#c9d3e2', 7); for (const [c, k] of [['#3fb7a5', -1], ['#ef5b7c', 1]]) { const w = path([[k * 12, 36], [k * 46, 90], [k * 22, 150], [k * 60, 196]], false); stroke(g, w, INK, 14); stroke(g, w, c, 7); } }); }
export function boltBody(g, p) { const { x, y } = p;
  // scarf streams behind
  paint(g, path([[x - 90, y - 220, 1], [x - 210, y - 300], [x - 300, y - 250], [x - 420, y - 330], [x - 400, y - 230], [x - 330, y - 170], [x - 220, y - 190], [x - 80, y - 130, 1]]), { fill: '#e2443f', shade: 'rgba(80,20,110,.5)', sd: [10, -26], light: '#ffa27a', ld: [0, 9], inner: () => { for (let i = 0; i < 5; i++) stroke(g, path([[x - 150 - i * 62, y - 340], [x - 165 - i * 62, y - 240], [x - 150 - i * 62, y - 130]], false), '#fbe6c4', 15); } });
  paint(g, path([[x - 118, y - 196], [x - 190, y - 40], [x - 262, y + 220], [x - 300, y + 480, 1], [x + 330, y + 480, 1], [x + 268, y + 200], [x + 186, y - 50], [x + 112, y - 196]]), { ...COAT, inner: () => { stroke(g, path([[x + 8, y - 180], [x + 22, y + 90], [x + 6, y + 480]], false), 'rgba(150,50,40,.75)', 8); for (const f of [-150, 150, 215]) stroke(g, path([[x + f * .6, y + 60], [x + f * 1.05, y + 460]], false), 'rgba(205,90,40,.55)', 10); } });
  for (let i = 0; i < 3; i++) paint(g, oval(x + 58, y - 60 + i * 118, 24, 23), { fill: '#46b8b0', lw: 6, shade: 'rgba(20,20,90,.45)', sd: [-7, -7], sb: 2, light: '#bff5e6', ld: [-4, 5] });
  // satchel strap
  paint(g, path([[x - 128, y - 176, 1], [x - 84, y - 196, 1], [x + 262, y + 236, 1], [x + 232, y + 276, 1]], true, 0), { fill: '#8a4a2c', shade: 'rgba(40,10,60,.4)', sd: [-8, -10], lw: 6 });
  at(g, x + 222, y + 300, .12, 1, () => { paint(g, path([[-130, -70, 1], [120, -78, 1], [134, 110], [0, 128], [-140, 110]]), { fill: '#a8603a', shade: 'rgba(50,14,70,.5)', light: '#ffc08a', ld: [-7, 8] }); paint(g, path([[-136, -76, 1], [126, -84, 1], [116, 16], [0, 50], [-128, 22]]), { fill: '#bd7045', light: '#ffcf9c', ld: [-7, 8] }); paint(g, path([[-40, -34, 1], [40, -36, 1], [42, 18, 1], [-40, 20, 1]], true, 0), { fill: '#fff3d8', lw: 5, shade: null }); stroke(g, path([[-38, -32], [1, -2], [40, -34]], false, 0), INK, 5); });
  // collar
  paint(g, path([[x - 150, y - 186], [x - 130, y - 246], [x, y - 262], [x + 130, y - 246], [x + 146, y - 184], [x + 20, y - 122, 1], [x - 10, y - 124, 1]]), { fill: '#e2443f', shade: 'rgba(80,20,110,.45)', sd: [-16, -22], light: '#ffa27a', ld: [-6, 8] });
}
export function boltArm(g, a, b, c, d, r, s = 1, hold) { paint(g, tube(a, b, c, d, 72, 56, 58), COAT); if (!hold) { hoof(g, d[0], d[1], r, 1.1 * s); cuff(g, d[0] - Math.sin(r) * -18, d[1] + Math.cos(r) * 18, r, s); } else cuff(g, d[0], d[1], r, s); }
export { hoof };
export function boltHead(g, p) { const { x, y, r = 0, s = 1, open = 1, lx = 0, ly = 0, flap = 0 } = p; at(g, x, y, r, s, () => {
  const FUR = { fill: '#f6ead6', shade: 'rgba(104,84,176,.42)', sd: [-30, -26], sb: 14, light: RIM, ld: [-9, 9], lb: 2 };
  // ears blown up by the fall
  for (const k of [-1, 1]) paint(g, path([[k * 150, -96, 1], [k * 236, -200 - flap], [k * 330, -262 - flap * 2], [k * 344, -196 - flap], [k * 286, -96], [k * 172, -28, 1]]), { ...FUR, inner: () => { g.fillStyle = '#ee9c93'; g.fill(path([[k * 180, -86], [k * 254, -174 - flap], [k * 318, -224 - flap * 2], [k * 290, -140], [k * 200, -58]])); } });
  // horns
  for (const k of [-1, 1]) { const h = tube([k * 66, -200], [k * 92, -330], [k * 170, -390], [k * 262, -350], 46, 5, 40); paint(g, h, { fill: '#b98a63', shade: 'rgba(70,24,96,.5)', sd: [-16, -14], light: '#ffe0a6', ld: [-7, 8], inner: () => { for (let i = 0; i < 6; i++) { const q = i / 6; stroke(g, path([[k * (28 + q * 130), -236 - q * 130], [k * (78 + q * 116), -256 - q * 92], [k * (124 + q * 96), -232 - q * 64]], false), 'rgba(80,40,60,.55)', 8); } } }); }
  const J = 250 * open; // jaw drop
  // beard, streaming
  paint(g, path([[-78, 176 + J, 1], [-92, 262 + J], [-50, 310 + J], [-46, 268 + J, 1], [-10, 350 + J], [16, 276 + J, 1], [58, 318 + J], [76, 250 + J], [66, 172 + J, 1]]), { fill: '#fffaf0', shade: 'rgba(104,84,176,.4)', sd: [-10, -18], light: null });
  // jaw
  paint(g, path([[-160, 50], [-170, 140 + J * .5], [-122, 204 + J * .97], [0, 232 + J], [122, 202 + J * .97], [170, 136 + J * .5], [160, 50]]), FUR);
  // skull and muzzle in one piece
  // mouth
  const M = path([[-146, 74, 1], [-90, 104], [0, 112], [90, 102], [146, 70, 1], [142, 146 + J * .5], [92, 172 + J * .92], [0, 188 + J], [-92, 174 + J * .92], [-142, 148 + J * .5]]);
  paint(g, M, { fill: lin(g, 0, 90, 0, 180 + J, '#4d1030', '#8c1d3c'), shade: 'rgba(20,0,30,.6)', sd: [0, 40], sb: 16, inner: () => { paint(g, path([[-104, 210 + J], [-96, 112 + J * .62], [-30, 92 + J * .55], [4, 118 + J * .58], [42, 90 + J * .55], [102, 112 + J * .62], [108, 210 + J]]), { fill: '#f0687a', line: '#6d1434', lw: 6, shade: 'rgba(140,20,90,.45)', sd: [-14, 22], light: '#ffb0a8', ld: [-5, 7], inner: () => stroke(g, path([[4, 118 + J * .6], [2, 190 + J]], false), 'rgba(130,20,70,.6)', 8) }); paint(g, path([[-150, 60, 1], [150, 56, 1], [132, 128], [68, 144], [2, 146], [-68, 146], [-134, 130]]), { fill: '#fffbee', line: INK, lw: 6, shade: 'rgba(110,100,190,.35)', sd: [0, -14], sb: 5, inner: () => { for (const q of [-68, 0, 68]) stroke(g, path([[q, 60], [q, 150]], false), INK, 5); } }); paint(g, path([[-62, 190 + J, 1], [-58, 152 + J], [0, 146 + J], [58, 152 + J], [62, 190 + J, 1]]), { fill: '#fffbee', line: INK, lw: 5, shade: null, inner: () => stroke(g, path([[0, 140 + J], [0, 190 + J]], false), INK, 5) }); } });
  paint(g, path([[-166, -120], [-120, -226], [0, -262], [120, -226], [166, -120], [160, -30], [176, 36], [172, 92], [104, 122], [0, 130], [-104, 122], [-172, 92], [-176, 36], [-160, -30]]), { ...FUR, inner: () => { g.fillStyle = 'rgba(232,150,130,.5)'; g.filter = 'blur(14px)'; g.fill(oval(-134, 48, 38, 26)); g.fill(oval(134, 46, 38, 26)); g.filter = 'none'; g.fillStyle = '#d9b48e'; g.fill(path([[-60, -270], [60, -270], [52, -170], [20, -120], [-14, -110], [-52, -170]])); } });
  // forelock
  paint(g, path([[-92, -218], [-128, -306, 1], [-66, -276], [-40, -368, 1], [-2, -290], [44, -356, 1], [58, -276], [116, -308, 1], [92, -214], [58, -186], [36, -150, 1], [14, -186], [-14, -160, 1], [-40, -190], [-66, -176, 1]]), { fill: '#fffaf0', shade: 'rgba(104,84,176,.4)', sd: [-10, -16], light: RIM, ld: [-6, 7] });
  // eyes: too close together, not quite agreeing
  eye(g, -62, -92, 64, 82, 14 + lx, 6 + ly, 19, -.08); eye(g, 60, -98, 70, 90, -10 + lx, -14 + ly, 21, .08);
  stroke(g, path([[-142, -188], [-96, -216], [-40, -196]], false), INK, 17); stroke(g, path([[40, -206], [96, -230], [150, -194]], false), INK, 17);
  // nose
  paint(g, path([[-58, 18], [-46, -8], [0, -14], [46, -8], [58, 18], [26, 48], [0, 66], [-26, 48]]), { fill: '#6d4453', shade: 'rgba(40,10,60,.5)', sd: [-10, -12], light: '#c98f8c', ld: [-4, 6] }); for (const k of [-1, 1]) { stroke(g, path([[k * 40, 6], [k * 24, 12], [k * 20, 28]], false), '#22091f', 9); } stroke(g, path([[0, 70], [0, 108]], false), INK, 6);
}); }
export function pip(g, p) { const { x, y, r = 0, s = 1, open = 1, flap = 0 } = p; at(g, x, y, r, s, () => {
  const F = { fill: '#7a5bc4', shade: 'rgba(28,20,92,.52)', sd: [-20, -20], sb: 9, light: RIM, ld: [-8, 8], lb: 2 };
  // feet kicking, tail
  paint(g, path([[-40, 150, 1], [-74, 250], [-34, 226, 1], [-4, 272], [22, 226, 1], [62, 246], [40, 150, 1]]), F);
  for (const [a, b, q] of [[-54, 170, .7], [58, 164, -.5]]) at(g, a, b, q, 1, () => { const L = new Path2D(); L.moveTo(0, -30); L.lineTo(0, 40); for (const k of [-1, 0, 1]) { L.moveTo(0, 40); L.lineTo(k * 30, 74 - Math.abs(k) * 8); } stroke(g, L, INK, 24); stroke(g, L, '#f79a3a', 13); });
  // free wing thrown out, feathers spread
  paint(g, path([[100, -20, 1], [196, -92 - flap], [262, -196 - flap], [272, -120 - flap, 1], [318, -160 - flap], [304, -84 - flap, 1], [338, -88 - flap], [290, -14 - flap * .5], [214, 48], [104, 74, 1]]), { ...F, fill: '#6a4cb4', inner: () => { for (let i = 0; i < 3; i++) stroke(g, path([[150 + i * 16, 10 + i * 18], [214 + i * 22, -50 + i * 18], [270 + i * 12, -128 + i * 36]], false), 'rgba(40,20,100,.6)', 7); } });
  // body
  paint(g, path([[-134, -60], [-140, 60], [-96, 160], [0, 186], [98, 158], [140, 56], [132, -60], [0, -120]]), { ...F, inner: () => { g.fillStyle = '#e9d6f2'; g.fill(oval(0, 84, 92, 104)); for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) stroke(g, path([[i * 40 + (j & 1) * 20 - 14, 24 + j * 38], [i * 40 + (j & 1) * 20, 36 + j * 38], [i * 40 + (j & 1) * 20 + 14, 24 + j * 38]], false), 'rgba(122,91,196,.75)', 7); } });
  // tufts blown up
  for (const k of [-1, 1]) paint(g, path([[k * 60, -200, 1], [k * 84, -300], [k * 150, -376], [k * 154, -292, 1], [k * 196, -314], [k * 150, -170, 1]]), { ...F, fill: '#6a4cb4' });
  // head
  paint(g, path([[-178, -130], [-160, -230], [-70, -272], [0, -262], [70, -272], [160, -230], [178, -130], [150, -30], [60, 14], [-60, 14], [-150, -30]]), { ...F, inner: () => { g.fillStyle = '#efe0f6'; g.fill(oval(-76, -128, 98, 106)); g.fill(oval(76, -128, 98, 106)); } });
  eye(g, -78, -136, 78, 86, 10, 8, 11); eye(g, 78, -136, 82, 92, -8, 8, 11);
  stroke(g, path([[-150, -212], [-104, -226], [-50, -256]], false), INK, 15); stroke(g, path([[50, -258], [104, -230], [152, -214]], false), INK, 15);
  // beak, wide open
  paint(g, path([[-50, -58, 1], [-58, 6 + 40 * open], [-26, 44 + 62 * open], [0, 54 + 66 * open], [26, 44 + 62 * open], [58, 6 + 40 * open], [50, -58, 1]]), { fill: '#f28a2e', shade: 'rgba(150,30,70,.45)', sd: [-9, -9], inner: () => { paint(g, path([[-40, -40], [-44, 6 + 38 * open], [0, 40 + 58 * open], [44, 6 + 38 * open], [40, -40]]), { fill: '#5a1233', shade: null, lw: 5, inner: () => { g.fillStyle = '#ee6a7c'; g.fill(oval(0, 40 + 52 * open, 32, 40)); } }); } });
  paint(g, path([[-54, -52], [-30, -92], [0, -104], [30, -92], [54, -52], [24, -40], [0, -14, 1], [-24, -40]]), { fill: '#ffae3d', shade: 'rgba(190,50,50,.45)', sd: [-8, -9], light: '#ffe9a8', ld: [-5, 6] });
  // bow tie
  // the manual he won't let go of
  at(g, -118, 92, -.24, 1, () => { paint(g, path([[-104, -76, 1], [0, -60, 1], [104, -78, 1], [104, 62, 1], [0, 80, 1], [-104, 64, 1]], true, 0), { fill: '#e2473f', lw: 7, shade: null }); for (const k of [-1, 1]) paint(g, path([[0, -58, 1], [k * 50, -84], [k * 96, -74, 1], [k * 96, 50, 1], [k * 50, 44], [0, 70, 1]]), { fill: '#fff6e0', lw: 5, shade: 'rgba(120,90,180,.35)', sd: [k * -18, 0], inner: () => { for (let i = 0; i < 4; i++) stroke(g, path([[k * 18, -34 + i * 24], [k * 52, -48 + i * 24], [k * 82, -44 + i * 24]], false), 'rgba(70,50,110,.55)', 6); } }); });
  paint(g, path([[-134, -14, 1], [-214, 30], [-236, 96], [-196, 132], [-168, 112, 1], [-146, 138], [-112, 104, 1], [-92, 70, 1]]), { ...F, fill: '#6a4cb4' });
}); }
export function pipCap(g, x, y, r) { at(g, x, y, r, 1, () => { paint(g, path([[-86, 14, 1], [-96, -50], [-40, -84], [50, -80], [98, -40], [84, 16, 1], [0, 26]]), { fill: '#2f8f9c', shade: 'rgba(20,16,90,.5)', light: '#a6f0e2', ld: [-7, 8] }); paint(g, path([[-92, 6], [0, 20], [92, 8], [128, 40], [40, 52], [-60, 40]]), { fill: '#1f5f78', light: '#8fdcd8', ld: [-5, 7] }); paint(g, oval(4, -28, 22, 22), { fill: '#ffd23c', lw: 5, sd: [-5, -5], sb: 2 }); }); }
