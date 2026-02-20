// ===== esa.js - Complete JavaScript for EuroSphere ESA Explorer =====

// Three.js variables
let scene, camera, renderer, earth, controls;
let satellites = [];

// ESA Satellites Data with Detailed Experiment Information
const satellitesData = [
    {
        id: 1,
        name: "Rosetta",
        category: "planetary",
        image: "../images/mission/AIR.webp",
        description: "First mission to orbit and land on a comet – 67P/Churyumov–Gerasimenko.",
        launchDate: "2004-03-02",
        status: "Mission ended",
        operator: "ESA",
        mission: "Comet science",
        orbit: "Heliocentric",
        altitude: "N/A",
        inclination: "N/A",
        experiments: [
            {
                name: "Philae Lander",
                description: "First soft landing on a comet nucleus",
                status: "Completed",
                discoveries: "Organic compounds on comet surface, comet composition",
                longDesc: "Philae was the first lander to touch down on a comet. It analyzed the composition of comet 67P, discovering organic molecules and providing insights into the early solar system.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Rosetta",
                    "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Philae",
                    "https://www.cosmos.esa.int/web/rosetta"
                ]
            },
            {
                name: "OSIRIS Camera System",
                description: "High-resolution imaging of comet nucleus",
                status: "Completed",
                discoveries: "Comet surface features, jets, morphology",
                longDesc: "OSIRIS (Optical, Spectroscopic and Infrared Remote Imaging System) captured stunning images of comet 67P, revealing its duck-like shape, surface features, and active jets.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/OSIRIS",
                    "https://www.mps.mpg.de/solar-system-school/rosetta-osiris"
                ]
            }
        ]
    },
    {
        id: 2,
        name: "Gaia",
        category: "space",
        image: "../images/mission/Gaia.jpeg",
        description: "Mapping a billion stars to create the most precise 3D catalog of the Milky Way.",
        launchDate: "2013-12-19",
        status: "Operational",
        operator: "ESA",
        mission: "Astrometry",
        orbit: "Sun-Earth L2",
        altitude: "1.5 million km",
        inclination: "N/A",
        experiments: [
            {
                name: "Astrometric Instrument",
                description: "Precise star position measurements",
                status: "Active",
                discoveries: "Milky Way structure, stellar motions, exoplanet detection",
                longDesc: "Gaia measures positions, distances, and motions of nearly 2 billion stars with unprecedented accuracy. It's creating a detailed 3D map of our galaxy.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Gaia",
                    "https://www.cosmos.esa.int/web/gaia",
                    "https://sci.esa.int/web/gaia"
                ]
            },
            {
                name: "Photometric Instrument",
                description: "Star brightness and color measurements",
                status: "Active",
                discoveries: "Stellar classification, variable stars, stellar evolution",
                longDesc: "The photometric instrument measures star colors and brightness variations, helping classify stars and study their properties.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_instruments"
                ]
            }
        ]
    },
    {
        id: 3,
        name: "Sentinel-1A",
        category: "earth",
        image: "../images/mission/Sentinel-1A.jpeg",
        description: "Radar imaging satellite for Copernicus – all-weather, day/night Earth observation.",
        launchDate: "2014-04-03",
        status: "Operational",
        operator: "ESA / European Commission",
        mission: "Land and sea monitoring",
        orbit: "Sun-synchronous",
        altitude: "693 km",
        inclination: "98.2°",
        experiments: [
            {
                name: "C-band SAR",
                description: "Synthetic Aperture Radar",
                status: "Active",
                discoveries: "Sea ice monitoring, oil spill detection, land deformation",
                longDesc: "Sentinel-1's C-band SAR provides all-weather, day-night imagery for sea ice monitoring, oil spill detection, forest mapping, and disaster management.",
                resources: [
                    "https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-1",
                    "https://sentinels.copernicus.eu/web/sentinel/missions/sentinel-1"
                ]
            }
        ]
    },
    {
        id: 4,
        name: "XMM-Newton",
        category: "space",
        image: "../images/mission/XMM-Newton.jpeg",
        description: "ESA's X-ray observatory studying cosmic sources.",
        launchDate: "1999-12-10",
        status: "Operational",
        operator: "ESA",
        mission: "X-ray astronomy",
        orbit: "Highly elliptical",
        altitude: "7,000–114,000 km",
        inclination: "40°",
        experiments: [
            {
                name: "EPIC (European Photon Imaging Camera)",
                description: "X-ray imaging and spectroscopy",
                status: "Active",
                discoveries: "Black holes, neutron stars, galaxy clusters",
                longDesc: "EPIC provides high-sensitivity X-ray imaging and spectroscopy, studying black holes, neutron stars, supernova remnants, and galaxy clusters.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/XMM-Newton",
                    "https://www.cosmos.esa.int/web/xmm-newton"
                ]
            },
            {
                name: "RGS (Reflection Grating Spectrometer)",
                description: "High-resolution X-ray spectroscopy",
                status: "Active",
                discoveries: "Warm-hot intergalactic medium, chemical composition",
                longDesc: "RGS provides high-resolution X-ray spectra, revealing the composition, temperature, and motion of hot gas in cosmic sources.",
                resources: [
                    "https://www.cosmos.esa.int/web/xmm-newton/technical-details"
                ]
            }
        ]
    },
    {
        id: 5,
        name: "Mars Express",
        category: "planetary",
        image: "../images/mission/Mars Express.jpg",
        description: "ESA's first mission to Mars – orbiter and Beagle2 lander.",
        launchDate: "2003-06-02",
        status: "Operational",
        operator: "ESA",
        mission: "Mars science",
        orbit: "Martian polar",
        altitude: "300–10,000 km",
        inclination: "86°",
        experiments: [
            {
                name: "HRSC (High Resolution Stereo Camera)",
                description: "High-resolution 3D imaging of Mars",
                status: "Active",
                discoveries: "Ancient river valleys, volcanic features, polar caps",
                longDesc: "HRSC has provided stunning 3D images of Mars, revealing ancient river valleys, volcanic structures, polar ice caps, and potential landing sites.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express",
                    "https://www.cosmos.esa.int/web/mars-express"
                ]
            },
            {
                name: "MARSIS (Mars Advanced Radar for Subsurface and Ionosphere Sounding)",
                description: "Subsurface radar sounding",
                status: "Active",
                discoveries: "Subsurface water ice, liquid water detection",
                longDesc: "MARSIS has detected subsurface water ice and, in 2018, discovered evidence of a liquid water lake beneath the Martian south pole.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/MARSIS"
                ]
            }
        ]
    },
    {
        id: 6,
        name: "Euclid",
        category: "space",
        image: "../images/mission/Euclid.jpeg",
        description: "Mission to explore the dark universe – dark matter and dark energy.",
        launchDate: "2023-07-01",
        status: "Operational",
        operator: "ESA",
        mission: "Cosmology",
        orbit: "Sun-Earth L2",
        altitude: "1.5 million km",
        inclination: "N/A",
        experiments: [
            {
                name: "VIS (Visible Instrument)",
                description: "High-precision visible imaging",
                status: "Active",
                discoveries: "Galaxy shapes, weak gravitational lensing",
                longDesc: "VIS measures the shapes of billions of galaxies to study the distribution of dark matter through weak gravitational lensing.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
                    "https://sci.esa.int/web/euclid"
                ]
            }, 
            {
                name: "NISP (Near-Infrared Spectrometer and Photometer)",
                description: "Near-infrared imaging and spectroscopy",
                status: "Active",
                discoveries: "Galaxy redshifts, dark energy measurements",
                longDesc: "NISP measures galaxy redshifts and spectra to study the expansion history of the universe and properties of dark energy.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_instruments"
                ]
            }
        ]
    },
    {
        id: 7,
        name: "Solar Orbiter",
        category: "solar",
        image: "../images/mission/Solar Orbiter.jpg",
        description: "Sun-observing mission with closest ever images of our star.",
        launchDate: "2020-02-10",
        status: "Operational",
        operator: "ESA/NASA",
        mission: "Heliophysics",
        orbit: "Elliptical heliocentric",
        altitude: "0.28–1.2 AU",
        inclination: "24°",
        experiments: [
            {
                name: "PHI (Polarimetric and Helioseismic Imager)",
                description: "Solar magnetic field and surface measurements",
                status: "Active",
                discoveries: "Solar magnetic field structure, sunspot dynamics",
                longDesc: "PHI measures solar magnetic fields and surface flows, helping understand sunspot formation and solar activity cycles.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter",
                    "https://sci.esa.int/web/solar-orbiter"
                ]
            },
            {
                name: "EUI (Extreme Ultraviolet Imager)",
                description: "High-resolution imaging of solar corona",
                status: "Active",
                discoveries: "Campfires – small-scale solar flares",
                longDesc: "EUI has discovered 'campfires' – miniature solar flares that may help explain why the Sun's corona is millions of degrees hotter than its surface.",
                resources: [
                    "https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter/Solar_Orbiter_s_first_images_reveal_campfires_on_the_Sun"
                ]
            }
        ]
    },
    {
        id: 8,
        name: "Galileo (satellite)",
        category: "earth",
        image: "../images/mission/Galileo (satellite).jpg",
        description: "Europe's global navigation satellite system.",
        launchDate: "2011-10-21",
        status: "Operational",
        operator: "ESA / GSA",
        mission: "Navigation, positioning",
        orbit: "MEO",
        altitude: "23,222 km",
        inclination: "56°",
        experiments: [
            {
                name: "Precision Timing System",
                description: "Atomic clocks for precise positioning",
                status: "Active",
                discoveries: "Sub-meter positioning accuracy",
                longDesc: "Galileo's atomic clocks provide unprecedented timing accuracy, enabling positioning services with meter-level precision.",
                resources: [
                    "https://www.esa.int/Applications/Navigation/Galileo",
                    "https://www.gsc-europa.eu/"
                ]
            }
        ]
    }
];

// Mission Highlights Data
const missionsData = [
    {
        id: 1,
        name: "Rosetta",
        category: "Comet Mission",
        image: "../images/mission/Resurs_P.jpg",
        description: "First mission to orbit and land on a comet – revolutionizing our understanding of comets.",
        experiments: 11,
        keyDiscoveries: 25,
        publications: 1500,
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Rosetta",
            "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Philae",
            "https://www.cosmos.esa.int/web/rosetta"
        ]
    },
    {
        id: 2,
        name: "Gaia",
        category: "Astrometry Mission",
        image: "../images/mission/Gaia.jpeg",
        description: "Mapping a billion stars to create the most precise 3D catalog of our Milky Way.",
        experiments: 3,
        keyDiscoveries: 200,
        publications: 2500,
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Gaia",
            "https://www.cosmos.esa.int/web/gaia"
        ]
    },
    {
        id: 3,
        name: "Copernicus",
        category: "Earth Observation",
        image: "../images/mission/Euclid.jpeg",
        description: "Europe's Earth observation programme – Sentinel satellites monitoring our planet.",
        experiments: 15,
        keyDiscoveries: 500,
        publications: 5000,
        resources: [
            "https://www.esa.int/Applications/Observing_the_Earth/Copernicus",
            "https://sentinels.copernicus.eu/"
        ]
    }
];

// Science Discoveries Data
const scienceData = [
    {
        id: 1,
        title: "Comet Composition Analysis",
        mission: "Rosetta",
        icon: "fa-comet",
        description: "Discovery of organic molecules on comet 67P, providing clues about the origins of life on Earth.",
        year: "2014",
        significance: "Historic",
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_s_comet_contains_ingredients_for_life",
            "https://www.nature.com/articles/nature15706"
        ]
    },
    {
        id: 2,
        title: "Milky Way 3D Map",
        mission: "Gaia",
        icon: "fa-galaxy",
        description: "Most detailed 3D map of our galaxy ever created, revealing its structure and evolution.",
        year: "2022",
        significance: "Revolutionary",
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_creates_richest_star_map_of_our_Galaxy_and_beyond",
            "https://www.cosmos.esa.int/web/gaia/data-release-3"
        ]
    },
    {
        id: 3,
        title: "Solar Campfires",
        mission: "Solar Orbiter",
        icon: "fa-sun",
        description: "Discovery of miniature solar flares that may explain coronal heating mystery.",
        year: "2020",
        significance: "Breakthrough",
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter/Solar_Orbiter_s_first_images_reveal_campfires_on_the_Sun",
            "https://www.nature.com/articles/s41550-021-01384-8"
        ]
    },
    {
        id: 4,
        title: "Subsurface Water on Mars",
        mission: "Mars Express",
        icon: "fa-water",
        description: "Detection of liquid water lake beneath Martian south pole.",
        year: "2018",
        significance: "Major",
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Liquid_water_spied_beneath_the_surface_of_Mars",
            "https://science.sciencemag.org/content/361/6401/490"
        ]
    },
    {
        id: 5,
        title: "Dark Universe Mapping",
        mission: "Euclid",
        icon: "fa-circle-nodes",
        description: "First high-precision maps of dark matter distribution in the universe.",
        year: "2024",
        significance: "Groundbreaking",
        resources: [
            "https://www.esa.int/Science_Exploration/Space_Science/Euclid",
            "https://sci.esa.int/web/euclid"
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
const satellites3dContainer = document.getElementById('satellites3d');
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

// ===== Helper Functions =====
function formatDate(dateString) {
    if (dateString.includes("2023-07-01")) return "2023 (operational)";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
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
            <img src="${satellite.image}" alt="${satellite.name}" onerror="this.src='https://via.placeholder.com/400x200?text=ESA+Satellite'">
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
            <img src="${satellite.image}" style="width:100%; border-radius:16px; max-height:300px; object-fit:cover;" onerror="this.src='https://via.placeholder.com/800x300?text=ESA+Satellite'">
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
        resourcesHTML = '<a href="https://www.esa.int" target="_blank" class="resource-link">ESA Official</a>';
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
                <a href="https://www.esa.int" target="_blank" class="resource-link">
                    <i class="fas fa-globe"></i> ESA Official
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
                <img src="${mission.image}" alt="${mission.name}" onerror="this.src='https://via.placeholder.com/400x200?text=ESA+Mission'">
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

// ===== Create 3D Satellites =====
function create3dSatellites() {
    if (!satellites3dContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const satellite = document.createElement('div');
        satellite.classList.add('viz-satellite');
        
        const types = ['earth', 'space', 'planetary', 'solar'];
        const type = types[Math.floor(Math.random() * types.length)];
        satellite.setAttribute('data-type', type);
        
        const orbitSpeed = Math.random() * 30 + 20;
        satellite.style.animation = `orbitRotate ${orbitSpeed}s linear infinite`;
        
        satellites3dContainer.appendChild(satellite);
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

// ===== Weather Widget Update =====
function updateWeather() {
    const weatherIcon = document.querySelector('.weather-icon i');
    const weatherTemp = document.querySelector('.weather-temp');
    const weatherDesc = document.querySelector('.weather-desc');
    const weatherLocation = document.querySelector('.weather-location');
    
    // European cities weather data
    const weatherData = [
        { temp: 15, desc: "Partly cloudy", icon: "fa-cloud-sun", location: "ESA HQ, Paris" },
        { temp: 12, desc: "Light rain", icon: "fa-cloud-rain", location: "ESOC, Darmstadt" },
        { temp: 18, desc: "Clear sky", icon: "fa-sun", location: "ESTEC, Netherlands" },
        { temp: 8, desc: "Foggy", icon: "fa-smog", location: "ESRIN, Italy" },
        { temp: 10, desc: "Cloudy", icon: "fa-cloud", location: "Kourou, French Guiana" }
    ];
    
    // Update weather every 30 seconds
    setInterval(() => {
        const newWeather = weatherData[Math.floor(Math.random() * weatherData.length)];
        weatherTemp.textContent = newWeather.temp + '°C';
        weatherDesc.textContent = newWeather.desc;
        weatherIcon.className = `fas ${newWeather.icon}`;
        weatherLocation.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${newWeather.location}`;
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
    
    const pointLight = new THREE.PointLight(0x003399, 0.5);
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
    const ringColors = [0x003399, 0x4d88ff, 0xc0c0c0];
    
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
    const satelliteColors = [0x003399, 0x4d88ff, 0xc0c0c0, 0xffffff];
    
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
            alert('Demo video coming soon!');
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
    create3dSatellites();
    displaySatellites('all');
    displayMissions();
    displayScience();
    setupEventListeners();
    updateWeather();
    
    // Initialize Three.js after a short delay
    setTimeout(() => {
        initThreeJS();
    }, 500);
}

document.addEventListener('DOMContentLoaded', initializeApp);