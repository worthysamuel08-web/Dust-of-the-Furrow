// The Briefcase film's people: untouched kit characters with drawn-on hats, coats and hair (see ../storm/cast.js and ../stool/cast.js).
import { HAT, BODY, pth } from '../storm/cast.js';
import { Actor } from '../lib.js';
const INK = '#2e211d', TR = (g, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; }, dot = (g, x, y, r, f, w = 5) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); if (w) { TR(g, INK, w); g.stroke(); } };
Object.assign(HAT, {
  // yellow sou'wester with a long back brim
  sou: (g, o) => { pth(g, 'M-90 -50 C-98 -132 -50 -156 0 -156 C50 -156 98 -132 90 -50Z', o.hat1, 9); TR(g, o.hat2, 6); for (const s of [-1, 1]) g.stroke(new Path2D(`M${s * 8} -150 Q${s * 50} -126 ${s * 54} -72`)); pth(g, 'M-146 2 Q-126 -58 -92 -66 Q0 -96 92 -66 Q126 -58 146 2 Q92 -42 0 -44 Q-92 -42 -146 2Z', o.hat1, 9); },
  // soaked hair plastered over the forehead, with drips
  wethair: (g, o) => { pth(g, 'M-104 16 C-126 -84 -76 -140 0 -138 C76 -140 126 -84 104 16 C98 -18 92 -36 78 -50 L66 -14 L50 -54 L28 -20 L12 -60 L-10 -24 L-30 -58 L-52 -12 L-70 -50 C-88 -36 -98 -16 -104 16Z', o.hair, 9); for (const [x, y] of [[66, 2], [28, -4], [-52, 4]]) { g.fillStyle = '#9fe0f4'; TR(g, INK, 3.5); g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo(x + 9, y + 6, x, y + 8); g.quadraticCurveTo(x - 9, y + 6, x, y - 12); g.fill(); g.stroke(); } },
  // the spy's wide, low felt hat
  fedora: (g, o) => { pth(g, 'M-84 -52 C-92 -120 -74 -160 -34 -158 Q0 -136 34 -158 C74 -160 92 -120 84 -52Z', o.hat1, 9); pth(g, 'M-87 -82 Q0 -106 87 -82 L87 -52 Q0 -74 -87 -52Z', o.hatTrim, 7); pth(g, 'M-148 -26 Q-112 -76 -86 -66 Q0 -88 86 -66 Q112 -76 148 -26 Q74 -50 0 -50 Q-74 -50 -148 -26Z', o.hat1, 9); },
  // peaked officer's cap
  peak: (g, o) => { pth(g, 'M-104 -78 C-136 -116 -86 -158 0 -160 C86 -158 136 -116 104 -78 Q0 -104 -104 -78Z', o.hat1, 9); pth(g, 'M-98 -80 Q0 -108 98 -80 L98 -48 Q0 -76 -98 -48Z', o.hatTrim, 7); pth(g, 'M-90 -54 Q0 -82 90 -54 Q86 -22 54 -26 Q0 -48 -54 -26 Q-86 -22 -90 -54Z', o.hat2, 8); dot(g, 0, -116, 15, '#f2c14a', 5); },
});
Object.assign(BODY, {
  // double-breasted raincoat: big lapels, buttons, belt with a brass buckle
  trench: (g, o) => { pth(g, 'M-20 -450 L20 -450 L8 -372 L-8 -372Z', o.shirt || '#f2ead8', 5); if (o.tie) pth(g, 'M-7 -442 L7 -442 L9 -384 L0 -366 L-9 -384Z', o.tie, 4); for (const s of [-1, 1]) pth(g, `M${s * 18} -456 L${s * 58} -444 L${s * 60} -402 L${s * 34} -396 L${s * 6} -344Z`, o.lapel, 7); TR(g, INK, 6); g.beginPath(); g.moveTo(4, -344); g.lineTo(6, -262); g.stroke(); for (const y of [-370, -296]) for (const s of [-1, 1]) dot(g, s * 30, y, 6.5, o.button || '#4a2f20', 4); pth(g, 'M-78 -340 Q0 -322 78 -340 L79 -316 Q0 -298 -79 -316Z', o.belt, 6); pth(g, 'M-14 -336 h30 v26 h-30Z', '#f0b93a', 5); },
  // the same coat with its collar turned up round the jaw
  spy: (g, o) => { BODY.trench(g, o); for (const s of [-1, 1]) pth(g, `M${s * 8} -424 L${s * 34} -500 Q${s * 84} -492 ${s * 82} -446 L${s * 46} -416Z`, o.lapel, 8); },
  // oilskin: yellow jacket front with toggles
  oilskin: (g, o) => { pth(g, 'M-48 -452 Q0 -424 48 -452 L54 -424 Q0 -394 -54 -424Z', o.trim, 7); TR(g, INK, 6); g.beginPath(); g.moveTo(0, -406); g.lineTo(0, -262); g.stroke(); for (const y of [-384, -342, -300]) pth(g, `M-24 ${y} h48 v12 h-48Z`, '#7a4a2a', 4); },
});
export function person(scene, o, s = 1) {
  const a = new Actor(scene, o, s), set0 = a.set.bind(a), R = Math.PI / 180;
  a.set = (q, ...r) => { const k = a.key; set0(q, ...r); if (a.key === k) return; const g = a.g, sit = q.pose === 'sit'; g.save(); if (q.squash) g.scale(1 + q.squash, 1 - q.squash); const front = ['hold', 'cross', 'chin', 'mouth'].some((p) => q.L === p || q.R === p || q.L?.b === p || q.R?.b === p); if (!front || o.always) { g.save(); if (sit) g.translate(0, 255); BODY[o.body]?.(g, { ...o, sit }); g.restore(); } g.translate(0, sit ? -197 : -452); g.rotate((q.headTilt || 0) * R); g.translate(0, -90); HAT[o.cap]?.(g, { ...o, lk: q.look }); g.restore(); a.t.needsUpdate = true; };
  a.show = (v) => { a.m.visible = a.b.visible = v; }; return a;
}
export const CAST = {
  fishA: { outfit: 'tee', top: '#f2b92e', pants: '#d99a1c', beard: '#efe9dc', cap: 'sou', hat1: '#f7c63c', hat2: '#d99a1c', body: 'none' },
  fishB: { outfit: 'tee', top: '#f4f1e6', pants: '#2f4a72', moustache: '#4a2f24', cap: 'knit', hat1: '#d8452f', hat2: '#a82f20', body: 'stripes', trim: '#2f5f9a' },
  man: { outfit: 'tee', top: '#a8905a', pants: '#8f7a4c', cap: 'wethair', hair: '#4a3226', body: 'trench', lapel: '#bda56c', belt: '#6a4a2c', tie: '#5a6a3c', always: true },
  spy: { outfit: 'tee', top: '#3a4258', pants: '#2a3044', moustache: '#1f1a20', cap: 'fedora', hat1: '#3a4258', hatTrim: '#b8342a', body: 'spy', lapel: '#4a546e', belt: '#232838', shirt: '#f4efe4', tie: '#b8342a', button: '#d8dce8', always: true },
};
Object.assign(HAT, {
  // plain round steel helmet with a chin strap
  helm: (g, o) => { TR(g, '#5a3a24', 7); g.beginPath(); g.moveTo(-88, -30); g.quadraticCurveTo(-84, 70, 0, 98); g.quadraticCurveTo(84, 70, 88, -30); g.stroke(); pth(g, 'M-98 -48 C-106 -130 -52 -152 0 -152 C52 -152 106 -130 98 -48Z', o.hat1, 9); pth(g, 'M-122 -30 Q-104 -62 -96 -60 Q0 -84 96 -60 Q104 -62 122 -30 Q0 -54 -122 -30Z', o.hat2, 8); TR(g, 'rgba(255,255,255,.35)', 9); g.beginPath(); g.moveTo(-62, -96); g.quadraticCurveTo(-46, -128, -14, -132); g.stroke(); },
});
Object.assign(BODY, {
  // the leader's grand coat: gold buttons, braid, fringed shoulders and a sash
  grand: (g, o) => { pth(g, 'M-44 -452 Q0 -430 44 -452 L48 -424 Q0 -400 -48 -424Z', o.trim, 6); pth(g, 'M-66 -430 L-36 -446 L74 -300 L70 -262Z', '#e8d9a8', 6); for (const y of [-392, -352, -312]) { for (const s of [-1, 1]) dot(g, s * 30, y, 8, '#ffcf4a', 4); TR(g, '#ffcf4a', 5); g.beginPath(); g.moveTo(-22, y); g.lineTo(22, y); g.stroke(); } for (const s of [-1, 1]) { pth(g, `M${s * 36} -450 Q${s * 76} -464 ${s * 94} -428 L${s * 86} -410 Q${s * 62} -430 ${s * 36} -428Z`, '#ffcf4a', 6); TR(g, '#e0a020', 6); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(s * (64 + i * 8), -420 + i * 3); g.lineTo(s * (66 + i * 8), -398 + i * 3); g.stroke(); } } },
  // field uniform: straps, belt and pockets
  field: (g, o) => { for (const s of [-1, 1]) { TR(g, INK, 17); g.beginPath(); g.moveTo(s * 42, -448); g.lineTo(s * 34, -300); g.stroke(); TR(g, o.belt, 10); g.stroke(); pth(g, `M${s * 30 - 17} -388 h34 v36 h-34Z`, o.lapel, 5); } pth(g, 'M-78 -314 Q0 -298 78 -314 L79 -288 Q0 -272 -79 -288Z', o.belt, 6); pth(g, 'M-14 -310 h28 v24 h-28Z', '#e0b04a', 5); },
});
Object.assign(CAST, {
  leader: { outfit: 'tee', top: '#7a2440', pants: '#3a2436', moustache: '#efe9dc', cap: 'peak', hat1: '#7a2440', hat2: '#2a1a26', hatTrim: '#e0a020', body: 'grand', trim: '#ffcf4a', always: true },
  troopA: { outfit: 'tee', top: '#6f7f5a', pants: '#56644a', cap: 'helm', hat1: '#7d8c64', hat2: '#5c6a4a', body: 'field', belt: '#7a4a2a', lapel: '#8a9a70', always: true },
  troopB: { outfit: 'tee', top: '#6f7f5a', pants: '#56644a', moustache: '#4a2f24', cap: 'helm', hat1: '#6f8060', hat2: '#526044', body: 'field', belt: '#7a4a2a', lapel: '#8a9a70', always: true },
  troopC: { outfit: 'tee', top: '#7a8862', pants: '#56644a', moustache: '#a8562a', cap: 'helm', hat1: '#88966c', hat2: '#616e4c', body: 'field', belt: '#6a3f24', lapel: '#94a47a', always: true },
});
Object.assign(HAT, {
  // soft messy hair, dry
  mess: (g, o) => { pth(g, 'M-104 6 C-128 -84 -84 -146 -10 -142 C74 -146 124 -88 104 6 C100 -22 94 -36 82 -48 Q40 -40 14 -66 Q-30 -36 -80 -46 C-94 -34 -100 -18 -104 6Z', o.hair, 9); pth(g, 'M-26 -138 L-34 -166 L-6 -150 L14 -172 L26 -140', o.hair, 8); },
  // a neat bun and round glasses
  bun: (g, o) => { dot(g, 0, -158, 38, o.hair, 9); pth(g, 'M-106 20 C-128 -84 -80 -142 0 -142 C80 -142 128 -84 106 20 C98 -14 96 -40 78 -56 Q10 -52 -34 -92 Q-56 -56 -84 -44 C-96 -26 -102 -4 -106 20Z', o.hair, 9); TR(g, INK, 7); const lx = (o.lk || 0) * 8; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 37 + lx, -3, 31, 0, 7); g.fillStyle = 'rgba(190,230,255,.18)'; g.fill(); g.stroke(); } g.beginPath(); g.moveTo(-7 + lx, -6); g.lineTo(7 + lx, -6); g.stroke(); },
  // slicked side parting
  slick: (g, o) => { pth(g, 'M-102 -14 C-118 -96 -70 -140 4 -138 C78 -136 116 -90 102 -14 C96 -38 88 -52 74 -60 Q10 -60 -44 -98 Q-58 -66 -84 -54 C-94 -44 -98 -30 -102 -14Z', o.hair, 9); TR(g, 'rgba(255,255,255,.35)', 7); g.beginPath(); g.moveTo(-20, -112); g.quadraticCurveTo(30, -84, 76, -84); g.stroke(); },
  // a big blonde wig with a ribbon
  wig: (g, o) => { for (const s of [-1, 1]) for (const [x, y, r] of [[92, -42, 36], [108, 4, 36], [106, 52, 34], [92, 96, 28]]) dot(g, s * x, y, r, '#f7cf4a', 8); pth(g, 'M-106 -20 C-118 -116 -66 -158 0 -158 C66 -158 118 -116 106 -20 Q70 -44 46 -76 Q0 -40 -46 -76 Q-70 -44 -106 -20Z', '#f7cf4a', 9); pth(g, 'M0 -134 Q-60 -184 -66 -132 Q-60 -96 0 -126 Q60 -96 66 -132 Q60 -184 0 -134Z', '#e8447a', 8); dot(g, 0, -130, 14, '#ff7aa4', 6); },
  long: (g, o) => { pth(g, 'M-108 90 C-136 -60 -100 -148 0 -148 C100 -148 136 -60 108 90 Q84 70 88 10 Q84 -40 60 -66 Q0 -40 -60 -66 Q-84 -40 -88 10 Q-84 70 -108 90Z', o.hair, 9); },
});
Object.assign(BODY, {
  // pale striped nightshirt
  night: (g, o) => { g.save(); g.beginPath(); g.moveTo(-64, -446); g.quadraticCurveTo(0, -420, 64, -446); g.quadraticCurveTo(84, -340, 74, -262); g.quadraticCurveTo(0, -226, -74, -262); g.quadraticCurveTo(-84, -340, -64, -446); g.clip(); TR(g, o.trim, 7); for (let x = -60; x < 80; x += 30) { g.beginPath(); g.moveTo(x, -460); g.lineTo(x * 1.15, -220); g.stroke(); } g.restore(); pth(g, 'M-42 -452 L0 -404 L42 -452 L50 -424 L0 -376 L-50 -424Z', '#f4f8ff', 6); },
  // dark suit, white shirt, tie
  suit: (g, o) => { pth(g, 'M-26 -450 L26 -450 L10 -340 L-10 -340Z', '#f6f0e2', 5); pth(g, 'M-8 -440 L8 -440 L11 -376 L0 -352 L-11 -376Z', o.tie, 4); for (const s of [-1, 1]) pth(g, `M${s * 22} -454 L${s * 54} -442 L${s * 54} -408 L${s * 38} -402 L${s * 4} -328Z`, o.lapel, 7); TR(g, INK, 6); g.beginPath(); g.moveTo(0, -328); g.lineTo(0, -262); g.stroke(); for (const y of [-310, -282]) dot(g, 12, y, 5, o.button || '#d8b060', 3); },
});
Object.assign(CAST, {
  quiet: { outfit: 'tee', top: '#c4d4ea', pants: '#a9bcd8', cap: 'mess', hair: '#4a3226', body: 'night', trim: '#8fa8cc', always: true },
  major: { ...CAST.man, cap: 'mess' },
  agA: { outfit: 'tee', top: '#2f5a6a', pants: '#27414e', cap: 'bun', hair: '#a8482a', body: 'suit', lapel: '#3f7386', tie: '#e8a52e', always: true },
  agB: { outfit: 'tee', top: '#4a3f6a', pants: '#352e4e', moustache: '#2a1d18', cap: 'slick', hair: '#2a1d18', body: 'suit', lapel: '#5f5388', tie: '#d8483a', always: true },
  agW: { outfit: 'tee', top: '#4a3f6a', pants: '#352e4e', moustache: '#2a1d18', cap: 'wig', body: 'suit', lapel: '#5f5388', tie: '#d8483a', always: true },
  girl: { outfit: 'tee', top: '#e8708a', pants: '#a84a6a', cap: 'long', hair: '#8a4a24', body: 'none' },
});
Object.assign(CAST, {
  allyA: { outfit: 'tee', top: '#c9a868', pants: '#a58548', cap: 'helm', hat1: '#8fa0a8', hat2: '#66777f', body: 'field', belt: '#f0e4c4', lapel: '#dcc084', always: true },
  allyB: { outfit: 'tee', top: '#c0a060', pants: '#a58548', moustache: '#6a3f24', cap: 'helm', hat1: '#869aa4', hat2: '#5f7079', body: 'field', belt: '#f0e4c4', lapel: '#d6b87a', always: true },
  allyC: { outfit: 'tee', top: '#d2b274', pants: '#a58548', cap: 'helm', hat1: '#98a9b0', hat2: '#6d7e86', body: 'field', belt: '#f0e4c4', lapel: '#e2c88e', always: true },
});
