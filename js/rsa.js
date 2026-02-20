// ===== rsa.js - Complete JavaScript for RusSphere Roscosmos Explorer =====

// Roscosmos Satellites Data
const satellitesData = [
    {
        id: 1,
        name: "GLONASS-K",
        category: "earth",
        image: "../images/mission/GLONASS-K.jpg",
        description: "Russia's global navigation satellite system – third generation.",
        launchDate: "2011-02-26",
        status: "Operational",
        operator: "Roscosmos",
        mission: "Navigation, timing",
        orbit: "MEO",
        altitude: "19,140 km",
        inclination: "64.8°",
        details: "GLONASS-K is the latest generation of Russia's GNSS. It features longer lifetime, improved accuracy, and international compatibility. Together with GLONASS-M, it forms a 24-satellite constellation providing global coverage.",
        experiments: [
            {
                name: "Navigation Signal Generator",
                description: "Generates precise timing signals for positioning",
                status: "Active",
                discoveries: "Improved positioning accuracy to 2.5 meters",
                longDesc: "The navigation system uses advanced atomic clocks and signal processing to provide precise positioning data across Russia and globally. The system supports civilian and military applications.",
                resources: ["https://www.roscosmos.ru/", "https://www.glonass-iac.ru/"]
            }
        ]
    },
    {
        id: 2,
        name: "Resurs-P",
        category: "earth",
        image: "../images/mission/Resurs_P.jpg",
        description: "High-resolution Earth observation satellite for civilian applications.",
        launchDate: "2013-06-25",
        status: "Operational",
        operator: "Roscosmos",
        mission: "Remote sensing, cartography",
        orbit: "Sun-synchronous",
        altitude: "475 km",
        inclination: "97.3°",
        details: "Resurs-P carries the Geoton-1 camera with 0.7m panchromatic resolution. It provides imagery for land management, emergency monitoring, and natural resource mapping.",
        experiments: [
            {
                name: "Geoton-1 Camera",
                description: "High-resolution optical imaging system",
                status: "Active",
                discoveries: "Detailed mapping of Russian territory",
                longDesc: "The Geoton-1 camera captures panchromatic and multispectral imagery for agricultural monitoring, urban planning, and disaster response.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    },
    {
        id: 3,
        name: "Spektr-R",
        category: "space",
        image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        description: "Radio astronomy satellite – part of RadioAstron program.",
        launchDate: "2011-07-18",
        status: "Mission ended",
        operator: "Roscosmos / Astro Space Center",
        mission: "VLBI astronomy",
        orbit: "Elliptical",
        altitude: "10,000–390,000 km",
        inclination: "51.3°",
        details: "Spektr-R conducted VLBI observations with ground radio telescopes, achieving the highest angular resolution in astronomy history. It studied supermassive black holes, neutron stars, and cosmic jets.",
        experiments: [
            {
                name: "Radio Telescope",
                description: "10-meter radio telescope for VLBI observations",
                status: "Completed",
                discoveries: "Highest resolution images of black holes",
                longDesc: "The 10-meter radio telescope worked with ground-based observatories to create a virtual telescope the size of Earth, revealing details of distant quasars and black holes.",
                resources: ["http://www.asc.rssi.ru/radioastron/"]
            }
        ]
    },
    {
        id: 4,
        name: "Luna-25",
        category: "planetary",
        image: "../images/mission/Luna-25.jpeg",
        description: "First Russian lunar lander – restart of lunar exploration program.",
        launchDate: "2023-08-11",
        status: "Mission ended",
        operator: "Roscosmos",
        mission: "Lunar south pole science",
        orbit: "Lunar polar",
        altitude: "N/A",
        inclination: "N/A",
        details: "Luna-25 was intended to study the lunar south pole's regolith and exosphere. Despite orbital insertion issues, it paved the way for Luna-26 and Luna-27.",
        experiments: [
            {
                name: "Lunar Soil Analyzer",
                description: "Study of lunar regolith composition",
                status: "Not completed",
                discoveries: "Technical data for future missions",
                longDesc: "The lander carried instruments to analyze soil samples and study the lunar exosphere, providing valuable engineering data for future Russian lunar missions.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    },
    {
        id: 5,
        name: "Electro-L",
        category: "solar",
        image: "../images/mission/Electro-L.jpeg",
        description: "Geostationary meteorological satellite.",
        launchDate: "2011-01-20",
        status: "Operational",
        operator: "Roscosmos / Roshydromet",
        mission: "Weather forecasting, climate monitoring",
        orbit: "Geostationary",
        altitude: "36,000 km",
        inclination: "0°",
        details: "Electro-L No.2 provides multispectral imagery of Earth's full disk. It monitors cloud cover, sea surface temperature, and solar activity.",
        experiments: [
            {
                name: "Multispectral Scanner",
                description: "Earth imaging in multiple spectral bands",
                status: "Active",
                discoveries: "Real-time weather monitoring over Russia",
                longDesc: "The scanner captures images in visible and infrared bands every 30 minutes, providing crucial data for weather forecasting and climate studies.",
                resources: ["https://www.electro.ntsomz.ru/"]
            }
        ]
    },
    {
        id: 6,
        name: "Bion-M",
        category: "space",
        image: "../images/mission/Bion-M.jpeg",
        description: "Biological research satellite.",
        launchDate: "2013-04-19",
        status: "Mission ended",
        operator: "Roscosmos",
        mission: "Space biology",
        orbit: "LEO",
        altitude: "575 km",
        inclination: "64.9°",
        details: "Bion-M No.1 carried mice, gerbils, geckos, fish, and microorganisms to study effects of microgravity. It operated for 30 days before reentry.",
        experiments: [
            {
                name: "Biological Research Module",
                description: "Study of microgravity effects on living organisms",
                status: "Completed",
                discoveries: "Effects of 30-day spaceflight on mammals",
                longDesc: "The mission provided crucial data on how extended spaceflight affects bone density, muscle mass, and organ function in mammals.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    },
    {
        id: 7,
        name: "Progress MS",
        category: "earth",
        image: "../images/mission/Progress MS.jpeg",
        description: "Uncrewed cargo spacecraft for ISS resupply.",
        launchDate: "2015-12-21",
        status: "Operational",
        operator: "Roscosmos",
        mission: "ISS logistics",
        orbit: "LEO",
        altitude: "400 km",
        inclination: "51.6°",
        details: "Progress MS is the latest version of the Progress spacecraft, delivering fuel, water, food, and scientific equipment. It can also boost ISS orbit and conduct experiments after undocking.",
        experiments: [
            {
                name: "Cargo Delivery System",
                description: "Automated cargo delivery to ISS",
                status: "Active",
                discoveries: "Rapid 3-orbit rendezvous capability",
                longDesc: "The spacecraft demonstrates automated docking capabilities and has delivered over 100 tons of cargo to the ISS since its introduction.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    },
    {
        id: 8,
        name: "Arktika-M",
        category: "earth",
        image: "../images/mission/Arktika-M.jpeg",
        description: "High-elliptical hydrometeorological satellite for Arctic monitoring.",
        launchDate: "2021-02-28",
        status: "Operational",
        operator: "Roscosmos",
        mission: "Arctic weather and environment",
        orbit: "Molniya (HEO)",
        altitude: "1,000–39,000 km",
        inclination: "63°",
        details: "Arktika-M No.1 provides continuous monitoring of the Arctic region from a highly elliptical orbit. It captures imagery and performs heliogeophysical measurements.",
        experiments: [
            {
                name: "Arctic Monitoring System",
                description: "Continuous observation of polar regions",
                status: "Active",
                discoveries: "Real-time ice coverage monitoring",
                longDesc: "The satellite provides crucial data for navigation in the Northern Sea Route and monitoring of climate change effects in the Arctic.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    },
    {
        id: 9,
        name: "Soyuz MS",
        category: "space",
        image: "../images/mission/Soyuz MS.webp",
        description: "Crewed spacecraft – primary transport to ISS.",
        launchDate: "2016-07-07",
        status: "Operational",
        operator: "Roscosmos",
        mission: "Human spaceflight",
        orbit: "LEO",
        altitude: "400 km",
        inclination: "51.6°",
        details: "Soyuz MS is the final upgrade of the legendary Soyuz. It features modernized avionics, improved solar panels, and a digital docking system. Over 150 Soyuz missions have flown since 1967.",
        experiments: [
            {
                name: "Life Support System",
                description: "Advanced environmental control for crew",
                status: "Active",
                discoveries: "Extended mission duration capabilities",
                longDesc: "The upgraded life support system allows for longer autonomous missions and improved crew comfort during spaceflight.",
                resources: ["https://www.roscosmos.ru/"]
            }
        ]
    }
];

// Mission Highlights Data
const missionsData = [
    {
        id: 1,
        name: "Soyuz",
        category: "Human Spaceflight",
        image: "../images/mission/Soyuz MS.webp",
        description: "World's longest-running and most reliable crewed spacecraft – over 140 missions.",
        experiments: 20,
        keyDiscoveries: 500,
        publications: 2000,
        resources: [
            "https://www.roscosmos.ru/",
            "https://www.energia.ru/"
        ]
    },
    {
        id: 2,
        name: "GLONASS",
        category: "Navigation",
        image:"../images/mission/GLONASS-K.jpg",
        description: "Russia's global navigation satellite system – 24 satellites providing positioning worldwide.",
        experiments: 8,
        keyDiscoveries: 100,
        publications: 500,
        resources: [
            "https://www.glonass-iac.ru/",
            "https://www.roscosmos.ru/"
        ]
    },
    {
        id: 3,
        name: "Mir Space Station",
        category: "Space Station",
        image: "../images/mission/Electro-L.jpeg",
        description: "First modular space station – continuously inhabited for 10 years (1989–1999).",
        experiments: 50,
        keyDiscoveries: 300,
        publications: 1500,
        resources: [
            "https://www.roscosmos.ru/",
            "https://www.energia.ru/"
        ]
    }
];

// Science Discoveries Data
const scienceData = [
    {
        id: 1,
        title: "First Human in Space",
        mission: "Vostok 1",
        icon: "fa-user-astronaut",
        description: "Yuri Gagarin became the first human to journey into outer space on April 12, 1961, completing one orbit of Earth.",
        year: "1961",
        significance: "Historic",
        resources: [
            "https://www.roscosmos.ru/",
            "https://www.gctc.ru/"
        ]
    },
    {
        id: 2,
        title: "Long-Duration Spaceflight",
        mission: "Mir Space Station",
        icon: "fa-clock",
        description: "Mir hosted the longest continuous human presence in space, with cosmonaut Valeri Polyakov spending 437 days in orbit.",
        year: "1995",
        significance: "Breakthrough",
        resources: [
            "https://www.roscosmos.ru/"
        ]
    },
    {
        id: 3,
        title: "High-Resolution Radio Astronomy",
        mission: "Spektr-R",
        icon: "fa-radio",
        description: "The RadioAstron project achieved the highest angular resolution in astronomy history, studying black holes and neutron stars.",
        year: "2011-2019",
        significance: "Breakthrough",
        resources: [
            "http://www.asc.rssi.ru/radioastron/"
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
    if (dateString === "2030" || dateString.includes("planned")) return "2030 (planned)";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
}

function getCategoryText(category) {
    const categoryMap = {
        'earth': 'Earth Observation',
        'space': 'Space Science',
        'planetary': 'Planetary',
        'solar': 'Solar Physics'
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
            <img src="${satellite.image}" alt="${satellite.name}" onerror="this.src='https://via.placeholder.com/400x200?text=Roscosmos+Satellite'">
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
    if (satellite.experiments && satellite.experiments.length) {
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
    }
    
    modalBody.innerHTML = `
        <div style="margin-bottom:2rem;">
            <img src="${satellite.image}" style="width:100%; border-radius:16px; max-height:300px; object-fit:cover;" onerror="this.src='https://via.placeholder.com/800x300?text=Roscosmos+Satellite'">
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1.5rem;">
            <div><strong>Operator:</strong> ${satellite.operator}</div>
            <div><strong>Mission:</strong> ${satellite.mission}</div>
            <div><strong>Orbit:</strong> ${satellite.orbit}</div>
            <div><strong>Altitude:</strong> ${satellite.altitude}</div>
            <div><strong>Inclination:</strong> ${satellite.inclination}</div>
            <div><strong>Launch:</strong> ${formatDate(satellite.launchDate)}</div>
        </div>
        <p style="color:var(--text-gray); margin-bottom:2rem;">${satellite.details}</p>
        
        ${satellite.experiments && satellite.experiments.length ? `
            <h3 style="color:var(--rsa-red); margin:2rem 0 1rem;">
                <i class="fas fa-flask"></i> Experiments & Payloads (Click for details)
            </h3>
            <div class="experiment-grid" id="expGrid-${satellite.id}">
                ${experimentsHTML}
            </div>
        ` : ''}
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
                <a href="https://www.roscosmos.ru/" target="_blank" class="resource-link">
                    <i class="fas fa-globe"></i> Roscosmos Official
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
                <img src="${mission.image}" alt="${mission.name}" onerror="this.src='https://via.placeholder.com/400x200?text=Roscosmos+Mission'">
                <div class="mission-badge">${mission.category}</div>
            </div>
            <div class="mission-content">
                <h3>${mission.name}</h3>
                <p>${mission.description}</p>
                <div class="mission-stats">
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
                <span style="color:var(--rsa-red);">${science.year}</span>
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

// ===== Weather Widget Update =====
function updateWeather() {
    const weatherIcon = document.querySelector('.weather-icon i');
    const weatherTemp = document.querySelector('.weather-temp');
    const weatherDesc = document.querySelector('.weather-desc');
    const weatherLocation = document.querySelector('.weather-location');
    
    // Russian launch sites weather data
    const weatherData = [
        { temp: 26, desc: "Mostly clear", icon: "fa-sun", location: "Baikonur" },
        { temp: 18, desc: "Partly cloudy", icon: "fa-cloud-sun", location: "Plesetsk" },
        { temp: -5, desc: "Light snow", icon: "fa-snowflake", location: "Vostochny" },
        { temp: 22, desc: "Clear sky", icon: "fa-sun", location: "Moscow" },
        { temp: 12, desc: "Cloudy", icon: "fa-cloud", location: "Kapustin Yar" }
    ];
    
    // Update weather every 30 seconds
    setInterval(() => {
        const newWeather = weatherData[Math.floor(Math.random() * weatherData.length)];
        weatherTemp.textContent = newWeather.temp + '°C';
        weatherDesc.textContent = newWeather.desc;
        weatherIcon.className = `fas ${newWeather.icon}`;
        weatherLocation.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${newWeather.location} Cosmodrome`;
    }, 30000);
}

// ===== Three.js 3D Earth Setup =====
function initThreeJS() {
    const container = document.getElementById('earth-container');
    if (!container) return;
    
    // Scene setup
    scene = new THREE.Scene();
    scene.background = null;
    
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
    
    const pointLight = new THREE.PointLight(0xcc0000, 0.5);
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
        
        satellites.forEach(sat => {
            sat.rotation.y += sat.speed;
        });
        
        controls.update();
        renderer.render(scene, camera);
    }
    
    animate();
}

function createOrbitRings() {
    const ringColors = [0xcc0000, 0x4169e1, 0xffffff];
    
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
    const satelliteColors = [0xcc0000, 0x4169e1, 0xffffff, 0xffaa00];
    
    for (let i = 0; i < 20; i++) {
        const radius = 5 + Math.random() * 3;
        const speed = 0.001 + Math.random() * 0.002;
        const angle = Math.random() * Math.PI * 2;
        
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
        
        // Position
        satGroup.position.x = Math.cos(angle) * radius;
        satGroup.position.z = Math.sin(angle) * radius;
        satGroup.position.y = Math.sin(angle * 3) * 0.5;
        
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
        
        if (sat.experiments) {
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
        }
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
                if (satellite && satellite.experiments) {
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
            alert('Demo video coming soon! Stay tuned for exciting Roscosmos mission animations.');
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
    
    // Window resize handler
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
    updateWeather();
    
    setTimeout(() => {
        initThreeJS();
    }, 500);
}

document.addEventListener('DOMContentLoaded', initializeApp);