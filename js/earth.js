// earth.js - Earth Exploration Website with HD Texture
console.log('Starting Earth Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Earth');
    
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
    const planet = document.getElementById('earth-planet');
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
    if (document.getElementById('earth-3d-canvas')) {
        console.log('Initializing Earth 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Earth 3D canvas element not found');
    }

    // Initialize scroll progress
    createScrollProgress();

    console.log('Earth Exploration Website Loaded Successfully!');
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

// 3D Visualization Code for Earth with HD Texture
function init3DVisualization() {
    const canvas = document.getElementById('earth-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const cloudsButton = document.getElementById('toggle-clouds');

    if (!canvas) {
        console.error('Earth 3D canvas not found');
        return;
    }

    let scene, camera, renderer, earth, controls;
    let isRotating3D = true;
    let showClouds = true;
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
        camera.position.set(0, 0, 3);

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

        // Create Earth with HD texture
        createEarth();

        // Controls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 1.5;
        controls.maxDistance = 8;
        controls.autoRotate = isRotating3D;
        controls.autoRotateSpeed = 0.8;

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
        const directionalLight = new THREE.DirectionalLight(0xfff4e6, 1.5);
        directionalLight.position.set(10, 5, 5);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0x4a8cff, 0.6, 20);
        pointLight.position.set(-5, 3, -5);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0xfff4e6, 0x080820, 0.3);
        scene.add(hemisphereLight);
    }

    function createEarth() {
        const geometry = new THREE.SphereGeometry(1, 128, 128);
        
        // Load HD texture for Earth - using your provided path
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Earth HD texture from: ../images/earth_hd.jpg');
        
        textureLoader.load(
            '../images/earth_hd.jpg',
            (texture) => {
                console.log('Earth HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.8,
                    metalness: 0.1,
                    bumpScale: 0.02
                });
                
                earth = new THREE.Mesh(geometry, material);
                earth.rotation.y = Math.PI / 2;
                scene.add(earth);
                
                // Create cloud layer for Earth
                createCloudLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Earth 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Earth texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Earth Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Earth HD texture:', error);
                // Fallback to procedural texture
                createProceduralEarth(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralEarth(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Earth
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Base color - Earth-like blue with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#1a5276');
        gradient.addColorStop(0.5, '#2980b9');
        gradient.addColorStop(1, '#1a5276');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add continent-like shapes
        const continents = [
            { x: 300, y: 200, width: 400, height: 180, color: '#27ae60' }, // North America
            { x: 350, y: 400, width: 200, height: 250, color: '#229954' }, // South America
            { x: 800, y: 180, width: 500, height: 200, color: '#2ecc71' }, // Eurasia
            { x: 600, y: 350, width: 300, height: 200, color: '#239b56' }, // Africa
            { x: 1300, y: 350, width: 250, height: 150, color: '#28b463' }, // Australia
            { x: 150, y: 50, width: 350, height: 100, color: '#7fb3d5' }  // Arctic
        ];

        continents.forEach(continent => {
            ctx.fillStyle = continent.color;
            ctx.beginPath();
            ctx.ellipse(continent.x, continent.y, continent.width/2, continent.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
        });

        // Add cloud cover
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 30 + 10;
            
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.9,
            metalness: 0.05
        });
        
        earth = new THREE.Mesh(geometry, material);
        earth.rotation.y = Math.PI / 2;
        scene.add(earth);
        
        createCloudLayer();
        console.log('Procedural Earth texture created');
    }

    function createCloudLayer() {
        const cloudGeometry = new THREE.SphereGeometry(1.02, 64, 64);
        
        // Create cloud texture
        const cloudCanvas = document.createElement('canvas');
        cloudCanvas.width = 512;
        cloudCanvas.height = 256;
        const cloudCtx = cloudCanvas.getContext('2d');
        
        // Create cloud patterns
        cloudCtx.fillStyle = 'rgba(200, 200, 200, 0.1)';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * cloudCanvas.width;
            const y = Math.random() * cloudCanvas.height;
            const radius = Math.random() * 30 + 10;
            
            cloudCtx.beginPath();
            cloudCtx.arc(x, y, radius, 0, Math.PI * 2);
            cloudCtx.fill();
        }
        
        const cloudTexture = new THREE.CanvasTexture(cloudCanvas);
        const cloudMaterial = new THREE.MeshPhongMaterial({
            map: cloudTexture,
            transparent: true,
            opacity: 0.4,
            side: THREE.DoubleSide
        });
        
        cloudLayer = new THREE.Mesh(cloudGeometry, cloudMaterial);
        scene.add(cloudLayer);
        console.log('Earth cloud layer created');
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
                camera.position.set(0, 0, 3);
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

        // Cloud layer toggle
        if (cloudsButton) {
            cloudsButton.addEventListener('click', () => {
                showClouds = !showClouds;
                if (cloudLayer) {
                    cloudLayer.visible = showClouds;
                }
                cloudsButton.textContent = showClouds ? 'Cloud Layers' : 'No Clouds';
                cloudsButton.classList.toggle('active', showClouds);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showEarthFact);
        }
    }

    function showEarthFact() {
        const facts = [
            "Earth is the only planet known to support life! 🌱",
            "71% of Earth's surface is covered in water! 🌊",
            "Earth's atmosphere protects us from meteoroids! 🛡️",
            "The Earth rotates at 1,670 km/h at the equator! 🌪️",
            "Earth has one natural satellite - the Moon! 🌙",
            "Earth's magnetic field protects us from solar radiation! 🧲"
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
        
        // Rotate Earth if auto-rotate is enabled
        if (earth && isRotating3D && !controls.autoRotate) {
            earth.rotation.y += 0.002;
        }
        
        // Rotate cloud layer at different speed for atmospheric effect
        if (cloudLayer && showClouds) {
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
        const canvas = document.getElementById('earth-3d-canvas');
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
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);