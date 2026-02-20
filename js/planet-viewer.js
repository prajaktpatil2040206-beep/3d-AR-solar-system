// planet-viewer.js  (ES module)
// put at /js/planet-viewer.js
import * as THREE from 'https://unpkg.com/three@0.127.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.127.0/examples/jsm/controls/OrbitControls.js';

export function initPlanetCanvas(canvasId, texturePath) {
  const canvas = document.getElementById(canvasId);
  if(!canvas){ console.error('Planet canvas not found'); return; }

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio || 1);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.setClearColor(0x000000, 0); // transparent

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 3.0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 1.6;
  controls.maxDistance = 6;

  // lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.35);
  scene.add(ambient);
  const sun = new THREE.PointLight(0xfff3c7, 1.2, 0);
  sun.position.set(5,2,5);
  scene.add(sun);

  // load texture
  const loader = new THREE.TextureLoader();
  const geometry = new THREE.SphereBufferGeometry(1, 64, 64);
  let planetMesh = null;
  loader.load(texturePath,
    (map) => {
      const material = new THREE.MeshStandardMaterial({
        map,
        metalness: 0.1,
        roughness: 0.9
      });
      planetMesh = new THREE.Mesh(geometry, material);
      planetMesh.rotation.y = Math.PI; // nice initial rotation
      scene.add(planetMesh);
    },
    undefined,
    (err) => { console.error('Texture load failed', err); }
  );

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function animate() {
    resize();
    requestAnimationFrame(animate);
    if (planetMesh) planetMesh.rotation.y += 0.0022;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  // return handy object
  return {
    dispose(){
      renderer.dispose();
      // (more cleanup if needed)
    }
  };
}
