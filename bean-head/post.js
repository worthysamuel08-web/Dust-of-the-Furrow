// Ink lines, then depth of field (that order matters: blur after ink, or the lines vanish).
// Edge and blur shaders adapted from the Ricks Clips Style Kit (MIT, (c) 2026 @caesarscales, see vendor/LICENSE).
import * as THREE from 'three';
const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;
const ND_V = `varying vec3 vN; varying float vD; varying vec2 vUv; void main(){ vUv=uv; vN=normalMatrix*normal; vec4 mv=modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`;
export const ndMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: ND_V, fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; gl_FragColor=vec4(n*.5+.5,vD); }` });
export const cardNd = (map) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: map } }, vertexShader: ND_V, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }` });

export function makePost(renderer, W, H) {
  const T = THREE.HalfFloatType, N = THREE.NearestFilter;
  const rtC = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: T });
  const rtN = new THREE.WebGLRenderTarget(W, H, { type: T, minFilter: N, magFilter: N });
  const rtI = new THREE.WebGLRenderTarget(W, H, { type: T });
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geo = new THREE.PlaneGeometry(2, 2);
  const pass = (uniforms, fragmentShader) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader, toneMapped: false }))); return s; };
  const res = { value: new THREE.Vector2(W, H) };
  const ink = pass({ col: { value: rtC.texture }, nd: { value: rtN.texture }, res, px: { value: 2.4 * W / 1080 } }, `
    uniform sampler2D col, nd; uniform vec2 res; uniform float px; varying vec2 vUv;
    float edge(vec2 uv){ vec4 c=texture2D(nd,uv); if(dot(c.rgb,c.rgb)<.01) return 0.; float d=c.a; vec3 n=c.rgb*2.-1.; float e=0.; float rr=px*clamp(9./d,.62,1.2);
      for(int i=0;i<16;i++){ float a=float(i)*.785398+(i>7?.39:0.); vec2 o=vec2(cos(a),sin(a))*rr*(i>7?.5:1.)/res; vec4 s=texture2D(nd,uv+o); float ds=s.a; bool card=dot(s.rgb,s.rgb)<.01;
        if(card&&ds>0.) continue; if(card) ds=1e4; vec3 ns=s.rgb*2.-1.;
        float g=max(.12,abs(n.z)); e=max(e,smoothstep(.008/g,.022/g,(ds-d)/d)); if(!card&&abs(ds-d)/d<.06) e=max(e,smoothstep(.88,.70,dot(n,ns))*.9); }
      return e*(1.-smoothstep(26.,120.,d)*.62); }
    void main(){ vec3 c=mix(texture2D(col,vUv).rgb,vec3(.016,.010,.014),edge(vUv)); float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.10); gl_FragColor=vec4(c,1.); }`);
  const dofU = { src: { value: rtI.texture }, nd: { value: rtN.texture }, res, focus: { value: 6 }, cinf: { value: 5.5 * W / 1080 } };
  const dof = pass(dofU, `
    uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf; varying vec2 vUv;
    float coc(vec2 uv){ float d=texture2D(nd,uv).a; if(d<=0.) d=2000.; float k=1.-focus/d; return k>0.?cinf*smoothstep(.12,1.,k):min(-k*cinf*2.2,cinf*2.); }
    void main(){ float c0=coc(vUv); float R=max(c0,.0);
      // let blurred foreground objects spill over sharp pixels
      for(int i=0;i<12;i++){ float a=float(i)*.5236; vec2 o=vec2(cos(a),sin(a))*cinf*1.2/res; if(texture2D(nd,vUv+o).a<focus*.75&&texture2D(nd,vUv+o).a>0.) R=max(R,coc(vUv+o)); }
      vec3 acc=vec3(0.); float w=0.;
      if(R<.6){ acc=texture2D(src,vUv).rgb; w=1.; } else for(int i=0;i<64;i++){ float f=float(i), r=sqrt((f+.5)/64.), a=f*2.39996; vec2 o=vec2(cos(a),sin(a))*r*R/res; float cs=coc(vUv+o); float k=smoothstep(r*R-1.5,r*R+.5,cs+.5); if(i==0) k=max(k,.05); acc+=texture2D(src,vUv+o).rgb*k; w+=k; }
      vec3 c=acc/max(w,1e-3); vec2 q=(vUv-.5)*vec2(1.,.8); c*=1.-.45*dot(q,q); gl_FragColor=linearToOutputTexel(vec4(c,1.)); }`);
  return (scene, camera, focus) => {
    dofU.focus.value = focus;
    renderer.setRenderTarget(rtC); renderer.render(scene, camera);
    const swap = [], hidden = [], bg = scene.background; scene.background = null;
    scene.traverse((o) => { if (!o.isMesh || !o.visible) return; if (o.userData.skip) { hidden.push(o); o.visible = false; } else { swap.push([o, o.material]); o.material = o.userData.nd || ndMat; } });
    renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(rtN); renderer.clear(); renderer.render(scene, camera);
    swap.forEach(([o, m]) => { o.material = m; }); hidden.forEach((o) => { o.visible = true; }); scene.background = bg;
    renderer.setRenderTarget(rtI); renderer.render(ink, cam); renderer.setRenderTarget(null); renderer.render(dof, cam);
  };
}
