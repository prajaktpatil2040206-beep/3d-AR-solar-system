// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initializeNavigation();
    initializeViewerControls();
    updateViewerInfo('total');
    init3DViewer(); // Initialize 3D viewer
});

// Create star background
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 2 + 1;
        
        // Random animation delay
        const delay = Math.random() * 5;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// Navigation functionality
function initializeNavigation() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Update active navigation link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`a[href="#${sectionId}"]`).classList.add('active');
    }
}

// 3D Viewer Variables
let scene, camera, renderer, earth, moon, sun;
let isAnimating = false;
let animationId;
let currentEclipseType = 'total';
let isMouseDown = false;
let previousMousePosition = { x: 0, y: 0 };
let eclipseIndicator, eclipseStatusText;
let orbits = [];
let umbraShadow, penumbraShadow;

// Initialize 3D Viewer
function init3DViewer() {
    // Clear existing scene
    const sceneElement = document.getElementById('3d-scene');
    sceneElement.innerHTML = '';
    
    // Create Three.js scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000011);
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(75, sceneElement.clientWidth / sceneElement.clientHeight, 0.1, 1000);
    camera.position.z = 50;
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(sceneElement.clientWidth, sceneElement.clientHeight);
    sceneElement.appendChild(renderer.domElement);
    
    // Add mouse controls
    setupMouseControls();
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0x333333);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    
    // Create eclipse indicator
    createEclipseIndicator();
    
    // Create celestial bodies with your images
    createCelestialBodies();
    
    // Create detailed orbital paths
    createDetailedOrbits();
    
    // Start animation loop
    animate();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

// Setup mouse controls for camera rotation
function setupMouseControls() {
    const sceneElement = document.getElementById('3d-scene');
    
    sceneElement.addEventListener('mousedown', (event) => {
        isMouseDown = true;
        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
        sceneElement.style.cursor = 'grabbing';
    });
    
    sceneElement.addEventListener('mousemove', (event) => {
        if (!isMouseDown) return;
        
        const deltaMove = {
            x: event.clientX - previousMousePosition.x,
            y: event.clientY - previousMousePosition.y
        };
        
        // Rotate camera based on mouse movement
        camera.position.x += deltaMove.x * 0.01;
        camera.position.y -= deltaMove.y * 0.01;
        
        // Always look at the center of the scene
        camera.lookAt(scene.position);
        
        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    });
    
    sceneElement.addEventListener('mouseup', () => {
        isMouseDown = false;
        sceneElement.style.cursor = 'grab';
    });
    
    sceneElement.addEventListener('mouseleave', () => {
        isMouseDown = false;
        sceneElement.style.cursor = 'grab';
    });
    
    // Add zoom with mouse wheel
    sceneElement.addEventListener('wheel', (event) => {
        event.preventDefault();
        camera.position.z += event.deltaY * 0.1;
        camera.position.z = Math.max(20, Math.min(100, camera.position.z));
    });
    
    sceneElement.style.cursor = 'grab';
}

// Create eclipse indicator
function createEclipseIndicator() {
    // Create a text sprite for eclipse status
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    
    context.fillStyle = 'rgba(0, 0, 0, 0.7)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = '48px Arial';
    context.fillStyle = 'white';
    context.textAlign = 'center';
    context.fillText('ECLIPSE STATUS', canvas.width / 2, 60);
    
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture });
    eclipseIndicator = new THREE.Sprite(material);
    eclipseIndicator.scale.set(20, 10, 1);
    eclipseIndicator.position.set(0, 25, 0);
    eclipseIndicator.visible = false;
    scene.add(eclipseIndicator);
    
    // Create eclipse status text element
    eclipseStatusText = document.createElement('div');
    eclipseStatusText.style.cssText = `
        position: absolute;
        top: 10px;
        left: 10px;
        background: rgba(0, 0, 0, 0.8);
        color: #a78bfa;
        padding: 10px 15px;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        font-weight: bold;
        border-left: 4px solid #a78bfa;
        z-index: 100;
        display: none;
    `;
    document.getElementById('3d-scene').appendChild(eclipseStatusText);
}

// Create celestial bodies with your images
function createCelestialBodies() {
    const textureLoader = new THREE.TextureLoader();
    
    // Sun (as light source for lunar eclipse)
    const sunGeometry = new THREE.SphereGeometry(12, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xffd700,
        emissive: 0xff4500,
        emissiveIntensity: 0.8
    });
    sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sun.position.set(-80, 0, 0); // Position Sun far away
    scene.add(sun);
    
    // Sun glow
    const sunGlowGeometry = new THREE.SphereGeometry(13, 32, 32);
    const sunGlowMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6b00,
        transparent: true,
        opacity: 0.3,
        side: THREE.BackSide
    });
    const sunGlow = new THREE.Mesh(sunGlowGeometry, sunGlowMaterial);
    sun.add(sunGlow);
    
    // Earth
    const earthGeometry = new THREE.SphereGeometry(6, 32, 32);
    const earthMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x4f46e5
    });
    earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);
    
    // Earth's atmosphere glow
    const earthGlowGeometry = new THREE.SphereGeometry(6.5, 32, 32);
    const earthGlowMaterial = new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide
    });
    const earthGlow = new THREE.Mesh(earthGlowGeometry, earthGlowMaterial);
    earth.add(earthGlow);
    
    // Moon
    const moonGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const moonMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xcbd5e1
    });
    moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.x = 25;
    scene.add(moon);
    
    // Create Earth's shadows
    createEarthShadows();
}

// Create Earth's shadows (umbra and penumbra)
function createEarthShadows() {
    // Umbra shadow (dark inner shadow)
    const umbraGeometry = new THREE.ConeGeometry(8, 40, 32);
    const umbraMaterial = new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide
    });
    umbraShadow = new THREE.Mesh(umbraGeometry, umbraMaterial);
    umbraShadow.rotation.x = Math.PI / 2;
    umbraShadow.position.x = 30; // Position beyond Earth
    scene.add(umbraShadow);
    
    // Penumbra shadow (lighter outer shadow)
    const penumbraGeometry = new THREE.ConeGeometry(12, 60, 32);
    const penumbraMaterial = new THREE.MeshBasicMaterial({
        color: 0x333333,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide
    });
    penumbraShadow = new THREE.Mesh(penumbraGeometry, penumbraMaterial);
    penumbraShadow.rotation.x = Math.PI / 2;
    penumbraShadow.position.x = 30;
    scene.add(penumbraShadow);
}

// Create detailed orbital paths
function createDetailedOrbits() {
    // Clear existing orbits
    orbits.forEach(orbit => scene.remove(orbit));
    orbits = [];
    
    // Moon orbit around Earth
    const moonOrbit = createOrbit(25, 0xa78bfa, 'Moon Orbit');
    scene.add(moonOrbit);
    orbits.push(moonOrbit);
    
    // Earth's shadow cone visualization
    const shadowPath = createOrbit(30, 0xef4444, 'Shadow Path');
    shadowPath.rotation.x = Math.PI / 6; // Tilted orbit
    scene.add(shadowPath);
    orbits.push(shadowPath);
    
    // Ecliptic plane reference
    const eclipticGeometry = new THREE.RingGeometry(20, 35, 64);
    const eclipticMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ff00,
        transparent: true,
        opacity: 0.1,
        side: THREE.DoubleSide
    });
    const ecliptic = new THREE.Mesh(eclipticGeometry, eclipticMaterial);
    ecliptic.rotation.x = Math.PI / 2;
    scene.add(ecliptic);
    orbits.push(ecliptic);
}

// Helper function to create orbit rings
function createOrbit(radius, color, label) {
    const orbitGeometry = new THREE.RingGeometry(radius - 0.1, radius + 0.1, 128);
    const orbitMaterial = new THREE.MeshBasicMaterial({
        color: color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6
    });
    const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
    orbit.rotation.x = Math.PI / 2;
    
    // Add orbit label
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    context.fillStyle = 'rgba(0, 0, 0, 0)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = '24px Arial';
    context.fillStyle = color;
    context.textAlign = 'center';
    context.fillText(label, canvas.width / 2, 40);
    
    const texture = new THREE.CanvasTexture(canvas);
    const labelMaterial = new THREE.SpriteMaterial({ map: texture });
    const labelSprite = new THREE.Sprite(labelMaterial);
    labelSprite.scale.set(8, 2, 1);
    labelSprite.position.set(radius + 5, 0, 0);
    orbit.add(labelSprite);
    
    return orbit;
}

// Check for eclipse and update indicator
function checkEclipse() {
    // Calculate Moon's position relative to Earth's shadow
    const moonToUmbra = new THREE.Vector3().subVectors(moon.position, umbraShadow.position);
    const distanceToUmbra = moonToUmbra.length();
    
    // Calculate angular separation
    const earthToMoon = new THREE.Vector3().subVectors(moon.position, earth.position);
    const earthToUmbra = new THREE.Vector3().subVectors(umbraShadow.position, earth.position);
    
    const dotProduct = earthToMoon.dot(earthToUmbra);
    const angle = Math.acos(dotProduct / (earthToMoon.length() * earthToUmbra.length()));
    
    // Eclipse occurs when Moon is aligned with Earth's shadow
    const isEclipse = angle < 0.15 && distanceToUmbra < 15;
    
    if (isEclipse) {
        // Determine eclipse type based on alignment
        let eclipseType = '';
        let eclipseColor = '';
        
        if (distanceToUmbra < 5) {
            eclipseType = 'TOTAL LUNAR ECLIPSE';
            eclipseColor = '#ef4444'; // Red for blood moon
            // Change Moon color to red during total eclipse
            moon.material.color.set(0xff6b6b);
        } else if (distanceToUmbra < 10) {
            eclipseType = 'PARTIAL LUNAR ECLIPSE';
            eclipseColor = '#f59e0b'; // Orange
            moon.material.color.set(0xcbd5e1); // Reset to normal
        } else {
            eclipseType = 'PENUMBRAL LUNAR ECLIPSE';
            eclipseColor = '#a78bfa'; // Purple
            moon.material.color.set(0xcbd5e1); // Reset to normal
        }
        
        // Show eclipse indicator
        eclipseIndicator.visible = true;
        updateEclipseIndicator(eclipseType, eclipseColor);
        
        // Update status text
        eclipseStatusText.textContent = `🌕 ${eclipseType} IN PROGRESS`;
        eclipseStatusText.style.borderLeftColor = eclipseColor;
        eclipseStatusText.style.color = eclipseColor;
        eclipseStatusText.style.display = 'block';
        
    } else {
        // Hide eclipse indicator
        eclipseIndicator.visible = false;
        eclipseStatusText.style.display = 'none';
        // Reset Moon color
        moon.material.color.set(0xcbd5e1);
    }
}

// Update eclipse indicator appearance
function updateEclipseIndicator(type, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    
    context.fillStyle = 'rgba(0, 0, 0, 0.8)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw border
    context.strokeStyle = color;
    context.lineWidth = 8;
    context.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
    
    context.font = 'bold 36px Arial';
    context.fillStyle = color;
    context.textAlign = 'center';
    context.fillText('🌕 LUNAR ECLIPSE DETECTED', canvas.width / 2, 80);
    
    context.font = 'bold 48px Arial';
    context.fillStyle = 'white';
    context.fillText(type, canvas.width / 2, 150);
    
    context.font = '24px Arial';
    context.fillStyle = '#cccccc';
    context.fillText('Moon is entering Earth\'s shadow', canvas.width / 2, 200);
    
    const texture = new THREE.CanvasTexture(canvas);
    eclipseIndicator.material.map = texture;
    eclipseIndicator.material.needsUpdate = true;
}

// Animation loop
function animate() {
    animationId = requestAnimationFrame(animate);
    
    if (isAnimating) {
        // Rotate celestial bodies
        earth.rotation.y += 0.001;
        moon.rotation.y += 0.005;
        
        // Move Moon around Earth with realistic orbital mechanics
        const moonTime = Date.now() * 0.0001 * (document.getElementById('speedControl').value / 5);
        const moonOrbitRadius = 25;
        
        // Add slight orbital inclination
        const inclination = 0.1;
        moon.position.x = Math.cos(moonTime) * moonOrbitRadius;
        moon.position.y = Math.sin(moonTime * 2) * inclination * moonOrbitRadius;
        moon.position.z = Math.sin(moonTime) * moonOrbitRadius;
        
        // Update shadow positions to follow orbital mechanics
        const shadowTime = Date.now() * 0.00008 * (document.getElementById('speedControl').value / 5);
        umbraShadow.position.x = 30 + Math.cos(shadowTime) * 5;
        umbraShadow.position.z = Math.sin(shadowTime) * 5;
        penumbraShadow.position.x = umbraShadow.position.x;
        penumbraShadow.position.z = umbraShadow.position.z;
        
        // Update Moon orbit position visualization
        orbits[0].position.x = earth.position.x;
        orbits[0].position.z = earth.position.z;
        
        // Check for eclipse
        checkEclipse();
        
        // Update eclipse type based on current configuration
        updateCurrentEclipseType();
        
        // Update Moon phase
        updateMoonPhase();
    }
    
    renderer.render(scene, camera);
}

// Update current eclipse type based on celestial positions
function updateCurrentEclipseType() {
    const moonToUmbra = new THREE.Vector3().subVectors(moon.position, umbraShadow.position);
    const distanceToUmbra = moonToUmbra.length();
    
    if (distanceToUmbra < 15) { // Close to shadow
        if (distanceToUmbra < 5) {
            currentEclipseType = 'total';
        } else if (distanceToUmbra < 10) {
            currentEclipseType = 'partial';
        } else {
            currentEclipseType = 'penumbral';
        }
        
        // Update the selector to match detected type
        document.getElementById('eclipse-type-select').value = currentEclipseType;
        updateViewerInfo(currentEclipseType);
    }
}

// Update Moon phase based on selection
function updateMoonPhase() {
    const phase = document.getElementById('moon-phase').value;
    
    // Adjust Moon's appearance based on phase
    switch(phase) {
        case 'full':
            // Full moon - bright and fully illuminated
            moon.material.emissiveIntensity = 0.1;
            break;
        case 'waning':
            // Waning gibbous - slightly dimmer
            moon.material.emissiveIntensity = 0.05;
            // Could add phase shading here
            break;
        case 'waxing':
            // Waxing gibbous - slightly dimmer
            moon.material.emissiveIntensity = 0.05;
            // Could add phase shading here
            break;
    }
}

// Update eclipse type from UI
function updateEclipseType(type) {
    currentEclipseType = type;
    
    // Adjust shadow positions based on selected eclipse type
    switch(type) {
        case 'total':
            // Position for total eclipse
            umbraShadow.position.set(30, 0, 0);
            break;
        case 'partial':
            // Position for partial eclipse
            umbraShadow.position.set(28, 2, 2);
            break;
        case 'penumbral':
            // Position for penumbral eclipse
            umbraShadow.position.set(32, -3, -3);
            break;
    }
    penumbraShadow.position.copy(umbraShadow.position);
    
    updateCameraPosition();
}

// Update camera position based on selected view
function updateCameraPosition() {
    const activeView = document.querySelector('.view-btn.active').getAttribute('data-view');
    
    switch(activeView) {
        case 'earth':
            camera.position.set(0, 8, 45);
            camera.lookAt(earth.position);
            break;
        case 'space':
            camera.position.set(0, 60, 0);
            camera.lookAt(scene.position);
            break;
        case 'moon':
            camera.position.set(moon.position.x + 10, 5, moon.position.z);
            camera.lookAt(moon.position);
            break;
    }
}

// Window resize handler
function onWindowResize() {
    const sceneElement = document.getElementById('3d-scene');
    camera.aspect = sceneElement.clientWidth / sceneElement.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(sceneElement.clientWidth, sceneElement.clientHeight);
}

// 3D Viewer Controls
function initializeViewerControls() {
    // View buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            viewButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateCameraPosition();
        });
    });
    
    // Eclipse type select
    const typeSelect = document.getElementById('eclipse-type-select');
    typeSelect.addEventListener('change', function() {
        updateViewerInfo(this.value);
        updateEclipseType(this.value);
    });
    
    // Moon phase select
    const phaseSelect = document.getElementById('moon-phase');
    phaseSelect.addEventListener('change', function() {
        updateMoonPhase();
    });
    
    // Animation controls
    document.getElementById('play-anim').addEventListener('click', playAnimation);
    document.getElementById('pause-anim').addEventListener('click', pauseAnimation);
    document.getElementById('reset-anim').addEventListener('click', resetAnimation);
    
    // Speed control
    const speedControl = document.getElementById('speedControl');
    speedControl.addEventListener('input', function() {
        updateAnimationSpeed(this.value);
    });
}

// Update 3D View
function update3DView(viewType) {
    updateCameraPosition();
}

// Update Viewer Information
function updateViewerInfo(eclipseType) {
    const info = {
        total: {
            title: "Total Lunar Eclipse",
            description: "The Moon passes completely through Earth's umbral shadow, creating the spectacular Blood Moon effect. This occurs when Earth is directly between the Sun and Moon.",
            duration: "1-2 hours of totality",
            visibility: "Entire night side of Earth",
            next: "March 14, 2025"
        },
        partial: {
            title: "Partial Lunar Eclipse", 
            description: "Only part of the Moon enters Earth's umbral shadow, creating a dramatic partial coverage effect. The rest of the Moon remains in penumbral shadow or full sunlight.",
            duration: "2-4 hours overall",
            visibility: "Entire night side of Earth",
            next: "September 18, 2024"
        },
        penumbral: {
            title: "Penumbral Lunar Eclipse",
            description: "The Moon passes through Earth's penumbral shadow, creating a subtle shading effect that can be difficult to notice. The Moon dims slightly but doesn't show dramatic darkening.",
            duration: "4+ hours overall",
            visibility: "Entire night side of Earth",
            next: "March 25, 2024"
        }
    };
    
    const data = info[eclipseType];
    document.getElementById('viewer-title').innerHTML = `<i class="fas fa-info-circle"></i> ${data.title}`;
    document.getElementById('viewer-description').textContent = data.description;
    document.getElementById('duration').textContent = data.duration;
    document.getElementById('visibility').textContent = data.visibility;
    document.getElementById('next-eclipse').textContent = data.next;
}

// Animation Controls
function playAnimation() {
    isAnimating = true;
    document.getElementById('play-anim').disabled = true;
    document.getElementById('pause-anim').disabled = false;
}

function pauseAnimation() {
    isAnimating = false;
    document.getElementById('play-anim').disabled = false;
    document.getElementById('pause-anim').disabled = true;
}

function resetAnimation() {
    // Reset positions
    earth.rotation.set(0, 0, 0);
    moon.rotation.set(0, 0, 0);
    moon.position.set(25, 0, 0);
    umbraShadow.position.set(30, 0, 0);
    penumbraShadow.position.set(30, 0, 0);
    
    // Reset Moon color
    moon.material.color.set(0xcbd5e1);
    
    // Reset camera
    camera.position.set(0, 8, 45);
    camera.lookAt(earth.position);
    
    // Reset to earth view
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.view-btn[data-view="earth"]').classList.add('active');
    
    // Reset moon phase
    document.getElementById('moon-phase').value = 'full';
    updateMoonPhase();
    
    // Hide eclipse indicator
    eclipseIndicator.visible = false;
    eclipseStatusText.style.display = 'none';
}

function updateAnimationSpeed(speed) {
    // Speed is automatically used in the animation loop
    console.log(`Animation speed: ${speed}`);
}

// Add CSS for the 3D viewer
const style = document.createElement('style');
style.textContent = `
    #3d-scene {
        width: 100%;
        height: 400px;
        background: #000;
        border-radius: 10px;
        overflow: hidden;
        position: relative;
    }
    
    #3d-scene canvas {
        border-radius: 10px;
    }
    
    .viewer-controls {
        background: rgba(30, 41, 59, 0.7);
        backdrop-filter: blur(10px);
        border-radius: 15px;
        padding: 2rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .control-group {
        margin-bottom: 2rem;
    }
    
    .control-group h4 {
        color: var(--text);
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .control-select, .speed-slider {
        width: 100%;
        padding: 10px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid var(--accent);
        color: var(--text);
    }
    
    .view-buttons {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .view-btn, .anim-btn {
        background: transparent;
        color: var(--text);
        border: 1px solid var(--accent);
        padding: 10px 15px;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .view-btn.active, .view-btn:hover,
    .anim-btn:hover {
        background: var(--accent);
        color: var(--text);
    }
    
    .anim-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .animation-controls {
        display: flex;
        gap: 0.5rem;
    }
    
    .viewer-info {
        padding: 1.5rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .viewer-stats {
        display: flex;
        gap: 1rem;
        margin-top: 1rem;
        flex-wrap: wrap;
    }
    
    .viewer-stat {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: rgba(168, 85, 247, 0.1);
        padding: 0.5rem 1rem;
        border-radius: 10px;
        font-size: 0.9rem;
    }
    
    .orbit-label {
        font-size: 12px;
        color: white;
        background: rgba(0, 0, 0, 0.7);
        padding: 2px 6px;
        border-radius: 3px;
        pointer-events: none;
    }
`;
document.head.appendChild(style);