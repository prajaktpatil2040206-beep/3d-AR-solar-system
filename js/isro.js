// ===== isro.js - Complete JavaScript for BharatSphere ISRO Explorer =====

// ISRO Satellites Data with Detailed Experiment Information
const satellitesData = [
    {
        id: 1,
        name: "Chandrayaan-3",
        category: "planetary",
        image: "../images/mission/chanddrayan3.jpeg",
        description: "Lunar mission that successfully soft-landed near the Moon's south pole (2023).",
        launchDate: "2023-07-14",
        status: "Operational",
        operator: "ISRO",
        mission: "Lunar exploration, south pole landing",
        orbit: "Lunar orbit",
        altitude: "100 km",
        inclination: "90°",
        experiments: [
            { 
                name: "Vikram Lander",
                description: "Lander module with scientific payloads",
                status: "Operational",
                discoveries: "Confirmed presence of sulfur, aluminum on lunar surface",
                longDesc: "The Vikram lander carried instruments including RAMBHA (Langmuir Probe), ChaSTE (thermal probe), and ILSA (seismic activity sensor). It successfully deployed the Pragyan rover and conducted in-situ experiments.",
                resources: [
                    "https://www.isro.gov.in/Chandrayaan3.html",
                    "https://www.isro.gov.in/Chandrayaan3_Details.html",
                    "https://www.isro.gov.in/Chandrayaan3_Updates.html"
                ]
            },
            {
                name: "Pragyan Rover",
                description: "Lunar rover for surface analysis",
                status: "Operational",
                discoveries: "Elemental composition analysis of lunar soil",
                longDesc: "Pragyan rover carried APXS (Alpha Particle X-ray Spectrometer) and LIBS (Laser-Induced Breakdown Spectroscope) to analyze elemental composition. It confirmed presence of sulfur, aluminum, calcium, iron, chromium, titanium, manganese, silicon and oxygen.",
                resources: [
                    "https://www.isro.gov.in/Chandrayaan3_Rover.html",
                    "https://www.isro.gov.in/Chandrayaan3_Payloads.html"
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Mangalyaan (MOM)",
        category: "planetary",
        image:  "../images/mission/MOM2.jpeg",
        description: "India's first interplanetary mission – Mars Orbiter Mission.",
        launchDate: "2013-11-05",
        status: "Mission ended",
        operator: "ISRO",
        mission: "Mars observation",
        orbit: "Martian orbit",
        altitude: "500 km",
        inclination: "150°",
        experiments: [
            {
                name: "Mars Colour Camera (MCC)",
                description: "High-resolution imaging of Mars surface",
                status: "Completed",
                discoveries: "Global mapping of Mars, dust storm monitoring",
                longDesc: "MCC captured stunning images of Mars, including full-disk views, dust storms, and the moons Phobos and Deimos. It helped study Martian atmosphere and surface features.",
                resources: [
                    "https://www.isro.gov.in/MOM.html",
                    "https://www.isro.gov.in/MOM_Payloads.html"
                ]
            },
            {
                name: "Methane Sensor for Mars (MSM)",
                description: "Detection of methane in Martian atmosphere",
                status: "Completed",
                discoveries: "Upper limit of methane concentration",
                longDesc: "MSM attempted to detect methane, a potential biomarker, in the Martian atmosphere. While no definitive detection was made, it provided valuable upper limits on methane concentration.",
                resources: [
                    "https://www.isro.gov.in/MOM_Science.html"
                ]
            }
        ]
    },
    {
        id: 3,
        name: "AstroSat",
        category: "space",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=80",
        description: "India's first dedicated multi-wavelength space observatory.",
        launchDate: "2015-09-28",
        status: "Operational",
        operator: "ISRO",
        mission: "Astronomy, X-ray & UV",
        orbit: "Low Earth Orbit",
        altitude: "650 km",
        inclination: "6°",
        experiments: [
            {
                name: "UVIT (Ultra Violet Imaging Telescope)",
                description: "Imaging in ultraviolet wavelengths",
                status: "Active",
                discoveries: "Star formation in nearby galaxies, UV emission from stars",
                longDesc: "UVIT provides high-resolution images in far-UV, near-UV, and visible bands. It has studied star formation in galaxies like Andromeda and Magellanic Clouds.",
                resources: [
                    "https://www.isro.gov.in/AstroSat.html",
                    "https://www.isro.gov.in/AstroSat_Payloads.html"
                ]
            },
            {
                name: "LAXPC (Large Area X-ray Proportional Counter)",
                description: "X-ray timing and spectroscopy",
                status: "Active",
                discoveries: "Black hole binaries, neutron star oscillations",
                longDesc: "LAXPC studies X-ray emission from cosmic sources with high time resolution. It has observed black hole binaries, neutron stars, and active galactic nuclei.",
                resources: [
                    "https://www.isro.gov.in/AstroSat_LAXPC.html"
                ]
            }
        ]
    },
    {
        id: 4,
        name: "RISAT-1A",
        category: "earth",
        image: "../images/mission/RISAT-1A",
        description: "Radar imaging satellite for all-weather Earth observation.",
        launchDate: "2022-02-14",
        status: "Operational",
        operator: "ISRO",
        mission: "Earth imaging, disaster management",
        orbit: "Sun-synchronous",
        altitude: "536 km",
        inclination: "97.5°",
        experiments: [
            {
                name: "C-band SAR",
                description: "Synthetic Aperture Radar",
                status: "Active",
                discoveries: "Flood mapping, crop monitoring, soil moisture estimation",
                longDesc: "C-band SAR provides all-weather, day-night imaging capability. Used for agriculture monitoring, flood mapping, urban planning, and disaster management.",
                resources: [
                    "https://www.isro.gov.in/RISAT-1A.html"
                ]
            }
        ]
    },
    {
        id: 5,
        name: "INSAT-3DR",
        category: "solar",
        image: "../images/mission/INSAT-3DR.webp",
        description: "Advanced weather satellite with atmospheric sounder.",
        launchDate: "2016-09-08",
        status: "Operational",
        operator: "ISRO",
        mission: "Meteorology, climate monitoring",
        orbit: "Geostationary",
        altitude: "36,000 km",
        inclination: "0°",
        experiments: [
            {
                name: "Multispectral Imager",
                description: "Weather imaging in multiple bands",
                status: "Active",
                discoveries: "Cyclone tracking, cloud mapping, sea surface temperature",
                longDesc: "The imager captures images in visible, infrared, and water vapor channels for weather forecasting and disaster warning.",
                resources: [
                    "https://www.isro.gov.in/INSAT-3DR.html"
                ]
            },
            {
                name: "Atmospheric Sounder",
                description: "Temperature and humidity profiling",
                status: "Active",
                discoveries: "Atmospheric stability indices, vertical profiles",
                longDesc: "The sounder provides vertical profiles of temperature and humidity for numerical weather prediction models.",
                resources: [
                    "https://www.isro.gov.in/INSAT-3DR_Sounder.html"
                ]
            }
        ]
    },
    {
        id: 6,
        name: "Aditya-L1",
        category: "solar",
        image: "../images/mission/AIR.webp",
        description: "India's first solar observatory, placed at Lagrange point L1.",
        launchDate: "2023-09-02",
        status: "Operational",
        operator: "ISRO",
        mission: "Solar corona study",
        orbit: "Sun-Earth L1 halo",
        altitude: "1.5 million km",
        inclination: "N/A",
        experiments: [
            {
                name: "VELC (Visible Emission Line Coronagraph)",
                description: "Study of solar corona",
                status: "Active",
                discoveries: "Coronal mass ejections, solar wind acceleration",
                longDesc: "VELC is the primary payload that blocks direct sunlight to study the corona. It observes coronal heating, mass ejections, and solar wind origins.",
                resources: [
                    "https://www.isro.gov.in/Aditya-L1.html",
                    "https://www.isro.gov.in/Aditya-L1_Payloads.html"
                ]
            },
            {
                name: "SUIT (Solar Ultraviolet Imaging Telescope)",
                description: "UV imaging of solar photosphere and chromosphere",
                status: "Active",
                discoveries: "Solar UV irradiance variations",
                longDesc: "SUIT images the Sun in near-ultraviolet wavelengths to study the dynamic coupling of solar interior and atmosphere.",
                resources: [
                    "https://www.isro.gov.in/Aditya-L1_SUIT.html"
                ]
            }
        ]
    },
    {
        id: 7,
        name: "NISAR",
        category: "earth",
        image: "../images/mission/NISAR.jpeg",
        description: "NASA-ISRO Synthetic Aperture Radar – Earth observation satellite.",
        launchDate: "2024-01-01",
        status: "Operational",
        operator: "ISRO/NASA",
        mission: "Ecosystem monitoring, cryosphere",
        orbit: "Sun-synchronous",
        altitude: "747 km",
        inclination: "98.4°",
        experiments: [
            {
                name: "L-band SAR",
                description: "L-band synthetic aperture radar",
                status: "Active",
                discoveries: "Surface deformation, biomass estimation, ice sheet dynamics",
                longDesc: "L-band SAR penetrates vegetation and dry soil for monitoring land surface changes, earthquakes, volcanoes, and ice sheet motion.",
                resources: [
                    "https://nisar.jpl.nasa.gov/",
                    "https://www.isro.gov.in/NISAR.html"
                ]
            },
            {
                name: "S-band SAR",
                description: "S-band synthetic aperture radar",
                status: "Active",
                discoveries: "Agricultural monitoring, flood mapping",
                longDesc: "S-band SAR complements L-band for agricultural applications and rapid flood mapping.",
                resources: [
                    "https://nisar.jpl.nasa.gov/mission/instruments/"
                ]
            }
        ]
    }
];

// Mission Highlights Data
const missionsData = [
    {
        id: 1,
        name: "Chandrayaan-3",
        category: "Lunar Mission",
        image: "../images/mission/chanddrayan3.jpeg",
        description: "India's successful lunar lander mission – first to soft-land near Moon's south pole (August 23, 2023).",
        experiments: 6,
        keyDiscoveries: 12,
        publications: 45,
        resources: [
            "https://www.isro.gov.in/Chandrayaan3.html",
            "https://www.isro.gov.in/Chandrayaan3_Updates.html",
            "https://www.isro.gov.in/Chandrayaan3_Gallery.html"
        ]
    },
    {
        id: 2,
        name: "Mangalyaan (MOM)",
        category: "Mars Mission",
        image: "../images/mission/MOM2.jpeg",
        description: "India's first interplanetary mission, making ISRO the fourth agency to reach Mars orbit.",
        experiments: 5,
        keyDiscoveries: 25,
        publications: 150,
        resources: [
            "https://www.isro.gov.in/MOM.html",
            "https://www.isro.gov.in/MOM_Gallery.html"
        ]
    },
    {
        id: 3,
        name: "Aditya-L1",
        category: "Solar Mission",
        image: "../images/mission/AIR.webp",
        description: "India's first solar observatory studying the Sun's corona and solar wind.",
        experiments: 7,
        keyDiscoveries: 8,
        publications: 20,
        resources: [
            "https://www.isro.gov.in/Aditya-L1.html",
            "https://www.isro.gov.in/Aditya-L1_Payloads.html"
        ]
    }
];

// Science Discoveries Data
const scienceData = [
    {
        id: 1,
        title: "Lunar South Pole Landing",
        mission: "Chandrayaan-3",
        icon: "fa-moon",
        description: "First successful soft-landing near the lunar south pole, confirming presence of sulfur and other elements.",
        year: "2023",
        significance: "Historic",
        resources: [
            "https://www.isro.gov.in/Chandrayaan3_Results.html",
            "https://www.isro.gov.in/Chandrayaan3_Science.html"
        ]
    },
    {
        id: 2,
        title: "Martian Atmosphere Study",
        mission: "Mangalyaan",
        icon: "fa-mars",
        description: "Long-term monitoring of Martian atmosphere, dust storms, and surface features.",
        year: "2015-2022",
        significance: "High",
        resources: [
            "https://www.isro.gov.in/MOM_Science.html",
            "https://www.isro.gov.in/MOM_Publications.html"
        ]
    },
    {
        id: 3,
        title: "Solar Corona Heating",
        mission: "Aditya-L1",
        icon: "fa-sun",
        description: "First Indian observations of coronal mass ejections and solar wind acceleration mechanisms.",
        year: "2024",
        significance: "Breakthrough",
        resources: [
            "https://www.isro.gov.in/Aditya-L1_Results.html"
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
    if (dateString.includes("2024-01-01")) return "2024 (planned)";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function getCategoryText(category) {
    const categoryMap = {
        'earth': 'Earth Observation',
        'space': 'Space Science',
        'planetary': 'Planetary',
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
            <img src="${satellite.image}" alt="${satellite.name}">
            <div class="satellite-badge">${categoryText}</div>
        </div>
        <div class="satellite-content">
            <h3 class="satellite-name">${satellite.name}</h3>
            <span class="satellite-category">${categoryText}</span>
            <p class="satellite-description">${satellite.description}</p>
            <div class="satellite-meta">
                <div class="satellite-status">
                    <span class="status-dot ${statusClass}"></span>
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
            <img src="${satellite.image}" style="width:100%; border-radius:16px; max-height:300px; object-fit:cover;">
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
    } else {
        resourcesHTML = '<a href="https://www.isro.gov.in" target="_blank" class="resource-link">ISRO Official</a>';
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
                <a href="https://www.isro.gov.in" target="_blank" class="resource-link">
                    <i class="fas fa-globe"></i> ISRO Official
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
                <img src="${mission.image}" alt="${mission.name}">
                <div class="mission-badge">${mission.category}</div>
            </div>
            <div class="mission-content">
                <h3>${mission.name}</h3>
                <p>${mission.description}</p>
                <div class="mission-stats" style="display:flex; justify-content:space-around; margin:1rem 0;">
                    <span><i class="fas fa-flask"></i> ${mission.experiments}</span>
                    <span><i class="fas fa-star"></i> ${mission.keyDiscoveries}</span>
                    <span><i class="fas fa-file-alt"></i> ${mission.publications}</span>
                </div>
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
    
    const pointLight = new THREE.PointLight(0xffaa00, 0.5);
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
    
    // Add atmosphere glow
    const glowGeometry = new THREE.SphereGeometry(3.2, 64, 64);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x1e3a5f,
        transparent: true,
        opacity: 0.1,
        side: THREE.BackSide
    });
    const atmosphere = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(atmosphere);
    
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
        atmosphere.rotation.y += 0.0002;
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
    const ringColors = [0xfd7e2e, 0x1e3a5f, 0x128b4a];
    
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
    const satelliteColors = [0xfd7e2e, 0x1e3a5f, 0x128b4a, 0x4f9fd4];
    
    for (let i = 0; i < 20; i++) {
        const radius = 5 + Math.random() * 3;
        const speed = 0.001 + Math.random() * 0.002;
        const angle = Math.random() * Math.PI * 2;
        const inclination = (Math.random() - 0.5) * 0.5;
        
        // Create satellite group
        const satGroup = new THREE.Group();
        
        // Satellite body
        const bodyGeo = new THREE.BoxGeometry(0.15, 0.1, 0.1);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: satelliteColors[Math.floor(Math.random() * satelliteColors.length)],
            emissive: new THREE.Color(0x222222)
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
        
        // Antenna
        const antennaGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.15);
        const antennaMat = new THREE.MeshStandardMaterial({ color: 0xcccccc });
        const antenna = new THREE.Mesh(antennaGeo, antennaMat);
        antenna.position.y = 0.1;
        antenna.rotation.x = 0;
        satGroup.add(antenna);
        
        const sphereGeo = new THREE.SphereGeometry(0.04);
        const sphereMat = new THREE.MeshStandardMaterial({ color: 0xfd7e2e });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.y = 0.2;
        satGroup.add(sphere);
        
        // Position the satellite
        satGroup.position.x = Math.cos(angle) * radius;
        satGroup.position.z = Math.sin(angle) * radius;
        satGroup.position.y = Math.sin(angle * 2) * inclination * 2;
        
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
            // Random visibility based on type (for demo)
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
    // Tab buttons for satellite filtering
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
            alert('Demo video coming soon! Stay tuned for exciting ISRO mission animations.');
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
    
    // Initialize Three.js after a short delay
    setTimeout(() => {
        initThreeJS();
    }, 500);
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);