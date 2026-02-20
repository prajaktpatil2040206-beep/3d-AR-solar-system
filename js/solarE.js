// Three.js variables
let scene, camera, renderer, controls;
let sun, earth, moon;
let earthOrbit, moonOrbit;
let starsGeometry, starsMaterial, stars;
let ambientLight, sunLight, earthLight;
let coronaEffect, ringEffect;

// Animation variables
let earthAngle = 0;
let moonAngle = 0;
let animationSpeed = 1;
let isPlaying = true;
let currentEclipseType = 'total';
let currentView = 'earth';
let zoomLevel = 1;
let eclipseDetected = false;
let lastEclipseTime = 0;

// Texture paths (relative to the HTML file)
const texturePaths = {
earth: '../images/earth_hd.jpg',
moon: '../images/moon.jpg',
sun: '../images/sun_hd.jpg'
};

// Eclipse information
const eclipseInfo = {
    total: {
        title: 'Total Solar Eclipse',
        description: 'The Moon completely covers the Sun, revealing the Sun\'s corona. This rare event creates a spectacular display as day turns into night for a few minutes.',
        duration: '2-7 minutes',
        visibility: 'Narrow path on Earth (about 100-200 km wide)',
        next: 'April 8, 2024',
        moonEarthDistance: 3,
        moonScale: 1,
        sunScale: 1,
        hasCorona: true,
        detectionThreshold: -0.98,
        lineThreshold: 0.8,
        color: '#fbbf24',
        icon: '✨'
    },
    partial: {
        title: 'Partial Solar Eclipse',
        description: 'The Moon covers only a portion of the Sun, creating a crescent shape. This is the most common type of solar eclipse and visible from a wider area.',
        duration: '1-3 hours',
        visibility: 'Wide region (thousands of km)',
        next: 'October 14, 2023',
        moonEarthDistance: 2.8,
        moonScale: 0.95,
        sunScale: 1,
        hasCorona: false,
        detectionThreshold: -0.92,
        lineThreshold: 1.2,
        color: '#60a5fa',
        icon: '🌘'
    },
    annular: {
        title: 'Annular Solar Eclipse',
        description: 'The Moon is too far from Earth to completely cover the Sun, creating a stunning "Ring of Fire" effect around the Moon\'s silhouette.',
        duration: '5-12 minutes',
        visibility: 'Narrow annular path',
        next: 'October 14, 2023',
        moonEarthDistance: 3.5,
        moonScale: 0.8,
        sunScale: 1,
        hasCorona: false,
        detectionThreshold: -0.95,
        lineThreshold: 1.0,
        color: '#a78bfa',
        icon: '🔥'
    }
};

// Initialize the 3D scene
function init3D() {
    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);

    // Create camera
    camera = new THREE.PerspectiveCamera(45, document.querySelector('.three-scene').clientWidth / 400, 0.1, 1000);
    camera.position.set(0, 8, 25);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(document.querySelector('.three-scene').clientWidth, 400);
    renderer.shadowMap.enabled = false;
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('3d-scene').appendChild(renderer.domElement);

    // Add controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = false;
    controls.enableZoom = true;
    controls.maxPolarAngle = Math.PI / 2;
    controls.minDistance = 5;
    controls.maxDistance = 50;

    // Add lights
    ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    // Sun light (positioned at sun)
    sunLight = new THREE.PointLight(0xffaa33, 2, 30);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);

    // Additional light for Earth
    earthLight = new THREE.PointLight(0x446688, 0.5, 20);
    scene.add(earthLight);

    // Add stars
    createStars();

    // Create celestial bodies
    createSun();
    createEarth();
    createMoon();

    // Add orbit lines
    createOrbits();

    // Hide loading screen after initialization
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1000);

    // Start animation
    animate();
}
function createStars() {
    starsGeometry = new THREE.BufferGeometry();
    const starsCount = 4000;
    const positions = new Float32Array(starsCount * 3);
    const colors = new Float32Array(starsCount * 3);
    
    for (let i = 0; i < starsCount * 3; i += 3) {
        const r = 80 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i] = r * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i + 2] = r * Math.cos(phi);
        
        const colorVal = 0.8 + Math.random() * 0.4;
        colors[i] = colorVal;
        colors[i + 1] = colorVal * (0.8 + Math.random() * 0.2);
        colors[i + 2] = colorVal;
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    starsMaterial = new THREE.PointsMaterial({ 
        size: 0.15, 
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

// Create Sun
function createSun() {
    const textureLoader = new THREE.TextureLoader();
    
    // Load texture with error handling
    const sunTexture = textureLoader.load(texturePaths.sun, 
        () => console.log('Sun texture loaded successfully'),
        undefined,
        (err) => {
            console.log('Sun texture not found, using color fallback');
        }
    );
    
    const geometry = new THREE.SphereGeometry(2.5, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        map: sunTexture,
        color: 0xffaa33,
        emissive: 0xff5500,
        emissiveIntensity: 1.5
    });
    sun = new THREE.Mesh(geometry, material);
    
    scene.add(sun);
    
    const glowGeometry = new THREE.SphereGeometry(2.7, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6600,
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    sun.add(glow);
    
    // Corona effect for total eclipse
    const coronaGeometry = new THREE.SphereGeometry(3.2, 32, 32);
    const coronaMaterial = new THREE.MeshBasicMaterial({
        color: 0xffaa88,
        transparent: true,
        opacity: 0,
        side: THREE.BackSide
    });
    coronaEffect = new THREE.Mesh(coronaGeometry, coronaMaterial);
    sun.add(coronaEffect);
    
    // Ring effect for annular eclipse
    const ringGeometry = new THREE.TorusGeometry(2.8, 0.1, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xffaa33,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
    });
    ringEffect = new THREE.Mesh(ringGeometry, ringMaterial);
    ringEffect.rotation.x = Math.PI / 2;
    sun.add(ringEffect);
}

// Create Earth
function createEarth() {
    const textureLoader = new THREE.TextureLoader();
    
    const earthTexture = textureLoader.load(texturePaths.earth,
        () => console.log('Earth texture loaded successfully'),
        undefined,
        (err) => console.log('Earth texture not found, using color fallback')
    );
    
    const geometry = new THREE.SphereGeometry(1.2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        map: earthTexture,
        color: 0x2dd4bf,
        roughness: 0.5,
        metalness: 0.1
    });
    earth = new THREE.Mesh(geometry, material);
    
    earth.castShadow = false;
    earth.receiveShadow = false;
    
    earth.position.x = 8;
    scene.add(earth);
}

// Create Moon
function createMoon() {
    const textureLoader = new THREE.TextureLoader();
    
    const moonTexture = textureLoader.load(texturePaths.moon,
        () => console.log('Moon texture loaded successfully'),
        undefined,
        (err) => console.log('Moon texture not found, using color fallback')
    );
    
    const geometry = new THREE.SphereGeometry(0.6, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        map: moonTexture,
        color: 0xcccccc,
        roughness: 0.8,
        emissive: 0x222222
    });
    moon = new THREE.Mesh(geometry, material);
    
    moon.castShadow = false;
    moon.receiveShadow = false;
    
    moon.position.x = 8 + 2.5;
    scene.add(moon);
}

// Create orbit lines
function createOrbits() {
    // Earth orbit around Sun
    const earthOrbitPoints = [];
    for (let i = 0; i <= 128; i++) {
        const angle = (i / 128) * Math.PI * 2;
        earthOrbitPoints.push(new THREE.Vector3(Math.cos(angle) * 8, 0, Math.sin(angle) * 8));
    }
    const earthOrbitGeometry = new THREE.BufferGeometry().setFromPoints(earthOrbitPoints);
    const earthOrbitMaterial = new THREE.LineBasicMaterial({ color: 0x2dd4bf, opacity: 0.2, transparent: true });
    earthOrbit = new THREE.LineLoop(earthOrbitGeometry, earthOrbitMaterial);
    scene.add(earthOrbit);
    
    // Moon orbit around Earth
    const moonOrbitPoints = [];
    for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        moonOrbitPoints.push(new THREE.Vector3(Math.cos(angle) * 2.5, 0, Math.sin(angle) * 2.5));
    }
    const moonOrbitGeometry = new THREE.BufferGeometry().setFromPoints(moonOrbitPoints);
    const moonOrbitMaterial = new THREE.LineBasicMaterial({ color: 0xcccccc, opacity: 0.2, transparent: true });
    moonOrbit = new THREE.LineLoop(moonOrbitGeometry, moonOrbitMaterial);
    
    scene.add(moonOrbit);
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    if (isPlaying) {
        // Update angles based on speed
        earthAngle += 0.005 * animationSpeed;
        moonAngle += 0.04 * animationSpeed;
        
        // Earth orbits around Sun
        earth.position.x = Math.cos(earthAngle) * 8;
        earth.position.z = Math.sin(earthAngle) * 8;
        
        // Moon orbits around Earth
        const info = eclipseInfo[currentEclipseType];
        const moonDistance = info.moonEarthDistance;
        
        moon.position.x = earth.position.x + Math.cos(moonAngle) * moonDistance;
        moon.position.z = earth.position.z + Math.sin(moonAngle) * moonDistance;
        moon.position.y = Math.sin(moonAngle * 2) * 0.3;
        
        // Update moon orbit visual
        moonOrbit.position.copy(earth.position);
        
        // Update moon scale based on eclipse type
        moon.scale.set(info.moonScale, info.moonScale, info.moonScale);
        
        // Check for eclipse
        const eclipseHappening = isEclipseOccurring();
        
        // Update visual effects based on eclipse
        updateEclipseEffects(eclipseHappening);
        
        // Handle eclipse detection and notification
        if (eclipseHappening && !eclipseDetected && Date.now() - lastEclipseTime > 5000) {
            eclipseDetected = true;
            lastEclipseTime = Date.now();
            
            // Show eclipse notification
            showEclipseNotification(currentEclipseType);
            
            // Pause briefly for effect
            setTimeout(() => {
                eclipseDetected = false;
            }, 2000);
        }
        
        // Update progress bar
        updateProgress();
    }
    
    // Rotate stars slowly
    stars.rotation.y += 0.0001;
    
    // Rotate Earth and Moon on their axes
    if (earth) earth.rotation.y += 0.01;
    if (moon) moon.rotation.y += 0.005;
    
    controls.update();
    renderer.render(scene, camera);
}

// Update eclipse visual effects
function updateEclipseEffects(eclipseHappening) {
    const info = eclipseInfo[currentEclipseType];
    
    if (eclipseHappening) {
        // Dim the sun slightly during eclipse
        sun.material.emissiveIntensity = 1.0;
        
        // Show type-specific effects
        if (currentEclipseType === 'total') {
            coronaEffect.material.opacity = 0.4;
            ringEffect.material.opacity = 0;
            
            // Add subtle flash effect
            document.body.style.boxShadow = 'inset 0 0 100px rgba(251, 191, 36, 0.3)';
        } 
        else if (currentEclipseType === 'annular') {
            coronaEffect.material.opacity = 0;
            ringEffect.material.opacity = 0.8;
            
            // Add purple glow for annular
            document.body.style.boxShadow = 'inset 0 0 100px rgba(167, 139, 250, 0.3)';
        } 
        else if (currentEclipseType === 'partial') {
            coronaEffect.material.opacity = 0;
            ringEffect.material.opacity = 0;
            
            // Add blue glow for partial
            document.body.style.boxShadow = 'inset 0 0 100px rgba(96, 165, 250, 0.2)';
        }
        
        // Highlight the eclipse card
        highlightEclipseCard(currentEclipseType, true);
    } 
    else {
        // Reset effects
        sun.material.emissiveIntensity = 1.5;
        coronaEffect.material.opacity = 0;
        ringEffect.material.opacity = 0;
        document.body.style.boxShadow = 'none';
        
        // Remove card highlight
        highlightEclipseCard(currentEclipseType, false);
    }
}

// Highlight eclipse card
function highlightEclipseCard(type, highlight) {
    const card = document.querySelector(`.eclipse-card[data-type="${type}"]`);
    if (card) {
        if (highlight) {
            card.style.transform = 'scale(1.05)';
            card.style.borderColor = eclipseInfo[type].color;
            card.style.boxShadow = `0 0 30px ${eclipseInfo[type].color}80`;
            card.style.transition = 'all 0.3s ease';
        } else {
            card.style.transform = 'scale(1)';
            card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            card.style.boxShadow = 'none';
        }
    }
}

// Show eclipse notification
function showEclipseNotification(type) {
    const info = eclipseInfo[type];
    const notification = document.createElement('div');
    notification.className = 'eclipse-notification';
    
    let message = '';
    if (type === 'total') {
        message = '✨ TOTAL SOLAR ECLIPSE! ✨';
    } else if (type === 'partial') {
        message = '🌘 PARTIAL SOLAR ECLIPSE! 🌘';
    } else {
        message = '🔥 RING OF FIRE! ANNULAR ECLIPSE! 🔥';
    }
    
    notification.innerHTML = `
        <div class="notification-content" style="border-color: ${info.color}">
            <i class="fas fa-sun" style="color: ${info.color}"></i>
            <span>${message}</span>
            <i class="fas fa-moon" style="color: ${info.color}"></i>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 2000;
        animation: notificationPulse 2s ease;
        pointer-events: none;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Check if eclipse is occurring
function isEclipseOccurring() {
    if (!earth || !moon) return false;
    
    // Calculate vectors
    const sunPos = new THREE.Vector3(0, 0, 0);
    const earthPos = earth.position.clone();
    const moonPos = moon.position.clone();
    
    // Vector from Sun to Earth
    const sunToEarth = earthPos.clone().normalize();
    
    // Vector from Earth to Moon
    const earthToMoon = moonPos.clone().sub(earthPos).normalize();
    
    // Check if Moon is between Sun and Earth (dot product negative means opposite directions)
    const dot = sunToEarth.dot(earthToMoon);
    
    // Calculate how far Moon is from the Sun-Earth line
    const sunToEarthLine = earthPos.clone().normalize();
    const moonRelativeToEarth = moonPos.clone().sub(earthPos);
    const crossProduct = new THREE.Vector3().crossVectors(sunToEarthLine, moonRelativeToEarth);
    const distanceFromLine = crossProduct.length() / sunToEarthLine.length();
    
    // Get thresholds based on eclipse type
    const info = eclipseInfo[currentEclipseType];
    
    // Check if conditions are met
    return dot < info.detectionThreshold && distanceFromLine < info.lineThreshold;
}

// Update progress bar
function updateProgress() {
    const progress = ((earthAngle % (Math.PI * 2)) / (Math.PI * 2)) * 100;
    document.querySelector('.progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').textContent = `Earth Orbit: ${Math.round(progress)}%`;
}

// Change eclipse type
function changeEclipseType() {
    const select = document.getElementById('eclipse-type-select');
    currentEclipseType = select.value;
    
    const info = eclipseInfo[currentEclipseType];
    document.getElementById('eclipse-type-title').textContent = info.title;
    document.getElementById('viewer-description').textContent = info.description;
    document.getElementById('duration').textContent = info.duration;
    document.getElementById('visibility').textContent = info.visibility;
    document.getElementById('next-eclipse').textContent = info.next;
    
    // Update moon scale
    if (moon) {
        moon.scale.set(info.moonScale, info.moonScale, info.moonScale);
    }
    
    // Highlight corresponding card
    document.querySelectorAll('.eclipse-card').forEach(card => {
        card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        card.style.boxShadow = 'none';
    });
    const activeCard = document.querySelector(`.eclipse-card[data-type="${currentEclipseType}"]`);
    if (activeCard) {
        activeCard.style.borderColor = info.color;
    }
    
    // Reset any ongoing eclipse effects
    eclipseDetected = false;
    updateEclipseEffects(false);
}

// Load eclipse from card click
function loadEclipse(type) {
    currentEclipseType = type;
    document.getElementById('eclipse-type-select').value = type;
    changeEclipseType();
    scrollToSection('3d-viewer');
}

// Set view angle
function setView(view) {
    currentView = view;
    
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    if (view === 'earth') {
        camera.position.set(earth.position.x + 3, earth.position.y + 2, earth.position.z + 3);
        controls.target.copy(earth.position);
    } else if (view === 'space') {
        camera.position.set(0, 15, 25);
        controls.target.set(0, 0, 0);
    } else if (view === 'moon') {
        camera.position.set(moon.position.x + 2, moon.position.y + 1, moon.position.z + 2);
        controls.target.copy(moon.position);
    }
    controls.update();
}

// Play animation
function playAnimation() {
    isPlaying = true;
}

// Pause animation
function pauseAnimation() {
    isPlaying = false;
}

// Reset animation
function resetAnimation() {
    earthAngle = 0;
    moonAngle = 0;
    isPlaying = true;
    eclipseDetected = false;
    updateEclipseEffects(false);
}

// Update animation speed
function updateSpeed(value) {
    animationSpeed = parseFloat(value);
    document.getElementById('speedValue').textContent = value + 'x';
}

// Update zoom
function updateZoom(value) {
    zoomLevel = parseFloat(value);
    document.getElementById('zoomValue').textContent = value + 'x';
    camera.zoom = zoomLevel;
    camera.updateProjectionMatrix();
}

// Scroll to section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Create star background effect
function createStarBackground() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 300; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = star.style.height = Math.random() * 3 + 'px';
        star.style.animationDelay = Math.random() * 5 + 's';
        star.style.animationDuration = (2 + Math.random() * 3) + 's';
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

// Initialize everything when page loads
window.onload = () => {
    createStarBackground();
    init3D();
    changeEclipseType();
    
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
};

// Add CSS for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes notificationPulse {
        0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
        }
    }
    
    .notification-content {
        background: linear-gradient(45deg, #1e2a47, #2d3b5c);
        padding: 20px 40px;
        border-radius: 50px;
        font-size: 1.5rem;
        font-weight: bold;
        border: 3px solid;
        box-shadow: 0 0 50px currentColor;
        display: flex;
        align-items: center;
        gap: 20px;
        backdrop-filter: blur(10px);
    }
    
    .notification-content i {
        font-size: 2rem;
    }
    
    .notification-content span {
        background: linear-gradient(45deg, #fff, #e2e8f0);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
`;
document.head.appendChild(style);