// A see-through rifle around the cutaway chamber, at the chamber's own scale: glassy outside, simple solid parts inside. A schematic shape for the story, not a drawing to build from.
// Local space is the chamber's: x = 0 at the case head, muzzle towards -x.
import * as THREE from 'three';
import { steelMat, caseGeo, wallR, LC } from './chamber.js';
const Q = Math.PI / 2, K = .041, D = new THREE.Object3D();
/** the 12 grooves as glowing lines on the chamber wall. from/to: which length of the chamber; back half only, because the front is cut away */
export function makeFlutes(parent, gap, { from = .95, to = 2.5, r = .032, color = new THREE.Color(2.4, 1.15, .08) } = {}) {
  const m = new THREE.MeshBasicMaterial({ color, fog: false }), g = new THREE.Group(); parent.add(g); for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * Math.PI * 2, y = Math.sin(a), z = Math.cos(a); if (z > .05) continue; const p = []; for (let s = from; s <= to; s += .05) { const q = wallR(s, gap) - .006; p.push(new THREE.Vector3(-s, y * q, z * q)); } g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 40, r, 8), m)); } g.userData.m = m; return g;
}
export function makeGun(parent, tex) {
  const g = new THREE.Group(); parent.add(g); const A = { value: 1 }, C = { value: new THREE.Color('#58b8ff') };
  const glass = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { a: A, c: C }, vertexShader: 'varying vec3 n,v; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n,v; uniform float a; uniform vec3 c; void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); gl_FragColor=vec4(c*(.045+.5*pow(f,2.4))*a,1.); }' }), edge = new THREE.MeshBasicMaterial({ color: '#9fdcff', transparent: true, opacity: .95, fog: false }), edgeF = edge.clone();
  const parts = [], ex = (P, w, holes = [], tube = .05) => { const s = new THREE.Shape(); P.forEach(([x, y], i) => (i ? s.lineTo(x * K, y * K) : s.moveTo(x * K, y * K))); s.closePath(); for (const h of holes) { const q = new THREE.Path(); h.forEach(([x, y], i) => (i ? q.lineTo(x * K, y * K) : q.moveTo(x * K, y * K))); q.closePath(); s.holes.push(q); } const e = new THREE.ExtrudeGeometry(s, { depth: w * 2 * K - .24, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelOffset: -.12, bevelSegments: 3 }); e.translate(0, 0, -w * K + .12); const o = new THREE.Mesh(e, glass); g.add(o); parts.push(o);
    for (const L of [P, ...holes]) for (const z of [-w * K, w * K]) { const c = new THREE.CurvePath(); L.forEach((p, i) => { const q = L[(i + 1) % L.length]; c.add(new THREE.LineCurve3(new THREE.Vector3(p[0] * K, p[1] * K, z), new THREE.Vector3(q[0] * K, q[1] * K, z))); }); const t = new THREE.Mesh(new THREE.TubeGeometry(c, L.length * 6, tube, 6, false), z > 0 ? edgeF : edge); g.add(t); } return o; };
  ex([[-14, 27], [205, 27], [232, 20], [262, 20], [262, -26], [205, -30], [92, -30], [92, -36], [2, -36], [2, -30], [-14, -30]], 17); // receiver
  ex([[-334, 40], [-10, 40], [-10, 27], [-334, 27]], 7); // tube above the barrel
  ex([[-300, 22], [-286, 25], [-34, 25], [-20, 20], [-20, -26], [-40, -32], [-280, -26], [-300, -18]], 21); // handguard
  ex([[-352, 74], [-326, 74], [-322, 27], [-330, 14], [-348, 14], [-356, 27]], 10, [[[-347, 66], [-331, 66], [-331, 46], [-347, 46]]]); // front sight
  ex([[188, 27], [192, 52], [204, 58], [220, 58], [230, 50], [234, 22]], 12); // rear sight
  ex([[10, -34], [86, -34], [80, -126], [6, -122]], 12); // magazine
  ex([[92, -28], [212, -30], [206, -56], [196, -66], [226, -142], [190, -152], [158, -72], [146, -84], [104, -84], [94, -62]], 13, [[[104, -58], [152, -58], [144, -75], [110, -75]]]); // grip and guard
  ex([[262, 20], [300, 16], [520, 8], [534, 0], [536, -112], [524, -118], [470, -100], [300, -36], [262, -26]], 17); // stock
  // inside: barrel, flash hider, bolt group, spring, trigger, rounds in the magazine
  const st = steelMat(tex, '#8e9db3', { fog: false, emissive: '#4d6a90', emissiveIntensity: .35 }), dk = steelMat(null, '#55637a', { fog: false, roughness: .4, emissive: '#33507a', emissiveIntensity: .4 }), am = new THREE.MeshPhysicalMaterial({ color: '#f08a0c', roughness: .5, clearcoat: .3, emissive: '#c25a00', emissiveIntensity: .5, fog: false }), add = (q, m, x = 0, y = 0, z = 0, p = g) => { const o = new THREE.Mesh(q, m); o.position.set(x, y, z); p.add(o); return o; }, cx = (r, a, b, m, p = g) => add(new THREE.CylinderGeometry(r, r, (b - a) * K, 28).rotateZ(Q), m, (a + b) / 2 * K, 0, 0, p);
  cx(.36, -452, -120, st); cx(.46, -492, -446, dk); const bolt = new THREE.Group(); g.add(bolt); cx(.46, 2, 60, st, bolt); cx(.6, 60, 135, dk, bolt); cx(.24, 62, 74, am, bolt);
  class Coil extends THREE.Curve { getPoint(u, v = new THREE.Vector3()) { const a = u * Math.PI * 2 * 22; return v.set(u, Math.cos(a) * .34, Math.sin(a) * .34); } } const coil = add(new THREE.TubeGeometry(new Coil(), 700, .055, 7), am);
  add(new THREE.BoxGeometry(.28, 1.1, .3), am, 126 * K, -58 * K, 0).rotation.z = .25; const hammer = add(new THREE.BoxGeometry(.4, 1.3, .3).translate(0, .5, 0), am, 160 * K, -38 * K, 0);
  const rounds = new THREE.InstancedMesh(caseGeo(true), new THREE.MeshPhysicalMaterial({ color: '#e6a234', metalness: .8, roughness: .3, clearcoat: 1, emissive: '#7a4406', emissiveIntensity: .7, fog: false }), 6); for (let i = 0; i < 6; i++) { D.position.set((46 - i * .6) * K, (-46 - i * 13.4) * K, (i % 2 ? 1 : -1) * .12); D.rotation.set(0, 0, Q + .05); D.scale.setScalar(.98); D.updateMatrix(); rounds.setMatrixAt(i, D.matrix); } g.add(rounds);
  g.traverse((o) => { o.frustumCulled = false; });
  /** a: how visible the glass is; back: bolt position 0..1 */
  return { g, A, edge, bolt, solid: [st, dk, am], set(a, back = 0, near = 0) { A.value = a * (1 - .6 * near); edge.opacity = a * (1 - .55 * near); edgeF.opacity = a * (1 - near); g.visible = a > .005; const b = back * 72 * K; bolt.position.x = b; coil.position.x = 135 * K + b; coil.scale.x = (300 - 135) * K - b; hammer.rotation.z = .35 * back; }, muzzle: [-492 * K, 0, 0] };
}
