// Hand-painted style textures, drawn in code. Seeded, so every render is identical.
import * as THREE from 'three';
export const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const tex = (c, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 16; return t; };
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
const blot = (g, w, h, r, n, col, lo, hi) => { for (let i = 0; i < n; i++) { g.fillStyle = col(r); g.beginPath(); g.ellipse(r() * w, r() * h, lo + r() * hi, (lo + r() * hi) * 0.6, r() * 3, 0, 7); g.fill(); } };

export function cobbles(seed = 1) {
  const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = '#5b5468'; g.fillRect(0, 0, 1024, 1024);
  const rows = 12, rh = 1024 / rows;
  for (let y = 0; y < rows; y++) { const n = 8, w = 1024 / n, off = (y % 2) * w / 2;
    for (let i = -1; i <= n; i++) { const x = i * w + off, l = 58 + ((i + n) % n * 37 + y * 53) % 17, h = ((i + n) % n * 3 + y) % 4 ? 32 : 260;
      const p = 6; g.fillStyle = hsl(h, 13, l); g.beginPath(); g.roundRect(x + p, y * rh + p, w - 2 * p, rh - 2 * p, 22); g.fill();
      g.strokeStyle = hsl(250, 18, 28, 0.75); g.lineWidth = 4; g.stroke();
      g.strokeStyle = hsl(45, 40, 92, 0.55); g.lineWidth = 5; g.beginPath(); g.moveTo(x + 26, y * rh + 17); g.lineTo(x + w - 40, y * rh + 16); g.stroke();
      g.strokeStyle = hsl(250, 20, 35, 0.4); g.beginPath(); g.moveTo(x + 30, y * rh + rh - 15); g.lineTo(x + w - 24, y * rh + rh - 16); g.stroke(); } }
  blot(g, 1024, 1024, r, 240, () => hsl(250, 18, 30, 0.18), 2, 5); return c;
}
export function slabs(seed = 2) {
  const [c, g] = cv(1024, 1024), r = rng(seed);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = hsl(36, 22, 72 + r() * 9); g.fillRect(x * 256, y * 256, 256, 256); g.strokeStyle = hsl(260, 14, 38, 0.8); g.lineWidth = 6; g.strokeRect(x * 256, y * 256, 256, 256); g.strokeStyle = 'rgba(255,255,240,.5)'; g.lineWidth = 5; g.strokeRect(x * 256 + 10, y * 256 + 10, 236, 236); }
  blot(g, 1024, 1024, r, 160, () => hsl(30, 20, 45, 0.18), 3, 12); return c;
}
export function stucco(col, seed = 3) { // plaster with a few exposed courses and brush strokes
  const [c, g] = cv(1024, 1024), r = rng(seed); g.fillStyle = col; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 260; i++) { g.strokeStyle = r() > .5 ? 'rgba(255,250,230,.10)' : 'rgba(70,40,90,.07)'; g.lineWidth = 8 + r() * 26; g.beginPath(); const x = r() * 1024, y = r() * 1024; g.moveTo(x, y); g.lineTo(x + r() * 180 - 90, y + 20 + r() * 40); g.stroke(); }
  g.strokeStyle = 'rgba(80,50,70,.28)'; g.lineWidth = 4;
  for (let y = 0; y <= 1024; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); for (let x = (y / 128 % 2) * 128; x < 1024; x += 256) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  return c;
}
export function slate(seed = 4) {
  const [c, g] = cv(512, 512), r = rng(seed); g.fillStyle = '#3f4a66'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) { g.fillStyle = hsl(215 + r() * 20, 22, 40 + r() * 15); g.beginPath(); g.roundRect(x * 64 + (y % 2) * 32 + 2, y * 64 - 8, 60, 68, [0, 0, 16, 16]); g.fill(); g.strokeStyle = 'rgba(25,20,45,.7)'; g.lineWidth = 3; g.stroke(); }
  return c;
}
export function wood(base = 28, l = 42, seed = 5) {
  const [c, g] = cv(512, 512), r = rng(seed);
  for (let x = 0; x < 4; x++) { g.fillStyle = hsl(base, 48, l + r() * 9); g.fillRect(x * 128, 0, 128, 512); for (let i = 0; i < 9; i++) { g.strokeStyle = hsl(base - 6, 50, l - 16, .45); g.lineWidth = 2 + r() * 3; const a = x * 128 + r() * 128; g.beginPath(); g.moveTo(a, 0); g.bezierCurveTo(a + 10, 170, a - 10, 340, a, 512); g.stroke(); } g.fillStyle = '#2b1a1c'; g.fillRect(x * 128 - 3, 0, 6, 512); }
  return c;
}
export function stripes(a, b, n = 8) { const [c, g] = cv(512, 64); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * 512 / n, 0, 512 / n + 1, 64); } return c; }
export function sign(w, h, draw, bg = '#f4dfa6', edge = '#7a2f25') {
  const [c, g] = cv(w, h), r = rng(w + h); g.fillStyle = bg; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.fillStyle = r() > .5 ? 'rgba(120,70,30,.08)' : 'rgba(255,255,255,.12)'; g.fillRect(r() * w, r() * h, 30 + r() * 160, 3 + r() * 8); }
  g.strokeStyle = edge; g.lineWidth = Math.min(w, h) * .035; g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth);
  g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); return c;
}
/** text that always fits its board */
export const fit = (g, s, x, y, maxW, size, col) => { g.fillStyle = col; g.font = `${size}px Lilita`; const k = Math.min(1, maxW / g.measureText(s).width); g.font = `${size * k}px Lilita`; g.fillText(s, x, y); };
export function radial(rgb, a) { const [c, g] = cv(256, 256); const q = g.createRadialGradient(128, 128, 8, 128, 128, 126); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(.5, `rgba(${rgb},${a * .6})`); q.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = q; g.fillRect(0, 0, 256, 256); return c; }
