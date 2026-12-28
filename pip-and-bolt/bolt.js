// Bolt, the billy goat: wedges, boxes and sharp angles. Side view faces right, hooves at y = 0. Parts: torso, head, horns, front legs, back legs, jaw with goatee.
const CHAR = '#23262e', G_ = {fur: '#8296ab', furS: '#566980', far: '#5f7389', farS: '#465769', horn: '#f3ead4', hornS: '#c9b991', hornF: '#d3c6a4', muz: '#a9b8c6', muzS: '#75889b', hoof: '#39404d', hoofS: '#262b35', ear: '#d99a94', mouth: '#5e1522', tongue: '#e8747a', white: '#fffaf0', eye: '#fff3c9', red: '#e2412f', redS: '#a3211f', apple: '#ffc83a'};
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i+2), 16)), mixc = (a, b, u) => u <= 0 ? a : '#'+hex(a).map((v, i) => Math.round(v+(hex(b)[i]-v)*min(1, u)).toString(16).padStart(2, '0')).join('');
const BF = {lx: .3, ly: 0, pup: 1, lid: .22, low: 0, tilt: .35, brow: 0, jaw: 0, smile: .6, grit: 0, ear: .1, red: 0, spiral: null, nos: 0, ac: 0, beard: 0, horn: 0, plate: 0, tongue: 0};
function spiral(x, y, r, a, dir, col = INK) { const p = []; for (let i = 0; i <= 26; i++) { const q = a*dir+i*.52*dir, u = r*i/26; p.push([x+cos(q)*u, y+sin(q)*u]); } line(p, [3, 6, 6], col); }
function gEye(x, y, rx, ry, f, lidc, k = 1) {
  egg(x, y, rx, ry, G_.eye, {lw: 8, inside() {
    if (f.spiral != null) spiral(x, y, rx*1.15, f.spiral, k); else if (f.plate) { for (const [r, c] of [[.86, '#fffdf5'], [.62, '#b9d3df'], [.5, '#fffdf5']]) egg(x, y, rx*r, ry*r*(.35+.65*abs(cos(f.plate))), c, {lw: 4}); }
    else { const X = x+f.lx*rx*.55, Y = y+f.ly*ry*.55, w = rx*.46*f.pup, h = ry*.25*f.pup; blob([[X-w, Y-h], [X+w, Y-h], [X+w, Y+h], [X-w, Y+h]], INK, {lw: 0}); egg(X+w*.4, Y-h*.45, w*.24, h*.34, '#fff', {lw: 0}); }
    if (f.lid > .01) { const Y = y-ry+2*ry*f.lid; blob([[x-rx*1.5, y-ry*1.7, 1], [x+rx*1.5, y-ry*1.7, 1], [x+rx*1.2, Y+f.tilt*rx*k, 1], [x-rx*1.2, Y-f.tilt*rx*k, 1]], lidc, {lw: 7}); }
    if (f.low > .01) blob([[x-rx*1.5, y+ry*1.7, 1], [x+rx*1.5, y+ry*1.7, 1], [x+rx*1.2, y+ry-2*ry*f.low], [x, y+ry-2.3*ry*f.low], [x-rx*1.2, y+ry-2*ry*f.low]], lidc, {lw: 7}); }});
}
function hornC(p, w, col, sh) { hose(p, w, col, {shade: sh, sd: [-9, -12], lw: 11}); const s = spline(p, 10), n = s.length-1; for (let i = 5; i < n-5; i += 5) { const a = s[i-1], b = s[i+1], l = hypot(b[0]-a[0], b[1]-a[1]) || 1, u = i/n*(w.length-1), j = floor(u), r = (w[j]+(w[j+1]-w[j])*(u-j))*.93, nx = -(b[1]-a[1])/l*r, ny = (b[0]-a[0])/l*r, tx = (b[0]-a[0])/l*9, ty = (b[1]-a[1])/l*9; line([[s[i][0]-nx, s[i][1]-ny], [s[i][0]+tx, s[i][1]+ty], [s[i][0]+nx, s[i][1]+ny]], [2, 6, 2], '#8d7c58'); } }
function gEar(x, y, a, col, sh, k = 1) { push(); mv(x, y); rot(a); sc(k, 1); blob([[0, -22], [-58, -44], [-140, -26], [-176, 4, 1], [-126, 24], [-50, 28], [0, 18]], col, {shade: sh, sd: [4, -12]}); blob([[-34, -10], [-90, -20], [-140, 0, 1], [-86, 10], [-34, 10]], G_.ear, {lw: 0}); pop(); }
// side head. Origin: where the skull meets the neck
function gHead(f) {
  const r = f.red, F = mixc(G_.fur, G_.red, r), S = mixc(G_.furS, G_.redS, r), U = mixc(G_.muz, '#f0644a', r), US = mixc(G_.muzS, '#b8302a', r), L = 175*(1-.74*f.ac), H = 1+.42*f.ac, h = f.horn;
  const H1 = [[-4, -112], [-16, -208], [-96, -276+40*h], [-196, -250+70*h], [-232, -158+80*h], [-190, -84+60*h], [-134, -86+50*h]], W1 = [42, 42, 39, 33, 25, 16, 3];
  hornC(H1.map(p => [p[0]+58, p[1]-6]), W1, G_.hornF, '#a99a74'); gEar(-22, -52, f.ear, F, S);
  // jaw and goatee swing on one hinge
  const jy = f.jaw*96, bs = f.beard*46, tip = 92+L;
  if (f.jaw > .04) blob([[70, 24], [tip-14, 28, 1], [tip-22, 52+jy], [70, 62+jy*.25]], G_.mouth, {inside() { egg(tip-70, 72+jy, 66, 30+jy*.1, G_.tongue, {lw: 6}); }});
  if (f.tongue > .02) blob([[tip-70, 34], [tip-10, 30], [tip+10+f.tongue*20, 60+f.tongue*50], [tip-20+f.tongue*10, 88+f.tongue*60], [tip-48, 60+f.tongue*30]], G_.tongue, {lw: 8, shade: '#b94452'});
  push(); mv(48, 40); rot(f.jaw*.36); const q = tip-48;
  blob([[q-104, 44], [q-30, 40], [q-18+bs*.3, 84], [q-44+bs, 182, 1], [q-62+bs*.8, 128], [q-84+bs*.8, 150, 1], [q-96, 88]], G_.horn, {shade: G_.hornS, sd: [-12, -10]});
  blob([[-20, -6], [q-12, 6, 1], [q-10, 40], [q-34, 54], [40, 48], [-20, 34]], U, {shade: US, sd: [-6, -16]});
  if (f.jaw > .04) blob([[q-58, 8, 1], [q-14, 10, 1], [q-16, -14], [q-36, -18], [q-56, -12]], G_.white, {lw: 6}); pop();
  // skull wedge and boxy snout
  blob([[-64, 34], [-74, -46], [-34, -118], [36, -140], [96, -116], [122, -62, 1], [110, 40], [30, 66]], F, {shade: S, sd: [-8, -22]});
  const mY = 38, c = f.smile*26, B = [[84, -70*H, 1], [84+L*.5, -72*H], [84+L*.94, -62*H], [98+L, -34*H], [98+L, 14*H], [86+L, mY], [84+L*.5, mY+6], [92, mY-c, 1], [72, 4]];
  blob(B, U, {shade: US, sd: [-10, -18], inside() { if (f.ac > .15) for (let i = 1; i < 4; i++) line([[84+L*i/4, -80*H], [84+L*i/4+10, -20], [84+L*i/4, 60]], [3, 7, 3], US); }});
  if (f.grit > .2) blob([[86, mY-c-8, 1], [84+L*.5, mY-10], [88+L, mY-8, 1], [84+L, mY+26, 1], [84+L*.5, mY+30], [92, mY+18-c, 1]], G_.white, {lw: 7, inside() { line([[80, mY+4-c], [84+L*.5, mY+10], [98+L, mY+10]], [3, 3]); for (let i = 1; i < 6; i++) line([[88+L*i/6, mY-30], [88+L*i/6, mY+40]], [3, 3]); }});
  else line([[78, mY-c-16], [92, mY-c], [84+L*.5, mY+7], [90+L, mY-2]], [2, 6, 7, 3]);
  egg(74+L, -26*H, 13+7*f.nos, 9+9*f.nos, INK, {lw: 0}, -.5); if (f.nos > .3) line([[52+L, -44*H], [66+L, -56*H], [88+L, -46*H]], [2, 6, 2]);
  gEye(110, -104, 36, 48*(1+f.brow*.25), f, S, 1); gEye(48, -98, 44, 56*(1+f.brow*.25), f, S, 1);
  hornC(H1, W1, G_.horn, G_.hornS);
  // one hard brow block
  const by = -164-f.brow*40, bt = f.tilt*26; blob([[-6, by-6-bt*.6, 1], [70, by-18+bt*.2], [152, by-8+bt, 1], [150, by+16+bt, 1], [70, by+10+bt*.2], [0, by+20-bt*.6, 1]], G_.farS, {lw: 7});
  blob([[24, -150], [4, -196, 1], [38, -180], [54, -226, 1], [74, -180], [108, -206, 1], [100, -152], [70, -138, 1], [50, -152]], G_.horn, {shade: G_.hornS, sd: [-6, -8], lw: 8});
}
// front head, for the looks straight at the viewer. Origin: between the eyes and the muzzle
function gFront(f) {
  const F = mixc(G_.fur, G_.red, f.red), S = mixc(G_.furS, G_.redS, f.red), jy = f.jaw*90;
  for (const k of [-1, 1]) { hornC([[k*44, -120], [k*60, -220], [k*140, -290], [k*236, -262], [k*266, -170], [k*216, -100], [k*160, -112]], [45, 44, 40, 33, 25, 15, 3], G_.horn, G_.hornS); push(); mv(k*98, -44); sc(-k, 1); gEar(0, 0, -.1-f.ear, F, S); pop(); }
  blob([[-104, -20], [-108, -110], [-60, -156], [60, -156], [108, -110], [104, -20], [80, 60], [-80, 60]], F, {shade: S, sd: [-20, -16]});
  const b = f.beard*40; blob([[-52, 120+jy], [52, 120+jy], [40+b*.4, 190+jy], [18+b, 176+jy], [b, 262+jy, 1], [-20+b, 180+jy], [-40+b*.4, 200+jy, 1]], G_.horn, {shade: G_.hornS});
  blob([[-90, 60], [90, 60], [82, 126+jy], [50, 146+jy], [-50, 146+jy], [-82, 126+jy]], G_.muz, {shade: G_.muzS}); if (f.jaw > .05) blob([[-72, 74], [72, 74], [58, 112+jy], [0, 122+jy], [-58, 112+jy]], G_.mouth, {inside() { egg(0, 124+jy, 46, 34, G_.tongue, {lw: 6}); }});
  blob([[-78, -30], [78, -30], [104, 10, 1], [102, 78], [70, 98], [0, 92+f.smile*8], [-70, 98], [-102, 78], [-104, 10, 1]], G_.muz, {shade: G_.muzS, sd: [-16, -14]}); for (const k of [-1, 1]) egg(k*42, 22, 15, 10, INK, {lw: 0}, k*.5);
  line([[-94, 70-f.smile*18], [-60, 88], [0, 90], [60, 88], [94, 70-f.smile*18]], [2, 6, 6, 6, 2]);
  for (const k of [-1, 1]) gEye(k*47, -82, 45, 58*(1+f.brow*.25), {...f, tilt: f.tilt*k}, S, k); for (const k of [-1, 1]) { const y = -160-f.brow*46; blob([[k*6, y+f.tilt*22, 1], [k*100, y-14-f.tilt*8, 1], [k*102, y+8-f.tilt*8, 1], [k*8, y+24+f.tilt*22, 1]], G_.farS, {lw: 7}); }
  blob([[-46, -148], [-58, -206, 1], [-22, -180], [0, -232, 1], [22, -182], [56, -204, 1], [46, -146], [10, -118, 1], [-12, -140]], G_.horn, {shade: G_.hornS, lw: 8});
}
function gLeg(hip, ft, col, sh, k, front) { const [x, y, a = 0] = ft, dx = x-hip[0], dy = y-34-hip[1], len = hypot(dx, dy), bend = Math.sqrt(max(0, 178**2-len**2))*.62*(front ? 1 : -1)+(front ? 6 : -16), nx = dy/(len || 1), ny = -dx/(len || 1);
  const kn = [hip[0]+dx*.48+nx*bend, hip[1]+dy*.48+ny*bend]; hose([hip, kn, [x, y-34]], [40*k, 17, 15], col, {shade: sh, sd: [-6, -6], lw: 11}); if (!front) egg(kn[0], kn[1], 19, 19, col, {lw: 0});
  push(); mv(x, y); rot(a); blob([[-28, -44], [22, -46], [50, 2, 1], [12, 2, 1], [6, -20, 1], [0, 2, 1], [-38, 2, 1]], G_.hoof, {shade: G_.hoofS, sd: [-8, -10], lw: 9}); line([[-18, -34], [-22, -14]], [2, 6, 2], '#6d7788'); pop(); }
const STAND_ = [[124, 0], [182, -5], [-146, 0], [-88, -5]], HIP = [[118, -204], [160, -210], [-122, -232], [-86, -236]];
const gallop = (p, A = 1) => [0, .5, 3.0, 3.6].map((o, i) => { const q = p+o; return [HIP[i][0]+cos(q)*150*A+(i < 2 ? 14 : -14), -max(0, sin(q))*110*A, -sin(q)*.5+cos(q)*.15]; });
// b: feet (near front, far front, near back, far back), sx stretch, tip whole-body turn, head [x, y], ha head angle, tail, f face, front (bool)
const GO = {feet: STAND_, sx: 1, sy: 1, tip: 0, head: [232, -452], ha: .06, tail: 0, hs: 1, front: false, chest: 0};
function goat(o) { INK = CHAR; o = {...GO, ...o}; const f = {...BF, ...o.f}, r = f.red*.0; push(); mv(0, -250); rot(o.tip); mv(0, 250); const bx = p => [p[0]*o.sx, -250+(p[1]+250)*o.sy], hp = HIP.map(bx);
  gLeg(hp[3], o.feet[3], G_.far, G_.farS, .9, false); gLeg(hp[1], o.feet[1], G_.far, G_.farS, .9, true);
  push(); mv(...bx([-168, -300])); rot(-.5-o.tail); blob([[8, -18], [-34, -52], [-74, -66, 1], [-66, -40], [-88, -26, 1], [-40, -4], [6, 14]], G_.fur, {shade: G_.furS, sd: [-4, -14]}); pop();
  gLeg(hp[2], o.feet[2], G_.fur, G_.furS, 1.15, false); if (!o.lift) gLeg(hp[0], o.feet[0], G_.fur, G_.furS, 1.1, true);
  // torso, chest and neck are one wedge: narrow hips, heavy chest, straight up into the skull
  const hd = o.head, a = bx([64, -372]), c = bx([206, -300]), nx = hd[1]-a[1], ny = -(hd[0]-a[0]), l = hypot(nx, ny) || 1, W = 58, nt = [hd[0]+nx/l*W, hd[1]+ny/l*W], nb = [hd[0]-nx/l*W, hd[1]-ny/l*W];
  const T = [[-176, -292], [-150, -338], [-50, -338]].map(bx).concat([a, [(a[0]+nt[0])/2+nx/l*-10, (a[1]+nt[1])/2+ny/l*-10], nt, nb, [(c[0]+nb[0])/2+nx/l*8, (c[1]+nb[1])/2+ny/l*8+6]], [[212, -290], [206, -214], [146, -150, 1], [40, -176], [-90, -200], [-160, -222]].map(p => [...bx(p), p[2]]));
  blob(T, G_.fur, {shade: G_.furS, sd: [-14, -44], lw: 11});
  blob([[150, -312], [206, -306], [234, -236, 1], [206, -250], [200, -186, 1], [174, -226], [146, -190, 1], [132, -258]].map(p => [...bx(p), p[2]]), G_.muz, {shade: G_.muzS, sd: [-10, -12], lw: 8});
  line([bx([-116, -300]), bx([-86, -262]), bx([-96, -222])], [2, 6, 2], G_.furS); line([bx([96, -300]), bx([70, -252]), bx([84, -204])], [2, 6, 2], G_.furS);
  if (o.lift) { gLeg(hp[0], o.feet[0], G_.fur, G_.furS, 1.05, true); egg(hp[0][0]-10, hp[0][1]-14, 62, 54, G_.fur, {lw: 0}); }
  push(); mv(...hd); rot(o.ha); if (Array.isArray(o.hs)) sc(...o.hs); else sc(o.hs); if (o.front) { mv(10, -20); gFront(f); } else gHead(f); pop(); if (o.over) o.over(); pop(); }
