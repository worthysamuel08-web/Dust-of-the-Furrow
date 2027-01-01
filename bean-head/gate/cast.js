// The floodgate film's people: untouched kit characters with drawn-on hair, glasses, headbands and jackets (see ../storm/cast.js).
import { HAT, BODY, pth, person } from '../storm/cast.js';
const INK = '#2e211d', TR = (g, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; };
Object.assign(HAT, {
  // neat grey side parting and round black glasses
  mayor: (g, o) => { pth(g, 'M-103 2 C-124 -84 -74 -142 4 -140 C84 -142 126 -84 103 2 C100 -36 88 -58 66 -72 C20 -62 -30 -74 -58 -92 C-78 -66 -98 -40 -103 2Z', o.hair, 9); TR(g, '#8f8c96', 5); for (const d of ['M-50 -98 C-20 -124 30 -126 70 -100', 'M-44 -88 C0 -104 40 -102 78 -80']) g.stroke(new Path2D(d)); const lx = (o.lk || 0) * 8; TR(g, '#241d26', 7); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 31 + lx, 0, 29, 0, 7); g.stroke(); g.beginPath(); g.moveTo(s * 60 + lx, -4); g.lineTo(s * 98, -12); g.stroke(); } g.beginPath(); g.moveTo(-3 + lx, -4); g.lineTo(3 + lx, -4); g.stroke(); },
  hard: (g, o) => { if (o.hair) HAT.mayor(g, o); pth(g, 'M-98 -48 C-104 -136 -52 -156 0 -156 C52 -156 104 -136 98 -48Z', o.hat1, 9); pth(g, 'M-18 -156 Q0 -166 18 -156 L20 -62 Q0 -68 -20 -62Z', o.hat2, 6); pth(g, 'M-118 -42 Q0 -86 118 -42 Q104 -66 88 -68 Q0 -98 -88 -68 Q-104 -66 -118 -42Z', o.hat1, 8); },
  band: (g, o) => { pth(g, 'M-102 -14 C-120 -96 -70 -140 0 -138 C70 -140 120 -96 102 -14 Q60 -60 0 -62 Q-60 -60 -102 -14Z', o.hair, 9); pth(g, 'M-106 -34 Q0 -78 106 -34 L102 -66 Q0 -108 -102 -66Z', o.hat1, 8); g.beginPath(); g.arc(0, -78, 11, 0, 7); g.fillStyle = o.hatTrim; g.fill(); pth(g, 'M98 -56 L138 -84 L132 -50 L146 -26 L100 -40Z', o.hat1, 7); },
  scarfhead: (g, o) => { pth(g, 'M-104 20 C-130 -70 -84 -138 0 -138 C84 -138 130 -70 104 20 Q100 -42 54 -70 Q0 -88 -54 -70 Q-100 -42 -104 20Z', o.hat1, 9); g.fillStyle = o.hatTrim; for (const [x, y] of [[-70, -76], [-34, -108], [8, -116], [50, -102], [78, -70], [-90, -34], [92, -30]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } },
  bucket: (g, o) => { pth(g, 'M-78 -56 L-66 -132 Q0 -150 66 -132 L78 -56Z', o.hat1, 9); pth(g, 'M-124 -34 Q-96 -76 -78 -68 Q0 -88 78 -68 Q96 -76 124 -34 Q0 -66 -124 -34Z', o.hat2, 9); },
  ballcap: (g, o) => { pth(g, 'M-96 -46 C-104 -124 -54 -144 0 -144 C54 -144 104 -124 96 -46 Q0 -78 -96 -46Z', o.hat1, 9); pth(g, 'M-76 -58 Q0 -92 76 -58 Q92 -34 60 -34 Q0 -56 -60 -34 Q-92 -34 -76 -58Z', o.hat2, 8); },
  mop: (g, o) => { pth(g, 'M-106 10 C-130 -90 -74 -146 0 -144 C74 -146 130 -90 106 10 C96 -24 88 -40 74 -50 L54 -32 L34 -58 L8 -34 L-16 -60 L-40 -34 L-62 -56 C-84 -40 -98 -20 -106 10Z', o.hair, 9); },
  // fire helmet with a neck flap and a brass badge
  fire: (g, o) => { pth(g, 'M-112 -40 L-120 46 Q-96 58 -84 30 L-88 -40Z', o.hat2, 8); pth(g, 'M112 -40 L120 46 Q96 58 84 30 L88 -40Z', o.hat2, 8); pth(g, 'M-98 -44 C-106 -138 -52 -158 0 -158 C52 -158 106 -138 98 -44Z', o.hat1, 9); pth(g, 'M-128 -34 Q0 -84 128 -34 Q112 -60 92 -64 Q0 -98 -92 -64 Q-112 -60 -128 -34Z', o.hat1, 9); TR(g, '#fff', 7); g.stroke(new Path2D('M-52 -138 Q-76 -116 -78 -86')); pth(g, 'M0 -128 L22 -112 L16 -84 L0 -74 L-16 -84 L-22 -112Z', '#f3b93c', 6); },
});
Object.assign(BODY, {
  suit: (g, o) => { pth(g, 'M-24 -448 L24 -448 L10 -352 L-10 -352Z', '#fbf6ea', 5); pth(g, 'M-9 -442 L9 -442 L13 -376 L0 -356 L-13 -376Z', o.tie, 5); for (const s of [-1, 1]) pth(g, `M${s * 22} -452 L${s * 52} -442 L${s * 42} -404 L${s * 6} -348Z`, o.lapel, 6); g.fillStyle = '#f2c14a'; g.beginPath(); g.arc(0, -326, 6, 0, 7); g.fill(); },
  apron: (g, o) => { pth(g, 'M-42 -420 Q0 -404 42 -420 L50 -300 Q0 -284 -50 -300Z', o.trim, 7); TR(g, o.trim, 9); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -418); g.lineTo(s * 48, -446); g.stroke(); } },
  vest: (g, o) => { for (const s of [-1, 1]) pth(g, `M${s * 18} -446 L${s * 56} -440 Q${s * 74} -366 ${s * 68} -304 L${s * 22} -298Z`, o.trim, 7); },
  firecoat: (g, o) => { g.strokeStyle = o.trim; g.lineWidth = 15; for (const y of [-392, -328]) { g.beginPath(); g.moveTo(-66, y - 6); g.quadraticCurveTo(0, y + 12, 66, y - 6); g.stroke(); } TR(g, INK, 5); g.beginPath(); g.moveTo(0, -440); g.lineTo(0, -300); g.stroke(); g.fillStyle = '#e8ecf2'; for (const y of [-420, -360]) { g.fillRect(-13, y, 26, 11); g.strokeRect(-13, y, 26, 11); } },
});
export { person };
export const CAST = {
  mayor: { outfit: 'tee', top: '#2f4f86', pants: '#2b3f66', cap: 'mayor', hair: '#c9c6cf', body: 'suit', tie: '#d8402f', lapel: '#3d629e' },
  young: { outfit: 'tee', top: '#8a9ab0', pants: '#4a4a5c', cap: 'mayor', hair: '#2a2430', body: 'vest', trim: '#5f6f88' },
  boss: { outfit: 'tee', top: '#2f4f86', pants: '#2b3f66', cap: 'hard', hair: '#c9c6cf', hat1: '#ffffff', hat2: '#e2e6ee', body: 'suit', tie: '#d8402f', lapel: '#3d629e' },
  workA: { outfit: 'tee', top: '#e8792c', pants: '#3f5f94', cap: 'hard', hat1: '#ffd23c', hat2: '#e8a820', body: 'vest', trim: '#ffd95a' },
  workB: { outfit: 'tee', top: '#4f9ab8', pants: '#54493e', moustache: '#2a1f1c', cap: 'hard', hat1: '#ffd23c', hat2: '#e8a820', body: 'vest', trim: '#e8792c' },
  digA: { outfit: 'tee', top: '#a89878', pants: '#5a5450', cap: 'mop', hair: '#33282a', body: 'none' },
  digB: { outfit: 'tee', top: '#7f8f86', pants: '#54504e', moustache: '#2a1f1c', cap: 'bucket', hat1: '#cdb07c', hat2: '#b6955e', body: 'none' },
  mockerOld: { outfit: 'tee', top: '#f2ead8', pants: '#3f6f8a', moustache: '#b9b4be', cap: 'band', hair: '#b9b4be', hat1: '#f7f3e8', hatTrim: '#d8402f', body: 'vest', trim: '#e0782c' },
  mocker: { outfit: 'tee', top: '#f2ead8', pants: '#3f6f8a', moustache: '#2a1f1c', cap: 'band', hair: '#2a2226', hat1: '#f7f3e8', hatTrim: '#d8402f', body: 'vest', trim: '#e0782c' },
  aunt: { outfit: 'tee', top: '#c8527a', pants: '#5a4a78', cap: 'scarfhead', hat1: '#f4e6c2', hatTrim: '#c8527a', body: 'apron', trim: '#fdf6e6' },
  grandpa: { outfit: 'tee', top: '#7a9a4e', pants: '#6a5a48', beard: '#eee8dc', cap: 'bucket', hat1: '#d9b878', hat2: '#c49e5c', body: 'none' },
  lad: { outfit: 'tee', top: '#e6b32e', pants: '#3f5f94', cap: 'ballcap', hat1: '#d8402f', hat2: '#b02f24', body: 'none' },
  farmer: { outfit: 'tee', top: '#3f9a8c', pants: '#54493e', cap: 'mop', hair: '#33282a', body: 'vest', trim: '#7d5a3c' },
  fireA: { outfit: 'tee', top: '#2f3c5e', pants: '#2a3450', cap: 'fire', hat1: '#e04a30', hat2: '#b83520', body: 'firecoat', trim: '#ffd23c' },
  fireB: { outfit: 'tee', top: '#2f3c5e', pants: '#2a3450', moustache: '#2a1f1c', cap: 'fire', hat1: '#f2b632', hat2: '#c98c1c', body: 'firecoat', trim: '#ffd23c' },
};
