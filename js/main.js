import * as THREE from 'https://unpkg.com/three@0.127.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.127.0/examples/jsm/controls/OrbitControls.js';

let scene, camera, renderer, controls;
let planets = [], moon = null, moonPivot = null;

let isRevolutionActive = true;
let toggleBtn, revBtnText;

function init() {
  scene = new THREE.Scene();

  // Skybox
  const cubeLoader = new THREE.CubeTextureLoader();
  cubeLoader.setPath('../images/skybox/');
  const cubeTex = cubeLoader.load([
    'space_ft.png','space_bk.png','space_up.png','space_dn.png','space_rt.png','space_lf.png'
  ]);
  scene.background = cubeTex;

  // Camera
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 3000);
  camera.position.set(0, 30, 150);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('solarCanvas'), antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);

  // Controls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // Sun light
  const sunLight = new THREE.PointLight(0xffffff, 2.4, 0);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);

  // Sun mesh
  const sunTexture = new THREE.TextureLoader().load('../images/sun_hd.jpg');
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(10, 64, 64),
    new THREE.MeshBasicMaterial({ map: sunTexture })
  );
  scene.add(sun);

  // Planets config
  const config = [
    ['mercury', 1.5, '../images/mercury_hd.jpg', 15, 0.02],
    ['venus', 2, '../images/venus_hd.jpg', 22, 0.018],
    ['earth', 2.5, '../images/earth_hd.jpg', 30, 0.015],
    ['mars', 2.2, '../images/mars_hd.jpg', 37, 0.013],
    ['jupiter', 4.5, '../images/jupiter_hd.jpg', 47, 0.01],
    ['saturn', 4, '../images/saturn_hd.jpg', 58, 0.009, true, '../images/saturn_ring.jpg'],
    ['uranus', 3.5, '../images/uranus_hd.jpg', 68, 0.007, true, '../images/uranus_ring.png'],
    ['neptune', 3.2, '../images/neptune_hd.jpg', 77, 0.006],
    ['pluto', 1.2, '../images/pluto.jpg', 85, 0.004]
  ];

  config.forEach(([name, size, texture, distance, speed, hasRing = false, ringTexture = null]) => {
    const map = new THREE.TextureLoader().load(texture);
    const geo = new THREE.SphereGeometry(size, 32, 32);
    const mat = new THREE.MeshStandardMaterial({ map });
    const mesh = new THREE.Mesh(geo, mat);
    const pivot = new THREE.Object3D();
    mesh.position.x = distance;
    pivot.add(mesh);
    scene.add(pivot);
    planets.push({ mesh, pivot, speed, name });

    // Orbit ring
    const orbitRing = new THREE.Mesh(
      new THREE.RingGeometry(distance - 0.12, distance + 0.12, 128),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.22 })
    );
    orbitRing.rotation.x = -Math.PI / 2;
    scene.add(orbitRing);

    // Rings for Saturn/Uranus
    if (hasRing && ringTexture) {
      const ringMap = new THREE.TextureLoader().load(ringTexture);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(size + 1, size + 3, 64),
        new THREE.MeshBasicMaterial({ map: ringMap, side: THREE.DoubleSide, transparent: true })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.x = distance;
      pivot.add(ring);
    }

    // Moon (फक्त Earth साठी)
    if (name === 'earth') {
      const moonMap = new THREE.TextureLoader().load('../images/moon.jpg');
      const moonGeo = new THREE.SphereGeometry(0.7, 32, 32);
      const moonMat = new THREE.MeshStandardMaterial({ map: moonMap });
      moon = new THREE.Mesh(moonGeo, moonMat);
      moonPivot = new THREE.Object3D();
      moon.position.x = size + 2;
      moonPivot.add(moon);
      mesh.add(moonPivot);
    }
  });

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Explore button click (redirect to home.html)
  document.getElementById('exploreBtn').addEventListener('click', () => {
    window.location.href = './home.html';
  });

  // टॉगल बटण सेटअप
  toggleBtn = document.getElementById('toggleRevolutionBtn');
  revBtnText = document.getElementById('revBtnText');
  
  toggleBtn.addEventListener('click', () => {
    isRevolutionActive = !isRevolutionActive;
    if (isRevolutionActive) {
      revBtnText.innerText = '⏸️ पॉज रिव्हॉल्यूशन';
    } else {
      revBtnText.innerText = '▶️ सुरू करा रिव्हॉल्यूशन';
    }
  });
}

function animate() {
  if (isRevolutionActive) {
    planets.forEach(({ mesh, pivot, speed }) => {
      pivot.rotation.y += speed;
      mesh.rotation.y += speed * 5;
    });

    if (moon) moon.rotation.y += 0.02;
    if (moonPivot) moonPivot.rotation.y += 0.03;
  }

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

init();
animate();