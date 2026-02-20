// mercury.js - Main functionality for Mercury page with HD texture
document.addEventListener('DOMContentLoaded', function() {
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
    const planet = document.getElementById('mercury-planet');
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

    // Temperature gauge animation
    function animateTemperature() {
        const tempCards = document.querySelectorAll('.fact-card');
        tempCards.forEach(card => {
            const value = card.querySelector('.fact-value');
            if (value && value.textContent.includes('°C')) {
                value.style.background = 'linear-gradient(45deg, #4ecdc4, #ff6b35)';
                value.style.webkitBackgroundClip = 'text';
                value.style.webkitTextFillColor = 'transparent';
                value.style.animation = 'pulse 2s infinite';
            }
        });
    }

    // Add pulse animation for temperature
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(pulseStyle);

    // Initialize temperature animation
    setTimeout(animateTemperature, 2000);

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

    // Initialize scroll progress
    createScrollProgress();

    // 3D Visualization Code with HD Texture
    if (typeof THREE !== 'undefined' && document.getElementById('mercury-3d-canvas')) {
        init3DVisualization();
    }

    function init3DVisualization() {
        const canvas = document.getElementById('mercury-3d-canvas');
        const loadingIndicator = document.getElementById('loading-indicator');
        const resetButton = document.getElementById('reset-view');
        const rotateButton = document.getElementById('auto-rotate');
        const lightingButton = document.getElementById('toggle-lighting');

        if (!canvas) return;

        let scene, camera, renderer, mercury, controls;
        let isRotating3D = true;
        let dynamicLighting = true;
        let directionalLight, pointLight;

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

            // Create Mercury with HD texture
            createMercury();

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
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
            scene.add(ambientLight);
            
            // Directional light (sun)
            directionalLight = new THREE.DirectionalLight(0xfff3c7, 1.2);
            directionalLight.position.set(10, 5, 5);
            directionalLight.castShadow = true;
            scene.add(directionalLight);
            
            // Point light for highlights
            pointLight = new THREE.PointLight(0xffa500, 0.8, 20);
            pointLight.position.set(-5, 3, -5);
            scene.add(pointLight);
            
            // Hemisphere light for natural feel
            const hemisphereLight = new THREE.HemisphereLight(0xfff3c7, 0x083d77, 0.4);
            scene.add(hemisphereLight);
        }

        function createMercury() {
            const geometry = new THREE.SphereGeometry(1, 128, 128);
            
            // Load HD texture
            const textureLoader = new THREE.TextureLoader();
            textureLoader.load(
                '../images/mercury_hd.jpg',
                (texture) => {
                    texture.wrapS = THREE.RepeatWrapping;
                    texture.wrapT = THREE.RepeatWrapping;
                    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                    
                    const material = new THREE.MeshStandardMaterial({
                        map: texture,
                        roughness: 0.8,
                        metalness: 0.2,
                        bumpScale: 0.05
                    });
                    
                    mercury = new THREE.Mesh(geometry, material);
                    mercury.rotation.y = Math.PI; // Initial rotation
                    scene.add(mercury);
                    
                    // Hide loading indicator when texture is loaded
                    if (loadingIndicator) {
                        loadingIndicator.classList.add('hidden');
                    }
                },
                undefined,
                (error) => {
                    console.error('Error loading HD texture:', error);
                    // Fallback to procedural texture if HD texture fails
                    createProceduralMercury(geometry);
                    if (loadingIndicator) {
                        loadingIndicator.classList.add('hidden');
                    }
                }
            );
        }

        function createProceduralMercury(geometry) {
            // Fallback procedural texture
            const canvas = document.createElement('canvas');
            canvas.width = 1024;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');

            // Base color - Mercury-like gray-brown
            ctx.fillStyle = '#8c7853';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add surface variations and craters
            for (let i = 0; i < 800; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const radius = Math.random() * 40 + 5;
                
                // Create crater-like circles
                ctx.fillStyle = `hsl(${Math.random() * 20 + 30}, ${Math.random() * 30 + 40}%, ${Math.random() * 20 + 30}%)`;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fill();
                
                // Add crater shadows
                ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
                ctx.beginPath();
                ctx.arc(x - radius/3, y - radius/3, radius * 0.8, 0, Math.PI * 2);
                ctx.fill();
            }

            const texture = new THREE.CanvasTexture(canvas);
            const material = new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.9,
                metalness: 0.1
            });
            
            mercury = new THREE.Mesh(geometry, material);
            mercury.rotation.y = Math.PI;
            scene.add(mercury);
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

            // Dynamic lighting toggle
            if (lightingButton) {
                lightingButton.addEventListener('click', () => {
                    dynamicLighting = !dynamicLighting;
                    lightingButton.textContent = dynamicLighting ? 'Dynamic Lighting' : 'Static Lighting';
                    lightingButton.classList.toggle('active', dynamicLighting);
                });
            }

            // Window resize
            window.addEventListener('resize', onWindowResize);
        }

        function onWindowResize() {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        }

        function animate() {
            requestAnimationFrame(animate);
            
            // Rotate Mercury if auto-rotate is enabled
            if (mercury && isRotating3D && !controls.autoRotate) {
                mercury.rotation.y += 0.002;
            }
            
            // Dynamic lighting animation
            if (dynamicLighting && directionalLight && pointLight) {
                const time = Date.now() * 0.001;
                directionalLight.position.x = Math.cos(time * 0.5) * 10;
                directionalLight.position.z = Math.sin(time * 0.5) * 10;
                pointLight.position.x = Math.cos(time * 0.3) * 8;
                pointLight.position.z = Math.sin(time * 0.3) * 8;
            }
            
            controls.update();
            renderer.render(scene, camera);
        }

        // Initialize 3D scene
        init();
    }

    console.log('Mercury Exploration Website Loaded Successfully!');
});