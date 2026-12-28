// Things in the air: glowing nitrogen bubbles and wavy stale-air ribbons. Both sit on the OVER layer so they also pass in front of the characters.
import * as THREE from 'three';
import { OVER } from './stage.js';
/** n glass-like bubbles; at(i, t, D) places a unit sphere (D.scale = radius) or returns false */
export function bubbles(scene, n, at, { color = '#58b8ff', k = 1 } = {}) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 32, 22), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { c: { value: new THREE.Color(color) }, k: { value: k } },
    vertexShader: 'varying vec3 N,V; void main(){ mat4 M=modelViewMatrix*instanceMatrix; vec4 p=M*vec4(position,1.); N=normalize(mat3(M)*normal); V=normalize(-p.xyz); gl_Position=projectionMatrix*p; }',
    fragmentShader: 'varying vec3 N,V; uniform vec3 c; uniform float k; void main(){ vec3 n=normalize(N); float f=pow(1.-max(0.,dot(n,normalize(V))),2.4); vec3 L=normalize(vec3(-.5,.75,.6)); float s=smoothstep(.93,.985,dot(n,L)), s2=.45*smoothstep(.95,.99,dot(n,normalize(vec3(.55,-.6,.6)))); float a=(.08+.72*f)*k; gl_FragColor=vec4(mix(c,vec3(1.),f*.35)*a*1.15+vec3(s+s2)*k, a*.55+s*k); }' }), n), D = new THREE.Object3D(); m.frustumCulled = false; m.layers.set(OVER); m.renderOrder = 8; scene.add(m);
  return { m, at(t) { for (let i = 0; i < n; i++) { D.rotation.set(0, 0, 0); D.scale.setScalar(1); if (at(i, t, D) === false) D.scale.setScalar(0); D.updateMatrix(); m.setMatrixAt(i, D.matrix); } m.instanceMatrix.needsUpdate = true; } };
}
/** n wavy smell ribbons rising from a spot; at(i, t) -> [x, y, z, width, height, alpha] */
export function ribbons(scene, n, color, at) {
  const L = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 6, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(color) }, a: { value: 0 }, t: { value: 0 }, s: { value: i * 1.9 } },
    vertexShader: 'varying vec2 v; uniform float t,s; void main(){ v=uv; vec3 p=position; float w=.35+.65*sin(uv.y*3.1416); p.x=p.x*w+(.75+.6*uv.y)*sin(uv.y*9.-t*4.2+s); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float a,t,s; void main(){ float e=smoothstep(0.,.35,v.x)*smoothstep(1.,.65,v.x)*smoothstep(0.,.18,v.y)*smoothstep(1.,.55,v.y); float b=.75+.25*sin(v.y*22.-t*7.+s); gl_FragColor=vec4(c*(.85+.5*b),e*b*a); }' })); m.layers.set(OVER); m.renderOrder = 7; scene.add(m); L.push(m); }
  return (t) => L.forEach((m, i) => { const q = at(i, t); m.visible = !!q && q[5] > .004; if (!m.visible) return; m.position.set(q[0], q[1] + q[4] / 2, q[2]); m.scale.set(q[3], q[4], 1); m.material.uniforms.a.value = q[5]; m.material.uniforms.t.value = t; });
}
