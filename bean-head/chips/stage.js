// Renderer and finishing pass of the chip film: bloom, light shafts, colour grade, a floor that mirrors the room. The kit characters are drawn last so their colours stay exactly the kit's.
import * as THREE from 'three';
import { HDRLoader } from '/node_modules/three/examples/jsm/loaders/HDRLoader.js';
import { EffectComposer } from '/node_modules/three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '/node_modules/three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '/node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '/node_modules/three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from '/node_modules/three/examples/jsm/postprocessing/ShaderPass.js';
import { Reflector } from '/node_modules/three/examples/jsm/objects/Reflector.js';
import { PH, makeFly, makePaint } from '../golf/real.js';
/** 4K masters (w above 1080): sharper reflections, less haze and grain, a light unsharp pass */
export const HD = +(new URLSearchParams(location.search).get('w') || 540) > 1080;
export const OVER = 1; // layer: see-through things (gas, sparkles) that must also cover the characters
const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
export async function makeStage({ hdr, env = .5, exposure = 1.05, bg = '#1a2238', bloom = [.3, .55, 1.25], grade = {}, fov = 46, sky = 0 }) {
  await document.fonts.load('40px Lilita'); const W = +(new URLSearchParams(location.search).get('w') || 540), H = W * 16 / 9;
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true, antialias: true }); renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(fov, W / H, .05, 300), e = await new HDRLoader().loadAsync(PH + hdr + '.hdr'); e.mapping = THREE.EquirectangularReflectionMapping; scene.environment = e; scene.environmentIntensity = env; scene.background = sky ? e : new THREE.Color(bg); if (sky) scene.backgroundIntensity = sky;
  const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(scene, camera)); comp.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), HD ? bloom[0] * .6 : bloom[0], bloom[1], bloom[2])); comp.addPass(new OutputPass());
  // grade: cool navy shadows, warm highlights, a little contrast, fine grain
  const G = { cool: new THREE.Vector3(.93, 1.0, 1.1), warm: new THREE.Vector3(1.07, 1.0, .9), sat: 1.1, con: .22, ...grade };
  const gp = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, cool: { value: G.cool }, warm: { value: G.warm }, sat: { value: G.sat }, con: { value: G.con } }, vertexShader: VS, fragmentShader: `uniform sampler2D tDiffuse; uniform float t,sat,con; uniform vec2 px; uniform vec3 cool,warm; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec3 c=texture2D(tDiffuse,v).rgb; ${HD ? 'vec3 b=(texture2D(tDiffuse,v+px*vec2(1.5,.5)).rgb+texture2D(tDiffuse,v+px*vec2(-.5,1.5)).rgb+texture2D(tDiffuse,v+px*vec2(-1.5,-.5)).rgb+texture2D(tDiffuse,v+px*vec2(.5,-1.5)).rgb)*.25; c=clamp(c+clamp((c-b)*.55,-.07,.07),0.,1.);' : ''} float l=dot(c,vec3(.299,.587,.114)); c*=mix(cool,warm,smoothstep(.08,.8,l)); c=mix(vec3(l),c,sat); c=mix(c,c*c*(3.-2.*c),con); c+=vec3(.010,.014,.030)*(1.-l); c+=(h(v*913.+t)-.5)*${HD ? '.006' : '.022'}; gl_FragColor=vec4(c,1.); }` }); comp.addPass(gp);
  const fly = makeFly(camera), paint = makePaint(renderer, W, H), depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }), cards = []; camera.layers.enable(OVER);
  /** characters: flat cards that keep their own colours */
  const cast = (...a) => { for (const k of a) { k.m.material.toneMapped = false; cards.push(k); } return a.length > 1 ? a : a[0]; };
  const finish = (words, t, over) => { // words = null: draw only, for the first half of a split screen; over(ctx): 2D drawing under the captions
    gp.uniforms.t.value = t % 1; camera.layers.disable(OVER); comp.render(); camera.layers.enable(OVER);
    const auto = renderer.autoClear, sh = renderer.shadowMap.enabled, bgc = scene.background; renderer.autoClear = false; renderer.shadowMap.enabled = false; scene.background = null; renderer.setRenderTarget(null); renderer.clearDepth();
    const off = [], on = cards.filter((k) => k.m.visible); scene.traverseVisible((o) => { if ((o.isMesh || o.isPoints || o.isSprite) && (o.userData.skipDepth || (o.material.transparent && !o.userData.solid) || o.layers.isEnabled(OVER))) off.push(o); }); for (const o of off) o.visible = false;
    if (on.length) { scene.overrideMaterial = depthOnly; noMirror.on = true; renderer.render(scene, camera); scene.overrideMaterial = null; for (const o of off) o.visible = true; const hid = []; for (const o of scene.children) if (!on.some((k) => k.m === o) && o.visible) { hid.push(o); o.visible = false; } for (const k of on) k.m.visible = true; renderer.render(scene, camera); for (const o of hid) o.visible = true; camera.layers.set(OVER); renderer.render(scene, camera); camera.layers.set(0); camera.layers.enable(OVER); noMirror.on = false; } else for (const o of off) o.visible = true;
    scene.background = bgc; renderer.autoClear = auto; renderer.shadowMap.enabled = sh; return words && paint(words, t, over); };
  return { W, H, renderer, scene, camera, fly, finish, cast, env: e };
}
const noMirror = { on: false };
/** mouth opening while `name`'s line is heard in the finished film (window.FILM.who/open); `idle` is used in scene previews and, with chat, while nobody else speaks */
export const say = (name, idle, chat) => { const F = window.FILM; return !F ? idle : F.who === name ? F.open : chat && !F.who ? idle : undefined; }, speaking = (name) => !!window.FILM && window.FILM.who === name;
/** make a flat, polished surface reflect the room: `mesh` is a plane facing +z in its own space; k = strength, blur in texture units */
export function mirror(mesh, { k = .5, blur = .006, size = 512, fres = 1 } = {}) {
  const r = new Reflector(mesh.geometry, { textureWidth: HD ? size * 2 : size, textureHeight: Math.round((HD ? size * 2 : size) * 16 / 9), multisample: 0 }), draw = r.onBeforeRender.bind(r), U = { tR: { value: r.getRenderTarget().texture }, mR: r.material.uniforms.textureMatrix };
  mesh.onBeforeRender = (ren, sc, cam) => { if (noMirror.on || ren._mir) return; ren._mir = true; mesh.updateMatrixWorld(); r.matrixWorld.copy(mesh.matrixWorld); mesh.visible = false; draw(ren, sc, cam); mesh.visible = true; ren._mir = false; };
  mesh.material = mesh.material.clone(); mesh.material.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mR; varying vec4 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=mR*vec4(position,1.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tR; varying vec4 vR;').replace('#include <opaque_fragment>', `{ vec2 q=vR.xy/vR.w+(normal.xy-normalize(vNormal).xy)*.02; vec3 a=vec3(0.); for(int i=0;i<14;i++){ float f=float(i),g=sqrt((f+.5)/14.)*${blur.toFixed(4)}; a+=min(texture2D(tR,q+vec2(cos(f*2.4)*g,sin(f*2.4)*g*1.6)).rgb,vec3(3.)); } float F=pow(1.-max(0.,dot(normalize(vViewPosition),normalize(vNormal))),2.2); outgoingLight+=a/14.*${k.toFixed(3)}*mix(1.,.35+F,${fres.toFixed(2)})*(1.-roughnessFactor*.55); }\n#include <opaque_fragment>`); };
  return mesh;
}
/** a slanted beam of dusty light: a soft additive sheet from a (window) to b (floor) */
export function shaft(scene, a, b, w0, w1, color = '#ffdca0', k = .3) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), g = new THREE.PlaneGeometry(1, 1, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + .5; p.setXYZ(i, p.getX(i) * (w0 + (w1 - w0) * (1 - v)), (v - .5) * L, 0); }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k }, t: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec2 v; uniform vec3 c; uniform float k,t; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ float e=smoothstep(0.,.3,v.x)*smoothstep(1.,.7,v.x)*smoothstep(0.,.45,v.y)*smoothstep(1.,.93,v.y); float s=.55+.45*n(vec2(v.x*9.+t*.12,v.y*1.4-t*.05)); gl_FragColor=vec4(c*k*e*s,1.); }` }));
  m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), A.clone().sub(B).normalize()); m.renderOrder = 5; scene.add(m); return m;
}
/** soft round puffs of gas that drift; each: at(i, t) -> [x, y, z, size, alpha] */
export function puffs(scene, n, color, at, { add = false } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 5 + 30 * Math.sqrt(i / 26), x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, q = g.createRadialGradient(x, y, 0, x, y, 26); q.addColorStop(0, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
  const t = new THREE.CanvasTexture(c), L = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, depthWrite: false, rotation: i * 1.7, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.layers.set(OVER); scene.add(s); L.push(s); }
  return (T) => L.forEach((s, i) => { const q = at(i, T); s.visible = !!q && q[4] > .004; if (s.visible) { s.position.set(q[0], q[1], q[2]); s.scale.setScalar(q[3]); s.material.opacity = q[4]; s.material.rotation = i * 1.7 + T * .5 * (i % 2 ? 1 : -1); } });
}
