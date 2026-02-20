// saturn.js - Saturn Exploration Website with HD Texture and Rings
console.log('Starting Saturn Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Saturn');
    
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
    const planet = document.getElementById('saturn-planet');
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
            const overview = document.getElementById('overview');
            if (overview) {
                overview.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    // Initialize 3D Visualization
    if (document.getElementById('saturn-3d-canvas')) {
        console.log('Initializing Saturn 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Saturn 3D canvas element not found');
    }

    // Initialize scroll progress
    createScrollProgress();

    console.log('Saturn Exploration Website Loaded Successfully!');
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

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(45deg, var(--primary), var(--secondary))';
    progressBar.style.width = '0%';
    progressBar.style.zIndex = '1001';
    progressBar.style.transition = 'width 0.1s ease';
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// 3D Visualization Code for Saturn with HD Texture and Rings - REDUCED RING WIDTH
function init3DVisualization() {
    const canvas = document.getElementById('saturn-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const ringsButton = document.getElementById('toggle-rings');
    const cloudsButton = document.getElementById('toggle-clouds');

    if (!canvas) {
        console.error('Saturn 3D canvas not found');
        return;
    }

    let scene, camera, renderer, saturn, rings, controls, saturnGroup;
    let isRotating3D = true;
    let showRings = true;
    let showCloudDetails = true;
    let cloudLayer;

    function init() {
        // Scene
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050510);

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

        // Create Saturn group to hold planet and rings
        saturnGroup = new THREE.Group();
        scene.add(saturnGroup);

        // Create Saturn with HD texture
        createSaturn();

        // Create Saturn's rings with reduced width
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

        // Add stars to background
        addStars();
    }

    function setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);
        
        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xfff4e6, 1.8);
        directionalLight.position.set(15, 8, 10);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0xe6c7a3, 0.8, 30);
        pointLight.position.set(-8, 5, -8);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0xfff4e6, 0x1a150a, 0.4);
        scene.add(hemisphereLight);
    }

    function createSaturn() {
        const geometry = new THREE.SphereGeometry(1.3, 128, 128);
        
        // Load HD texture for Saturn
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Saturn HD texture from: ../images/saturn_hd.jpg');
        
        textureLoader.load(
            '../images/saturn_hd.jpg',
            (texture) => {
                console.log('Saturn HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.8,
                    metalness: 0.2,
                    bumpScale: 0.08
                });
                
                saturn = new THREE.Mesh(geometry, material);
                saturn.rotation.y = Math.PI / 2;
                saturn.rotation.x = 0.2; // Tilt to show rings better
                saturnGroup.add(saturn);
                
                // Create cloud detail layer
                createCloudLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Saturn 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Saturn texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Saturn Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Saturn HD texture:', error);
                // Fallback to procedural texture
                createProceduralSaturn(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralSaturn(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Saturn
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        // Base color - Saturn-like pale gold with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#b89464');
        gradient.addColorStop(0.3, '#d4b58c');
        gradient.addColorStop(0.6, '#e6c7a3');
        gradient.addColorStop(1, '#b89464');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Create subtle cloud bands
        const bands = [
            { y: 100, height: 60, color: '#f0e6d6', type: 'zone' },
            { y: 180, height: 40, color: '#d4b58c', type: 'belt' },
            { y: 240, height: 80, color: '#f0e6d6', type: 'zone' },
            { y: 340, height: 30, color: '#b89464', type: 'belt' },
            { y: 390, height: 70, color: '#f0e6d6', type: 'zone' }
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
        ctx.fillStyle = '#a67c52';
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
            metalness: 0.15
        });
        
        saturn = new THREE.Mesh(geometry, material);
        saturn.rotation.y = Math.PI / 2;
        saturn.rotation.x = 0.2;
        saturnGroup.add(saturn);
        
        createCloudLayer();
        console.log('Procedural Saturn texture created');
    }

    function createRings() {
        // Load ring texture
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Saturn rings texture from: ../images/saturn_ring.jpg');
        
        textureLoader.load(
            '../images/saturn_ring.jpg',
            (ringTexture) => {
                console.log('Saturn rings texture loaded successfully');
                
                // Create multiple ring layers for better visual effect
                // REDUCED RING WIDTH: outerRadius changed from 3.2 to 2.5
                const innerRadius = 1.8;
                const outerRadius = 2.5; // REDUCED WIDTH
                const ringSegments = 128;
                
                // Main ring geometry
                const ringGeometry = new THREE.RingGeometry(innerRadius, outerRadius, ringSegments);
                
                // Create ring material with transparency
                const ringMaterial = new THREE.MeshBasicMaterial({
                    map: ringTexture,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.8,
                    alphaTest: 0.1
                });
                
                rings = new THREE.Mesh(ringGeometry, ringMaterial);
                
                // Position rings at the center and rotate to be horizontal
                rings.position.set(0, 0, 0);
                rings.rotation.x = -Math.PI / 2; // Rotate to be horizontal (aligned with planet's equator)
                
                // Add rings to the Saturn group so they rotate with the planet
                saturnGroup.add(rings);
                
                // Create additional ring layers for depth
                createRingDetails(innerRadius, outerRadius);
                
                console.log('Saturn rings created with HD texture and reduced width');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading rings texture: ${(progress.loaded / progress.total * 100)}%`);
            },
            // Error callback
            (error) => {
                console.error('Error loading Saturn rings texture:', error);
                // Fallback to procedural rings
                createProceduralRings();
            }
        );
    }

    function createRingDetails(innerRadius, outerRadius) {
        // Create inner transparent ring layer for depth
        const innerRingGeometry = new THREE.RingGeometry(innerRadius - 0.1, innerRadius + 0.2, 64);
        const innerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0x8a7a62,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        });
        const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
        innerRing.rotation.x = -Math.PI / 2;
        saturnGroup.add(innerRing);

        // Create outer faint ring layer
        const outerRingGeometry = new THREE.RingGeometry(outerRadius - 0.1, outerRadius + 0.3, 64);
        const outerRingMaterial = new THREE.MeshBasicMaterial({
            color: 0xd4c4a8,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.2
        });
        const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial);
        outerRing.rotation.x = -Math.PI / 2;
        saturnGroup.add(outerRing);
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
            { start: 0, end: 0.1, color: '#8a7a62' },    // D Ring
            { start: 0.1, end: 0.15, color: 'transparent' }, // Cassini Division
            { start: 0.15, end: 0.4, color: '#d4c4a8' }, // C Ring
            { start: 0.4, end: 0.45, color: 'transparent' }, // B Ring edge
            { start: 0.45, end: 0.7, color: '#f0e6d6' }, // B Ring (brightest)
            { start: 0.7, end: 0.75, color: 'transparent' }, // Cassini Division
            { start: 0.75, end: 0.9, color: '#b8a88a' }, // A Ring
            { start: 0.9, end: 0.95, color: 'transparent' }, // Encke Gap
            { start: 0.95, end: 1.0, color: '#d4c4a8' }  // F Ring
        ];
        
        ringPatterns.forEach(pattern => {
            if (pattern.color !== 'transparent') {
                const gradient = ringCtx.createLinearGradient(0, 0, ringCanvas.width, 0);
                gradient.addColorStop(0, pattern.color);
                gradient.addColorStop(0.5, '#f8f4e6');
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
        
        // Add some radial structure
        ringCtx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * ringCanvas.width;
            ringCtx.beginPath();
            ringCtx.moveTo(x, 0);
            ringCtx.lineTo(x, ringCanvas.height);
            ringCtx.stroke();
        }
        
        const ringTexture = new THREE.CanvasTexture(ringCanvas);
        // REDUCED RING WIDTH: outerRadius changed from 3.2 to 2.5
        const ringGeometry = new THREE.RingGeometry(1.8, 2.5, 64); // REDUCED WIDTH
        const ringMaterial = new THREE.MeshBasicMaterial({
            map: ringTexture,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.7
        });
        
        rings = new THREE.Mesh(ringGeometry, ringMaterial);
        rings.position.set(0, 0, 0);
        rings.rotation.x = -Math.PI / 2; // Critical fix: rotate to horizontal
        saturnGroup.add(rings);
        
        // Add ring details with reduced width
        createRingDetails(1.8, 2.5); // REDUCED WIDTH
        
        console.log('Procedural Saturn rings created with reduced width');
    }

    function createCloudLayer() {
        const cloudGeometry = new THREE.SphereGeometry(1.32, 64, 64);
        
        // Create high-altitude cloud texture
        const cloudCanvas = document.createElement('canvas');
        cloudCanvas.width = 1024;
        cloudCanvas.height = 512;
        const cloudCtx = cloudCanvas.getContext('2d');
        
        // Create subtle cloud patterns
        cloudCtx.fillStyle = 'rgba(240, 230, 214, 0.1)';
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
            opacity: 0.15,
            side: THREE.DoubleSide
        });
        
        cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloudLayer.rotation.y = Math.PI / 2;
        cloudLayer.rotation.x = 0.2;
        saturnGroup.add(cloudLayer);
        console.log('Saturn cloud layer created');
    }

    function addStars() {
        const starGeometry = new THREE.BufferGeometry();
        const starCount = 2000;
        const positions = new Float32Array(starCount * 3);
        
        for (let i = 0; i < starCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 2000;
            positions[i + 1] = (Math.random() - 0.5) * 2000;
            positions[i + 2] = (Math.random() - 0.5) * 2000;
        }
        
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const starMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 1.5,
            sizeAttenuation: true,
            transparent: true,
            opacity: 0.8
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
                cloudsButton.textContent = showCloudDetails ? 'Cloud Details' : 'Basic View';
                cloudsButton.classList.toggle('active', showCloudDetails);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showSaturnFact);
        }
    }

    function showSaturnFact() {
        const facts = [
            "Saturn is the least dense planet - it would float in water! 💧",
            "Saturn's rings are made mostly of ice particles! ❄️",
            "A day on Saturn is only 10.7 hours long! ⏱️",
            "Saturn has a hexagonal cloud pattern at its north pole! 🔶",
            "Saturn has at least 146 moons - the most in our Solar System! 🌙",
            "Saturn's rings are only about 10 meters thick but span 280,000 km! 📏"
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
            background: linear-gradient(45deg, var(--primary), var(--secondary));
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            z-index: 1000;
            font-family: 'Arial', sans-serif;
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
        
        // Rotate the entire Saturn group (planet + rings together)
        if (saturnGroup && isRotating3D && !controls.autoRotate) {
            saturnGroup.rotation.y += 0.003;
        }
        
        // Rotate cloud layer at different speed for atmospheric effect
        if (cloudLayer && showCloudDetails) {
            cloudLayer.rotation.y += 0.004;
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
        const canvas = document.getElementById('saturn-3d-canvas');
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