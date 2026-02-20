// moon.js - Moon Exploration Website with HD Texture
console.log('Starting Moon Exploration Website...');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded for Moon');
    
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
    const planet = document.getElementById('moon-planet');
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
    if (document.getElementById('moon-3d-canvas')) {
        console.log('Initializing Moon 3D visualization...');
        init3DVisualization();
    } else {
        console.warn('Moon 3D canvas element not found');
    }

    // Initialize scroll progress
    createScrollProgress();

    console.log('Moon Exploration Website Loaded Successfully!');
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
    progressBar.style.background = 'linear-gradient(45deg, var(--primary), var(--accent))';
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

// 3D Visualization Code for Moon with HD Texture
function init3DVisualization() {
    const canvas = document.getElementById('moon-3d-canvas');
    const loadingIndicator = document.getElementById('loading-indicator');
    const resetButton = document.getElementById('reset-view');
    const rotateButton = document.getElementById('auto-rotate');
    const cratersButton = document.getElementById('toggle-craters');
    const mariaButton = document.getElementById('toggle-maria');

    if (!canvas) {
        console.error('Moon 3D canvas not found');
        return;
    }

    let scene, camera, renderer, moon, controls;
    let isRotating3D = true;
    let showCraters = true;
    let showMaria = true;

    function init() {
        // Scene
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000); // Black space background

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

        // Create Moon with HD texture
        createMoon();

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
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
        directionalLight.position.set(10, 5, 5);
        scene.add(directionalLight);
        
        // Point light for highlights
        const pointLight = new THREE.PointLight(0xE8E8E8, 0.6, 20);
        pointLight.position.set(-5, 3, -5);
        scene.add(pointLight);
        
        // Hemisphere light for natural feel
        const hemisphereLight = new THREE.HemisphereLight(0xE8E8E8, 0x1a1a2a, 0.3);
        scene.add(hemisphereLight);
    }

    function createMoon() {
        const geometry = new THREE.SphereGeometry(1, 128, 128);
        
        // Load HD texture for Moon
        const textureLoader = new THREE.TextureLoader();
        console.log('Loading Moon HD texture from: ../images/moon.jpg');
        
        textureLoader.load(
            '../images/moon.jpg',
            (texture) => {
                console.log('Moon HD texture loaded successfully');
                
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
                
                moon = new THREE.Mesh(geometry, material);
                moon.rotation.y = Math.PI / 2;
                scene.add(moon);
                
                // Hide loading indicator when texture is loaded
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
                
                console.log('Moon 3D model created with HD texture');
            },
            // Progress callback
            (progress) => {
                console.log(`Loading Moon texture: ${(progress.loaded / progress.total * 100)}%`);
                if (loadingIndicator) {
                    loadingIndicator.querySelector('p').textContent = 
                        `Loading HD Moon Texture... ${Math.round(progress.loaded / progress.total * 100)}%`;
                }
            },
            // Error callback
            (error) => {
                console.error('Error loading Moon HD texture:', error);
                // Fallback to procedural texture
                createProceduralMoon(geometry);
                if (loadingIndicator) {
                    loadingIndicator.classList.add('hidden');
                }
            }
        );
    }

    function createProceduralMoon(geometry) {
        console.log('Using procedural texture as fallback');
        
        // Fallback procedural texture for Moon
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Base color - Moon-like gray with gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#8A8A8A');
        gradient.addColorStop(0.5, '#B8B8B8');
        gradient.addColorStop(1, '#6B6B6B');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add maria (dark areas)
        ctx.fillStyle = 'rgba(70, 70, 70, 0.8)';
        
        // Create several maria (seas)
        const maria = [
            { x: 200, y: 150, width: 120, height: 80 },
            { x: 400, y: 80, width: 150, height: 100 },
            { x: 650, y: 200, width: 180, height: 120 },
            { x: 300, y: 300, width: 100, height: 70 },
            { x: 750, y: 350, width: 130, height: 90 }
        ];
        
        maria.forEach(sea => {
            ctx.beginPath();
            ctx.ellipse(sea.x, sea.y, sea.width, sea.height, 0, 0, Math.PI * 2);
            ctx.fill();
        });

        // Add craters
        ctx.fillStyle = 'rgba(50, 50, 50, 0.6)';
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 25 + 5;
            
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Add crater shadows
            ctx.fillStyle = 'rgba(30, 30, 30, 0.4)';
            ctx.beginPath();
            ctx.arc(x - radius/3, y - radius/3, radius * 0.7, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = 'rgba(50, 50, 50, 0.6)';
        }

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.95,
            metalness: 0.1
        });
        
        moon = new THREE.Mesh(geometry, material);
        moon.rotation.y = Math.PI / 2;
        scene.add(moon);
        
        console.log('Procedural Moon texture created');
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

        // Craters toggle
        if (cratersButton) {
            cratersButton.addEventListener('click', () => {
                showCraters = !showCraters;
                // This would typically adjust the bump map or material properties
                cratersButton.textContent = showCraters ? 'Show Craters' : 'Hide Craters';
                cratersButton.classList.toggle('active', showCraters);
            });
        }

        // Maria toggle
        if (mariaButton) {
            mariaButton.addEventListener('click', () => {
                showMaria = !showMaria;
                // This would typically adjust material properties or add overlays
                mariaButton.textContent = showMaria ? 'Highlight Maria' : 'Normal View';
                mariaButton.classList.toggle('active', showMaria);
            });
        }

        // Window resize
        window.addEventListener('resize', onWindowResize);

        // Add click interaction for moon facts
        if (canvas) {
            canvas.addEventListener('click', showMoonFact);
        }
    }

    function showMoonFact() {
        const facts = [
            "The Moon is Earth's only natural satellite! 🌍",
            "The Moon is slowly moving away from Earth at 3.8 cm per year! 📏",
            "The dark side of the Moon is a misnomer - it gets as much sunlight as the near side! ☀️",
            "The Moon has no atmosphere, so footprints can last for millions of years! 👣",
            "The Moon's gravity is about 1/6 of Earth's gravity! ⚖️",
            "Twelve humans have walked on the Moon, all during the Apollo program! 🚀",
            "The Moon is the fifth largest natural satellite in the Solar System! 5️⃣",
            "Moonquakes can last up to an hour, much longer than earthquakes! 🌙"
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
            background: linear-gradient(45deg, var(--primary), var(--accent));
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
        
        // Rotate Moon if auto-rotate is enabled
        if (moon && isRotating3D && !controls.autoRotate) {
            moon.rotation.y += 0.002;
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
        const canvas = document.getElementById('moon-3d-canvas');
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
                // Toggle craters
                const cratersBtn = document.getElementById('toggle-craters');
                if (cratersBtn) cratersBtn.click();
                break;
            case 'm':
            case 'M':
                // Toggle maria
                const mariaBtn = document.getElementById('toggle-maria');
                if (mariaBtn) mariaBtn.click();
                break;
        }
    });
}

// Initialize interactive features when DOM is loaded
document.addEventListener('DOMContentLoaded', addInteractiveFeatures);