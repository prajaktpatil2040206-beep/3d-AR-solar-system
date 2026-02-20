import * as THREE from 'three';

// ===== PROFESSIONAL SOLARSPHERE 3D ENGINE =====
class SolarSphere3D {
    constructor() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0c14);
        
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 1, 5);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.setPixelRatio(window.devicePixelRatio);
        document.body.appendChild(this.renderer.domElement);
        
        this.clock = new THREE.Clock();
        this.timeSpeed = 1;
        this.satellites = [];
        this.selectedSatellite = null;
        this.cameraMode = 'earth';
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        this.init();
    }
    
    init() {
        this.createLights();
        this.createStars();
        this.createEarth();
        this.createAtmosphere();
        this.createOrbits();
        this.createSatellites();
        this.setupEvents();
        this.startLoading();
        this.startRealTimeUpdates();
    }
    
    createLights() {
        // Sun light (main)
        const sunLight = new THREE.DirectionalLight(0xfff5e6, 1.5);
        sunLight.position.set(10, 5, 10);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        this.scene.add(sunLight);
        
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404060, 0.5);
        this.scene.add(ambientLight);
        
        // Fill light
        const fillLight = new THREE.DirectionalLight(0x4466aa, 0.3);
        fillLight.position.set(-5, 0, 5);
        this.scene.add(fillLight);
    }
    
    createStars() {
        const starsGeo = new THREE.BufferGeometry();
        const starsCount = 2000;
        const starsPos = new Float32Array(starsCount * 3);
        
        for (let i = 0; i < starsCount * 3; i += 3) {
            starsPos[i] = (Math.random() - 0.5) * 200;
            starsPos[i+1] = (Math.random() - 0.5) * 200;
            starsPos[i+2] = (Math.random() - 0.5) * 200;
        }
        
        starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
        const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, transparent: true, opacity: 0.8 });
        const stars = new THREE.Points(starsGeo, starsMat);
        this.scene.add(stars);
    }
    
    createEarth() {
        const loader = new THREE.TextureLoader();
        
        // Earth with realistic textures
        const earthGeo = new THREE.SphereGeometry(1, 64, 64);
        const earthMat = new THREE.MeshPhongMaterial({
            map: loader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'),
            specularMap: loader.load('https://threejs.org/examples/textures/planets/earth_specular_2048.jpg'),
            normalMap: loader.load('https://threejs.org/examples/textures/planets/earth_normal_2048.jpg'),
            shininess: 5
        });
        
        this.earth = new THREE.Mesh(earthGeo, earthMat);
        this.earth.castShadow = true;
        this.earth.receiveShadow = true;
        this.scene.add(this.earth);
    }
    
    createAtmosphere() {
        // Atmospheric glow
        const atmosGeo = new THREE.SphereGeometry(1.02, 64, 64);
        const atmosMat = new THREE.MeshPhongMaterial({
            color: 0x3399ff,
            transparent: true,
            opacity: 0.1,
            side: THREE.BackSide
        });
        const atmosphere = new THREE.Mesh(atmosGeo, atmosMat);
        this.scene.add(atmosphere);
    }
    
    createOrbits() {
        // LEO - Blue (Fast)
        this.createOrbitRing(1.6, 0x4ec9b0);
        
        // MEO - Yellow (Medium)
        this.createOrbitRing(2.0, 0xbf8700);
        
        // GEO - Red (Slow)
        this.createOrbitRing(2.4, 0xda3633);
    }
    
    createOrbitRing(radius, color) {
        const points = [];
        for (let i = 0; i <= 128; i++) {
            const angle = (i / 128) * Math.PI * 2;
            points.push(new THREE.Vector3(
                radius * Math.cos(angle),
                0,
                radius * Math.sin(angle)
            ));
        }
        
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const mat = new THREE.LineBasicMaterial({ color: color });
        const ring = new THREE.LineLoop(geo, mat);
        this.scene.add(ring);
    }
    
    createSatellites() {
        // Professional satellite data
        const satellites = [
            // LEO Satellites (Fast)
            { name: 'ISS', type: 'LEO', orbit: 1.6, speed: 0.8, color: 0x4ec9b0, mission: 'Research', altitude: 408 },
            { name: 'Hubble', type: 'LEO', orbit: 1.62, speed: 0.78, color: 0x1f6feb, mission: 'Telescope', altitude: 540 },
            { name: 'Tiangong', type: 'LEO', orbit: 1.58, speed: 0.82, color: 0xda3633, mission: 'Research', altitude: 380 },
            { name: 'Starlink-1', type: 'LEO', orbit: 1.61, speed: 0.79, color: 0x9d4edd, mission: 'Internet', altitude: 550 },
            { name: 'Starlink-2', type: 'LEO', orbit: 1.59, speed: 0.81, color: 0x9d4edd, mission: 'Internet', altitude: 550 },
            
            // MEO Satellites (Medium)
            { name: 'GPS-1', type: 'MEO', orbit: 2.0, speed: 0.4, color: 0xbf8700, mission: 'Navigation', altitude: 20200 },
            { name: 'GPS-2', type: 'MEO', orbit: 2.02, speed: 0.39, color: 0xbf8700, mission: 'Navigation', altitude: 20200 },
            { name: 'GPS-3', type: 'MEO', orbit: 1.98, speed: 0.41, color: 0xbf8700, mission: 'Navigation', altitude: 20200 },
            { name: 'GLONASS', type: 'MEO', orbit: 1.99, speed: 0.4, color: 0x2ea043, mission: 'Navigation', altitude: 19100 },
            
            // GEO Satellites (Slow)
            { name: 'GOES-16', type: 'GEO', orbit: 2.4, speed: 0.1, color: 0xda3633, mission: 'Weather', altitude: 35786 },
            { name: 'GOES-17', type: 'GEO', orbit: 2.42, speed: 0.09, color: 0xda3633, mission: 'Weather', altitude: 35786 },
            { name: 'TDRS-1', type: 'GEO', orbit: 2.38, speed: 0.11, color: 0xbf8700, mission: 'Comms', altitude: 35786 }
        ];
        
        satellites.forEach((data, index) => {
            const angle = (index / satellites.length) * Math.PI * 2;
            this.createSatelliteModel(data, angle);
        });
    }
    
    createSatelliteModel(data, startAngle) {
        const group = new THREE.Group();
        
        // Main body
        const bodyGeo = new THREE.BoxGeometry(0.15, 0.15, 0.25);
        const bodyMat = new THREE.MeshStandardMaterial({ 
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.2,
            metalness: 0.6,
            roughness: 0.4
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);
        
        // Solar panels
        const panelGeo = new THREE.BoxGeometry(0.4, 0.03, 0.1);
        const panelMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.8 });
        
        const panel1 = new THREE.Mesh(panelGeo, panelMat);
        panel1.position.set(0, 0, -0.2);
        panel1.castShadow = true;
        group.add(panel1);
        
        const panel2 = new THREE.Mesh(panelGeo, panelMat);
        panel2.position.set(0, 0, 0.2);
        panel2.castShadow = true;
        group.add(panel2);
        
        // Antenna for GPS
        if (data.name.includes('GPS')) {
            const antGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.12);
            const antMat = new THREE.MeshStandardMaterial({ color: 0xcccccc });
            const antenna = new THREE.Mesh(antGeo, antMat);
            antenna.position.set(0, 0.12, 0);
            antenna.castShadow = true;
            group.add(antenna);
        }
        
        // Dish for GEO
        if (data.type === 'GEO') {
            const dishGeo = new THREE.ConeGeometry(0.08, 0.05, 8);
            const dishMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, wireframe: true });
            const dish = new THREE.Mesh(dishGeo, dishMat);
            dish.position.set(0, 0.05, 0.15);
            dish.castShadow = true;
            group.add(dish);
        }
        
        // Store user data
        group.userData = {
            name: data.name,
            type: data.type,
            orbitRadius: data.orbit,
            angle: startAngle,
            speed: data.speed * 0.01,
            mission: data.mission,
            altitude: data.altitude,
            color: data.color
        };
        
        // Position
        const x = data.orbit * Math.cos(startAngle);
        const z = data.orbit * Math.sin(startAngle);
        group.position.set(x, 0, z);
        
        this.scene.add(group);
        this.satellites.push(group);
    }
    
    setupEvents() {
        window.addEventListener('resize', () => this.onResize());
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('click', () => this.onClick());
        
        // Camera buttons
        document.getElementById('earthViewBtn').addEventListener('click', () => {
            this.cameraMode = 'earth';
            this.updateActiveButton('camera', 'earthViewBtn');
            this.showToast('🌍 Earth View Activated');
        });
        
        document.getElementById('freeViewBtn').addEventListener('click', () => {
            this.cameraMode = 'free';
            this.updateActiveButton('camera', 'freeViewBtn');
            this.camera.position.set(3, 1, 3);
            this.camera.lookAt(0, 0, 0);
            this.showToast('🚀 Free Flight Mode');
        });
        
        document.getElementById('followViewBtn').addEventListener('click', () => {
            if (this.selectedSatellite) {
                this.cameraMode = 'follow';
                this.updateActiveButton('camera', 'followViewBtn');
                this.showToast(`🎯 Following ${this.selectedSatellite.userData.name}`);
            } else {
                this.showToast('⚠️ Select a satellite first');
            }
        });
        
        // Close panel
        document.getElementById('closeInfoBtn').addEventListener('click', () => {
            document.getElementById('satelliteInfo').classList.add('hidden');
        });
        
        // Filter chips
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                this.filterSatellites(e.target.dataset.filter);
            });
        });
        
        // Ground stations
        document.querySelectorAll('.station-card').forEach(card => {
            card.addEventListener('click', (e) => {
                document.querySelectorAll('.station-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                const name = card.querySelector('.station-name').textContent;
                this.showToast(`📡 Connected to ${name}`);
            });
        });
        
        // Quick actions
        document.getElementById('screenshotBtn').addEventListener('click', () => {
            this.takeScreenshot();
        });
        
        document.getElementById('fullscreenBtn').addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        document.getElementById('resetViewBtn').addEventListener('click', () => {
            this.camera.position.set(0, 1, 5);
            this.camera.lookAt(0, 0, 0);
            this.cameraMode = 'earth';
            this.updateActiveButton('camera', 'earthViewBtn');
            this.showToast('⟲ View Reset');
        });
        
        document.getElementById('settingsBtn').addEventListener('click', () => {
            this.showToast('⚙️ Settings Panel Coming Soon');
        });
    }
    
    updateActiveButton(group, activeId) {
        if (group === 'camera') {
            document.querySelectorAll('.camera-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById(activeId).classList.add('active');
        }
    }
    
    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }
    
    onClick() {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.satellites, true);
        
        if (intersects.length > 0) {
            const sat = intersects[0].object.parent;
            this.selectSatellite(sat);
        }
    }
    
    selectSatellite(sat) {
        this.selectedSatellite = sat;
        const data = sat.userData;
        
        // Update UI
        document.getElementById('satName').textContent = data.name;
        document.getElementById('satSpeed').textContent = Math.round(data.speed * 10000) + ' km/h';
        document.getElementById('satAltitude').textContent = data.altitude + ' km';
        document.getElementById('satMission').textContent = data.mission;
        
        // Random telemetry for realism
        const battery = Math.floor(85 + Math.random() * 15);
        document.getElementById('satBattery').textContent = battery + '%';
        document.getElementById('batteryFill').style.width = battery + '%';
        
        const contact = Math.floor(Math.random() * 5) + 1;
        document.getElementById('satContact').textContent = contact + ' min';
        
        const signal = Math.floor(90 + Math.random() * 10);
        document.getElementById('satSignal').textContent = signal + '%';
        
        document.getElementById('satelliteInfo').classList.remove('hidden');
        this.showToast(`✅ Tracking: ${data.name}`);
    }
    
    filterSatellites(filter) {
        let visibleCount = 0;
        
        this.satellites.forEach(sat => {
            if (filter === 'all') {
                sat.visible = true;
                visibleCount++;
            } else {
                const match = sat.userData.type === filter.toUpperCase();
                sat.visible = match;
                if (match) visibleCount++;
            }
        });
        
        document.getElementById('visibleCount').textContent = visibleCount;
        this.showToast(`🔍 Showing ${filter.toUpperCase()} satellites`);
    }
    
    takeScreenshot() {
        this.renderer.render(this.scene, this.camera);
        const dataURL = this.renderer.domElement.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataURL;
        link.download = `solarsphere-${Date.now()}.png`;
        link.click();
        this.showToast('📸 Screenshot Saved');
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
    
    showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
    
    startLoading() {
        let progress = 0;
        const loadingBar = document.getElementById('loadingBar');
        const loadingText = document.getElementById('loadingText');
        const loadingPercent = document.getElementById('loadingPercent');
        const loadingScreen = document.getElementById('loadingScreen');
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    loadingScreen.classList.add('fade-out');
                    this.showToast('🚀 System Ready');
                }, 500);
            }
            
            loadingBar.style.width = progress + '%';
            loadingPercent.textContent = Math.floor(progress) + '%';
            
            if (progress < 30) loadingText.textContent = 'INITIALIZING 3D ENGINE...';
            else if (progress < 60) loadingText.textContent = 'LOADING SATELLITE DATA...';
            else if (progress < 90) loadingText.textContent = 'CALCULATING ORBITS...';
            else loadingText.textContent = 'SYSTEM READY';
        }, 100);
    }
    
    startRealTimeUpdates() {
        // Update time
        setInterval(() => {
            const now = new Date();
            document.getElementById('currentTime').textContent = 
                now.toUTCString().substring(17, 25) + ' UTC';
            
            // Mission elapsed time
            const elapsed = Math.floor(Date.now() / 1000);
            const hours = Math.floor(elapsed / 3600) % 24;
            const mins = Math.floor(elapsed / 60) % 60;
            const secs = elapsed % 60;
            document.getElementById('missionTime').textContent = 
                `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }, 1000);
        
        // Update telemetry
        setInterval(() => {
            if (this.selectedSatellite) {
                const battery = Math.floor(80 + Math.random() * 20);
                document.getElementById('satBattery').textContent = battery + '%';
                document.getElementById('batteryFill').style.width = battery + '%';
                
                const contact = Math.floor(Math.random() * 5) + 1;
                document.getElementById('satContact').textContent = contact + ' min';
                
                const signal = Math.floor(85 + Math.random() * 15);
                document.getElementById('satSignal').textContent = signal + '%';
                
                // Update signal bars
                const bars = document.querySelectorAll('.signal-bar');
                const activeBars = Math.floor(signal / 20);
                bars.forEach((bar, i) => {
                    if (i < activeBars) bar.classList.add('active');
                    else bar.classList.remove('active');
                });
            }
            
            // Update visible count
            const visible = this.satellites.filter(s => s.visible).length;
            document.getElementById('visibleCount').textContent = visible;
        }, 2000);
    }
    
    updateSatellites(deltaTime) {
        this.satellites.forEach(sat => {
            const data = sat.userData;
            data.angle += data.speed * this.timeSpeed * deltaTime * 30;
            
            const x = data.orbitRadius * Math.cos(data.angle);
            const z = data.orbitRadius * Math.sin(data.angle);
            sat.position.set(x, 0, z);
            sat.rotation.y = data.angle + Math.PI / 2;
        });
        
        // Rotate Earth
        if (this.earth) {
            this.earth.rotation.y += 0.0005 * deltaTime * 30;
        }
    }
    
    updateCamera() {
        if (this.cameraMode === 'earth') {
            // Smooth orbit around Earth
            const time = Date.now() * 0.0005;
            this.camera.position.x = 4 * Math.sin(time);
            this.camera.position.z = 4 * Math.cos(time);
            this.camera.position.y = 1;
            this.camera.lookAt(0, 0, 0);
        } else if (this.cameraMode === 'follow' && this.selectedSatellite) {
            const pos = this.selectedSatellite.position.clone();
            this.camera.position.copy(pos.add(new THREE.Vector3(0.8, 0.4, 0.8)));
            this.camera.lookAt(this.selectedSatellite.position);
        }
    }
    
    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const deltaTime = this.clock.getDelta();
        
        this.updateSatellites(deltaTime);
        this.updateCamera();
        
        this.renderer.render(this.scene, this.camera);
    }
    
    start() {
        this.animate();
    }
}

// ===== START APPLICATION =====
document.addEventListener('DOMContentLoaded', () => {
    new SolarSphere3D().start();
});