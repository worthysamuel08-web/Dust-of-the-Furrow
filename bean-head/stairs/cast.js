// The castle film's cast: untouched kit characters with medieval headgear drawn on top of the finished drawing (the kit file itself is never changed).
import { Actor } from '../lib.js';
const INK = '#2e211d', TR = Math.PI / 180, HY = -542;
const path = (g, d, fill, w = 9) => { const p = new Path2D(d); if (fill) { g.fillStyle = fill; g.fill(p); } if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } return p; };
// all shapes are drawn with the head's centre at 0,0 (the head is about 204 wide and 190 high)
export const GEAR = {
  crown: (g) => { const p = path(g, 'M-84 -46 L-98 -132 L-56 -92 L-30 -152 L0 -98 L30 -152 L56 -92 L98 -132 L84 -46 Q0 -20 -84 -46Z', '#e9b430'); g.save(); g.clip(p); g.fillStyle = 'rgba(255,240,170,.55)'; g.fillRect(-100, -160, 62, 140); g.fillStyle = '#b97f1c'; g.fill(new Path2D('M-90 -62 Q0 -36 90 -62 L90 -20 L-90 -20Z')); g.restore(); path(g, 'M-84 -46 L-98 -132 L-56 -92 L-30 -152 L0 -98 L30 -152 L56 -92 L98 -132 L84 -46 Q0 -20 -84 -46Z', null); for (const [x, y, c] of [[-98, -136, '#d8303a'], [-30, -156, '#3d7be0'], [30, -156, '#3d7be0'], [98, -136, '#d8303a'], [0, -52, '#d8303a'], [-48, -58, '#4fbf6a'], [48, -58, '#4fbf6a']]) { g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.stroke(); } },
  coronet: (g) => { path(g, 'M-90 -44 L-94 -92 L-62 -74 L-32 -104 L0 -78 L32 -104 L62 -74 L94 -92 L90 -44 Q0 -14 -90 -44Z', '#c9ccd4', 8); for (const x of [-46, 0, 46]) { g.beginPath(); g.arc(x, -48 + 8 * (1 - (x / 60) ** 2), 8, 0, 7); g.fillStyle = '#d8303a'; g.fill(); g.lineWidth = 4; g.stroke(); } },
  // floppy velvet cap with a long feather
  velvet: (g, c = '#3f6fae') => { path(g, 'M66 -92 C120 -170 196 -176 214 -120 C168 -134 126 -112 84 -72Z', '#f4efe0', 7); g.lineWidth = 4; g.beginPath(); g.moveTo(76, -82); g.quadraticCurveTo(140, -142, 200, -128); g.stroke(); path(g, 'M-98 -34 C-150 -60 -128 -140 -40 -146 C40 -156 120 -122 100 -36 Q0 -66 -98 -34Z', c); path(g, 'M-100 -28 Q0 -72 100 -28 L96 -52 Q0 -96 -98 -54Z', '#e9d9b0', 7); },
  // lady's veil held by a gold band
  veil: (g, c = '#f1ead9') => { path(g, 'M-100 -16 C-112 -118 -58 -132 0 -132 C58 -132 112 -118 100 -16 C132 40 128 104 116 142 L86 128 C96 80 92 20 84 -30 Q0 -84 -84 -30 C-92 20 -96 80 -86 128 L-116 142 C-128 104 -132 40 -100 -16Z', c); path(g, 'M-97 -44 Q0 -100 97 -44 L94 -64 Q0 -120 -94 -64Z', '#e9b430', 6); },
  // builder's linen coif, tied under the chin
  coif: (g) => { path(g, 'M-103 14 C-112 -84 -70 -112 0 -112 C70 -112 112 -84 103 14 L84 6 C80 -44 40 -62 0 -62 C-40 -62 -80 -44 -84 6Z', '#e6d9bc'); g.lineWidth = 4; for (const x of [-30, 0, 30]) { g.beginPath(); g.moveTo(x, -108 + Math.abs(x) * .1); g.quadraticCurveTo(x * 1.1, -84, x, -64); g.stroke(); } },
  // attackers: pointed iron helm with a nose guard
  nasal: (g) => { const p = path(g, 'M-100 -20 C-104 -104 -52 -138 0 -176 C52 -138 104 -104 100 -20 Q0 -56 -100 -20Z', '#8b929e'); g.save(); g.clip(p); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill(new Path2D('M-84 0 C-88 -80 -44 -120 -10 -150 L-34 0Z')); g.restore(); path(g, 'M-101 -14 Q0 -52 101 -14 L99 -36 Q0 -74 -99 -36Z', '#5f6672', 6); path(g, 'M-11 -52 L11 -52 L9 26 Q0 36 -9 26Z', '#8b929e', 6); for (const x of [-72, -40, 40, 72]) { g.beginPath(); g.arc(x, -40 + x * x * .003, 5, 0, 7); g.fillStyle = '#c9ccd4'; g.fill(); g.lineWidth = 3; g.stroke(); } },
  // defenders: wide-brimmed kettle hat
  kettle: (g) => { path(g, 'M-78 -50 C-84 -132 -40 -146 0 -146 C40 -146 84 -132 78 -50Z', '#a9b0bb'); path(g, 'M-10 -146 L10 -146 L12 -52 L-12 -52Z', '#c9ccd4', 5); path(g, 'M-136 -26 Q-90 -72 0 -72 Q90 -72 136 -26 Q0 -58 -136 -26Z', '#8b929e', 8); },
};
const CREST = { tower: (g, c) => path(g, 'M-24 34 L-24 -14 L-32 -14 L-32 -36 L-16 -36 L-16 -26 L-7 -26 L-7 -36 L7 -36 L7 -26 L16 -26 L16 -36 L32 -36 L32 -14 L24 -14 L24 34Z', c, 5), bolt: (g, c) => path(g, 'M8 -38 L-26 8 L-4 8 L-10 38 L28 -10 L6 -10Z', c, 5), lion: (g, c) => path(g, 'M0 -36 L10 -12 L34 -12 L15 4 L22 30 L0 14 L-22 30 L-15 4 L-34 -12 L-10 -12Z', c, 5) };
/** an Actor whose outfit may carry gear / gearCol (headgear), crest / crestCol (badge on the chest), belt and collar */
export function dressed(scene, o, s = 1) {
  const a = new Actor(scene, o, s), set0 = a.set.bind(a);
  a.set = (opts, ...r) => { const k0 = a.key; set0(opts, ...r); if (a.key === k0) return; const g = a.g, q = opts.squash || 0; g.save(); if (q) g.scale(1 + q, 1 - q);
    if (o.collar) path(g, 'M-66 -452 Q0 -404 66 -452 L72 -420 Q0 -362 -72 -420Z', o.collar, 6); if (o.collar === '#fbf6ea') { g.fillStyle = INK; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 25, -412 + (4 - i * i) * 4.4, 3, 7, 0, 0, 7); g.fill(); } }
    if (o.belt) { path(g, 'M-73 -312 Q0 -296 73 -312 L74 -294 Q0 -278 -74 -294Z', o.belt, 5); path(g, 'M-12 -308 L12 -308 L12 -282 L-12 -282Z', '#e9b430', 4); }
    if (o.crest) { g.save(); g.translate(0, -388); CREST[o.crest](g, o.crestCol || '#f4efe0'); g.restore(); }
    if (o.gear) { g.save(); g.translate(0, HY + 90); g.rotate((opts.headTilt || 0) * TR); g.translate(0, -90); GEAR[o.gear](g, o.gearCol); g.restore(); } g.restore(); a.t.needsUpdate = true; };
  a.tint = (r, g, b) => a.m.material.color.setRGB(r, g, b); return a;
}
export const CAST = {
  builder: { outfit: 'tee', top: '#7a6a3c', pants: '#4a3a2a', beard: '#b5542a', gear: 'coif', belt: '#5a3524' },
  lord: { outfit: 'tee', top: '#6b2a78', pants: '#3d1a48', goatee: true, moustache: '#1d1715', gear: 'crown', collar: '#fbf6ea', belt: '#e8d9a8' },
  noble1: { outfit: 'tee', top: '#2f6a5a', pants: '#23483f', moustache: '#8a5a2c', gear: 'velvet', gearCol: '#8e2f3c', collar: '#e8d9a8', belt: '#5a3524' }, noble2: { outfit: 'tee', top: '#a8364a', pants: '#7a2436', gear: 'veil', belt: '#e8d9a8' }, noble3: { outfit: 'tee', top: '#34508e', pants: '#263a68', beard: '#d9d3c4', gear: 'coronet', collar: '#fbf6ea', belt: '#5a3524' }, noble4: { outfit: 'tee', top: '#c98a2a', pants: '#8a5a1a', moustache: '#2a1f1a', goatee: true, gear: 'velvet', gearCol: '#2f4f8a', belt: '#5a3524' },
  foe: { outfit: 'tee', top: '#9e2430', pants: '#5a1a22', gear: 'nasal', crest: 'bolt', crestCol: '#1d1a20', belt: '#2a1f1a' }, foe2: { outfit: 'tee', top: '#9e2430', pants: '#5a1a22', beard: '#5a3a22', gear: 'nasal', crest: 'bolt', crestCol: '#1d1a20', belt: '#2a1f1a' }, foe3: { outfit: 'tee', top: '#9e2430', pants: '#5a1a22', moustache: '#1d1715', gear: 'nasal', crest: 'bolt', crestCol: '#1d1a20', belt: '#2a1f1a' },
  guard: { outfit: 'tee', top: '#2c5a9a', pants: '#1f3d68', moustache: '#b5542a', gear: 'kettle', crest: 'tower', belt: '#5a3524' }, guard2: { outfit: 'tee', top: '#2c5a9a', pants: '#1f3d68', beard: '#b5542a', gear: 'kettle', crest: 'tower', belt: '#5a3524' }, palace: { outfit: 'tee', top: '#6b2a78', pants: '#3d1a48', moustache: '#1d1715', gear: 'kettle', crest: 'lion', crestCol: '#e9b430', belt: '#e8d9a8' }, palace2: { outfit: 'tee', top: '#6b2a78', pants: '#3d1a48', gear: 'kettle', crest: 'lion', crestCol: '#e9b430', belt: '#e8d9a8' },
};
