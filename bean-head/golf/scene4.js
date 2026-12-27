// Scene 4: air lets go of the smooth ball early, and the hole behind drags it back. Chrome ball, dusk sky, wind-tunnel smoke made of thousands of fine filaments.
// Beats are word times from temp-voice4.mp3.
import * as THREE from 'three';
import { EXRLoader } from '/node_modules/three/examples/jsm/loaders/EXRLoader.js';
import { EffectComposer } from '/node_modules/three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '/node_modules/three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '/node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '/node_modules/three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from '/node_modules/three/examples/jsm/postprocessing/ShaderPass.js';
import { Actor, ease, ramp } from '../lib.js';
import { GOLFCAST } from './course.js';
import { makeFly, makePaint } from './real.js';
export const DUR = 5.8;
const B = { early: 1.68, hole: 2.85, drag: 4.36 }, WORDS = [['You see,', .02], ['air', .5], ['lets go', .62], ['of a', 1.02], ['smooth', 1.22], ['ball', 1.48], ['early', 1.7], ['That', 2.31], ['leaves', 2.48], ['a big', 2.7], ['hole', 2.98], ['behind it', 3.26], ['and the', 4.0], ['hole', 4.24], ['drags', 4.42], ['it back', 4.76], ['', 5.4]];
const K = [[0, [.5, .75, 6.6], [.3, .5, 0], 3, 0], [.7, [.4, .6, 6.9], [.25, .45, 0], .5, 0], [1.35, [1.5, .35, 5.4], [.62, .2, 0], -3, 0], [2.3, [1.35, .0, 5.0], [.62, -.25, 0], -1, 0], [3.0, [-.4, -.5, 11.0], [-.38, -.85, 0], 1.4, 0], [4.1, [-.5, -.6, 10.4], [-.42, -.95, 0], -.6, 0], [4.7, [-.35, -.1, 9.6], [-.34, -.75, 0], 1.6, 0], [5.8, [-.4, -.5, 9.2], [-.42, -1.05, 0], -1, 0]];
const W = +(new URLSearchParams(location.search).get('w') || 540), H = W * 16 / 9, D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), preserveDrawingBuffer: true, antialias: true }); renderer.setSize(W, H, false); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(46, W / H, .05, 400);
const env = await new EXRLoader().loadAsync('./real/dawn.exr'); env.mapping = THREE.EquirectangularReflectionMapping; scene.environment = env; scene.environmentIntensity = .3; scene.environmentRotation.set(0, 2.2, 0);
// sky: smooth dusk gradient with a warm horizon, drifting real-looking cloud noise and faint stars, far behind
const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: 0 }, asp: { value: W / H } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: `varying vec2 v; uniform float t, asp;
 float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
 float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<7;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
 void main(){ float y=v.y; vec3 c=mix(vec3(.21,.085,.05),vec3(.075,.05,.10),smoothstep(0.,.22,y)); c=mix(c,vec3(.012,.022,.065),smoothstep(.12,.6,y)); c=mix(c,vec3(.002,.005,.018),smoothstep(.5,1.,y));
  vec2 p=vec2(v.x*asp*2.2,y*5.2+t*.10); vec2 q=vec2(fb(p),fb(p+3.7)); float d=smoothstep(.42,.86,fb(p*1.3+q*1.7)); float lit=clamp(fb(p*1.3+q*1.7+vec2(.0,-.14))-fb(p*1.3+q*1.7)+.32,0.,1.);
  vec3 cl=mix(vec3(.02,.028,.06),vec3(.34,.14,.09),lit*lit*(1.-smoothstep(.0,.75,y))*2.1); c=mix(c,cl,d*.75*(1.-smoothstep(.25,1.05,y)));
  vec2 s=floor(vec2(v.x*asp,y)*150.); float st=h(s); vec2 f=fract(vec2(v.x*asp,y)*150.)-.5; c+=step(.9965,st)*(1.-smoothstep(.0,.22,length(f)))*h(s+7.)*.55*smoothstep(.4,.9,y)*(1.-d); gl_FragColor=vec4(c,1.); }` })); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
const G = new THREE.Group(); G.rotation.z = -.3; scene.add(G);
const ballM = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshPhysicalMaterial({ color: '#f4f6fb', metalness: 1, roughness: .035, clearcoat: 1, clearcoatRoughness: .02 })); G.add(ballM);
ballM.material.onBeforeCompile = (m) => { m.fragmentShader = m.fragmentShader.replace('#include <opaque_fragment>', `{ vec3 nn=normalize(vNormal), vv=normalize(vViewPosition); float fr=pow(1.-max(0.,dot(nn,vv)),2.6); vec2 a=vec2(-.2955,.9553); float up=dot(nn.xy,a); vec3 R=reflect(-vv,nn); float ru=dot(R.xy,a), str=.55+.45*sin(R.x*34.+sin(R.y*9.)*2.);
  outgoingLight+=fr*(vec3(.10,.42,1.)*smoothstep(-.15,.7,up)*.8+vec3(1.,.07,.03)*(1.-smoothstep(-.8,.1,up))*1.5)+vec3(.03,.2,.7)*smoothstep(.45,.95,ru)*.22+vec3(1.,.05,.03)*(1.-smoothstep(-.97,-.5,ru))*.13; }
  #include <opaque_fragment>`); };
// ---- smoke filaments. The laminar part follows the exact streamlines round a sphere; past `sep` the sheet rolls up into a turbulent wake.
const NF = 1500, NP = 360, SEP = 81; let sd = 91; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const pos = new Float32Array(NF * NP * 3), info = new Float32Array(NF * NP * 4), idx = new Uint32Array(NF * (NP - 1) * 2); let ii = 0;
for (let f = 0; f < NF; f++) {
  const side = f % 2 ? 1 : -1, rake = f % 5 < 3, b = Math.max(.096, rake ? .03 + (Math.floor(rnd() * 15) + rnd() * .22) * .098 : .02 + 1.55 * rnd() ** .8), phi = (rnd() - .5) * (rake ? .5 : 1.1) + (side < 0 ? Math.PI : 0), cp = Math.cos(phi), sp = Math.sin(phi), pts = [], sepB = b < .62;
  const thE = (sepB ? SEP + 9 * rnd() + b * 14 : 176) * D; for (let i = 0; i <= 260; i++) { const th = lerp(Math.asin(Math.min(.99, b / 4.6)), thE, (i / 260) ** 1.35), s = Math.max(.02, Math.sin(th)); let r = Math.max(1.0002, b / s); for (let k = 0; k < 30; k++) r = lerp(r, Math.sqrt(Math.max(1, b * b / (s * s) + 1 / r)), .7); r += .012 + .02 * b; if (r * Math.cos(th) < -7) break; pts.push([r * s, r * Math.cos(th)]); }
  if (sepB) { const a = pts.at(-1), z = pts.at(-5), d = Math.hypot(a[0] - z[0], a[1] - z[1]); let dx = (a[0] - z[0]) / d, dy = (a[1] - z[1]) / d, x = a[0], y = a[1]; const spread = .02 + .16 * rnd(), into = rnd() ** 1.4; for (let i = 0; i < 150; i++) { const q = i * .045; dx = lerp(dx, spread * .9 - .62 * into * Math.exp(-((q - 2.0) ** 2) * .7), .06); dy = lerp(dy, -1, .06); x += dx * .045; y += dy * .045; pts.push([Math.max(.02, x), y]); } }
  if (!sepB) { let mx = 0; for (const p of pts) { if (p[1] > .15) mx = Math.max(mx, p[0]); else p[0] = Math.max(p[0], mx + (.15 - p[1]) * .1 + .1 * (1 - Math.exp(p[1] - .15))); } }
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const T = L.at(-1); let at = 0; const w = .35 + .65 * rnd(), seed = rnd() * 9;
  for (let i = 0; i < NP; i++) { const s = T * i / (NP - 1); while (at < L.length - 2 && L[at + 1] < s) at++; const u = (s - L[at]) / Math.max(1e-6, L[at + 1] - L[at]), r = lerp(pts[at][0], pts[at + 1][0], u), y = lerp(pts[at][1], pts[at + 1][1], u), k = f * NP + i; pos.set([r * cp, y, r * sp], k * 3); const wake = sepB ? Math.max(0, .16 - y) : Math.max(0, -y - .6) * .09 * Math.exp(-Math.max(0, b - .62) * 5); info.set([wake, s, w * (rake ? 1 : .5), seed], k * 4); if (i < NP - 1) { idx[ii++] = k; idx[ii++] = k + 1; } }
}
const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('info', new THREE.BufferAttribute(info, 4)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
const SM = `uniform float t,head,suck,px,gain; attribute vec4 info; varying float vA; varying vec3 vC;
 vec4 m(vec4 x){return mod(((x*34.)+1.)*x,289.);} float sn(vec3 v){ const vec2 C=vec2(1./6.,1./3.); vec3 i=floor(v+dot(v,C.yyy)),x0=v-i+dot(i,C.xxx),g=step(x0.yzx,x0.xyz),l=1.-g,i1=min(g,l.zxy),i2=max(g,l.zxy),x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-.5; i=mod(i,289.); vec4 p=m(m(m(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.)); vec3 ns=.142857142857*vec3(2.,.5,1.)-vec3(0.,1.,0.)*0.; vec4 j=p-49.*floor(p/49.),x_=floor(j/7.),y_=floor(j-7.*x_),x=x_*(2./7.)+.5/7.-1.,y=y_*(2./7.)+.5/7.-1.,h=1.-abs(x)-abs(y); vec4 b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw),s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.)),a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww; vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w); vec4 nr=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)); p0*=nr.x;p1*=nr.y;p2*=nr.z;p3*=nr.w; vec4 q=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); q*=q; return 42.*dot(q*q,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3))); }
 vec3 nv(vec3 p){ return vec3(sn(p),sn(p+31.4),sn(p-17.7)); }
 void main(){ vec3 p=position; float w=info.x, a=smoothstep(.0,1.7,w); vec3 f=vec3(0.,t*3.2,t*.3);
  vec3 d=nv(p*.85+f*.8)*.42*a*(1.+w*.12); p+=d; p+=nv(p*2.1+f*1.7)*.17*smoothstep(.05,1.,w); p+=nv(p*4.2+f*3.2+info.w*.02)*.04*smoothstep(.02,.6,w); p.xz*=1.-suck*.3*smoothstep(0.,2.5,w);
  if(length(p)<1.012) p=normalize(p)*1.012;
  float fl=.62+.38*sin(info.y*2.3-t*15.+info.w*6.); vA=info.z*gain*(1.-smoothstep(head-.8,head,info.y))*mix(fl,1.,a)*smoothstep(-6.2,-3.4,p.y)*mix(1.,.95,a); vC=mix(mix(vec3(.02,.2,1.),vec3(.12,.62,1.),fl),mix(vec3(1.,.16,.07),vec3(1.,.035,.05),smoothstep(.4,3.,w)),smoothstep(.0,.42,w)); vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(px*mix(1.6,6.5,a)*6./max(.5,-mv.z),1.,40.); }`;
const U = { t: { value: 0 }, head: { value: 20 }, suck: { value: 0 }, px: { value: W / 540 }, gain: { value: 1 } };
const line = new THREE.LineSegments(geo, new THREE.ShaderMaterial({ uniforms: { ...U, gain: { value: .32 } }, vertexShader: SM, fragmentShader: 'varying float vA; varying vec3 vC; void main(){ gl_FragColor=vec4(vC*vA,1.); }', transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthWrite: false }));
const fog = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { ...U, gain: { value: .02 } }, vertexShader: SM, fragmentShader: 'varying float vA; varying vec3 vC; void main(){ vec2 p=gl_PointCoord-.5; gl_FragColor=vec4(vC*vA*exp(-dot(p,p)*14.),1.); }', transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthWrite: false })); for (const o of [line, fog]) { o.frustumCulled = false; G.add(o); }
const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }), comp = new EffectComposer(renderer, rt); comp.addPass(new RenderPass(scene, camera)); comp.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; void main(){ vec3 c=texture2D(tDiffuse,v).rgb; for(int i=0;i<3;i++) if(!(c[i]>=0.&&c[i]<20.)) c=vec3(0.); gl_FragColor=vec4(min(c,vec3(6.)),1.); }' })); comp.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), .42, .55, .55)); comp.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D tDiffuse; uniform float t; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } void main(){ vec2 q=v-.5; vec3 c=vec3(texture2D(tDiffuse,v+q*.0012).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v-q*.0012).b); c*=1.-.55*dot(q,q)*1.6; c+=(h(v*913.+t)-.5)*.028; gl_FragColor=vec4(c,1.); }' }); comp.addPass(grade);
// the rich man rides along, drawn after the smoke so his colours stay exactly the kit's
const top = new THREE.Scene(), rich = new Actor(top, GOLFCAST.rich, .62); rich.b.visible = false; rich.m.material.toneMapped = false;
const q2 = (v) => Math.round(v * 60) / 60, mix = (a, b, t) => ({ a, b, t: q2(clamp(t)) }), v3 = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), TILT = G.rotation.z, fly = makeFly(camera), paint = makePaint(renderer, W, H);
await document.fonts.load('40px Lilita'); window.DUR = DUR;
window.renderAt = (t) => {
  const tug = t > B.drag ? ramp(t, B.drag, B.drag + .3) : 0, jerk = tug * Math.abs(Math.sin((t - B.drag) * 6)) * Math.exp(-(t - B.drag) * 1.1); fly(K, t, .008 + .035 * tug * Math.exp(-(t - B.drag) * 2.4));
  const down = -.95 * ramp(t, B.drag, 5.7) - .26 * jerk; G.position.set(-Math.sin(TILT) * down, .04 * Math.sin(t * 4) + Math.cos(TILT) * down, 0);
  U.t.value = t; U.head.value = lerp(2.9, 6.2, ramp(t, -.2, 1.5)) + 9 * ramp(t, 1.5, 3.1); U.suck.value = tug * (.8 + .4 * jerk); sky.material.uniforms.t.value = t * 3; grade.uniforms.t.value = t % 1;
  comp.render(); renderer.autoClear = false; renderer.setRenderTarget(null); renderer.clearDepth();
  const wob = Math.sin(t * 9); v3.set(0, .97, .02).applyAxisAngle(Z, TILT).add(G.position);
  rich.set({ pose: 'sit', expr: t < 1.7 ? 'beam' : t < 2.6 ? 'think' : t < 4.0 ? 'nervous' : 'shock', look: t < 1.6 ? 0 : .8 * Math.sin(t * 1.4), L: t < 1.7 ? mix('up', 'wave', .5 + .5 * wob) : t < 4.2 ? 'hold' : mix('up', 'wave', .5 + .5 * Math.sin(t * 21)), R: t < 1.7 ? 'hip' : t < 4.2 ? 'holdUp' : mix('wave', 'up', .5 + .5 * Math.sin(t * 21)), headTilt: q2(4 * Math.sin(t * 4) + 9 * jerk), squash: q2(.02 * Math.sin(t * 8) - .06 * jerk) }, v3.x, v3.y, v3.z, camera, TILT + .04 * wob + .12 * jerk, -50);
  renderer.render(top, camera); renderer.autoClear = true; return paint(WORDS, t);
};
for (const o of [line, fog]) for (const k of ['t', 'head', 'suck', 'px']) o.material.uniforms[k] = U[k];
window.ready = true;
