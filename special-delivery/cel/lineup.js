// Current cast beside a redesigned one, standing still at true size, plus their silhouettes.
const DUR = 1, FPS = 24; function init() {}
const OLD = {...C}, NEW = {...C, brown:'#fbf1e0', brownS:'#c9b7cf', cream:'#f3c39b', creamS:'#d69a78', horn:'#c98a3f', hornS:'#8f5a2b', scarf:'#e2382f', owl:'#8a5be0', owlS:'#6038ad'};
const Fc = o => ({...FACE, ...o}), Ow = o => ({...OWL, ...o});
function boots(sx) { for (const k of [-1, 1]) { hose([[k*62*sx, -30], [k*70*sx, 70], [k*66*sx, 150]], [58, 50, 46], C.suit, {shade: C.suitS}); blob([[k*66*sx-52, 136], [k*66*sx+52, 136], [k*66*sx+56+k*20, 214], [k*66*sx+k*30, 226], [k*66*sx-56+k*20, 214]], C.hoof, {shade: C.hoofS}); } }
function curlHorn(k, t) { // big goat horns that sweep up and out from under the cap
  const p = [[k*74-t*22, -236], [k*112-t*22, -330], [k*168-t*22, -418], [k*256-t*22, -474], [k*334-t*22, -452]]; hose(p, [44, 42, 34, 22, 4], C.horn, {shade: C.hornS, sd: [-10, -10]}); const q = spline(p, 10); for (let i = 1; i < 7; i++) { const c = q[8+i*4], d = q[9+i*4], l = hypot(d[0]-c[0], d[1]-c[1]), n = [-(d[1]-c[1])/l, (d[0]-c[0])/l], w = 38-i*4.2; line([[c[0]-n[0]*w, c[1]-n[1]*w], [c[0]+(d[0]-c[0])*1.2, c[1]+(d[1]-c[1])*1.2], [c[0]+n[0]*w, c[1]+n[1]*w]], [2, 6, 2]); } }
function cap(t) { // a small postman's cap, pushed back so the eyebrows stay free
  push(); mv(t*10, -34); rot(-.10); blob([[-84, -262], [-104, -318], [-62, -366], [16, -376], [88, -350], [106, -308], [84, -262]], C.scarf, {shade: C.scarfS}); blob([[-92, -270], [0, -286], [92, -270], [92, -242], [0, -258], [-92, -242]], '#7d1a25'); blob([[-78+t*20, -248], [t*20, -266], [80+t*20, -248], [58+t*26, -226], [t*26, -238], [-54+t*26, -226]], '#2a1a2c', {shade: '#120b16'}); blob([[t*30-30, -342, 1], [t*30+30, -342, 1], [t*30+30, -300, 1], [t*30-30, -300, 1]], C.white, {lw: 6}); line([[t*30-28, -340], [t*30, -316], [t*30+28, -340]], [3, 4, 3], C.scarf); pop(); }
function newBolt(f) {
  boots(.95); const sL = at(-218, -390), sR = at(218, -390);
  blob([[-226, -400], [-110, -462], [110, -462], [226, -400], [250, -290], [190, -140], [118, -20], [0, 16], [-118, -20], [-190, -140], [-250, -290]], C.suit, {shade: C.suitS, sd: [-44, -20]});
  blob([[-130, -72], [0, -44], [130, -72], [120, -24], [0, 6], [-120, -24]], C.bag, {shade: '#63321d', sd: [-6, -14]}); blob([[-36, -72, 1], [36, -72, 1], [36, 2, 1], [-36, 2, 1]], '#ffd45c', {shade: '#d79a2b', sd: [-8, -8]});
  push(); mv(110, -290); rot(.1); blob([[-58, -38, 1], [58, -38, 1], [58, 38, 1], [-58, 38, 1]], C.white, {lw: 7}); line([[-56, -36], [0, 8], [56, -36]], [3, 4, 3], C.scarf); pop();
  blob([[-150, -470], [-60, -506], [60, -506], [150, -470], [140, -404], [40, -372], [-50, -374], [-140, -406]], C.scarf, {shade: C.scarfS, sd: [-14, -22]}); line([[-110, -444], [-30, -414], [60, -424]], [1, 6, 1], C.scarfS);
  const gL = at(-262, -60), gR = at(262, -60), eL = at(-400, -240), eR = at(400, -240); boltArm(sL, eL, gL, -1, 2.6, .1); boltArm(sR, eR, gR, 1, -2.6, .1);
  push(); mv(0, -430); sc(.98, 1.08); curlHorn(-1, f.turn); curlHorn(1, f.turn); const h = blob; const hs = hose; cap(f.turn); boltHeadNoHorn(f); pop(); }
function boltHeadNoHorn(f) { const o = C.horn; const keep = hose; NOHORN = true; boltHead(f, 0); NOHORN = false; }
function vest() { // Pip is afraid of flying, so he never takes his life vest off
  for (const k of [-1, 1]) blob([[k*18, -96], [k*92, -122], [k*140, -84], [k*132, -24], [k*70, 6], [k*18, -6]], '#ff7a2b', {shade: '#cf4f1a', sd: [-12, -12]}); line([[0, -96], [0, -4]], [4, 4, 4]); for (const y of [-72, -32]) { blob([[-30, y-11, 1], [30, y-11, 1], [30, y+11, 1], [-30, y+11, 1]], '#fff0c9', {lw: 6}); } }
function person(x, y, s, fn, dark) { cx.save(); push(); M = [s, 0, 0, s, x, y]; fn(); pop(); cx.restore(); }
function draw(ctx, T) {
  cx = ctx; cx.setTransform(1,0,0,1,0,0); cx.fillStyle = '#f1dfb8'; cx.fillRect(0, 0, 1080, 1920); for (const [y, t, q] of [[0, 'A   NOW', '#7fb3a4'], [960, 'B   IMPROVED', '#e0a577']]) { cx.fillStyle = q; cx.beginPath(); cx.ellipse(540, y+520, 400, 400, 0, 0, 7); cx.fill(); cx.fillStyle = 'rgba(40,30,50,.22)'; cx.beginPath(); cx.ellipse(400, y+886, 250, 24, 0, 0, 7); cx.fill(); cx.beginPath(); cx.ellipse(820, y+886, 90, 14, 0, 0, 7); cx.fill(); cx.fillStyle = INK; cx.font = '54px Lilita'; cx.textAlign = 'left'; cx.fillText(t, 40, y+70); } cx.fillRect(0, 957, 1080, 6);
  const fA = Fc({jaw:.35, smile:1.4, turn:.3, brow:.4, lx:.3}), pA = Ow({beak:.35, turn:-.5, lx:-.5, wa:-.6, tilt:-.6});
  const A = () => { Object.assign(C, OLD); boots(1.1); boltBody(0, 0); const a = at(-148, -350), b = at(148, -350); boltArm(a, at(-300, -210), at(-190, -40), -1, 2.6, .1); boltArm(b, at(300, -210), at(190, -40), 1, -2.6, .1); push(); mv(0, -400); sc(1.05); boltHead(fA, 0); pop(); };
  const B = () => { Object.assign(C, NEW); newBolt(fA); }, a2 = () => { Object.assign(C, OLD); pip(pA, 0); }, b2 = () => { Object.assign(C, NEW); VEST = true; pip({...pA, pup: .7}, 0); VEST = false; };
  const set = (y, big, bs, small, ss_) => { person(400, y+745, bs, big); person(820, y+840, ss_, small); };
  set(0, A, .68, a2, .72); set(960, B, .68, b2, .52);
}
