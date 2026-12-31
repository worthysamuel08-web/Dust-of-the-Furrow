// The storm-oil film's people: untouched kit characters; hats, collars, buttons and stripes are drawn over the finished figure.
import { Actor } from '../lib.js';
const INK = '#2e211d', TR = Math.PI / 180;
const pth = (g, d, fill, w = 8) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } return p; };
const TRI = 'M-142 -74 Q-108 -26 0 -24 Q108 -26 142 -74 Q128 -112 84 -110 Q56 -146 0 -150 Q-56 -146 -84 -110 Q-128 -112 -142 -74Z';
const HAT = {
  tri: (g, o) => { pth(g, 'M-84 -52 C-86 -138 -40 -158 0 -158 C40 -158 86 -138 84 -52Z', o.hat2); pth(g, 'M-146 -92 Q-112 -34 0 -30 Q112 -34 146 -92 Q96 -78 66 -106 Q0 -68 -66 -106 Q-96 -78 -146 -92Z', o.hat1, 9); g.strokeStyle = o.hatTrim; g.lineWidth = 8; g.beginPath(); g.moveTo(-134, -80); g.quadraticCurveTo(-100, -44, 0, -41); g.quadraticCurveTo(100, -44, 134, -80); g.stroke(); if (o.skull) { g.save(); g.translate(0, -76); pth(g, 'M-21 -4 C-23 -30 23 -30 21 -4 L12 6 L12 16 L-12 16 L-12 6Z', '#f7f2e6', 5); g.fillStyle = INK; for (const x of [-8, 8]) { g.beginPath(); g.arc(x, -7, 5.4, 0, 7); g.fill(); } g.restore(); } else { g.beginPath(); g.arc(-52, -72, 13, 0, 7); g.fillStyle = '#d8453a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); } },
  bandana: (g, o) => { pth(g, 'M88 -48 Q138 -58 146 -22 Q122 -30 104 -20 Q132 0 124 26 Q100 4 86 -26Z', o.hat1, 7); pth(g, 'M-101 -30 C-104 -108 -56 -124 0 -124 C56 -124 104 -108 101 -30 Q0 -62 -101 -30Z', o.hat1, 9); g.fillStyle = '#fff'; for (const [x, y] of [[-62, -74], [-24, -98], [20, -80], [60, -86], [-34, -62], [76, -56]]) { g.beginPath(); g.arc(x, y, 6.5, 0, 7); g.fill(); } },
  knit: (g, o) => { pth(g, 'M-99 -36 C-102 -120 -50 -142 0 -142 C50 -142 102 -120 99 -36Z', o.hat1, 9); pth(g, 'M-104 -28 Q0 -60 104 -28 L101 -58 Q0 -90 -101 -58Z', o.hat2, 8); },
  bald: () => {},
  frank: (g, o) => { for (const s of [-1, 1]) pth(g, `M${s * 66} -72 C${s * 118} -84 ${s * 132} -30 ${s * 124} 10 C${s * 138} 44 ${s * 122} 84 ${s * 92} 82 C${s * 74} 78 ${s * 84} 44 ${s * 90} 20 C${s * 96} -14 ${s * 86} -46 ${s * 66} -72Z`, o.hair, 8); g.strokeStyle = '#c98f1e'; g.lineWidth = 6; const lx = (o.lk || 0) * 8; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 28 + lx, 0, 25, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(-4 + lx, -3); g.quadraticCurveTo(lx, -9, 4 + lx, -3); g.stroke(); },
};
const BODY = {
  coat: (g, o) => { pth(g, 'M-20 -446 L20 -446 L28 -280 L-28 -280Z', o.vest, 5); g.fillStyle = '#f2c14a'; for (const y of [-398, -364, -330]) { g.beginPath(); g.arc(0, y, 6, 0, 7); g.fill(); } g.strokeStyle = o.trim; g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 25, -440); g.lineTo(s * 33, -282); g.stroke(); } pth(g, 'M-58 -452 Q0 -420 58 -452 L62 -428 Q0 -386 -62 -428Z', '#fbf6ea', 6); pth(g, 'M-14 -424 Q0 -414 14 -424 L20 -378 Q0 -362 -20 -378Z', '#fbf6ea', 5); },
  stripes: (g, o) => { g.save(); g.beginPath(); g.moveTo(-66, -440); g.quadraticCurveTo(0, -410, 66, -440); g.quadraticCurveTo(80, -360, 72, -302); g.lineTo(-72, -302); g.quadraticCurveTo(-80, -360, -66, -440); g.clip(); g.strokeStyle = o.trim; g.lineWidth = 13; for (let y = -398; y < -290; y += 34) { g.beginPath(); g.moveTo(-90, y - 8); g.quadraticCurveTo(0, y + 14, 90, y - 8); g.stroke(); } g.restore(); },
  scarf: (g, o) => { pth(g, 'M-58 -450 Q0 -420 58 -450 L62 -424 Q0 -384 -62 -424Z', o.trim, 6); },
};
export function person(scene, o, s = 1) {
  const a = new Actor(scene, o, s), set0 = a.set.bind(a);
  a.set = (q, ...r) => { const k = a.key; set0(q, ...r); if (a.key === k) return; const g = a.g; g.save(); if (q.squash) g.scale(1 + q.squash, 1 - q.squash); if (!['hold', 'cross'].some((p) => q.L === p || q.R === p)) BODY[o.body]?.(g, o); g.translate(0, -452); g.rotate((q.headTilt || 0) * TR); g.translate(0, -90); if (o.patchEye) { const lx = (q.look || 0) * 8; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-96, -34); g.lineTo(98, 6); g.stroke(); pth(g, `M${14 + lx} -24 L${64 + lx} -10 Q${62 + lx} 26 ${38 + lx} 26 Q${12 + lx} 20 ${14 + lx} -24Z`, INK, 5); } HAT[o.cap]?.(g, { ...o, lk: q.look }); g.restore(); a.t.needsUpdate = true; };
  a.tint = (r, g, b) => a.m.material.color.setRGB(r, g, b); a.show = (v) => { a.m.visible = a.b.visible = v; }; return a;
}
export const CAST = {
  vance: { outfit: 'tee', top: '#2f63b8', pants: '#e8dcc0', moustache: '#8a4a24', cap: 'tri', hat1: '#24478a', hat2: '#1b3568', hatTrim: '#ffcf4a', body: 'coat', vest: '#f3e6c4', trim: '#ffcf4a' },
  crewA: { outfit: 'tee', top: '#f4f1e6', pants: '#6a4a30', beard: '#c2632c', cap: 'bandana', hat1: '#d8402f', body: 'stripes', trim: '#d8402f' },
  crewB: { outfit: 'tee', top: '#2f8a7a', pants: '#5a4632', cap: 'knit', hat1: '#f0a52e', hat2: '#c9781a', body: 'scarf', trim: '#f4efe0' },
  crewC: { outfit: 'tee', top: '#f4f1e6', pants: '#3d4a66', moustache: '#2a1f1a', cap: 'bandana', hat1: '#2f6fc4', body: 'stripes', trim: '#2f63b8' },
  pirA: { outfit: 'tee', top: '#8e2430', pants: '#2c2830', beard: '#6a3a22', cap: 'bandana', hat1: '#2a2530', body: 'scarf', trim: '#e0b040' },
  pirB: { outfit: 'tee', top: '#e9e2d0', pants: '#4a1f24', moustache: '#1d181c', cap: 'bandana', hat1: '#a82a2f', body: 'stripes', trim: '#2a2530' },
  pirC: { outfit: 'tee', top: '#4a4454', pants: '#2c2830', cap: 'knit', hat1: '#a82a2f', hat2: '#6a1a20', body: 'scarf', trim: '#e9e2d0' },
  franklin: { outfit: 'tee', top: '#8a5a34', pants: '#e2d3ae', cap: 'frank', hair: '#c4beb2', body: 'coat', vest: '#d9c48a', trim: '#e8b84a' },
  gentA: { outfit: 'tee', top: '#2f7a5c', pants: '#e2d3ae', cap: 'tri', hat1: '#4a3a30', hat2: '#33281f', hatTrim: '#e8b84a', body: 'coat', vest: '#f3e6c4', trim: '#e8b84a' },
  gentB: { outfit: 'tee', top: '#a8443a', pants: '#4a4454', moustache: '#6a4a2a', cap: 'tri', hat1: '#2f3a5a', hat2: '#202a44', hatTrim: '#f3e6c4', body: 'coat', vest: '#e9d9a8', trim: '#f3e6c4' },
  blackwood: { outfit: 'tee', top: '#26222c', pants: '#4a1f24', beard: '#1d181c', cap: 'tri', hat1: '#2a2530', hat2: '#1c1820', hatTrim: '#d8402f', skull: true, body: 'coat', vest: '#a82a2f', trim: '#e0b040', patchEye: true },
};
