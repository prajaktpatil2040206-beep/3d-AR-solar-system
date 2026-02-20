// mars.js - Mars Exploration Website with HD Texture
console.log('Starting Mars Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Mars');
    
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
    const planet = document.getElementById('mars-planet');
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
    if (document.getElementById('mars-3d-canvas')) {
        console.log('Initializing Mars 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Mars 3D canvas element not found');
    }

    // Initialize scroll progress
    createScrollProgress();

    console.log('Mars Exploration Website Loaded Successfully!');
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

// 3D Visualization Code for Mars with HD Texture
function init3DVisualization() {
    const canvas = document.getElementById('mars-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const dustButton = document.getElementById('toggle-dust');
    const featuresButton = document.getElementById('toggle-features');

    if (!canvas) {
        console.error('Mars 3D canvas not found');
        return;
    }

    let scene, camera, renderer, mars, controls;
    let isRotating3D = true;
    let showDust = true;
    let dustLayer;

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

        // Create Mars with HD texture
        createMars();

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
        const directionalLight = new THREE.DirectionalLight(0xffd1a0, 1.5);
        directionalLight.position.set(10, 5, 5);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0xff6b35, 0.6, 20);
        pointLight.position.set(-5, 3, -5);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0xffd1a0, 0x1a0a0a, 0.3);
        scene.add(hemisphereLight);
    }

    function createMars() {
        const geometry = new THREE.SphereGeometry(1, 128, 128);
        
        // Load HD texture for Mars - using your provided path
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Mars HD texture from: ../images/mars_hd.jpg');
        
        textureLoader.load(
            '../images/mars_hd.jpg',
            (texture) => {
                console.log('Mars HD texture loaded successfully');
                
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                
                // Create material with HD texture
                const material = new THREE.MeshStandardMaterial({
                    map: texture,
                    roughness: 0.9,
                    metalness: 0.2,
                    bumpScale: 0.05
                });
                
                mars = new THREE.Mesh(geometry, material);
                mars.rotation.y = Math.PI / 2;
                scene.add(mars);
                
                // Create dust layer for Mars
                createDustLayer();
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Mars 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Mars texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Mars Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Mars HD texture:', error);
                // Fallback to procedural texture
                createProceduralMars(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralMars(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Mars
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Base color - Mars-like red with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#8b4513');
        gradient.addColorStop(0.5, '#ff6b35');
        gradient.addColorStop(1, '#c1440e');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add surface features
        for (let i = 0; i < 500; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 40 + 10;
            
            // Create craters and surface variations
            const hue = Math.random() * 20 + 15; // Red-orange range
            const saturation = Math.random() * 30 + 50;
            const lightness = Math.random() * 20 + 30;
            
            ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Add crater shadows
            ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.3})`;
            ctx.beginPath();
            ctx.arc(x - radius/3, y - radius/3, radius * 0.7, 0, Math.PI * 2);
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.95,
            metalness: 0.1
        });
        
        mars = new THREE.Mesh(geometry, material);
        mars.rotation.y = Math.PI / 2;
        scene.add(mars);
        
        createDustLayer();
        console.log('Procedural Mars texture created');
    }

    function createDustLayer() {
        const dustGeometry = new THREE.SphereGeometry(1.02, 64, 64);
        
        // Create dust storm texture
        const dustCanvas = document.createElement('canvas');
        dustCanvas.width = 512;
        dustCanvas.height = 256;
        const dustCtx = dustCanvas.getContext('2d');
        
        // Create dust storm patterns
        dustCtx.fillStyle = 'rgba(139, 69, 19, 0.2)';
        for (let i = 0; i < 80; i++) {
            const x = Math.random() * dustCanvas.width;
            const y = Math.random() * dustCanvas.height;
            const radius = Math.random() * 40 + 20;
            
            dustCtx.beginPath();
            dustCtx.arc(x, y, radius, 0, Math.PI * 2);
            dustCtx.fill();
            
            // Add swirling patterns
            dustCtx.fillStyle = 'rgba(193, 68, 14, 0.15)';
            dustCtx.beginPath();
            dustCtx.arc(x + 15, y - 10, radius * 0.6, 0, Math.PI * 2);
            dustCtx.fill();
        }
        
        const dustTexture = new THREE.CanvasTexture(dustCanvas);
        const dustMaterial = new THREE.MeshPhongMaterial({
            map: dustTexture,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        
        dustLayer = new THREE.Mesh(dustGeometry, dustMaterial);
        scene.add(dustLayer);
        console.log('Mars dust layer created');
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

        // Dust layer toggle
        if (dustButton) {
            dustButton.addEventListener('click', () => {
                showDust = !showDust;
                if (dustLayer) {
                    dustLayer.visible = showDust;
                }
                dustButton.textContent = showDust ? 'Dust Storms' : 'Clear Sky';
                dustButton.classList.toggle('active', showDust);
            });
        }

        // Features toggle
        if (featuresButton) {
            featuresButton.addEventListener('click', () => {
                // This could be extended to show/hide surface feature labels
                featuresButton.textContent = 'Surface Labels';
                featuresButton.classList.toggle('active');
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for planet facts
        if (canvas) {
            canvas.addEventListener('click', showMarsFact);
        }
    }

    function showMarsFact() {
        const facts = [
            "Mars has the largest volcano in the Solar System - Olympus Mons! 🌋",
            "A day on Mars is only 37 minutes longer than Earth! ⏱️",
            "Mars has two small moons - Phobos and Deimos! 🌙",
            "The Martian sky appears pink due to iron-rich dust! 🌅",
            "Mars has polar ice caps made of water and dry ice! ❄️",
            "Valles Marineris canyon could stretch across the United States! 🏞️"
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
        
        // Rotate Mars if auto-rotate is enabled
        if (mars && isRotating3D && !controls.autoRotate) {
            mars.rotation.y += 0.002;
        }
        
        // Rotate dust layer at different speed for atmospheric effect
        if (dustLayer && showDust) {
            dustLayer.rotation.y += 0.004;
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
        const canvas = document.getElementById('mars-3d-canvas');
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
            case 'd':
            case 'D':
                // Toggle dust
                const dustBtn = document.getElementById('toggle-dust');
                if (dustBtn) dustBtn.click();
                break;
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);