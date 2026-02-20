// sun.js - Main functionality for Sun page with 3D visualization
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

    // Sun interaction
    const sun = document.getElementById('sun-main');
    let isPulsing = true;

    if (sun) {
        sun.addEventListener('click', () => {
            if (isPulsing) {
                sun.style.animationPlayState = 'paused';
            } else {
                sun.style.animationPlayState = 'running';
            }
            isPulsing = !isPulsing;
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
            if (value && value.textContent.includes('K')) {
                value.style.background = 'linear-gradient(45deg, var(--accent), var(--secondary))';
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

    // Initialize scroll progress
    createScrollProgress();

    // 3D Visualization Code with HD Texture
    if (typeof THREE !== 'undefined' && document.getElementById('sun-3d-canvas')) {
        init3DVisualization();
    }

    function init3DVisualization() {
        const canvas = document.getElementById('sun-3d-canvas');
        const loadingIndicator = document.getElementById('loading-indicator');
        const resetButton = document.getElementById('reset-view');
        const rotateButton = document.getElementById('auto-rotate');
        const animationButton = document.getElementById('toggle-animation');
        const coronaButton = document.getElementById('toggle-corona');

        if (!canvas) return;

        let scene, camera, renderer, sun, corona, controls;
        let isRotating3D = true;
        let solarActivity = true;
        let showCorona = false;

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
            camera.position.set(0, 0, 5);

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

            // Create Sun with HD texture
            createSun();

            // Create corona
            createCorona();

            // Controls
            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.minDistance = 3;
            controls.maxDistance = 15;
            controls.autoRotate = isRotating3D;
            controls.autoRotateSpeed = 0.5;

            // Event listeners
            setupEventListeners();

            // Start animation
            animate();

            // Add stars to background
            addStars();
        }

        function setupLighting() {
            // Ambient light
            const ambientLight = new THREE.AmbientLight(0xff9500, 0.3);
            scene.add(ambientLight);
            
            // Point light for sun glow
            const pointLight = new THREE.PointLight(0xffd60a, 2, 50);
            pointLight.position.set(0, 0, 0);
            scene.add(pointLight);
        }

        function createSun() {
            const geometry = new THREE.SphereGeometry(2, 128, 128);
            
            // Load HD texture for Sun
            const textureLoader = new THREE.TextureLoader();
            textureLoader.load(
                '../images/sun_hd.jpg', // Your HD texture path
                (texture) => {
                    texture.wrapS = THREE.RepeatWrapping;
                    texture.wrapT = THREE.RepeatWrapping;
                    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
                    
                    const material = new THREE.MeshBasicMaterial({
                        map: texture,
                        emissive: 0xff9500,
                        emissiveIntensity: 0.8
                    });
                    
                    sun = new THREE.Mesh(geometry, material);
                    scene.add(sun);

                    // Hide loading indicator when texture is loaded
                    if (loadingIndicator) {
                        loadingIndicator.classList.add('hidden');
                    }
                },
                undefined,
                (error) => {
                    console.error('Error loading HD texture:', error);
                    // Fallback to procedural texture if HD texture fails
                    createProceduralSun(geometry);
                    if (loadingIndicator) {
                        loadingIndicator.classList.add('hidden');
                    }
                }
            );
        }

        function createProceduralSun(geometry) {
            // Fallback procedural texture
            const canvas = document.createElement('canvas');
            canvas.width = 1024;
            canvas.height = 512;
            const ctx = canvas.getContext('2d');

            // Base solar gradient
            const gradient = ctx.createRadialGradient(
                canvas.width/2, canvas.height/2, 0,
                canvas.width/2, canvas.height/2, canvas.width/2
            );
            gradient.addColorStop(0, '#ffd60a');
            gradient.addColorStop(0.3, '#ff9500');
            gradient.addColorStop(0.6, '#ff3b30');
            gradient.addColorStop(1, '#e68600');

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add solar granulation
            for (let i = 0; i < 5000; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const radius = Math.random() * 8 + 2;
                
                const brightness = Math.random() * 40 + 210;
                ctx.fillStyle = `rgb(${brightness}, ${brightness - 30}, ${brightness - 60})`;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fill();
            }

            const texture = new THREE.CanvasTexture(canvas);
            const material = new THREE.MeshBasicMaterial({
                map: texture,
                emissive: 0xff9500,
                emissiveIntensity: 0.8
            });
            
            sun = new THREE.Mesh(geometry, material);
            scene.add(sun);
        }

        function createCorona() {
            const coronaGeometry = new THREE.SphereGeometry(2.5, 64, 64);
            const coronaMaterial = new THREE.ShaderMaterial({
                uniforms: {
                    time: { value: 0.0 }
                },
                vertexShader: `
                    varying vec2 vUv;
                    void main() {
                        vUv = uv;
                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                    }
                `,
                fragmentShader: `
                    uniform float time;
                    varying vec2 vUv;
                    void main() {
                        vec2 center = vec2(0.5, 0.5);
                        float dist = distance(vUv, center);
                        float alpha = (1.0 - dist) * (0.5 + 0.5 * sin(time * 2.0));
                        gl_FragColor = vec4(1.0, 0.8, 0.2, alpha * 0.3);
                    }
                `,
                transparent: true,
                side: THREE.BackSide
            });

            corona = new THREE.Mesh(coronaGeometry, coronaMaterial);
            corona.visible = showCorona;
            scene.add(corona);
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
                    camera.position.set(0, 0, 5);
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

            // Solar activity toggle
            if (animationButton) {
                animationButton.addEventListener('click', () => {
                    solarActivity = !solarActivity;
                    animationButton.textContent = solarActivity ? 'Solar Activity' : 'Static View';
                    animationButton.classList.toggle('active', solarActivity);
                });
            }

            // Corona toggle
            if (coronaButton) {
                coronaButton.addEventListener('click', () => {
                    showCorona = !showCorona;
                    if (corona) corona.visible = showCorona;
                    coronaButton.textContent = showCorona ? 'Hide Corona' : 'Show Corona';
                    coronaButton.classList.toggle('active', showCorona);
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
            
            const time = Date.now() * 0.001;

            // Rotate Sun if auto-rotate is enabled
            if (sun && isRotating3D) {
                sun.rotation.y += 0.002;
            }

            // Animate corona
            if (corona && corona.material.uniforms.time) {
                corona.material.uniforms.time.value = time;
                corona.rotation.y += 0.001;
            }
            
            controls.update();
            renderer.render(scene, camera);
        }

        // Initialize 3D scene
        init();
    }

    console.log('Solar Exploration Website Loaded Successfully!');
});