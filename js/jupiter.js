// jupiter.js - Jupiter Exploration Website with HD Texture
console.log('Starting Jupiter Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Jupiter');
    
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
    const planet = document.getElementById('jupiter-planet');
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
    if (document.getElementById('jupiter-3d-canvas')) {
        console.log('Initializing Jupiter 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Jupiter 3D canvas element not found');
    }

    // Initialize scroll progress
    createScrollProgress();

    console.log('Jupiter Exploration Website Loaded Successfully!');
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

// 3D Visualization Code for Jupiter with HD Texture
function init3DVisualization() {
    const canvas = document.getElementById('jupiter-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const cloudsButton = document.getElementById('toggle-clouds');
    const stormButton = document.getElementById('toggle-storm');

    if (!canvas) {
        console.error('Jupiter 3D canvas not found');
        return;
    }

    let scene, camera, renderer, jupiter, controls;
    let isRotating3D = true;
    let showCloudDetails = true;
    let showGreatRedSpot = true;
    let cloudLayer, stormLayer;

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
        camera.position.set(0, 0, 4);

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

        // Create Jupiter with HD texture
        createJupiter();

        // Controls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 2.5;
        controls.maxDistance = 12;
        controls.autoRotate = isRotating3D;
        controls.autoRotateSpeed = 1.2;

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
        const pointLight = new THREE.PointLight(0xd4a574, 0.8, 30);
        pointLight.position.set(-8, 5, -8);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0xfff4e6, 0x1a150a, 0.4);
        scene.add(hemisphereLight);
    }

    function createJupiter() {
        const geometry = new THREE.SphereGeometry(1.5, 128, 128); // Larger for gas giant
        
        // Load HD texture for Jupiter - using your provided path
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Jupiter HD texture from: ../images/jupiter_hd.jpg');
        
        textureLoader.load(
            '../images/jupiter_hd.jpg',
            (texture) => {
                console.log('Jupiter HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.8,
                    metalness: 0.3,
                    bumpScale: 0.1
                });
                
                jupiter = new THREE.Mesh(geometry, material);
                jupiter.rotation.y = Math.PI / 2;
                scene.add(jupiter);
                
                // Create cloud detail layer
                createCloudLayer();
                
                // Create Great Red Spot layer
                createStormLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Jupiter 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Jupiter texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Jupiter Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Jupiter HD texture:', error);
                // Fallback to procedural texture
                createProceduralJupiter(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralJupiter(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Jupiter
        const canvas = document.createElement('canvas');
        canvas.width = 2048; // Higher resolution for gas giant details
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        // Base color - Jupiter-like brown/orange with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#8b6b47');
        gradient.addColorStop(0.3, '#a67c52');
        gradient.addColorStop(0.6, '#d4a574');
        gradient.addColorStop(1, '#8b6b47');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Create cloud bands (zones and belts)
        const bands = [
            { y: 100, height: 80, color: '#e6c7a3', type: 'zone' },
            { y: 200, height: 60, color: '#b89464', type: 'belt' },
            { y: 280, height: 100, color: '#e6c7a3', type: 'zone' },
            { y: 400, height: 50, color: '#a67c52', type: 'belt' },
            { y: 470, height: 90, color: '#e6c7a3', type: 'zone' }
        ];

        bands.forEach(band => {
            ctx.fillStyle = band.color;
            ctx.fillRect(0, band.y, canvas.width, band.height);
            
            // Add texture to bands
            if (band.type === 'zone') {
                // Light zones - add some white cloud features
                ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                for (let i = 0; i < 30; i++) {
                    const x = Math.random() * canvas.width;
                    const y = band.y + Math.random() * band.height;
                    const width = Math.random() * 100 + 50;
                    const height = Math.random() * 20 + 10;
                    
                    ctx.fillRect(x, y, width, height);
                }
            } else {
                // Dark belts - add some turbulence
                ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
                for (let i = 0; i < 20; i++) {
                    const x = Math.random() * canvas.width;
                    const y = band.y + Math.random() * band.height;
                    const radius = Math.random() * 30 + 10;
                    
                    ctx.beginPath();
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        });

        // Add Great Red Spot
        ctx.fillStyle = '#c1440e';
        ctx.beginPath();
        ctx.ellipse(canvas.width * 0.7, canvas.height * 0.4, 80, 40, 0, 0, Math.PI * 2);
        ctx.fill();

        // Add swirling details around Great Red Spot
        ctx.fillStyle = 'rgba(193, 68, 14, 0.3)';
        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const distance = 60 + Math.random() * 30;
            const x = canvas.width * 0.7 + Math.cos(angle) * distance;
            const y = canvas.height * 0.4 + Math.sin(angle) * distance;
            const radius = Math.random() * 20 + 10;
            
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.85,
            metalness: 0.2
        });
        
        jupiter = new THREE.Mesh(geometry, material);
        jupiter.rotation.y = Math.PI / 2;
        scene.add(jupiter);
        
        createCloudLayer();
        createStormLayer();
        console.log('Procedural Jupiter texture created');
    }

    function createCloudLayer() {
        const cloudGeometry = new THREE.SphereGeometry(1.52, 64, 64);
        
        // Create high-altitude cloud texture
        const cloudCanvas = document.createElement('canvas');
        cloudCanvas.width = 1024;
        cloudCanvas.height = 512;
        const cloudCtx = cloudCanvas.getContext('2d');
        
        // Create wispy cloud patterns
        cloudCtx.fillStyle = 'rgba(230, 230, 230, 0.15)';
        for (let i = 0; i < 150; i++) {
            const x = Math.random() * cloudCanvas.width;
            const y = Math.random() * cloudCanvas.height;
            const width = Math.random() * 120 + 30;
            const height = Math.random() * 20 + 5;
            
            // Create elongated cloud formations
            cloudCtx.fillRect(x, y, width, height);
            
            // Add some variation
            if (Math.random() > 0.7) {
                cloudCtx.beginPath();
                cloudCtx.ellipse(x + width/2, y + height/2, width * 0.8, height * 1.5, 0, 0, Math.PI * 2);
                cloudCtx.fill();
            }
        }
        
        const cloudTexture = new THREE.CanvasTexture(cloudCanvas);
        const cloudMaterial = new THREE.MeshPhongMaterial({
            map: cloudTexture,
            transparent: true,
            opacity: 0.2,
            side: THREE.DoubleSide
        });
        
        cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);
        scene.add(cloudLayer);
        console.log('Jupiter cloud layer created');
    }

    function createStormLayer() {
        const stormGeometry = new THREE.SphereGeometry(1.501, 64, 64);
        
        // Create storm features texture
        const stormCanvas = document.createElement('canvas');
        stormCanvas.width = 1024;
        stormCanvas.height = 512;
        const stormCtx = stormCanvas.getContext('2d');
        
        // Make it mostly transparent
        stormCtx.clearRect(0, 0, stormCanvas.width, stormCanvas.height);
        
        // Add Great Red Spot enhancement
        stormCtx.fillStyle = 'rgba(193, 68, 14, 0.4)';
        stormCtx.beginPath();
        stormCtx.ellipse(stormCanvas.width * 0.7, stormCanvas.height * 0.4, 60, 30, 0, 0, Math.PI * 2);
        stormCtx.fill();
        
        // Add some white oval storms
        stormCtx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        for (let i = 0; i < 8; i++) {
            const x = Math.random() * stormCanvas.width;
            const y = Math.random() * stormCanvas.height;
            const width = Math.random() * 40 + 20;
            const height = Math.random() * 20 + 10;
            
            stormCtx.beginPath();
            stormCtx.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
            stormCtx.fill();
        }
        
        const stormTexture = new THREE.CanvasTexture(stormCanvas);
        const stormMaterial = new THREE.MeshBasicMaterial({
            map: stormTexture,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide
        });
        
        stormLayer = new THREE.Mesh(stormGeometry, stormMaterial);
        scene.add(stormLayer);
        console.log('Jupiter storm layer created');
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
                camera.position.set(0, 0, 4);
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

        // Great Red Spot toggle
        if (stormButton) {
            stormButton.addEventListener('click', () => {
                showGreatRedSpot = !showGreatRedSpot;
                if (stormLayer) {
                    stormLayer.visible = showGreatRedSpot;
                }
                stormButton.textContent = showGreatRedSpot ? 'Great Red Spot' : 'Hide Storm';
                stormButton.classList.toggle('active', showGreatRedSpot);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showJupiterFact);
        }
    }

    function showJupiterFact() {
        const facts = [
            "Jupiter is so large that all other planets could fit inside it! 🌌",
            "The Great Red Spot has been raging for at least 400 years! 🌪️",
            "Jupiter has the shortest day of all planets - just 9.9 hours! ⏱️",
            "Jupiter's magnetic field is 20,000 times stronger than Earth's! 🧲",
            "Jupiter has 95+ known moons - the most in our Solar System! 🌙",
            "Jupiter acts as a cosmic vacuum cleaner protecting Earth! 🛡️"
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
        
        // Rotate Jupiter if auto-rotate is enabled
        if (jupiter && isRotating3D && !controls.autoRotate) {
            jupiter.rotation.y += 0.004; // Faster rotation for Jupiter
        }
        
        // Rotate cloud layer at different speed for atmospheric effect
        if (cloudLayer && showCloudDetails) {
            cloudLayer.rotation.y += 0.005;
        }
        
        // Storm layer rotates with planet
        if (stormLayer && showGreatRedSpot) {
            stormLayer.rotation.y = jupiter.rotation.y;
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
        const canvas = document.getElementById('jupiter-3d-canvas');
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
            case 'c':
            case 'C':
                // Toggle clouds
                const cloudsBtn = document.getElementById('toggle-clouds');
                if (cloudsBtn) cloudsBtn.click();
                break;
            case 's':
            case 'S':
                // Toggle storm
                const stormBtn = document.getElementById('toggle-storm');
                if (stormBtn) stormBtn.click();
                break;
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);