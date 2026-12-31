// The cog-railway film's people: untouched kit characters with drawn-on hats and coats (see ../storm/cast.js).
import { HAT, BODY, pth, person } from '../storm/cast.js';
const INK = '#2e211d';
Object.assign(HAT, {
  // a thief's flat cap and a black eye mask that follows the look
  thief: (g, o) => { const lx = (o.lk || 0) * 8; g.fillStyle = '#23202e'; g.beginPath(); g.moveTo(-96, -20); g.quadraticCurveTo(-60, -44, lx, -26); g.quadraticCurveTo(60, -44, 96, -20); g.lineTo(96, 6); g.quadraticCurveTo(64, 34, 30 + lx, 24); g.quadraticCurveTo(lx, 8, -30 + lx, 24); g.quadraticCurveTo(-64, 34, -96, 6); g.closePath(); for (const s of [-1, 1]) { g.moveTo(s * 28 + lx + 21, -3); g.ellipse(s * 28 + lx, -3, 21, 23, 0, 0, 7); } g.fill('evenodd'); HAT.newsboy(g, o); },
  // the same thief after the crash: soot and sand smudges on the face
  sooty: (g, o) => { g.save(); g.beginPath(); g.arc(0, 0, 92, 0, 7); g.clip(); g.fillStyle = 'rgba(46,40,54,.62)'; for (const [x, y, a, b, r] of [[-58, 46, 34, 20, .5], [44, 58, 40, 18, -.4], [66, 22, 22, 15, .3], [-14, 74, 26, 11, 0], [-72, 8, 17, 12, .8], [12, -62, 34, 12, .2]]) { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); } g.fillStyle = 'rgba(222,172,96,.8)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(80 * Math.sin(i * 2.4), 70 * Math.cos(i * 3.7), 4 + i % 3 * 1.6, 0, 7); g.fill(); } g.restore(); HAT.thief(g, o); },
  newsboy: (g, o) => { pth(g, 'M-106 -46 C-140 -84 -92 -136 -8 -134 C84 -138 140 -92 106 -48 Q0 -84 -106 -46Z', o.hat1, 9); g.strokeStyle = o.hatTrim; g.lineWidth = 6; for (const x of [-50, 0, 50]) { g.beginPath(); g.moveTo(0, -130); g.quadraticCurveTo(x * 1.2, -104, x * 1.35, -66); g.stroke(); } pth(g, 'M-92 -50 Q0 -92 92 -50 Q86 -26 0 -40 Q-86 -26 -92 -50Z', o.hat2, 8); g.beginPath(); g.arc(0, -132, 9, 0, 7); g.fillStyle = o.hat2; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); },
  kepi: (g, o) => { pth(g, 'M-88 -50 L-78 -128 Q0 -152 78 -128 L88 -50 Q0 -80 -88 -50Z', o.hat1, 9); pth(g, 'M-90 -66 Q0 -96 90 -66 L90 -46 Q0 -76 -90 -46Z', o.hatTrim, 6); pth(g, 'M-86 -46 Q0 -76 86 -46 Q60 -22 0 -30 Q-60 -22 -86 -46Z', '#1b1a26', 8); g.beginPath(); g.arc(0, -106, 14, 0, 7); g.fillStyle = o.hatTrim; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); },
});
BODY.belt = (g, o) => { pth(g, 'M-58 -452 Q0 -424 58 -452 L60 -434 Q0 -404 -60 -434Z', o.trim, 5); g.fillStyle = o.trim; for (const y of [-404, -376, -348]) { g.beginPath(); g.arc(0, y, 7, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } };
export { person };
export const CAST = {
  victor: { outfit: 'tee', top: '#7c2338', pants: '#2c2b3c', moustache: '#1f1a20', cap: 'thief', hat1: '#4a4a5e', hat2: '#33334a', hatTrim: '#6a6a82', body: 'scarf', trim: '#e2b13a' },
  sooty: { outfit: 'tee', top: '#5a1f30', pants: '#23222f', moustache: '#1f1a20', cap: 'sooty', hat1: '#3b3b4b', hat2: '#292938', hatTrim: '#55556a', body: 'scarf', trim: '#b98f34' },
  driver: { outfit: 'overalls', top: '#e9e2cf', pants: '#2f5a92', beard: '#d9d4c8', cap: 'skipper', hat1: '#2f5a92', hat2: '#1f3d68', hatTrim: '#e8e2d0', body: 'none' },
  copA: { outfit: 'tee', top: '#2b4a8e', pants: '#1f2c52', moustache: '#6a3d22', cap: 'kepi', hat1: '#2b4a8e', hatTrim: '#f0b93a', body: 'belt', trim: '#f0b93a' },
  copB: { outfit: 'tee', top: '#2b4a8e', pants: '#1f2c52', cap: 'kepi', hat1: '#2b4a8e', hatTrim: '#f0b93a', body: 'belt', trim: '#f0b93a' },
  copC: { outfit: 'tee', top: '#2b4a8e', pants: '#1f2c52', beard: '#3a2a22', cap: 'kepi', hat1: '#2b4a8e', hatTrim: '#f0b93a', body: 'belt', trim: '#f0b93a' },
};
