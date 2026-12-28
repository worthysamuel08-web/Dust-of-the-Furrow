let NOHORN = false, VEST = false;
// Bolt and Pip, drawn the 1940s way: simple masses, rubber limbs, faces that can go anywhere.
const C = {brown:'#a8602f', brownS:'#7f4322', cream:'#f7e3c0', creamS:'#dcb98d', suit:'#f0a526', suitS:'#c9771c', scarf:'#d8322c', scarfS:'#a01f27', horn:'#d9b98c', hornS:'#ad8558', hoof:'#4a3340', hoofS:'#33222e', mouth:'#6d1220', tongue:'#ee6a72', white:'#fffaf0', eye:'#ffe98a',
  owl:'#7d58cf', owlS:'#5a3aa6', lav:'#dccbf5', lavS:'#b49ae0', beak:'#ff9b2b', beakS:'#d86f16', leg:'#f08a24', steel:'#c9d3d6', steelS:'#8a9aa3', bag:'#8a4b2a'};
const LINE = 9;
// ---- Bolt. b: body, h: head, f: face
function eyeball(x, y, rx, ry, px, py, pr, lid, low, col, lidc, tilt, ink = LINE) {
  const P = oval(x, y, rx, ry); blob(P, col, {lw: ink, inside() {
    const X = x+px*rx*.52, Y = y+py*ry*.52; egg(X, Y, rx*.42*pr, ry*.42*pr, INK, {lw: 0}); egg(X+rx*.13*pr, Y-ry*.15*pr, rx*.13*pr, ry*.12*pr, '#fff', {lw: 0});
    if (lid > .01) blob([[x-rx*1.4, y-ry*1.6, 1], [x+rx*1.4, y-ry*1.6, 1], [x+rx*1.3, y-ry+2*ry*lid+tilt*rx], [x, y-ry+2*ry*lid+ry*.12], [x-rx*1.3, y-ry+2*ry*lid-tilt*rx]], lidc, {lw: ink*.8});
    if (low > .01) blob([[x-rx*1.4, y+ry*1.6, 1], [x+rx*1.4, y+ry*1.6, 1], [x+rx*1.3, y+ry-2*ry*low+ry*.2], [x, y+ry-2*ry*low], [x-rx*1.3, y+ry-2*ry*low+ry*.2]], lidc, {lw: ink*.8});
  }});
}
function boltHead(f, T) {
  const t = f.turn, n = f.nod, X = t*58, Y = n*34, S = {shade: C.brownS};
  // horns and ears swing the other way when the head turns
  if (!NOHORN) for (const k of [-1, 1]) { const u = f.horn, bx = k*58-t*22, by = -262+n*-8; hose([[bx, by+20], [bx+k*24, by-62-40*u], [bx+k*(88-50*u), by-120-80*u], [bx+k*(160-120*u), by-118-150*u]], [30, 25, 16, 3], C.horn, {shade: C.hornS, sd: [-9, -7]}); for (let i = 0; i < 4; i++) { const q = [[bx+k*8, by-22-12*u], [bx+k*28, by-60-40*u], [bx+k*54, by-92-60*u], [bx+k*86-k*44*u, by-114-84*u]][i], w = [25, 21, 17, 12][i], a = -k*(.3+i*.28*(1-u)); line([[q[0]-w*cos(a), q[1]-w*sin(a)], [q[0], q[1]+5], [q[0]+w*cos(a), q[1]+w*sin(a)]], [2, 4, 2]); } }
  for (const k of [-1, 1]) { push(); mv(k*104-t*26, -188-n*10); rot(k*(-.05-f.ear)); sc(k, 1); blob([[-14, -26], [46, -44], [118, -34], [168, 2, 1], [112, 30], [44, 34], [-14, 24]], C.brown, {shade: C.brownS, sd: [-4, -14]}); blob([[22, -14], [70, -20], [126, -2, 1], [70, 14], [24, 12]], '#eda087', {lw: 0}); pop(); }
  // skull
  blob([[-118, -170], [-104, -252], [-48, -296], [48, -296], [104, -252], [118, -170], [104, -96], [0, -60], [-104, -96]], C.brown, S);
  blob([[-34+X*.5, -292], [34+X*.5, -292], [30+X, -200], [44+X, -130], [-44+X, -130], [-30+X, -200]], C.cream, {lw: 0});
  // forelock
  if (!NOHORN) blob([[-52, -272], [-66, -322, 1], [-30, -314], [-26, -362, 1], [6, -326], [40, -366, 1], [42, -318], [78, -330, 1], [56, -270], [30, -240, 1], [6, -262], [-20, -232, 1]].map(p => [p[0]+X*.35, p[1]]), C.white, {shade: C.lav, sd: [-8, -10]});
  // jaw drops with the mouth
  const J = f.jaw, W = f.wide, jx = X*1.25, top = -84+Y, cu = f.smile*34, dp = 14+J*165;
  const bx = jx+f.beard*30; blob([[jx-46, top+dp+4], [jx-52+f.beard*8, top+dp+60], [bx-34, top+dp+104, 1], [bx-16, top+dp+92], [bx-4, top+dp+150, 1], [bx+18, top+dp+94], [bx+36, top+dp+112, 1], [jx+52, top+dp+56], [jx+46, top+dp+4]], C.white, {shade: C.lav, sd: [-10, -6]});
  blob([[jx-98*W, top-6-cu*.6], [jx-90*W, top+dp*.62], [jx-46*W, top+dp+34], [jx, top+dp+44], [jx+46*W, top+dp+34], [jx+90*W, top+dp*.62], [jx+98*W, top-6-cu*.6], [jx, top-40]], C.cream, {shade: C.creamS});
  const lip = u => [jx+u*104*W, top+8-cu*abs(u)**1.7+(1-u*u)*7], N = [-1, -.6, -.25, 0, .25, .6, 1].map(lip);
  if (J > .05) blob([...N.map((p, i) => i % 6 ? p : [...p, 1]), [jx+74*W, top+dp*.66-cu*.3], [jx+34*W, top+dp+4], [jx-34*W, top+dp+4], [jx-74*W, top+dp*.66-cu*.3]], C.mouth, {inside() {
    egg(jx+f.tx*30, top+dp+8-J*8, 58*W, 26+J*46, C.tongue, {lw: 6}); line([[jx+f.tx*30, top+dp-J*34], [jx+f.tx*36, top+dp+10]], [2, 4, 2], '#b73548');
    blob([...N.map(p => [p[0], p[1]-14]), ...[...N].reverse().map((p, i) => [p[0]*.97+jx*.03, p[1]+(20+J*12)*(1-.5*abs(i-3)/3)])], C.white, {lw: 5}); for (const u of [-.55, -.2, .16, .52]) line([[lip(u)[0], lip(u)[1]-8], [lip(u)[0]*.97+jx*.03, lip(u)[1]+22+J*10]], [2, 3, 2]); }});
  if (f.grit > .3) blob([...N, ...[...N].reverse().map(p => [p[0]*.96+jx*.04, p[1]+34])], C.white, {lw: 7, inside() { line([...N.map(p => [p[0], p[1]+17])], [3, 3]); for (const u of [-.7, -.4, -.12, .16, .44, .72]) line([[lip(u)[0], lip(u)[1]], [lip(u)[0], lip(u)[1]+34]], [3, 3]); }});
  // muzzle over the top lip
  blob([...N.map((p, i) => i % 6 ? p : [p[0]+(i ? 10 : -10), p[1]-4]), [jx+116*W, top-58], [jx+72, top-108], [jx, top-122], [jx-72, top-108], [jx-116*W, top-58]], C.cream, {shade: C.creamS, sd: [-10, -16]});
  for (const k of [-1, 1]) line([[lip(k)[0]-k*6, lip(k)[1]+12], [lip(k)[0]+k*12, lip(k)[1]-4], [lip(k)[0]+k*18, lip(k)[1]-26]], [2, 5, 1]);
  // eyes: joined ovals that can leave the head
  const po = f.pop, near = 1+.12*abs(t); for (const k of (t > 0 ? [1, -1] : [-1, 1])) { const s = k*t > 0 ? 1-.22*abs(t) : near, ex = k*42+X*.95+po*t*60, ey = -196+Y*.5-po*52, rx = 41*s*(1+po*.42), ry = 60*(1+po*.95);
    eyeball(ex, ey, rx, ry, f.lx, f.ly, f.pup, f.lid, f.low, C.eye, C.brown, -k*f.tilt*.5); line([[ex-k*40*s-k*4, ey-ry-14-f.brow*30+f.tilt*26], [ex, ey-ry-32-f.brow*34], [ex+k*46*s, ey-ry-12-f.brow*30-f.tilt*24]], [6, 14, 4], C.hoof); }
  const nx = jx+X*.45, ny = top-40; blob([[nx-46, ny-14], [nx-22, ny-34], [nx+22, ny-34], [nx+46, ny-14], [nx+30, ny+18], [nx, ny+30], [nx-30, ny+18]], '#7a3440', {shade: '#54202e', sd: [-6, -10]}); egg(nx-16, ny-20, 13, 6, '#e9a7a3', {lw: 0}); line([[nx, ny+28], [jx+4, top-22]], [4, 1]);
}
const FACE = {turn: 0, nod: 0, jaw: .1, wide: 1, smile: .6, lx: 0, ly: 0, pup: 1, lid: .12, low: 0, tilt: 0, brow: .2, ear: 0, horn: 0, pop: 0, grit: 0, beard: 0, tx: 0};
function hoofHand(g, a, k, open) { // g: place on the picture
  const Z = zoom(); push(); M = [Z, 0, 0, Z, g[0], g[1]]; rot(a);
  blob([[-34, 10], [-40, -34], [-52-26*open, -88-14*open], [-22-20*open, -112-10*open], [-2, -72], [22+20*open, -112-10*open], [52+26*open, -88-14*open], [40, -34], [34, 10]], C.hoof, {shade: C.hoofS, sd: [-8, -10]}); line([[-24-18*open, -92], [-28, -60]], [2, 6, 2], '#8b6b7c');
  blob([[k*30, -8], [k*70, -26-18*open], [k*(74+10*open), -52-20*open], [k*50, -56-10*open], [k*26, -40]], C.hoof, {lw: 8}); blob([[-46, 34], [-48, 4], [0, -8], [48, 4], [46, 34], [0, 42]], C.steel, {shade: C.steelS, sd: [-6, -12]}); pop();
}
function boltArm(sh, el_, g, k, a, open) { sleeve(sh, el_, g, 100, C.suit, C.suitS); hoofHand(g, a, k, open); }
function boltBody(T, wind) {
  for (const k of [-1, 1]) hose([[k*70, -40], [k*92, 90], [k*88, 240]], [78, 66, 56], C.suit, {shade: C.suitS});
  hose([[70, -430], [150, -452+20*sin(T*9)], [230+wind*20, -440+34*sin(T*9-1)], [300+wind*50, -470+46*sin(T*9-2)]], [30, 44, 50, 34], C.scarf, {shade: C.scarfS, sd: [-8, -14]});
  blob([[-150, -390], [-60, -436], [60, -436], [150, -390], [188, -280], [168, -150], [150, 0], [0, 40], [-150, 0], [-168, -150], [-188, -280]], C.suit, {shade: C.suitS, sd: [-34, -20]});
  blob([[-158, -92], [0, -62], [158, -92], [156, -42], [0, -10], [-156, -42]], C.bag, {shade: '#63321d', sd: [-6, -14]}); blob([[-42, -92, 1], [42, -92, 1], [42, -12, 1], [-42, -12, 1]], '#ffd45c', {shade: '#d79a2b', sd: [-8, -8]});
  push(); mv(78, -262); rot(.08); blob([[-52, -34, 1], [52, -34, 1], [52, 34, 1], [-52, 34, 1]], C.white, {lw: 7}); line([[-50, -32], [0, 8], [50, -32]], [3, 4, 3], C.scarf); pop();
  blob([[-138, -432], [-60, -470], [60, -470], [138, -432], [128, -374], [40, -340], [-50, -342], [-130, -376]], C.scarf, {shade: C.scarfS, sd: [-14, -22]}); line([[-110, -410], [-30, -382], [60, -392]], [1, 6, 1], C.scarfS); line([[-40, -440], [40, -424], [104, -430]], [1, 5, 1], C.scarfS);
}
// ---- Pip
function wing(k, a, spread, curl) { push(); mv(k*96, -118); sc(k, 1); rot(-a); blob([[-26, -20], [40, -52], [110, -58-20*spread], [176, -84-30*spread], [196, -50-20*spread], [160, -30-6*spread], [214, -22], [214, 10], [160, 8], [196, 44+20*spread], [170, 62+20*spread], [116, 44], [40, 40], [-24, 26]].map(p => [p[0], p[1]+curl*(p[0]/200)**2*70]), C.owl, {shade: C.owlS, sd: [-6, -20]}); for (const y of [-22, 12]) line([[112, y*.7+curl*22], [156, y*1.1+curl*40]], [1, 5, 2], C.owlS); pop(); }
function pip(f, T) {
  const X = f.turn*34, legs = f.leg; for (const k of [-1, 1]) { const s = sin(legs+k*1.6)*f.kick, x = k*38; line([[x, -6], [x+s*22, 34], [x+s*46, 62]], [9, 7, 7], INK); line([[x, -6], [x+s*22, 34], [x+s*46, 60]], [5, 4, 4], C.leg); for (const j of [-1, 0, 1]) hose([[x+s*46, 58], [x+s*46+j*18+8*f.turn, 74]], [9, 6], C.leg, {lw: 6}); }
  wing(-1, f.wa*.98, f.sp, f.curl);
  for (const k of [-1, 1]) { push(); mv(k*78-X*.3, -322); rot(k*(.30-f.tuft)); blob([[-30, 30], [-26, -30], [-10, -92, 1], [2, -48], [22, -84, 1], [26, -20], [34, 28]].map(p => [p[0]*k, p[1]]), C.owl, {shade: C.owlS, sd: [-5, -8]}); pop(); }
  blob([[-104, -20], [-128, -120], [-132, -230], [-110, -318], [-50, -348], [50, -348], [110, -318], [132, -230], [128, -120], [104, -20], [0, 14]], C.owl, {shade: C.owlS, sd: [-24, -14]});
  blob([[-66+X, -146], [66+X, -146], [80+X*.8, -70], [50+X*.6, -10], [-50+X*.6, -10], [-80+X*.8, -70]], C.lav, {lw: 0, inside() { for (let r = 0; r < 3; r++) for (let i = -2; i <= 2; i++) line([[X+i*36+(r%2)*18-16, -112+r*34], [X+i*36+(r%2)*18, -98+r*34], [X+i*36+(r%2)*18+16, -112+r*34]], [1, 5, 1], C.lavS); }});
  hose([[-118, -170], [-30, -104], [60, -58], [110, -40]], [9, 9], C.bag, {lw: 6}); blob([[72, -62, 1], [150, -66, 1], [154, 8, 1], [78, 12, 1]], C.bag, {shade: '#63321d', sd: [-8, -8]}); line([[74, -40], [112, -22], [152, -44]], [3, 4, 3]);
  if (VEST) vest();
  // white mask, eyes, beak
  blob([[-112+X*.8, -240], [-70+X, -318], [0+X, -300], [70+X, -318], [112+X*.8, -240], [70+X, -166], [0+X, -156], [-70+X, -166]], C.lav, {lw: 0});
  const b = f.beak, bx = X*1.7, by = -186; if (b > .04) { blob([[bx-40*f.bw, by], [bx-34*f.bw, by+20+b*70], [bx, by+34+b*104], [bx+34*f.bw, by+20+b*70], [bx+40*f.bw, by]], C.beak, {shade: C.beakS}); blob([[bx-28*f.bw, by+4], [bx-22*f.bw, by+14+b*58], [bx, by+18+b*84], [bx+22*f.bw, by+14+b*58], [bx+28*f.bw, by+4]], C.mouth, {lw: 6, inside() { egg(bx, by+26+b*82, 20, 26*b+6, C.tongue, {lw: 5}); }}); }
  const po = f.pop; for (const k of (f.turn > 0 ? [1, -1] : [-1, 1])) { const s = k*f.turn > 0 ? 1-.16*abs(f.turn) : 1, ex = k*52+X, ey = -250-po*36; eyeball(ex, ey, 54*s*(1+po*.3), 62*(1+po*.7), f.lx, f.ly, f.pup, f.lid, f.low, C.white, C.owl, -k*f.tilt*.5); line([[ex-k*50, ey-62*(1+po*.7)-10+f.tilt*24], [ex, ey-62*(1+po*.7)-22], [ex+k*50, ey-62*(1+po*.7)-6-f.tilt*20]], [4, 11, 3], C.owlS); }
  blob([[bx-34, by-16], [bx, by-44], [bx+34, by-16], [bx+20, by+12], [bx+f.turn*8, by+40, 1], [bx-20, by+12]], C.beak, {shade: C.beakS, sd: [-8, -10]}); egg(bx-10, by-22, 9, 5, '#ffe0a8', {lw: 0});
  wing(1, f.wa, f.sp, f.curl);
}
const OWL = {turn: .4, beak: .1, bw: 1, lx: .3, ly: 0, pup: 1, lid: .05, low: 0, tilt: 0, pop: 0, tuft: 0, wa: .2, sp: .3, curl: 0, leg: 0, kick: .2};
