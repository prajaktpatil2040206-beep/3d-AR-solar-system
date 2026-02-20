// neptune.js - Neptune Exploration Website with HD Texture (No Rings)
console.log('Starting Neptune Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Neptune');
    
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
    const planet = document.getElementById('neptune-planet');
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
    if (document.getElementById('neptune-3d-canvas')) {
        console.log('Initializing Neptune 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Neptune 3D canvas element not found');
    }

    console.log('Neptune Exploration Website Loaded Successfully!');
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

// 3D Visualization Code for Neptune with HD Texture (No Rings)
function init3DVisualization() {
    const canvas = document.getElementById('neptune-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const stormsButton = document.getElementById('toggle-storms');

    if (!canvas) {
        console.error('Neptune 3D canvas not found');
        return;
    }

    let scene, camera, renderer, neptune, controls, neptuneGroup;
    let isRotating3D = true;
    let showStorms = true;
    let stormLayer;

    function init() {
        // Scene - CHANGED: Black background instead of blue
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

        // Lighting - Adjusted for black background
        setupLighting();

        // Create Neptune group to hold planet
        neptuneGroup = new THREE.Group();
        scene.add(neptuneGroup);

        // Create Neptune with HD texture
        createNeptune();

        // Controls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 4;
        controls.maxDistance = 20;
        controls.autoRotate = isRotating3D;
        controls.autoRotateSpeed = 1.0;

        // Add stars to background - Enhanced starfield
        addStars();

        // Event listeners
        setupEventListeners();

        // Start animation
        animate();

        console.log('3D Scene initialized with black starry background');
    }

    function setupLighting() {
        // Ambient light - Reduced for better contrast against black background
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        scene.add(ambientLight);
        
        // Directional light (sun) - Increased intensity to make planet stand out
        const directionalLight = new THREE.DirectionalLight(0xE6F0FF, 2.0);
        directionalLight.position.set(15, 8, 10);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0x2D68C4, 0.8, 30);
        pointLight.position.set(-8, 5, -8);
        scene.add(pointLight);
        
        // Hemisphere light removed for better black background contrast
    }

    function createNeptune() {
        const geometry = new THREE.SphereGeometry(1.3, 128, 128);
        
        // Load HD texture for Neptune - using your provided path
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Neptune HD texture from: ../images/neptune_hd.jpg');
        
        textureLoader.load(
            '../images/neptune_hd.jpg',
            (texture) => {
                console.log('Neptune HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.8,
                    metalness: 0.1,
                    bumpScale: 0.08
                });
                
                neptune = new THREE.Mesh(geometry, material);
                neptune.rotation.y = Math.PI / 2;
                neptuneGroup.add(neptune);
                
                // Create storm detail layer
                createStormLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Neptune 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Neptune texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Neptune Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Neptune HD texture:', error);
                // Fallback to procedural texture
                createProceduralNeptune(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralNeptune(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Neptune
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');

        // Base color - Neptune-like deep blue with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#0F2D5C');
        gradient.addColorStop(0.3, '#2D68C4');
        gradient.addColorStop(0.6, '#4B86D9');
        gradient.addColorStop(1, '#1E4B8C');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Create cloud bands
        const bands = [
            { y: 100, height: 60, color: '#6BA3EB', type: 'zone' },
            { y: 180, height: 40, color: '#2D68C4', type: 'belt' },
            { y: 240, height: 80, color: '#4a607cff', type: 'zone' },
            { y: 340, height: 30, color: '#1E4B8C', type: 'belt' },
            { y: 390, height: 70, color: '#6BA3EB', type: 'zone' }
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

        // Add storm features (Great Dark Spot)
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.ellipse(canvas.width * 0.7, canvas.height * 0.3, 40, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        // Add polar regions
        ctx.fillStyle = '#1E4B8C';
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
        
        neptune = new THREE.Mesh(geometry, material);
        neptune.rotation.y = Math.PI / 2;
        neptuneGroup.add(neptune);
        
        createStormLayer();
        console.log('Procedural Neptune texture created');
    }

    function createStormLayer() {
        const stormGeometry = new THREE.SphereGeometry(1.32, 64, 64);
        
        // Create storm texture
        const stormCanvas = document.createElement('canvas');
        stormCanvas.width = 1024;
        stormCanvas.height = 512;
        const stormCtx = stormCanvas.getContext('2d');
        
        // Create storm patterns (Great Dark Spot and smaller storms)
        stormCtx.fillStyle = 'rgba(139, 69, 19, 0.3)';
        
        // Great Dark Spot
        stormCtx.beginPath();
        stormCtx.ellipse(700, 150, 50, 25, 0, 0, Math.PI * 2);
        stormCtx.fill();
        
        // Smaller storms
        stormCtx.fillStyle = 'rgba(139, 69, 19, 0.2)';
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * stormCanvas.width;
            const y = Math.random() * stormCanvas.height;
            const width = Math.random() * 30 + 10;
            const height = Math.random() * 15 + 5;
            
            stormCtx.beginPath();
            stormCtx.ellipse(x, y, width, height, Math.random() * Math.PI, 0, Math.PI * 2);
            stormCtx.fill();
        }
        
        const stormTexture = new THREE.CanvasTexture(stormCanvas);
        const stormMaterial = new THREE.MeshPhongMaterial({
            map: stormTexture,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide
        });
        
        stormLayer = new THREE.Mesh(stormGeometry, stormMaterial);
        stormLayer.rotation.y = Math.PI / 2;
        neptuneGroup.add(stormLayer);
        console.log('Neptune storm layer created');
    }

    function addStars() {
        // Create multiple layers of stars for depth
        createStarLayer(2000, 1500, 1.0, 0.8); // Distant stars
        createStarLayer(1000, 800, 1.5, 0.9);  // Medium stars
        createStarLayer(500, 400, 2.0, 1.0);   // Close stars
        
        // Add some colored stars for variety
        createColoredStars(100, 300, 1.8);
        
        console.log('Enhanced starfield created with multiple layers');
    }

    function createStarLayer(count, distance, size, opacity) {
        const starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i += 3) {
            // Random positions within a sphere
            positions[i] = (Math.random() - 0.5) * distance * 2;
            positions[i + 1] = (Math.random() - 0.5) * distance * 2;
            positions[i + 2] = (Math.random() - 0.5) * distance * 2;
            
            // White color for most stars
            colors[i] = 1.0;     // R
            colors[i + 1] = 1.0; // G
            colors[i + 2] = 1.0; // B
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

    function createColoredStars(count, distance, size) {
        const starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        const starColors = [
            [1.0, 0.9, 0.9], // Warm white
            [0.9, 0.9, 1.0], // Cool white
            [1.0, 0.8, 0.8], // Reddish
            [0.8, 0.8, 1.0], // Bluish
            [0.9, 1.0, 0.9]  // Greenish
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
            opacity: 0.7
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

        // Storms toggle
        if (stormsButton) {
            stormsButton.addEventListener('click', () => {
                showStorms = !showStorms;
                if (stormLayer) {
                    stormLayer.visible = showStorms;
                }
                stormsButton.textContent = showStorms ? 'Show Storms' : 'Hide Storms';
                stormsButton.classList.toggle('active', showStorms);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showNeptuneFact);
        }
    }

    function showNeptuneFact() {
        const facts = [
            "Neptune has the strongest winds in the Solar System - over 2,100 km/h! 💨",
            "Neptune was discovered through mathematical predictions, not observations! 📐",
            "A year on Neptune lasts 165 Earth years! 📅",
            "Neptune has 16 known moons, with Triton being the largest! 🌙",
            "Neptune's Great Dark Spot is a massive storm system similar to Jupiter's! 🌪️",
            "Neptune radiates 2.6 times more heat than it receives from the Sun! 🔥",
            "Neptune is the only planet that can't be seen with the naked eye! 👁️",
            "Neptune has a very faint and incomplete ring system! 💍"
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
            background: linear-gradient(45deg, var(--neptune-primary), var(--neptune-secondary));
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
        
        // Rotate the entire Neptune group
        if (neptuneGroup && isRotating3D && !controls.autoRotate) {
            neptuneGroup.rotation.y += 0.003;
        }
        
        // Rotate storm layer at different speed for atmospheric effect
        if (stormLayer && showStorms) {
            stormLayer.rotation.y += 0.005;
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
        const canvas = document.getElementById('neptune-3d-canvas');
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
                // Toggle storms
                const stormsBtn = document.getElementById('toggle-storms');
                if (stormsBtn) stormsBtn.click();
                break;
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);