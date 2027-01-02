// The Golden Stool film's people: untouched kit characters with drawn-on hats, hair, kente cloth and uniforms (see ../storm/cast.js).
import { HAT, BODY, pth } from '../storm/cast.js';
import { Actor } from '../lib.js';
const INK = '#2e211d', TR = (g, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; }, dot = (g, x, y, r, f, w = 5) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); if (w) { TR(g, INK, w); g.stroke(); } };
/** woven cloth: warp stripes crossed by blocks of pattern, clipped to path d */
const KENTE = { gold: ['#f0b02c', '#c8332a', '#1f7a4a', '#2a2430'], red: ['#c8332a', '#f4bf36', '#234a9a', '#fff0c8'], green: ['#23804e', '#f4bf36', '#c8332a', '#2a2430'], blue: ['#2a55a8', '#f4bf36', '#e2563a', '#fff0c8'], plum: ['#7a2f6a', '#f4bf36', '#2f9a7a', '#fff0c8'] };
export const kente = (g, d, k, w = 9, tilt = -.16) => { const [a, b, c, e] = KENTE[k], p = new Path2D(d); g.save(); g.clip(p); g.fillStyle = a; g.fillRect(-260, -520, 520, 540); g.rotate(tilt); for (let r = -12; r < 3; r++) for (let q = -5; q < 6; q++) { const x = q * 46, y = r * 44 - 8; if ((q + r) & 1) { g.fillStyle = b; g.fillRect(x, y, 46, 9); g.fillRect(x, y + 17, 46, 9); g.fillRect(x, y + 34, 46, 9); } else { g.fillStyle = c; g.fillRect(x + 5, y + 5, 36, 34); g.fillStyle = e; g.beginPath(); g.moveTo(x + 23, y + 8); g.lineTo(x + 37, y + 22); g.lineTo(x + 23, y + 36); g.lineTo(x + 9, y + 22); g.closePath(); g.fill(); } } g.fillStyle = INK; g.globalAlpha = .55; for (let q = -5; q < 6; q++) g.fillRect(q * 46 - 1.5, -560, 3, 620); g.restore(); TR(g, INK, w); g.stroke(p); };
Object.assign(HAT, {
  mop: (g, o) => { pth(g, 'M-106 10 C-130 -90 -74 -146 0 -144 C74 -146 130 -90 106 10 C96 -24 88 -40 74 -50 L54 -32 L34 -58 L8 -34 L-16 -60 L-40 -34 L-62 -56 C-84 -40 -98 -20 -106 10Z', o.hair, 9); },
  // white pith helmet with a brass spike, chain and badge
  pith: (g, o) => { g.translate(0, -26); pth(g, 'M-9 -168 L0 -216 L9 -168Z', '#f0b93a', 6); dot(g, 0, -164, 13, '#f0b93a', 6); pth(g, 'M-92 -52 C-98 -134 -50 -164 0 -164 C50 -164 98 -134 92 -52Z', o.hat1, 9); TR(g, o.hat2, 6); for (const s of [-1, 1]) g.stroke(new Path2D(`M${s * 16} -154 Q${s * 52} -128 ${s * 58} -72`)); pth(g, 'M-93 -74 Q0 -104 93 -74 L94 -48 Q0 -76 -94 -48Z', o.hatTrim, 7); pth(g, 'M-138 -18 Q-112 -66 -90 -60 Q0 -90 90 -60 Q112 -66 138 -18 Q72 -46 0 -46 Q-72 -46 -138 -18Z', o.hat1, 9); pth(g, 'M0 -134 L10 -116 L30 -114 L15 -100 L19 -80 L0 -90 L-19 -80 L-15 -100 L-30 -114 L-10 -116Z', '#f0b93a', 5); },
  // close-cropped hair with a band of gold ornaments
  crop: (g, o) => { pth(g, 'M-101 -22 C-112 -102 -62 -134 0 -134 C62 -134 112 -102 101 -22 C92 -48 82 -60 62 -66 Q0 -84 -62 -66 C-82 -60 -92 -48 -101 -22Z', o.hair, 9); if (!o.hat1) return; pth(g, 'M-104 -38 Q0 -92 104 -38 L101 -66 Q0 -120 -101 -66Z', o.hat1, 7); for (const x of [-72, -37, 0, 37, 72]) { const y = -86 + Math.abs(x) * .34; g.save(); g.translate(x, y); g.rotate(x * .004); pth(g, 'M0 -13 L12 0 L0 13 L-12 0Z', '#ffd75a', 4.5); g.restore(); } },
  // woven cap with gold side plates
  chief: (g, o) => { pth(g, 'M-98 -38 C-104 -126 -54 -148 0 -148 C54 -148 104 -126 98 -38 Q0 -74 -98 -38Z', o.hat1, 9); pth(g, 'M-102 -34 Q0 -76 102 -34 L100 -64 Q0 -106 -100 -64Z', '#f0b93a', 7); for (const [x, y, r] of [[0, -116, 15], [-46, -104, 11], [46, -104, 11]]) dot(g, x, y, r, '#ffd75a'); },
  // a king's cap: black velvet with tall gold plates
  royal: (g, o) => { pth(g, 'M-98 -38 C-110 -140 -54 -160 0 -160 C54 -160 110 -140 98 -38 Q0 -74 -98 -38Z', o.hat1, 9); for (const [x, y, k] of [[0, -120, 1.25], [-50, -106, 1], [50, -106, 1]]) { g.save(); g.translate(x, y); g.scale(k, k); pth(g, 'M0 -34 L13 -8 L30 -6 L17 8 L20 26 L0 17 L-20 26 L-17 8 L-30 -6 L-13 -8Z', '#ffd75a', 5); g.restore(); } pth(g, 'M-104 -34 Q0 -78 104 -34 L101 -66 Q0 -110 -101 -66Z', '#f0b93a', 7); for (const x of [-66, -22, 22, 66]) dot(g, x, -84 + Math.abs(x) * .3, 7, '#c8332a', 4); },
  // the pith helmet over three months of beard
  siege: (g, o) => { pth(g, 'M-106 2 C-120 60 -104 92 -112 112 L-86 108 L-84 142 L-54 126 L-40 166 L-16 138 L2 178 L20 138 L44 166 L56 126 L86 142 L88 108 L113 112 C104 92 120 60 106 2 C94 34 78 40 58 42 C36 84 -36 84 -58 42 C-78 40 -94 34 -106 2Z', '#d07a30', 8); TR(g, '#8e4a1c', 5); for (const x of [-70, -36, 0, 36, 70]) { g.beginPath(); g.moveTo(x, 88 - Math.abs(x) * .25); g.lineTo(x * 1.04, 124 - Math.abs(x) * .3); g.stroke(); } HAT.pith(g, o); },
  // short hair, a tall gold war band and big earrings
  warq: (g, o) => { HAT.crop(g, o); for (const [x, y, k] of [[0, -128, 1.25], [-44, -116, .95], [44, -116, .95]]) { g.save(); g.translate(x, y); g.scale(k, k); pth(g, 'M0 -44 Q20 -14 12 22 L-12 22 Q-20 -14 0 -44Z', '#ffd75a', 5.5); g.restore(); } for (const k of [-1, 1]) { dot(g, k * 105, 10, 12, '#ffd75a', 5); pth(g, `M${k * 105} 22 L${k * 117} 50 L${k * 105} 64 L${k * 93} 50Z`, '#f0b93a', 5); } },
  // high gold wrap with big earrings
  regal: (g, o) => { HAT.wrap(g, o); for (const k of [-1, 1]) { dot(g, k * 104, 12, 12, '#ffd75a', 5); pth(g, `M${k * 104} 24 L${k * 116} 52 L${k * 104} 66 L${k * 92} 52Z`, '#f0b93a', 5); } },
  wrap: (g, o) => { pth(g, 'M-104 -8 C-128 -76 -96 -150 -18 -152 C50 -182 128 -140 108 -74 C114 -46 110 -24 102 -8 Q92 -50 52 -66 Q0 -84 -52 -66 Q-92 -50 -104 -8Z', o.hat1, 9); TR(g, o.hatTrim, 10); g.stroke(new Path2D('M-88 -62 Q-20 -128 92 -108')); g.stroke(new Path2D('M-62 -112 Q10 -150 84 -142')); },
});
Object.assign(BODY, {
  gov: (g, o) => { BODY.epaul(g, { ...o, vest: '#f7f2e6', trim: '#ffcf4a' }); pth(g, 'M-58 -434 L-36 -446 L70 -318 L58 -296Z', '#d83a30', 6); for (const [x, y, c] of [[36, -398, '#ffcf4a'], [56, -390, '#e8ecf2']]) { pth(g, `M${x - 7} ${y - 16} h14 v16 h-14Z`, '#d83a30', 4); dot(g, x, y + 8, 9, c, 4); } },
  robe: (g, o) => { const sit = o.sit; if (sit) kente(g, 'M-34 -452 Q12 -428 62 -446 Q94 -390 100 -330 Q172 -310 174 -262 Q172 -242 126 -242 L-126 -242 Q-172 -242 -174 -262 Q-172 -310 -100 -330 Q-94 -370 -66 -400Z', o.cloth); else kente(g, 'M-34 -452 Q12 -428 62 -446 Q92 -340 92 -60 Q0 -36 -92 -60 Q-94 -300 -70 -392Z', o.cloth); TR(g, '#f0b93a', 9); g.stroke(new Path2D('M-46 -446 Q0 -404 50 -444')); dot(g, 0, -418, 11, '#ffd75a', 4); },
  // the warrior queen's battle dress: smock hung with amulets, a kente sash, a heavy gold collar
  warq: (g, o) => { BODY.smock(g, o); kente(g, 'M-62 -440 L-22 -450 L92 -290 L82 -252 L56 -258Z', 'red', 8); for (const [r, c] of [[0, '#f0b93a'], [15, '#ffd75a']]) { TR(g, INK, 17); g.beginPath(); g.moveTo(-50 + r, -446 + r * .2); g.quadraticCurveTo(0, -404 - r, 50 - r, -446 + r * .2); g.stroke(); TR(g, c, 10); g.stroke(); } dot(g, 0, -414, 14, '#e2563a', 5); },
  // redcoat: white crossbelts and brass buttons
  sol: (g, o) => { for (const k of [-1, 1]) pth(g, `M${k * 50} -446 L${k * 34} -450 L${-k * 62} -306 L${-k * 46} -300Z`, '#fbf6ea', 5); pth(g, 'M-68 -318 Q0 -304 68 -318 L68 -296 Q0 -282 -68 -296Z', '#fbf6ea', 6); dot(g, 0, -300, 11, '#f0b93a', 4); },
  smock: (g, o) => { pth(g, 'M-58 -450 Q0 -424 58 -450 Q86 -360 94 -262 Q0 -236 -94 -262 Q-86 -360 -58 -450Z', o.trim, 8); for (const [x, y, c] of [[-34, -394, '#e2563a'], [4, -382, '#f0b93a'], [40, -396, '#e2563a'], [-46, -338, '#f0b93a'], [-8, -326, '#fbf0d4'], [34, -336, '#f0b93a'], [-28, -288, '#e2563a'], [20, -284, '#fbf0d4']]) pth(g, `M${x - 10} ${y - 9} h20 v20 h-20Z`, c, 4.5); },
});
export function person(scene, o, s = 1) {
  const a = new Actor(scene, o, s), set0 = a.set.bind(a), R = Math.PI / 180;
  a.set = (q, ...r) => { const k = a.key; set0(q, ...r); if (a.key === k) return; const g = a.g, sit = q.pose === 'sit'; g.save(); if (q.squash) g.scale(1 + q.squash, 1 - q.squash); const front = ['hold', 'cross', 'chin', 'mouth'].some((p) => q.L === p || q.R === p || q.L?.b === p || q.R?.b === p); if (!front || o.body === 'robe' || o.body === 'gov') { g.save(); if (sit) g.translate(0, 255); BODY[o.body]?.(g, { ...o, sit }); g.restore(); } g.translate(0, sit ? -197 : -452); g.rotate((q.headTilt || 0) * R); g.translate(0, -90); HAT[o.cap]?.(g, { ...o, lk: q.look }); g.restore(); a.t.needsUpdate = true; };
  a.show = (v) => { a.m.visible = a.b.visible = v; }; return a;
}
const el = (cloth, top, x) => ({ outfit: 'tee', top, pants: top, cap: 'crop', hair: '#d9d6dc', hat1: '#8a2a22', body: 'robe', cloth, ...x });
export const CAST = {
  gov: { outfit: 'tee', top: '#24408e', pants: '#f2ecdc', moustache: '#c7772e', cap: 'pith', hat1: '#fffaf0', hat2: '#e3d9c2', hatTrim: '#d8402f', body: 'gov' },
  king: el('gold', '#e0a030', { cap: 'royal', hat1: '#2a2030', goatee: '#3a3038', hair: undefined }), queen: el('red', '#b83028', { cap: 'regal', hat1: '#2f8a6a', hatTrim: '#ffd75a', hair: undefined }),
  attA: el('blue', '#2a55a8', { hair: '#241c20', hat1: '#f0b93a' }), attB: el('green', '#1f7a4a', { hair: '#241c20', hat1: '#f0b93a', moustache: '#241c20' }), attC: el('plum', '#7a2f6a', { hair: '#241c20', hat1: '#f0b93a' }),
  warq: { outfit: 'tee', top: '#8a4a28', pants: '#6a3a22', cap: 'warq', hair: '#241c20', hat1: '#f0b93a', body: 'warq', trim: '#c9822e' },
  govB: { outfit: 'tee', top: '#24408e', pants: '#f2ecdc', moustache: '#c7772e', cap: 'siege', hat1: '#fffaf0', hat2: '#e3d9c2', hatTrim: '#d8402f', body: 'gov' },
  // the one who shrugs at the end
  nar: { outfit: 'tee', top: '#1f9aa8', pants: '#3a4668', cap: 'mop', hair: '#4a2f24', body: 'none' },
  soldier: { outfit: 'tee', top: '#c8332a', pants: '#2c3350', moustache: '#4a2f24', cap: 'pith', hat1: '#fffaf0', hat2: '#e3d9c2', hatTrim: '#2c3350', body: 'sol' },
  elderA: el('gold', '#e0a030', { moustache: '#d9d6dc' }), elderB: el('red', '#b83028', { cap: 'chief', hat1: '#7a2f6a', hair: undefined }), elderC: el('green', '#1f7a4a', { hair: '#efedf0', goatee: '#efedf0' }), elderD: el('blue', '#2a55a8', { cap: 'wrap', hat1: '#f0b93a', hatTrim: '#c8332a', hair: undefined }), elderE: el('plum', '#7a2f6a', { hair: '#3a3038', moustache: '#3a3038' }),
  warA: { outfit: 'tee', top: '#8a4a28', pants: '#6a3a22', cap: 'crop', hair: '#241c20', hat1: '#c8332a', body: 'smock', trim: '#a8602e' }, warB: { outfit: 'tee', top: '#6a5a2e', pants: '#4a3a22', cap: 'crop', hair: '#241c20', hat1: '#1f7a4a', moustache: '#241c20', body: 'smock', trim: '#8a7a3a' }, warC: { outfit: 'tee', top: '#8a3028', pants: '#4a2a22', cap: 'chief', hat1: '#5a3a26', body: 'smock', trim: '#b0452e' },
};
