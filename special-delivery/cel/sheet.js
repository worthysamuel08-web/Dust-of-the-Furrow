const DUR = 1, FPS = 24; function init() {}
const B = o => ({...FACE, smile: 1.35, jaw: .38, wide: 1.1, brow: .25, lid: 0, ...o}), O = o => ({...OWL, beak: .35, smile: 1.1, wa: -.95, sp: .1, lid: 0, pup: .95, ...o});
const put = (x, y, s, fn) => { cx.fillStyle = 'rgba(40,30,50,.22)'; push(); LWS = s > .7 ? .82 : .52; M = [s, 0, 0, s, x, y]; fn(); LWS = 1; pop(); }, shadow = (x, y, r) => { cx.fillStyle = 'rgba(40,30,50,.22)'; cx.beginPath(); cx.ellipse(x, y, r, r*.11, 0, 0, 7); cx.fill(); };
const STAND = {legs: [[-.10, -.04, 0, -1], [.13, .07, 0, 1]], arms: [[-.62, .62, 1.0, -1], [.16, .10]], hands: ['fist', 'relax'], lean: -.015};
const PSTAND = {legs: [[-.06, -.02], [.08, .05]], arms: [[-.30, .10], [.95, 2.75, 2.85, 1]], hands: ['relax', 'open'], lean: .02};
const WALK = {legs: [[-.42, -.62, -.8, 1], [.46, .16, .1, 1]], arms: [[-.55, -.05], [.48, 1.0]], hands: ['fist', 'fist'], back: [1], lean: .06, y: 24}, POINT = {legs: [[-.16, -.08], [.14, .08]], arms: [[-.55, .72, 1.0, -1], [1.45, 1.62, 1.62, 1]], hands: ['fist', 'point'], lean: .02}, THUMB = {legs: [[-.10, -.06], [.12, .06]], arms: [[-.14, -.08], [.62, 2.75, 2.95, 1]], hands: ['relax', 'open'], lean: -.03};
const PWALK = {legs: [[-.40, -.75], [.42, .10]], arms: [[-.5, .1], [.5, 1.1]], hands: ['relax', 'relax'], lean: .05, y: 10};
function draw(ctx) { cx = ctx; cx.setTransform(1,0,0,1,0,0); cx.fillStyle = '#f1dfb8'; cx.fillRect(0, 0, 1080, 1920); cx.fillStyle = '#7fb3a4'; cx.beginPath(); cx.ellipse(500, 640, 440, 520, 0, 0, 7); cx.fill();
  cx.fillStyle = '#e0a577'; cx.fillRect(0, 1262, 1080, 658); cx.fillStyle = INK; cx.fillRect(0, 1258, 1080, 6);
  shadow(400, 1208, 190); shadow(815, 1208, 62); put(400, 1165, .92, () => human(STAND, B({turn: .28, lx: .5, ly: .2}))); put(815, 1204, .50, () => pipBird(O({turn: -.35, lx: -.5, ly: -.3, beak: .5, wa: .75, sp: 1})));
  shadow(165, 1866, 90); shadow(455, 1866, 80); put(165, 1838, .47, () => human(WALK, B({turn: .6, lx: .4, jaw: .12})));
  put(455, 1840, .47, () => human({...THUMB, perch: [-1, () => { sc(.44); LWS *= .85; pipBird(O({turn: .5, lx: .6, tilt: -.5, beak: .2, pup: .75, wa: -1.35})); LWS /= .85; }]}, B({turn: -.2, lx: -.3, ly: 0, jaw: .5})));
  const close = (x, y, r, q, fn) => { cx.save(); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = q; cx.fill(); cx.clip(); fn(); cx.restore(); cx.lineWidth = 8; cx.strokeStyle = INK; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.stroke(); };
  close(850, 1470, 195, '#7fb3a4', () => put(845, 2470, 1.0, () => human({...STAND, arms: [[-.14, -.08], [.16, .10]]}, B({turn: .2, jaw: .95, smile: 1.5, low: .12, brow: .5, cap: 0})))); close(850, 1790, 112, '#f1dfb8', () => put(850, 1990, .78, () => pipBird(O({turn: -.2, beak: .75, smile: 1.3}))));
  cx.fillStyle = INK; cx.font = '46px Lilita'; cx.textAlign = 'left'; cx.fillText('BOLT', 40, 1235); cx.fillText('PIP', 920, 1235); }
