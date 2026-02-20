// Three.js variables
let scene, camera, renderer, controls;
let sun, moon;
let stars;
let isPlaying = true;
let angle = 0;
let animationSpeed = 1;
let currentView = 'default';
let coverage = 45;

// Initialize the 3D scene
function initScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);

    camera = new THREE.PerspectiveCamera(45, document.querySelector('.three-scene').clientWidth / 400, 0.1, 1000);
    camera.position.set(0, 5, 15);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(document.querySelector('.three-scene').clientWidth, 400);
    renderer.shadowMap.enabled = false;
    document.getElementById('partial-scene').appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = false;
    controls.enableZoom = true;

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xffaa33, 2, 30);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Stars
    createStars();

    // Create Sun
    const sunGeometry = new THREE.SphereGeometry(2, 64, 64);
    const sunMaterial = new THREE.MeshStandardMaterial({
        color: 0xffaa33,
        emissive: 0xff5500,
        emissiveIntensity: 1.5
    });
    sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    // Add sun glow
    const glowGeometry = new THREE.SphereGeometry(2.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6600,
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    sun.add(glow);

    // Create Moon
    const moonGeometry = new THREE.SphereGeometry(1.7, 64, 64);
    const moonMaterial = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        roughness: 0.8,
        emissive: 0x222222
    });
    moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.x = 4;
    scene.add(moon);

    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1000);

    animate();
}

// Create stars background
function createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const positions = new Float32Array(starsCount * 3);
    
    for (let i = 0; i < starsCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 200;
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
    stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    if (isPlaying) {
        angle += 0.01 * animationSpeed;
        
        // Moon orbits around Sun
        moon.position.x = Math.cos(angle) * 4;
        moon.position.z = Math.sin(angle) * 4;
        
        // Update coverage based on moon position
        updateCoverage();
    }

    // Rotate stars
    if (stars) stars.rotation.y += 0.0001;

    controls.update();
    renderer.render(scene, camera);
}

// Update coverage percentage
function updateCoverage() {
    // Calculate coverage based on moon position relative to sun
    const distance = Math.abs(moon.position.x);
    coverage = Math.max(0, Math.min(70, 70 - (distance * 10)));
    
    document.getElementById('coverageFill').style.width = coverage + '%';
    document.getElementById('coverageText').textContent = Math.round(coverage) + '% Covered';
}

// Toggle play/pause
function togglePlay() {
    isPlaying = !isPlaying;
    const icon = document.getElementById('playIcon');
    if (isPlaying) {
        icon.className = 'fas fa-pause';
    } else {
        icon.className = 'fas fa-play';
    }
}

// Reset simulation
function resetSimulation() {
    angle = 0;
    isPlaying = true;
    document.getElementById('playIcon').className = 'fas fa-pause';
}

// Update speed
function updateSpeed(value) {
    animationSpeed = parseFloat(value);
}

// Change view
function changeView(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('.view-option').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (view === 'default') {
        camera.position.set(0, 5, 15);
        controls.target.set(0, 0, 0);
    } else if (view === 'earth') {
        camera.position.set(3, 2, 5);
        controls.target.set(0, 0, 0);
    } else if (view === 'moon') {
        camera.position.set(moon.position.x + 2, 2, moon.position.z + 2);
        controls.target.copy(moon.position);
    }
    controls.update();
} 

// Create star background effect
function createStarBackground() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = Math.random() * 3 + 'px';
        star.style.animationDelay = Math.random() * 5 + 's';
        starsContainer.appendChild(star);
    }
}

// Handle window resize
window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = document.querySelector('.three-scene').clientWidth / 400;
        camera.updateProjectionMatrix();
        renderer.setSize(document.querySelector('.three-scene').clientWidth, 400);
    }
});

// Initialize
window.onload = () => {
    createStarBackground();
    initScene();
};