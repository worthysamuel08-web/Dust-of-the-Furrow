// A stone spiral stair inside a tower made of separate wedge-shaped blocks (instanced), so it can build itself course by course and open up to show the inside.
// Angles run clockwise seen from above: a point is (r cos a, y, r sin a), +z faces the camera. dir 1 = clockwise going up (pillar on the climber's right), -1 = the other way.
import * as THREE from 'three';
import { mergeVertices } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp, ease } from '../lib.js';
import { texMat, pbr } from '../golf/real.js';
export const TAU = Math.PI * 2, h01 = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const D = new THREE.Object3D();
/** ring sector r0..r1, half angle ha, height h (y 0..h), softly bevelled, UVs in metres */
export function wedge(r0, r1, ha, h, bv = .015, seg = 6) {
  const s = new THREE.Shape(), b0 = bv / r0, b1 = bv / r1; s.absarc(0, 0, r1 - bv, -ha + b1, ha - b1, false); s.absarc(0, 0, r0 + bv, ha - b0, -ha + b0, true); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bv, bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelSegments: 2, curveSegments: seg }); g.translate(0, 0, bv); g.rotateX(-Math.PI / 2); g.scale(1, 1, -1); const ix = g.attributes.position; // mirror: put the winding back
  for (const k of ['position', 'normal', 'uv']) { const a = g.attributes[k], n = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const q = a.array[(i + 1) * n + j]; a.array[(i + 1) * n + j] = a.array[(i + 2) * n + j]; a.array[(i + 2) * n + j] = q; } } g.computeVertexNormals();
  const p = g.attributes.position, nn = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x); if (Math.abs(nn.getY(i)) > .6) u.setXY(i, r, a * (r0 + r1) / 2); else if (Math.abs(nn.getX(i) * Math.cos(a) + nn.getZ(i) * Math.sin(a)) > .6) u.setXY(i, a * r, y); else u.setXY(i, r, y); } return g;
}
/** instanced stone: every block samples its own patch of the scan */
export function vary(m, k = 1, grey = 0) { m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
#ifdef USE_INSTANCING
 vec2 oo=fract(vec2(instanceMatrix[0].x*3.71+instanceMatrix[3].y*1.93,instanceMatrix[0].z*5.13+instanceMatrix[3].y*2.77)*${k.toFixed(2)});
 #ifdef USE_MAP
  vMapUv+=oo;
 #endif
 #ifdef USE_NORMALMAP
  vNormalMapUv+=oo;
 #endif
 #ifdef USE_ROUGHNESSMAP
  vRoughnessMapUv+=oo;
 #endif
#endif`); if (grey) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
 diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.299,.587,.114))),diffuseColor.rgb,${(1 - grey).toFixed(2)})*${(1 + grey * .5).toFixed(2)};`); }; return m; }
export async function stones() {
  const [wall, step, slab] = await Promise.all([texMat('rock_face_03', .35, .35), texMat('castle_wall_slates', .5, .5), texMat('marble_01', .4, .4)]);
  const phys = (t, o) => vary(new THREE.MeshPhysicalMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, metalness: 0, ...o }), 1, t === wall ? .72 : 0);
  return { wall: phys(wall, { color: '#d6d6d8' }), pillar: phys(wall, { color: '#f0eadd', clearcoat: .15, clearcoatRoughness: .5 }), step: phys(wall, { color: '#dcd8d0', clearcoat: .35, clearcoatRoughness: .35 }), marble: phys(slab, { color: '#f0e8dc', roughness: .3, clearcoat: .9, clearcoatRoughness: .12 }), gold: new THREE.MeshPhysicalMaterial({ color: '#e0a83a', metalness: 1, roughness: .26, clearcoat: .8 }), iron: pbr('#22242a', .5, .85), carpet: new THREE.MeshPhysicalMaterial({ color: '#8e1422', roughness: .9, sheen: 1, sheenColor: new THREE.Color('#ff6a70'), sheenRoughness: .5 }), slit: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.9, 2.4) }), dark: pbr('#0b0a0e', 1) };
}
/** spiral stair. pos(a, r) gives a point on the treads for a climb angle a (0 = the first step's angle a0) */
export function makeStair(M, { dir = 1, r0 = .42, r1 = 1.78, rise = 3, n = 14, turns = 4, a0 = Math.PI / 2, step = M.step, pillar = M.pillar, carpet = false, th = .16 } = {}) {
  const g = new THREE.Group(), N = Math.round(n * turns), h = rise / n, da = TAU / n, geo = wedge(r0 - .05, r1 + .1, da / 2 * 1.06, h + th, .018, 8), st = new THREE.InstancedMesh(geo, step, N), col = new THREE.Color(); st.castShadow = st.receiveShadow = true; st.frustumCulled = false; g.add(st);
  const drum = wedge(.001, r0, Math.PI, .5, 0, 40), pn = Math.ceil(rise * turns / .5) + 3, dr = new THREE.InstancedMesh(new THREE.CylinderGeometry(r0, r0, .492, 48, 1), pillar, pn); const uv = dr.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * TAU * r0, uv.getY(i) * .5); dr.castShadow = dr.receiveShadow = true; dr.frustumCulled = false; g.add(dr); drum.dispose();
  let cp; if (carpet) { cp = new THREE.InstancedMesh(wedge(lerp(r0, r1, .24), lerp(r0, r1, .78), da / 2 * 1.02, .03, .008, 8), M.carpet, N); cp.receiveShadow = true; cp.frustumCulled = false; g.add(cp); }
  for (let i = 0; i < N; i++) { const k = .84 + .22 * h01(i + 3); st.setColorAt(i, col.setRGB(k, k * .985, k * .96)); } for (let i = 0; i < pn; i++) { const k = .84 + .2 * h01(i + 90); dr.setColorAt(i, col.setRGB(k, k * .985, k * .95)); }
  /** grow(i) -> 0..1 how far step i has arrived (slides out of the pillar) */
  const place = (grow = () => 1) => { for (let i = 0; i < N; i++) { const u = clamp(grow(i)), e = ease(u), a = a0 + dir * i * da; D.position.set(0, i * h - th + (1 - e) * .5, 0); D.rotation.set(0, -(a + dir * (1 - e) * 1.2), 0); D.scale.setScalar(u > 0 ? Math.max(.001, e) : 0.0001); D.scale.y = u > 0 ? 1 : .0001; D.updateMatrix(); st.setMatrixAt(i, D.matrix); if (cp) { D.position.y += h + th; D.updateMatrix(); cp.setMatrixAt(i, D.matrix); } } st.instanceMatrix.needsUpdate = true; if (cp) cp.instanceMatrix.needsUpdate = true; for (let i = 0; i < pn; i++) { const u = clamp(grow(i * .5 / h)), e = ease(u); D.position.set(0, i * .5 - .5 + (1 - e) * 2, 0); D.rotation.set(0, i * 1.3, 0); D.scale.setScalar(u > 0 ? 1 : .0001); D.updateMatrix(); dr.setMatrixAt(i, D.matrix); } dr.instanceMatrix.needsUpdate = true; };
  place(); const pos = (c, r = (r0 + r1) / 2) => { const k = c / da + .5, f = Math.floor(k), u = k - f, y = (f + ease(clamp((u - .62) / .38))) * h + h, a = a0 + dir * c; return [r * Math.cos(a), y, r * Math.sin(a)]; }; // y = tread height; the foot lifts at the end of each step
  return { g, st, dr, cp, place, pos, da, h, rise, r0, r1, dir, a0 };
}
/** round wall of separate blocks. state(c, a, i) -> null (hidden) or [fly outward 0.., drop height, spin] for each block */
export function makeWall(M, { r0 = 1.8, r1 = 2.4, H = 12, ch = .42, n = 22, slits = [], mat = M.wall } = {}) {
  const g = new THREE.Group(), C = Math.round(H / ch), da = TAU / n, geo = wedge(r0, r1, da / 2 - .004, ch - .012, .022, 3), L = [], col = new THREE.Color(); for (let c = 0; c < C; c++) for (let i = 0; i < n; i++) { const a = ((i + (c % 2) / 2) * da) % TAU, y = c * ch; if (slits.some(([sa, sy]) => Math.abs(Math.atan2(Math.sin(a - sa), Math.cos(a - sa))) < da * .3 && y > sy - .1 && y < sy + 1.1)) continue; L.push([c, a, y]); }
  const o = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((q, i) => { const k = .74 + .36 * h01(i * 1.7 + 11), w = h01(i + 40) * .05; o.setColorAt(i, col.setRGB(k + w, k, k - w)); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o);
  const place = (state = () => [0, 0, 0]) => { L.forEach(([c, a, y], i) => { const s = state(c, a, i, y); if (!s) { D.position.set(0, -50, 0); D.scale.setScalar(.0001); } else { D.position.set(Math.cos(a) * s[0], y + s[1], Math.sin(a) * s[0]); D.scale.setScalar(1); } D.rotation.set(0, -a, 0); if (s && s[2]) { D.rotation.order = 'YXZ'; D.rotation.x = s[2] * (h01(i) - .5); D.rotation.z = s[2] * (h01(i + 7) - .5); } D.updateMatrix(); o.setMatrixAt(i, D.matrix); }); o.instanceMatrix.needsUpdate = true; };
  place(); return { g, o, L, place, H, ch, da, r0, r1, C };
}
/** burning torch with a flickering light; tick(t) */
export function torch(scene, M, x, y, z, { k = 5, dist = 6, light = true, s = 1, dirv = [0, 0] } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g); const put = (q, m, px, py, pz, r = [0, 0, 0]) => { const o = new THREE.Mesh(q, m); o.position.set(px, py, pz); o.rotation.set(...r); o.castShadow = true; g.add(o); }; put(new THREE.CylinderGeometry(.03, .02, .42, 14), pbr('#5a3a20', .8), 0, -.2, 0); put(new THREE.CylinderGeometry(.07, .035, .12, 18, 1, true), M.iron, 0, .02, 0); put(new THREE.TorusGeometry(.068, .01, 8, 24), M.iron, 0, .08, 0, [Math.PI / 2, 0, 0]); put(new THREE.TorusGeometry(.036, .01, 8, 20), M.iron, 0, -.18, 0, [Math.PI / 2, 0, 0]);
  const U = { t: { value: 0 }, s: { value: x * 7 + z * 3 } }, f = new THREE.Mesh(new THREE.PlaneGeometry(.42, .62), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: U, vertexShader: 'varying vec2 v; void main(){ v=uv; vec4 c=modelViewMatrix*vec4(0.,.3,0.,1.); vec3 q=vec3(length(modelMatrix[0].xyz)); c.xy+=position.xy*q.xy; gl_Position=projectionMatrix*c; }', fragmentShader: `varying vec2 v; uniform float t,s; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){ vec2 p=vec2((v.x-.5)*2.,v.y); float w=n(vec2(p.x*2.+s,p.y*3.-t*4.2))-.5, w2=n(vec2(p.x*5.-s,p.y*6.-t*7.))-.5; p.x+=(w*.75+w2*.25)*p.y; float r=.5*pow(max(p.y,0.),.35)*(1.-p.y)*1.7; float b=smoothstep(r,r*.25,abs(p.x))*smoothstep(0.,.08,p.y)*smoothstep(1.,.55,p.y); vec3 c=mix(vec3(1.6,.22,.02),vec3(3.2,1.7,.35),smoothstep(.15,.75,b)); c=mix(c,vec3(4.,3.2,1.6),smoothstep(.75,1.,b)*(1.-p.y)); gl_FragColor=vec4(c*b,1.); }` })); f.frustumCulled = false; g.add(f);
  const p = light ? new THREE.PointLight('#ff9a42', k, dist, 1.6) : null; if (p) { p.position.set(x + dirv[0], y + .35, z + dirv[1]); scene.add(p); } return { g, p, k, tick(t, m = 1) { U.t.value = t; if (p) p.intensity = p.userData.k * m * (.86 + .1 * Math.sin(t * 13 + x * 5) + .07 * Math.sin(t * 23.7 + z * 9)); }, init() { if (p) p.userData.k = k; return this; } }.init();
}
