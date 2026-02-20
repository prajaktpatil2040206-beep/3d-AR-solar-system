// ===== nasa.js - Complete JavaScript for SolarSphere NASA Explorer =====

// NASA Satellites Data with Detailed Experiment Information
const satellitesData = [
    { 
        id: 1,
        name: "International Space Station",
        category: "earth",
        image: "../images/mission/International Space Station.jpg",
        description: "The International Space Station is a modular space station in low Earth orbit serving as a microgravity laboratory.",
        launchDate: "1998-11-20",
        status: "Operational",
        operator: "NASA, Roscosmos, ESA, JAXA, CSA",
        mission: "Research laboratory, technology demonstration",
        orbit: "Low Earth Orbit (LEO)",
        altitude: "408 km",
        inclination: "51.6°",
        experiments: [
            {
                name: "Cold Atom Lab",
                description: "Studies quantum phenomena at ultra-cold temperatures",
                status: "Active",
                discoveries: "Bose-Einstein condensates in microgravity",
                longDesc: "The Cold Atom Lab produces clouds of atoms at temperatures 100 billionths of a degree above absolute zero, allowing study of quantum effects without Earth's gravity. This facility enables research into fundamental physics and quantum mechanics in ways impossible on Earth.",
                resources: [
                    "https://coldatomlab.jpl.nasa.gov/",
                    "https://www.nasa.gov/mission_pages/station/research/experiments/explorer/Investigation.html?#id=740",
                    "https://www.jpl.nasa.gov/news/cold-atom-lab"
                ]
            },
            {
                name: "Alpha Magnetic Spectrometer",
                description: "Searches for dark matter and antimatter",
                status: "Active",
                discoveries: "Cosmic ray measurements, antimatter detection",
                longDesc: "AMS-02 is a particle physics detector searching for antimatter and dark matter. It has recorded over 200 billion cosmic ray events and provided unprecedented data on cosmic ray composition, helping scientists understand the origins of the universe.",
                resources: [
                    "https://ams02.org/",
                    "https://www.nasa.gov/mission_pages/station/research/experiments/explorer/Investigation.html?#id=256",
                    "https://home.cern/science/experiments/ams"
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Hubble Space Telescope",
        category: "space",
        image: "../images/mission/Hubble Space Telescope last.jpeg",
        description: "The Hubble Space Telescope is a large telescope in space that has revolutionized modern astronomy.",
        launchDate: "1990-04-24",
        status: "Operational",
        operator: "NASA/ESA",
        mission: "Astronomy observations, deep space imaging",
        orbit: "Low Earth Orbit (LEO)",
        altitude: "547 km",
        inclination: "28.5°",
        experiments: [
            {
                name: "Wide Field Camera 3",
                description: "Captures high-resolution images across multiple wavelengths",
                status: "Active",
                discoveries: "Deep field images, exoplanet atmospheres, distant galaxies",
                longDesc: "WFC3 is Hubble's main imager, covering ultraviolet to near-infrared wavelengths. It produced the iconic 'Hubble Ultra Deep Field' and has been instrumental in studying galaxy evolution, star formation, and exoplanet atmospheres.",
                resources: [
                    "https://hubblesite.org/contents/media/images/2009/25/2672-Image.html",
                    "https://www.stsci.edu/hst/instrumentation/wfc3"
                ]
            }
        ]
    },
    {
        id: 3,
        name: "James Webb Space Telescope",
        category: "space",
        image: "../images/mission/James Webb Space Telescope last.jpg",
        description: "James Webb Space Telescope is the premier observatory of the next decade, studying every phase of cosmic history.",
        launchDate: "2021-12-25",
        status: "Operational",
        operator: "NASA/ESA/CSA",
        mission: "Infrared astronomy, exoplanet studies, early universe observation",
        orbit: "Sun-Earth L2 Lagrange point",
        altitude: "1.5 million km",
        inclination: "N/A",
        experiments: [
            {
                name: "Near-Infrared Camera (NIRCam)",
                description: "Detects light from earliest stars and galaxies",
                status: "Active",
                discoveries: "Most distant galaxies observed, early universe structure",
                longDesc: "NIRCam is Webb's primary imager, detecting infrared light from the first stars and galaxies that formed after the Big Bang. It has already observed galaxies dating back to just 200 million years after the Big Bang.",
                resources: [
                    "https://jwst.nasa.gov/content/observatory/instruments/nircam.html",
                    "https://webbtelescope.org/webb-science/the-observatory/instruments-nircam"
                ]
            }
        ]
    },
    {
        id: 4,
        name: "Perseverance Rover",
        category: "planetary",
        image: "../images/mission/Perseverance Rover.jpg",
        description: "Searching for signs of ancient life and collecting samples on Mars.",
        launchDate: "2020-07-30",
        status: "Operational",
        operator: "NASA",
        mission: "Mars exploration, astrobiology, sample collection",
        orbit: "Mars surface",
        altitude: "Surface mission",
        inclination: "N/A",
        experiments: [
            {
                name: "MOXIE",
                description: "Mars Oxygen In-Situ Resource Utilization Experiment",
                status: "Active",
                discoveries: "Successfully produced oxygen from Martian CO2",
                longDesc: "MOXIE demonstrates technology that converts Martian carbon dioxide into oxygen, crucial for future human missions. It has successfully produced oxygen multiple times, proving that resource utilization on Mars is feasible.",
                resources: [
                    "https://mars.nasa.gov/mars2020/spacecraft/instruments/moxie/",
                    "https://www.nasa.gov/press-release/nasa-s-perseverance-rover-successfully-converts-co2-to-oxygen-on-mars"
                ]
            }
        ]
    }
];

// Mission Highlights Data
const missionsData = [
    {
        id: 1,
        name: "James Webb Space Telescope",
        category: "Space Telescope",
        image: "../images/mission/James Webb Space Telescope.jpg",
        description: "The premier observatory of the next decade, studying every phase in the history of our Universe.",
        experiments: 4,
        keyDiscoveries: 12,
        publications: 150,
        resources: [
            "https://jwst.nasa.gov/",
            "https://webbtelescope.org/"
        ]
    },
    {
        id: 2,
        name: "Perseverance Rover",
        category: "Mars Exploration",
        image: "../images/mission/Perseverance Rover.jpg",
        description: "Searching for signs of ancient life and collecting samples on Mars.",
        experiments: 7,
        keyDiscoveries: 15,
        publications: 80,
        resources: [
            "https://mars.nasa.gov/mars2020/"
        ]
    },
    { 
        id: 3,
        name: "Hubble Space Telescope",
        category: "Space Telescope",
        image: "../images/mission/Hubble Space Telescope last.jpeg",
        description: "Revolutionizing astronomy with unprecedented views of the universe for over 30 years.",
        experiments: 5,
        keyDiscoveries: 1500,
        publications: 18000,
        resources: [
            "https://hubblesite.org/"
        ]
    }
];

// Science Discoveries Data
const scienceData = [
    {
        id: 1,
        title: "First Galaxies Formation",
        mission: "James Webb Space Telescope",
        icon: "fa-galaxy",
        description: "Webb has observed the most distant galaxies ever seen, dating back to just 200 million years after the Big Bang, revealing unexpected structure and brightness.",
        year: "2023",
        significance: "Breakthrough",
        resources: [
            "https://webb.nasa.gov/content/science/firstLight.html"
        ]
    },
    {
        id: 2,
        title: "Water on Mars",
        mission: "Perseverance Rover",
        icon: "fa-water",
        description: "Perseverance discovered evidence of ancient lake deposits in Jezero Crater, confirming that water persisted on Mars for extended periods.",
        year: "2023",
        significance: "Critical",
        resources: [
            "https://mars.nasa.gov/news/9457/nasas-perseverance-rover-confirms-ancient-lake-sediments-on-mars/"
        ]
    },
    {
        id: 3,
        title: "Exoplanet Atmosphere Composition",
        mission: "James Webb Space Telescope",
        icon: "fa-planet-ringed",
        description: "Webb detected carbon dioxide and methane in the atmosphere of exoplanet WASP-39b, providing the most detailed chemical analysis of an exoplanet atmosphere.",
        year: "2023",
        significance: "Breakthrough",
        resources: [
            "https://webbtelescope.org/contents/news-releases/2022/news-2022-055"
        ]
    }
];

// ===== DOM Elements =====
const satellitesGrid = document.getElementById('satellitesGrid');
const missionsCarousel = document.getElementById('missionsCarousel');
const scienceGrid = document.getElementById('scienceGrid');
const satelliteModal = document.getElementById('satelliteModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const expDetailModal = document.getElementById('expDetailModal');
const expDetailContent = document.getElementById('expDetailContent');
const starsContainer = document.getElementById('stars');
const particlesContainer = document.getElementById('particles');
const tabButtons = document.querySelectorAll('.tab-btn');
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const themeBtn = document.getElementById('themeBtn');
const backToTop = document.getElementById('backToTop');
const progressBar = document.getElementById('progressBar');
const exploreMissionsBtn = document.getElementById('exploreMissions');
const watchDemoBtn = document.getElementById('watchDemo');

// Three.js variables
let scene, camera, renderer, earth, controls;
let satellites = [];

// ===== Helper Functions =====
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function getCategoryText(category) {
    const categoryMap = {
        'earth': 'Earth Observation',
        'space': 'Space Telescope',
        'planetary': 'Planetary Science',
        'solar': 'Solar Studies'
    };
    return categoryMap[category] || category;
}

function getStatusClass(status) {
    return status === 'Operational' ? 'operational' : 'mission-ended';
}

// ===== Create Satellite Card =====
function createSatelliteCard(satellite) {
    const card = document.createElement('div');
    card.className = 'satellite-card';
    card.dataset.id = satellite.id;
    
    const categoryText = getCategoryText(satellite.category);
    const statusClass = getStatusClass(satellite.status);
    
    card.innerHTML = `
        <div class="satellite-image">
            <img src="${satellite.image}" alt="${satellite.name}" onerror="this.src='https://via.placeholder.com/400x200?text=NASA+Satellite'">
            <div class="satellite-badge">${categoryText}</div>
        </div>
        <div class="satellite-content">
            <h3 class="satellite-name">${satellite.name}</h3>
            <span class="satellite-category">${categoryText}</span>
            <p class="satellite-description">${satellite.description}</p>
            <div class="satellite-meta">
                <div class="satellite-status">
                    <div class="status-dot ${statusClass}"></div>
                    <span class="status-text">${satellite.status}</span>
                </div>
                <span class="satellite-date">${formatDate(satellite.launchDate)}</span>
            </div>
            <button class="btn btn-outline view-details-btn" data-id="${satellite.id}">
                <i class="fas fa-info-circle"></i> View Details & Experiments
            </button>
        </div>
    `;
    
    return card;
}

// ===== Show Satellite Detail Modal =====
function showSatelliteDetail(satelliteId) {
    const satellite = satellitesData.find(s => s.id === satelliteId);
    if (!satellite) return;
    
    modalTitle.textContent = satellite.name;
    
    let experimentsHTML = '';
    satellite.experiments.forEach((exp, index) => {
        experimentsHTML += `
            <div class="experiment-click-card" data-exp-idx="${index}" data-sat-id="${satellite.id}">
                <h4><i class="fas fa-flask"></i> ${exp.name}</h4>
                <p>${exp.description}</p>
                <div class="exp-tag">${exp.status}</div>
                <div class="exp-footer">
                    <span><i class="fas fa-star"></i> ${exp.discoveries.substring(0, 60)}…</span>
                    <i class="fas fa-chevron-right"></i>
                </div>
            </div>
        `;
    });
    
    modalBody.innerHTML = `
        <div style="margin-bottom:2rem;">
            <img src="${satellite.image}" style="width:100%; border-radius:16px; max-height:300px; object-fit:cover;" onerror="this.src='https://via.placeholder.com/800x300?text=NASA+Satellite'">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1.5rem;">
            <div><strong>Operator:</strong> ${satellite.operator}</div>
            <div><strong>Orbit:</strong> ${satellite.orbit}</div>
            <div><strong>Altitude:</strong> ${satellite.altitude}</div>
            <div><strong>Inclination:</strong> ${satellite.inclination}</div>
        </div>
        <p style="color:var(--text-gray); margin-bottom:2rem;">${satellite.mission}</p>
        
        <h3 style="color:var(--accent); margin:2rem 0 1rem;">
            <i class="fas fa-flask"></i> Scientific Experiments (Click for details)
        </h3>
        <div class="experiment-grid" id="expGrid-${satellite.id}">
            ${experimentsHTML}
        </div>
    `;
    
    satelliteModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        document.querySelectorAll(`#expGrid-${satellite.id} .experiment-click-card`).forEach(card => {
            card.addEventListener('click', function() {
                const expIdx = parseInt(this.dataset.expIdx);
                const satId = parseInt(this.dataset.satId);
                showExperimentDetail(satId, expIdx);
            });
        });
    }, 100);
}

// ===== Show Experiment Detail Modal =====
function showExperimentDetail(satelliteId, experimentIndex) {
    const satellite = satellitesData.find(s => s.id === satelliteId);
    if (!satellite || !satellite.experiments[experimentIndex]) return;
    
    const experiment = satellite.experiments[experimentIndex];
    
    let resourcesHTML = '';
    if (experiment.resources && experiment.resources.length) {
        resourcesHTML = experiment.resources.map(link => {
            try {
                const url = new URL(link);
                return `<a href="${link}" target="_blank" class="resource-link">
                    <i class="fas fa-external-link-alt"></i> ${url.hostname.replace('www.', '')}
                </a>`;
            } catch {
                return `<a href="${link}" target="_blank" class="resource-link">
                    <i class="fas fa-external-link-alt"></i> Resource
                </a>`;
            }
        }).join('');
    }
    
    expDetailContent.innerHTML = `
        <div class="exp-detail-header">
            <h2><i class="fas fa-flask"></i> ${experiment.name}</h2>
            <button class="close-exp-detail" id="closeExpDetail"><i class="fas fa-times"></i></button>
        </div>
        
        <div class="exp-section">
            <h3>Experiment Overview</h3>
            <p>${experiment.longDesc || experiment.description}</p>
        </div>
        
        <div class="exp-section">
            <h3>Key Discoveries</h3>
            <p>${experiment.discoveries}</p>
        </div>
        
        <div class="exp-section">
            <h3>Mission Context</h3>
            <p><strong>Satellite:</strong> ${satellite.name}</p>
            <p><strong>Operator:</strong> ${satellite.operator}</p>
            <p><strong>Launch Date:</strong> ${formatDate(satellite.launchDate)}</p>
            <p><strong>Status:</strong> ${experiment.status}</p>
        </div>
        
        <div class="exp-section">
            <h3>Official Resources & Further Reading</h3>
            <div class="resource-links">
                ${resourcesHTML}
                <a href="https://science.nasa.gov/" target="_blank" class="resource-link">
                    <i class="fas fa-globe"></i> NASA Science
                </a>
            </div>
        </div>
    `;
    
    expDetailModal.classList.add('active');
    
    document.getElementById('closeExpDetail').addEventListener('click', () => {
        expDetailModal.classList.remove('active');
    });
    
    expDetailModal.onclick = (e) => {
        if (e.target === expDetailModal) {
            expDetailModal.classList.remove('active');
        }
    };
}

// ===== Display Satellites =====
function displaySatellites(category = 'all') {
    satellitesGrid.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin fa-3x"></i><p>Loading satellites...</p></div>';
    
    setTimeout(() => {
        satellitesGrid.innerHTML = '';
        
        const filtered = category === 'all' 
            ? satellitesData 
            : satellitesData.filter(s => s.category === category);
        
        if (filtered.length === 0) {
            satellitesGrid.innerHTML = '<p style="text-align:center; color:var(--text-gray);">No satellites found in this category.</p>';
            return;
        }
        
        filtered.forEach(satellite => {
            satellitesGrid.appendChild(createSatelliteCard(satellite));
        });
    }, 300);
}

// ===== Display Missions =====
function displayMissions() {
    missionsCarousel.innerHTML = '';
    
    missionsData.forEach((mission, index) => {
        const card = document.createElement('div');
        card.className = `mission-card ${index === 0 ? 'featured' : ''}`;
        
        let resourcesHTML = '';
        mission.resources.forEach(link => {
            try {
                const url = new URL(link);
                resourcesHTML += `<a href="${link}" target="_blank" class="resource-link">
                    <i class="fas fa-external-link-alt"></i> ${url.hostname.replace('www.', '')}
                </a>`;
            } catch {
                resourcesHTML += `<a href="${link}" target="_blank" class="resource-link">Resource</a>`;
            }
        });
        
        card.innerHTML = `
            <div class="mission-image">
                <img src="${mission.image}" alt="${mission.name}" onerror="this.src='https://via.placeholder.com/400x200?text=NASA+Mission'">
                <div class="mission-badge">${mission.category}</div>
            </div>
            <div class="mission-content">
                <h3>${mission.name}</h3>
                <p>${mission.description}</p>
                <div class="mission-resources">
                    <h4><i class="fas fa-link"></i> Official Resources</h4>
                    ${resourcesHTML}
                </div>
            </div>
        `;
        
        missionsCarousel.appendChild(card);
    });
}

// ===== Display Science Discoveries =====
function displayScience() {
    scienceGrid.innerHTML = '';
    
    scienceData.forEach(science => {
        const card = document.createElement('div');
        card.className = 'science-card';
        
        card.innerHTML = `
            <div class="science-icon">
                <i class="fas ${science.icon}"></i>
            </div>
            <h3>${science.title}</h3>
            <span class="mission-tag">${science.mission}</span>
            <p>${science.description}</p>
            <div style="display:flex; justify-content:space-between; margin-top:1rem;">
                <span style="color:var(--accent);">${science.year}</span>
                <span style="color:var(--text-muted);">${science.significance}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            let resourcesHTML = '';
            science.resources.forEach(link => {
                try {
                    const url = new URL(link);
                    resourcesHTML += `<a href="${link}" target="_blank" class="resource-link">
                        <i class="fas fa-external-link-alt"></i> ${url.hostname.replace('www.', '')}
                    </a>`;
                } catch {
                    resourcesHTML += `<a href="${link}" target="_blank" class="resource-link">Resource</a>`;
                }
            });
            
            expDetailContent.innerHTML = `
                <div class="exp-detail-header">
                    <h2><i class="fas fa-star"></i> ${science.title}</h2>
                    <button class="close-exp-detail" id="closeScienceExp"><i class="fas fa-times"></i></button>
                </div>
                <div class="exp-section">
                    <h3>Discovery</h3>
                    <p>${science.description}</p>
                    <p><strong>Year:</strong> ${science.year}</p>
                    <p><strong>Significance:</strong> ${science.significance}</p>
                </div>
                <div class="exp-section">
                    <h3>Official Resources</h3>
                    <div class="resource-links">
                        ${resourcesHTML}
                    </div>
                </div>
            `;
            
            expDetailModal.classList.add('active');
            
            document.getElementById('closeScienceExp').addEventListener('click', () => {
                expDetailModal.classList.remove('active');
            });
        });
        
        scienceGrid.appendChild(card);
    });
}

// ===== Three.js 3D Earth Setup =====
function initThreeJS() {
    const container = document.getElementById('earth-container');
    if (!container) return;
    
    // Scene setup
    scene = new THREE.Scene();
    scene.background = null; // Transparent background
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 2, 10);
    
    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2;
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0x4cc9f0, 0.5);
    pointLight.position.set(-5, 0, 5);
    scene.add(pointLight);
    
    // Create Earth
    const earthGeometry = new THREE.SphereGeometry(3, 64, 64);
    
    // Earth texture
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
    
    const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        shininess: 5,
        emissive: new THREE.Color(0x112233)
    });
    
    earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);
    
    // Add clouds
    const cloudTexture = textureLoader.load('https://threejs.org/examples/textures/planets/earth_clouds_1024.png');
    const cloudMaterial = new THREE.MeshPhongMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(3.01, 64, 64), cloudMaterial);
    scene.add(clouds);
    
    // Add stars
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const starsPositions = new Float32Array(starsCount * 3);
    
    for (let i = 0; i < starsCount * 3; i += 3) {
        const r = 50 + Math.random() * 50;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        starsPositions[i] = r * Math.sin(phi) * Math.cos(theta);
        starsPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
        starsPositions[i + 2] = r * Math.cos(phi);
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        transparent: true
    });
    
    const starsField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starsField);
    
    // Add orbit rings
    createOrbitRings();
    
    // Add satellites
    createSatellites();
    
    // Animation
    function animate() {
        requestAnimationFrame(animate);
        
        earth.rotation.y += 0.0005;
        clouds.rotation.y += 0.0006;
        starsField.rotation.y += 0.0001;
        
        // Update satellites
        satellites.forEach(sat => {
            sat.rotation.y += sat.speed;
        });
        
        controls.update();
        renderer.render(scene, camera);
    }
    
    animate();
}

function createOrbitRings() {
    const ringColors = [0x4cc9f0, 0x0b3d91, 0xfc3d21];
    
    for (let i = 0; i < 3; i++) {
        const radius = 4.5 + i * 1.5;
        const segments = 128;
        const ringGeometry = new THREE.BufferGeometry();
        const vertices = [];
        
        for (let j = 0; j <= segments; j++) {
            const angle = (j / segments) * Math.PI * 2;
            vertices.push(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        }
        
        ringGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        
        const ringMaterial = new THREE.LineBasicMaterial({
            color: ringColors[i],
            transparent: true,
            opacity: 0.2
        });
        
        const ring = new THREE.LineLoop(ringGeometry, ringMaterial);
        scene.add(ring);
    }
}

function createSatellites() {
    const satelliteColors = [0x4cc9f0, 0x0b3d91, 0xfc3d21, 0xffaa00];
    
    for (let i = 0; i < 20; i++) {
        const radius = 5 + Math.random() * 3;
        const speed = 0.001 + Math.random() * 0.002;
        const angle = Math.random() * Math.PI * 2;
        
        // Create satellite group
        const satGroup = new THREE.Group();
        
        // Satellite body
        const bodyGeo = new THREE.BoxGeometry(0.15, 0.1, 0.1);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: satelliteColors[Math.floor(Math.random() * satelliteColors.length)]
        });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        satGroup.add(body);
        
        // Solar panels
        const panelGeo = new THREE.BoxGeometry(0.3, 0.02, 0.1);
        const panelMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
        
        const panelLeft = new THREE.Mesh(panelGeo, panelMat);
        panelLeft.position.x = -0.25;
        satGroup.add(panelLeft);
        
        const panelRight = new THREE.Mesh(panelGeo, panelMat);
        panelRight.position.x = 0.25;
        satGroup.add(panelRight);
        
        // Position the satellite
        satGroup.position.x = Math.cos(angle) * radius;
        satGroup.position.z = Math.sin(angle) * radius;
        satGroup.position.y = Math.sin(angle * 3) * 0.5;
        
        // Store speed for animation
        satGroup.speed = speed;
        
        scene.add(satGroup);
        satellites.push(satGroup);
    }
}

// ===== Create Stars Background =====
function createStars() {
    if (!starsContainer) return;
    
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.width = `${Math.random() * 2 + 1}px`;
        star.style.height = star.style.width;
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(star);
    }
}

// ===== Create Particles =====
function createParticles() {
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.width = `${Math.random() * 3 + 1}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// ===== Filter Satellites in 3D =====
function filter3dSatellites(type) {
    satellites.forEach(sat => {
        if (type === 'all') {
            sat.visible = true;
        } else {
            sat.visible = Math.random() > 0.5;
        }
    });
}

// ===== Change 3D View =====
function change3dView(view) {
    if (!controls) return;
    
    switch(view) {
        case 'global':
            controls.autoRotate = true;
            camera.position.set(0, 2, 10);
            break;
        case 'polar':
            controls.autoRotate = false;
            camera.position.set(0, 8, 0);
            break;
        case 'geo':
            controls.autoRotate = true;
            camera.position.set(5, 2, 8);
            break;
    }
    controls.target.set(0, 0, 0);
}

// ===== Handle Scroll =====
function handleScroll() {
    const header = document.querySelector('header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        header.classList.add('scrolled');
        backToTop.classList.add('visible');
    } else {
        header.classList.remove('scrolled');
        backToTop.classList.remove('visible');
    }
    
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
}

// ===== Search Functionality =====
function performSearch(query) {
    query = query.toLowerCase().trim();
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = [];
    
    satellitesData.forEach(sat => {
        if (sat.name.toLowerCase().includes(query) || 
            sat.description.toLowerCase().includes(query) ||
            sat.mission.toLowerCase().includes(query)) {
            results.push({
                type: 'satellite',
                id: sat.id,
                name: sat.name,
                description: sat.description.substring(0, 100) + '...'
            });
        }
        
        sat.experiments.forEach(exp => {
            if (exp.name.toLowerCase().includes(query) ||
                exp.description.toLowerCase().includes(query)) {
                results.push({
                    type: 'experiment',
                    satId: sat.id,
                    satName: sat.name,
                    name: exp.name,
                    description: exp.description
                });
            }
        });
    });
    
    displaySearchResults(results.slice(0, 8));
}

function displaySearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="text-align:center; color:var(--text-gray);">No results found</p>';
        return;
    }
    
    let html = '';
    results.forEach(result => {
        if (result.type === 'satellite') {
            html += `
                <div class="search-result-item" data-type="satellite" data-id="${result.id}">
                    <h4><i class="fas fa-satellite"></i> ${result.name}</h4>
                    <p>${result.description}</p>
                    <small>Satellite</small>
                </div>
            `;
        } else {
            html += `
                <div class="search-result-item" data-type="experiment" data-satid="${result.satId}">
                    <h4><i class="fas fa-flask"></i> ${result.name}</h4>
                    <p>${result.description}</p>
                    <small>Experiment on ${result.satName}</small>
                </div>
            `;
        }
    });
    
    searchResults.innerHTML = html;
    
    document.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            if (this.dataset.type === 'satellite') {
                showSatelliteDetail(parseInt(this.dataset.id));
            } else {
                const satId = parseInt(this.dataset.satid);
                const satellite = satellitesData.find(s => s.id === satId);
                if (satellite) {
                    const expName = this.querySelector('h4').textContent.replace('  ', ' ').trim();
                    const expIndex = satellite.experiments.findIndex(e => e.name === expName);
                    if (expIndex !== -1) {
                        showExperimentDetail(satId, expIndex);
                    }
                }
            }
            searchModal.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    });
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            displaySatellites(this.dataset.category);
        });
    });
    
    // 3D control buttons
    document.getElementById('filterAll')?.addEventListener('click', function() {
        document.querySelectorAll('#filterAll, #filterEarth, #filterSpace, #filterPlanetary').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        filter3dSatellites('all');
    });
    
    document.getElementById('filterEarth')?.addEventListener('click', function() {
        document.querySelectorAll('#filterAll, #filterEarth, #filterSpace, #filterPlanetary').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        filter3dSatellites('earth');
    });
    
    document.getElementById('filterSpace')?.addEventListener('click', function() {
        document.querySelectorAll('#filterAll, #filterEarth, #filterSpace, #filterPlanetary').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        filter3dSatellites('space');
    });
    
    document.getElementById('filterPlanetary')?.addEventListener('click', function() {
        document.querySelectorAll('#filterAll, #filterEarth, #filterSpace, #filterPlanetary').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        filter3dSatellites('planetary');
    });
    
    document.getElementById('viewGlobal')?.addEventListener('click', function() {
        document.querySelectorAll('#viewGlobal, #viewPolar, #viewGeo').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        change3dView('global');
    });
    
    document.getElementById('viewPolar')?.addEventListener('click', function() {
        document.querySelectorAll('#viewGlobal, #viewPolar, #viewGeo').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        change3dView('polar');
    });
    
    document.getElementById('viewGeo')?.addEventListener('click', function() {
        document.querySelectorAll('#viewGlobal, #viewPolar, #viewGeo').forEach(btn => {
            btn.classList.remove('active');
        });
        this.classList.add('active');
        change3dView('geo');
    });
    
    // Satellite details button
    document.addEventListener('click', function(e) {
        if (e.target.closest('.view-details-btn')) {
            const btn = e.target.closest('.view-details-btn');
            const id = parseInt(btn.dataset.id);
            showSatelliteDetail(id);
        }
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
        satelliteModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    satelliteModal.addEventListener('click', (e) => {
        if (e.target === satelliteModal) {
            satelliteModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Search
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });
    
    closeSearch.addEventListener('click', () => {
        searchModal.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
    
    searchInput.addEventListener('input', function() {
        performSearch(this.value);
    });
    
    // Theme toggle
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });
    
    // Back to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Scroll handler
    window.addEventListener('scroll', handleScroll);
    
    // Explore missions button
    if (exploreMissionsBtn) {
        exploreMissionsBtn.addEventListener('click', () => {
            document.getElementById('missions').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Watch demo button
    if (watchDemoBtn) {
        watchDemoBtn.addEventListener('click', () => {
            alert('Demo video coming soon! Stay tuned for exciting NASA mission animations.');
        });
    }
    
    // Escape key handler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (satelliteModal.classList.contains('active')) {
                satelliteModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            if (expDetailModal.classList.contains('active')) {
                expDetailModal.classList.remove('active');
            }
            if (searchModal.classList.contains('active')) {
                searchModal.classList.remove('active');
                searchInput.value = '';
                searchResults.innerHTML = '';
            }
        }
    });
    
    // Window resize handler for Three.js
    window.addEventListener('resize', () => {
        const container = document.getElementById('earth-container');
        if (container && camera && renderer) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
}

// ===== Initialize Application =====
function initializeApp() {
    createStars();
    createParticles();
    displaySatellites('all');
    displayMissions();
    displayScience();
    setupEventListeners();
    
    setTimeout(() => {
        initThreeJS();
    }, 500);
}

document.addEventListener('DOMContentLoaded', initializeApp);