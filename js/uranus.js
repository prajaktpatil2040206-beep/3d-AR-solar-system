// uranus.js - Uranus Exploration Website with HD Texture and Rings
console.log('Starting Uranus Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Uranus');
    
    // Check if Three.js is available
    if (typeof THREE === 'undefined') {
        console.error('Three.js library not loaded');
        showError('3D visualization requires Three.js library');
        return;
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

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
            }
        });
    });

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in animation
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Planet interaction
    const planet = document.getElementById('uranus-planet');
    let isRotating = true;

    if (planet) {
        planet.addEventListener('click', () => {
            if (isRotating) {
                planet.style.animationPlayState = 'paused';
            } else {
                planet.style.animationPlayState = 'running';
            }
            isRotating = !isRotating;
        });
    }

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // CTA button interaction
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            const visualization = document.getElementById('visualization');
            if (visualization) {
                visualization.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    // Initialize 3D Visualization
    if (document.getElementById('uranus-3d-canvas')) {
        console.log('Initializing Uranus 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Uranus 3D canvas element not found');
    }

    console.log('Uranus Exploration Website Loaded Successfully!');
});

// Error display function
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<p>${message}</p>`;
    document.body.prepend(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// 3D Visualization Code for Uranus with HD Texture and Rings
function init3DVisualization() {
    const canvas = document.getElementById('uranus-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const ringsButton = document.getElementById('toggle-rings');
    const cloudsButton = document.getElementById('toggle-clouds');

    if (!canvas) {
        console.error('Uranus 3D canvas not found');
        return;
    }

    let scene, camera, renderer, uranus, rings, controls, uranusGroup;
    let isRotating3D = true;
    let showRings = true;
    let showCloudDetails = true;
    let cloudLayer;

    function init() {
        // Scene - CHANGED TO BLACK BACKGROUND
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000); // Pure black background

        // Camera
        camera = new THREE.PerspectiveCamera(
            60, 
            canvas.clientWidth / canvas.clientHeight, 
            0.1, 
            1000
        );
        camera.position.set(0, 0, 8);

        // Renderer
        renderer = new THREE.WebGLRenderer({ 
            canvas: canvas, 
            antialias: true,
            alpha: true
        });
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Lighting
        setupLighting();

        // Create Uranus group to hold planet and rings
        uranusGroup = new THREE.Group();
        scene.add(uranusGroup);

        // Create Uranus with HD texture
        createUranus();

        // Create Uranus's rings
        createRings();

        // Controls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 4;
        controls.maxDistance = 20;
        controls.autoRotate = isRotating3D;
        controls.autoRotateSpeed = 1.0;

        // Event listeners
        setupEventListeners();

        // Start animation
        animate();

        // Add stars to background - ENHANCED STAR FIELD
        addStars();
    }

    function setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);
        
        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xE1F5FE, 1.5);
        directionalLight.position.set(15, 8, 10);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0x4FC3F7, 0.6, 30);
        pointLight.position.set(-8, 5, -8);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0x80DEEA, 0x0A0A2A, 0.4);
        scene.add(hemisphereLight);
    }

    function createUranus() {
        const geometry = new THREE.SphereGeometry(1.3, 128, 128);
        
        // Load HD texture for Uranus
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Uranus HD texture from: ../images/uranus_hd.jpg');
        
        textureLoader.load(
            '../images/uranus_hd.jpg',
            (texture) => {
                console.log('Uranus HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.9,
                    metalness: 0.1,
                    bumpScale: 0.05
                });
                
                uranus = new THREE.Mesh(geometry, material);
                // Uranus is tilted on its side (98 degrees)
                uranus.rotation.x = Math.PI / 2;
                uranusGroup.add(uranus);
                
                // Create cloud detail layer
                createCloudLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Uranus 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Uranus texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Uranus Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Uranus HD texture:', error);
                // Fallback to procedural texture
                createProceduralUranus(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralUranus(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Uranus
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        // Base color - Uranus-like blue-green with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#0D47A1');
        gradient.addColorStop(0.3, '#4FC3F7');
        gradient.addColorStop(0.6, '#80DEEA');
        gradient.addColorStop(1, '#26C6DA');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Create subtle cloud bands
        const bands = [
            { y: 100, height: 60, color: '#E1F5FE', type: 'zone' },
            { y: 180, height: 40, color: '#4FC3F7', type: 'belt' },
            { y: 240, height: 80, color: '#B3E5FC', type: 'zone' },
            { y: 340, height: 30, color: '#0D47A1', type: 'belt' },
            { y: 390, height: 70, color: '#E1F5FE', type: 'zone' }
        ];

        bands.forEach(band => {
            ctx.fillStyle = band.color;
            ctx.fillRect(0, band.y, canvas.width, band.height);
            
            // Add texture to bands
            if (band.type === 'zone') {
                // Light zones - add subtle cloud features
                ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
                for (let i = 0; i < 20; i++) {
                    const x = Math.random() * canvas.width;
                    const y = band.y + Math.random() * band.height;
                    const width = Math.random() * 80 + 40;
                    const height = Math.random() * 15 + 5;
                    
                    ctx.fillRect(x, y, width, height);
                }
            }
        });

        // Add polar regions
        ctx.fillStyle = '#0D47A1';
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, 50, 80, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, canvas.height - 50, 80, 0, Math.PI * 2);
        ctx.fill();

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.85,
            metalness: 0.1
        });
        
        uranus = new THREE.Mesh(geometry, material);
        uranus.rotation.x = Math.PI / 2;
        uranusGroup.add(uranus);
        
        createCloudLayer();
        console.log('Procedural Uranus texture created');
    }

    function createRings() {
        // Load ring texture
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Uranus rings texture from: ../images/uranus_ring.png');
        
        textureLoader.load(
            '../images/uranus_ring.png',
            (ringTexture) => {
                console.log('Uranus rings texture loaded successfully');
                
                // Create ring layers for better visual effect
                const innerRadius = 1.8;
                const outerRadius = 2.5;
                const ringSegments = 128;
                
                // Main ring geometry
                const ringGeometry = new THREE.RingGeometry(innerRadius, outerRadius, ringSegments);
                
                // Create ring material with transparency
                const ringMaterial = new THREE.MeshBasicMaterial({
                    map: ringTexture,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.7,
                    alphaTest: 0.1
                });
                
                rings = new THREE.Mesh(ringGeometry, ringMaterial);
                
                // Position rings at the center and rotate to be horizontal
                rings.position.set(0, 0, 0);
                rings.rotation.x = -Math.PI / 2; // Rotate to be horizontal
                
                // Add rings to the Uranus group so they rotate with the planet
                uranusGroup.add(rings);
                
                // Create additional ring layers for depth
                createRingDetails(innerRadius, outerRadius);
                
                console.log('Uranus rings created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading rings texture: ${(progress.loaded / progress.total * 100)}%`);
            },
            // Error callback
            (error) => {
                console.error('Error loading Uranus rings texture:', error);
                // Fallback to procedural rings
                createProceduralRings();
            }
        );
    }

    function createRingDetails(innerRadius, outerRadius) {
        // Create inner transparent ring layer for depth
        const innerRingGeometry = new THREE.RingGeometry(innerRadius - 0.1, innerRadius + 0.2, 64);
        const innerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0x4A6572,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        });
        const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
        innerRing.rotation.x = -Math.PI / 2;
        uranusGroup.add(innerRing);

        // Create outer faint ring layer
        const outerRingGeometry = new THREE.RingGeometry(outerRadius - 0.1, outerRadius + 0.3, 64);
        const outerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0x80DEEA,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.2
        });
        const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial);
        outerRing.rotation.x = -Math.PI / 2;
        uranusGroup.add(outerRing);
    }

    function createProceduralRings() {
        console.log('Using procedural rings as fallback');
        
        // Create procedural ring texture
        const ringCanvas = document.createElement('canvas');
        ringCanvas.width = 1024;
        ringCanvas.height = 256;
        const ringCtx = ringCanvas.getContext('2d');
        
        // Create ring pattern with divisions
        const ringPatterns = [
            { start: 0, end: 0.1, color: '#4A6572' },    // Inner Ring
            { start: 0.1, end: 0.15, color: 'transparent' }, // Division
            { start: 0.15, end: 0.4, color: '#80DEEA' }, // Middle Ring
            { start: 0.4, end: 0.45, color: 'transparent' }, // Division
            { start: 0.45, end: 0.7, color: '#E1F5FE' }, // Outer Ring (brightest)
            { start: 0.7, end: 0.75, color: 'transparent' }, // Division
            { start: 0.75, end: 0.9, color: '#4FC3F7' }, // Faint Outer Ring
            { start: 0.9, end: 1.0, color: '#80DEEA' }  // Very Faint Ring
        ];
        
        ringPatterns.forEach(pattern => {
            if (pattern.color !== 'transparent') {
                const gradient = ringCtx.createLinearGradient(0, 0, ringCanvas.width, 0);
                gradient.addColorStop(0, pattern.color);
                gradient.addColorStop(0.5, '#E1F5FE');
                gradient.addColorStop(1, pattern.color);
                
                ringCtx.fillStyle = gradient;
                ringCtx.fillRect(
                    pattern.start * ringCanvas.width, 
                    0, 
                    (pattern.end - pattern.start) * ringCanvas.width, 
                    ringCanvas.height
                );
            }
        });
        
        const ringTexture = new THREE.CanvasTexture(ringCanvas);
        const ringGeometry = new THREE.RingGeometry(1.8, 2.5, 64);
        const ringMaterial = new THREE.MeshBasicMaterial({
            map: ringTexture,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.6
        });
        
        rings = new THREE.Mesh(ringGeometry, ringMaterial);
        rings.position.set(0, 0, 0);
        rings.rotation.x = -Math.PI / 2;
        uranusGroup.add(rings);
        
        // Add ring details
        createRingDetails(1.8, 2.5);
        
        console.log('Procedural Uranus rings created');
    }

    function createCloudLayer() {
        const cloudGeometry = new THREE.SphereGeometry(1.32, 64, 64);
        
        // Create high-altitude cloud texture
        const cloudCanvas = document.createElement('canvas');
        cloudCanvas.width = 1024;
        cloudCanvas.height = 512;
        const cloudCtx = cloudCanvas.getContext('2d');
        
        // Create subtle cloud patterns
        cloudCtx.fillStyle = 'rgba(225, 245, 254, 0.1)';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * cloudCanvas.width;
            const y = Math.random() * cloudCanvas.height;
            const width = Math.random() * 100 + 20;
            const height = Math.random() * 15 + 5;
            
            // Create elongated cloud formations
            cloudCtx.fillRect(x, y, width, height);
        }
        
        const cloudTexture = new THREE.CanvasTexture(cloudCanvas);
        const cloudMaterial = new THREE.MeshPhongMaterial({
            map: cloudTexture,
            transparent: true,
            opacity: 0.12,
            side: THREE.DoubleSide
        });
        
        cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloudLayer.rotation.x = Math.PI / 2;
        uranusGroup.add(cloudLayer);
        console.log('Uranus cloud layer created');
    }

    function addStars() {
        // Create multiple layers of stars for depth effect
        createStarLayer(5000, 1.5, 0.8, 1500);  // Distant small stars
        createStarLayer(3000, 2.0, 0.9, 1000);  // Medium stars
        createStarLayer(1000, 3.0, 1.0, 500);   // Bright close stars
        
        // Add some colored stars for variety
        createColoredStars(200, 2.5, 800);
        
        console.log('Enhanced star field created');
    }

    function createStarLayer(count, size, opacity, distance) {
        const starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i += 3) {
            // Random positions in a sphere
            positions[i] = (Math.random() - 0.5) * distance * 2;
            positions[i + 1] = (Math.random() - 0.5) * distance * 2;
            positions[i + 2] = (Math.random() - 0.5) * distance * 2;
            
            // White color with slight variations
            colors[i] = 0.8 + Math.random() * 0.2;     // R
            colors[i + 1] = 0.8 + Math.random() * 0.2; // G
            colors[i + 2] = 0.8 + Math.random() * 0.2; // B
        }
        
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const starMaterial = new THREE.PointsMaterial({
            size: size,
            sizeAttenuation: true,
            vertexColors: true,
            transparent: true,
            opacity: opacity
        });
        
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
    }

    function createColoredStars(count, size, distance) {
        const starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        const starColors = [
            [1.0, 0.9, 0.8], // Warm white
            [0.8, 0.9, 1.0], // Cool white
            [1.0, 0.8, 0.8], // Red tint
            [0.8, 0.9, 1.0], // Blue tint
            [0.9, 1.0, 0.8]  // Green tint
        ];
        
        for (let i = 0; i < count * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * distance * 2;
            positions[i + 1] = (Math.random() - 0.5) * distance * 2;
            positions[i + 2] = (Math.random() - 0.5) * distance * 2;
            
            const color = starColors[Math.floor(Math.random() * starColors.length)];
            colors[i] = color[0];
            colors[i + 1] = color[1];
            colors[i + 2] = color[2];
        }
        
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const starMaterial = new THREE.PointsMaterial({
            size: size,
            sizeAttenuation: true,
            vertexColors: true,
            transparent: true,
            opacity: 0.9
        });
        
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
    }

    function setupEventListeners() {
        // Reset view button
        if (resetButton) {
            resetButton.addEventListener('click', () => {
                controls.reset();
                camera.position.set(0, 0, 8);
                controls.autoRotate = isRotating3D;
            });
        }

        // Auto rotate toggle
        if (rotateButton) {
            rotateButton.addEventListener('click', () => {
                isRotating3D = !isRotating3D;
                controls.autoRotate = isRotating3D;
                rotateButton.textContent = `Auto Rotate: ${isRotating3D ? 'ON' : 'OFF'}`;
                rotateButton.classList.toggle('active', isRotating3D);
            });
        }

        // Rings toggle
        if (ringsButton) {
            ringsButton.addEventListener('click', () => {
                showRings = !showRings;
                if (rings) {
                    rings.visible = showRings;
                }
                ringsButton.textContent = showRings ? 'Rings: ON' : 'Rings: OFF';
                ringsButton.classList.toggle('active', showRings);
            });
        }

        // Cloud details toggle
        if (cloudsButton) {
            cloudsButton.addEventListener('click', () => {
                showCloudDetails = !showCloudDetails;
                if (cloudLayer) {
                    cloudLayer.visible = showCloudDetails;
                }
                cloudsButton.textContent = showCloudDetails ? 'Atmosphere Details' : 'Basic View';
                cloudsButton.classList.toggle('active', showCloudDetails);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showUranusFact);
        }
    }

    function showUranusFact() {
        const facts = [
            "Uranus is the coldest planet in our solar system! ❄️",
            "Uranus rotates on its side - at a 98-degree angle! 🔄",
            "A year on Uranus lasts 84 Earth years! 📅",
            "Uranus has 27 known moons! 🌙",
            "Uranus was the first planet discovered with a telescope! 🔭",
            "Uranus has faint rings that are vertical like Saturn's! 💍",
            "Uranus is an ice giant, not a gas giant! 🧊",
            "Each season on Uranus lasts 21 years! ⏳"
        ];
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        
        // Create toast notification
        const toast = document.createElement('div');
        toast.textContent = randomFact;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, var(--uranus-primary), var(--uranus-secondary));
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            z-index: 1000;
            font-family: 'Exo 2', sans-serif;
            font-size: 0.9rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 500);
        }, 3000);
    }

    function onWindowResize() {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    }

    function animate() {
        requestAnimationFrame(animate);
        
        // Rotate the entire Uranus group (planet + rings together)
        if (uranusGroup && isRotating3D && !controls.autoRotate) {
            uranusGroup.rotation.y += 0.002;
        }
        
        // Rotate cloud layer at different speed for atmospheric effect
        if (cloudLayer && showCloudDetails) {
            cloudLayer.rotation.y += 0.003;
        }
        
        controls.update();
        renderer.render(scene, camera);
    }

    // Initialize 3D scene
    init();
}

// Add some additional interactive features
function addInteractiveFeatures() {
    // Add keyboard controls
    document.addEventListener('keydown', (event) => {
        const canvas = document.getElementById('uranus-3d-canvas');
        if (!canvas) return;
        
        switch(event.key) {
            case 'r':
            case 'R':
                // Reset view
                const resetBtn = document.getElementById('reset-view');
                if (resetBtn) resetBtn.click();
                break;
            case ' ':
                // Toggle auto-rotate
                const rotateBtn = document.getElementById('auto-rotate');
                if (rotateBtn) rotateBtn.click();
                break;
            case 't':
            case 'T':
                // Toggle rings
                const ringsBtn = document.getElementById('toggle-rings');
                if (ringsBtn) ringsBtn.click();
                break;
            case 'c':
            case 'C':
                // Toggle clouds
                const cloudsBtn = document.getElementById('toggle-clouds');
                if (cloudsBtn) cloudsBtn.click();
                break;
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);