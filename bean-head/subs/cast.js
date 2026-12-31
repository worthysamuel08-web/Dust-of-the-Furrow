// The one person Level 1 needs: the narrator says the boat was "paddled by hand", so we see who turns the crank.
import { Actor } from '../lib.js';
const INK = '#2e211d', pth = (g, d, f, w = 7) => { const p = new Path2D(d); if (f) { g.fillStyle = f; g.fill(p); } if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } };
// three-cornered hat, drawn over the finished head like the castle film's helmets
const tricorn = (g) => { pth(g, 'M-84 -52 C-86 -128 -40 -144 0 -144 C40 -144 86 -128 84 -52Z', '#2b3350'); pth(g, 'M-138 -78 Q-112 -34 0 -30 Q112 -34 138 -78 Q92 -66 62 -92 Q0 -58 -62 -92 Q-92 -66 -138 -78Z', '#36406a', 8); g.strokeStyle = '#f0c24a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-122, -68); g.quadraticCurveTo(-96, -44, 0, -41); g.quadraticCurveTo(96, -44, 122, -68); g.stroke(); };
export const SERGEANT = { outfit: 'tee', top: '#d8463a', pants: '#8a6a45', hair: '#7a4a2a', moustache: '#7a4a2a' };
/** seated pilot: hat, collar and belt are added on top of the finished kit drawing, which stays untouched (seated bodies sit 255 units lower) */
export const pilot = (scene, s) => { const a = new Actor(scene, SERGEANT, s), set0 = a.set.bind(a); a.b.visible = false; a.set = (o, ...r) => { const k = a.key; set0(o, ...r); if (a.key === k) return; const g = a.g; g.save(); g.translate(0, 255); pth(g, 'M-60 -452 Q0 -412 60 -452 L64 -424 Q0 -376 -64 -424Z', '#fbf6ea', 6); pth(g, 'M-73 -318 Q0 -302 73 -318 L74 -298 Q0 -282 -74 -298Z', '#5a3524', 5); pth(g, 'M-13 -314 L13 -314 L13 -286 L-13 -286Z', '#f0c24a', 4); g.translate(0, -542); tricorn(g); g.restore(); a.t.needsUpdate = true; }; return a; };
// Scene 2's crew: the narrator says "cramped the crew", so two sailors are wedged between the tanks. Cap, collar and scarf are drawn over the finished kit figure.
const cap = (g, c) => { pth(g, 'M-92 -58 C-98 -104 -60 -122 0 -122 C60 -122 98 -104 92 -58Z', '#ffffff'); pth(g, 'M-96 -74 Q0 -50 96 -74 L93 -44 Q0 -20 -93 -44Z', c, 7); };
const sailor = (o, c) => (scene, s) => { const a = new Actor(scene, o, s), set0 = a.set.bind(a); a.b.visible = false; a.set = (q, ...r) => { const k = a.key; set0(q, ...r); if (a.key === k) return; const g = a.g, tl = (q.headTilt || 0); g.save(); pth(g, 'M-58 -452 Q0 -418 58 -452 L66 -404 Q0 -368 -66 -404Z', '#f4f8ff', 6); pth(g, 'M-20 -404 L0 -392 L20 -404 L9 -352 L-9 -352Z', '#d9463a', 5); g.translate(0, -542); g.rotate(tl); cap(g, c); g.restore(); a.t.needsUpdate = true; }; return a; };
export const sailorA = sailor({ outfit: 'tee', top: '#2f58a8', pants: '#26365e', hair: '#7a4a2a' }, '#26365e'), sailorB = sailor({ outfit: 'tee', top: '#e8edf4', pants: '#26365e', hair: '#2e211d', beard: '#8a4a2a' }, '#26365e');

/** Scene 5: the two explorers inside the sphere */
export const diverA = sailor({ outfit: 'tee', top: '#ff8a2a', pants: '#3a4668', hair: '#7a4a2a' }, '#e2562a'), diverB = sailor({ outfit: 'tee', top: '#ff8a2a', pants: '#3a4668', hair: '#2e211d', beard: '#5a3524' }, '#2a9d8f');
