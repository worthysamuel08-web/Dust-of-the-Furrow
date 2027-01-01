// The caisson film's people: untouched kit characters with drawn-on 1870s hats and coats (see ../storm/cast.js).
import { HAT, BODY, pth, person } from '../storm/cast.js';
const INK = '#2e211d';
Object.assign(HAT, {
  bowler: (g, o) => { pth(g, 'M-80 -56 C-92 -150 -50 -166 0 -166 C50 -166 92 -150 80 -56Z', o.hat1, 9); pth(g, 'M-82 -84 Q0 -108 82 -84 L82 -56 Q0 -80 -82 -56Z', o.hatTrim, 6); pth(g, 'M-126 -66 Q-112 -38 0 -44 Q112 -38 126 -66 Q118 -82 96 -72 Q0 -96 -96 -72 Q-118 -82 -126 -66Z', o.hat1, 9); },
  stove: (g, o) => { pth(g, 'M-74 -58 L-82 -208 Q0 -226 82 -208 L74 -58Z', o.hat1, 9); pth(g, 'M-76 -94 Q0 -114 76 -94 L74 -58 Q0 -80 -74 -58Z', o.hatTrim, 6); pth(g, 'M-122 -62 Q-108 -36 0 -42 Q108 -36 122 -62 Q112 -76 92 -68 Q0 -90 -92 -68 Q-112 -76 -122 -62Z', o.hat1, 9); },
  workcap: (g, o) => { pth(g, 'M-104 -48 C-134 -84 -90 -132 -8 -130 C80 -132 134 -90 104 -50 Q0 -84 -104 -48Z', o.hat1, 9); pth(g, 'M-92 -52 Q0 -92 92 -52 Q86 -28 0 -42 Q-86 -28 -92 -52Z', o.hat2, 8); },
  bonnet: (g, o) => { pth(g, 'M-106 30 C-142 -40 -118 -150 0 -152 C118 -150 142 -40 106 30 Q100 -46 62 -66 Q0 -92 -62 -66 Q-100 -46 -106 30Z', o.hat1, 9); g.strokeStyle = o.hatTrim; g.lineWidth = 9; g.beginPath(); g.moveTo(-100, 12); g.quadraticCurveTo(-96, -50, -60, -74); g.quadraticCurveTo(0, -100, 60, -74); g.quadraticCurveTo(96, -50, 100, 12); g.stroke(); pth(g, 'M-44 92 L0 78 L44 92 L30 116 L0 96 L-30 116Z', o.hatTrim, 6); },
  feather: (g, o) => { pth(g, 'M40 -96 Q120 -210 70 -190 Q20 -170 20 -96Z', o.hatTrim, 6); HAT.straw(g, { ...o, hatTrim: o.hat2 }); },
});
Object.assign(BODY, {
  waistcoat: (g, o) => { pth(g, 'M-18 -446 L18 -446 L10 -392 L-10 -392Z', '#fbf6ea', 5); pth(g, 'M-26 -440 L0 -430 L26 -440 L22 -414 L0 -424 L-22 -414Z', o.trim, 5); g.fillStyle = '#f2c14a'; g.strokeStyle = INK; g.lineWidth = 3; for (const y of [-374, -346, -318]) { g.beginPath(); g.arc(0, y, 6.5, 0, 7); g.fill(); g.stroke(); } g.strokeStyle = '#f2c14a'; g.lineWidth = 5; g.beginPath(); g.moveTo(4, -346); g.quadraticCurveTo(30, -318, 48, -350); g.stroke(); },
  checks: (g, o) => { g.save(); g.beginPath(); g.moveTo(-66, -440); g.quadraticCurveTo(0, -410, 66, -440); g.quadraticCurveTo(80, -360, 72, -302); g.lineTo(-72, -302); g.quadraticCurveTo(-80, -360, -66, -440); g.clip(); g.strokeStyle = o.trim; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 24, -460); g.lineTo(i * 26, -290); g.stroke(); } for (let y = -430; y < -290; y += 26) { g.beginPath(); g.moveTo(-90, y); g.quadraticCurveTo(0, y + 16, 90, y); g.stroke(); } g.restore(); BODY.waistcoat(g, { ...o, trim: '#c8352c' }); },
  braces: (g, o) => { g.strokeStyle = o.trim; g.lineWidth = 11; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 40, -444); g.quadraticCurveTo(s * 44, -370, s * 34, -296); g.stroke(); } },
});
export { person };
export const CAST = {
  thomas: { outfit: 'tee', top: '#3f6f8f', pants: '#5a4636', moustache: '#8a4a22', cap: 'bowler', hat1: '#6b4a32', hatTrim: '#e0a63a', body: 'waistcoat', trim: '#d8452e' },
  rival: { outfit: 'tee', top: '#7d3f7a', pants: '#3a3444', moustache: '#1f1a20', cap: 'stove', hat1: '#33304a', hatTrim: '#d84a3a', body: 'checks', trim: '#a565a0' },
  workA: { outfit: 'tee', top: '#e9dcc0', pants: '#4b6a8c', cap: 'workcap', hat1: '#7a8c4e', hat2: '#56663a', body: 'braces', trim: '#8a4a2c' },
  workB: { outfit: 'tee', top: '#c9573c', pants: '#54493e', beard: '#5a3320', cap: 'workcap', hat1: '#8a7a68', hat2: '#63564a', body: 'none' },
  crowdA: { outfit: 'tee', top: '#c8452f', pants: '#4a4454', moustache: '#4a2a1a', cap: 'bowler', hat1: '#3b3a4e', hatTrim: '#9a95b0', body: 'waistcoat', trim: '#2f8a84' },
  crowdB: { outfit: 'tee', top: '#4f9a6a', pants: '#3f7a54', cap: 'bonnet', hat1: '#f4ead2', hatTrim: '#e2653f', body: 'scarf', trim: '#f4ead2' },
  crowdC: { outfit: 'tee', top: '#e2a63a', pants: '#5b4a3c', beard: '#e6e0d2', cap: 'stove', hat1: '#4a3f38', hatTrim: '#e2a63a', body: 'none' },
  crowdD: { outfit: 'tee', top: '#7d6ab8', pants: '#5f4f94', cap: 'feather', hat1: '#f2dfa8', hat2: '#7d6ab8', hatTrim: '#f07a8c', body: 'scarf', trim: '#fff' },
  crowdE: { outfit: 'tee', top: '#4f8ab8', pants: '#6a4a30', cap: 'workcap', hat1: '#b5793c', hat2: '#8a5828', body: 'braces', trim: '#3a3040' },
};
