// Tool, not a film scene: photographs the scanned trees once into see-through pictures (real/tree-*.png) so many can stand on the course cheaply.
// FILM=golf SCENE=bake node bean-head/rail-fire/render.mjs <dir> 540 24 0,1   then rename t0.00.jpg / t1.00.jpg to tree-a.png / tree-b.png
import * as THREE from 'three';
import { HDRLoader } from '/node_modules/three/examples/jsm/loaders/HDRLoader.js';
import { PH, load } from './real.js';
const N = 1024, r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(N, N, false); r.setClearColor(0, 0); r.shadowMap.enabled = true;
const s = new THREE.Scene(), env = await new HDRLoader().loadAsync(PH + 'limpopo_golf_course_4k.hdr'); env.mapping = THREE.EquirectangularReflectionMapping; s.environment = env; s.environmentIntensity = .42;
const sun = new THREE.DirectionalLight('#ffbd78', 6.2); sun.position.set(17, 10, 4); s.add(sun); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.002; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 50 });
window.DUR = 2; window.renderAt = async (t) => { const g = await load(t < .5 ? 'island_tree_01' : 'tree_small_02'); const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), q = b.getSize(new THREE.Vector3()), k = Math.max(q.x, q.y) / 2 * 1.02; g.position.set(-c.x, -b.min.y, -c.z); s.add(g); const cam = new THREE.OrthographicCamera(-k, k, 2 * k, 0, .1, 100); cam.position.set(0, 0, 40); r.render(s, cam); console.error('size', q.toArray().map((x) => x.toFixed(2)).join(), 'frame', (2 * k).toFixed(2)); s.remove(g); return r.domElement.toDataURL('image/png'); };
window.ready = true;
