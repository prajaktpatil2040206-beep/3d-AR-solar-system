// Real-time Satellite Tracking System
class SatelliteTracker {
    constructor() {
        this.map = null;
        this.satellites = [];
        this.markers = [];
        this.orbitLayers = [];
        this.selectedSatellite = null;
        this.isSimulationRunning = false;
        this.simulationSpeed = 50;
        this.categories = {
            communication: true,
            navigation: true,
            weather: true,
            science: true,
            military: true
        };
        this.orbitTypes = {
            leo: true,
            meo: false,
            geo: false,
            heo: false
        };
        
        this.init();
    }

    init() {
        this.createStars();
        this.createSatelliteTrails();
        this.initMap();
        this.loadSatelliteData();
        this.setupEventListeners();
        this.startSimulation();
        this.updateUTCTime();
        this.initCharts();
        
        // Hide loading overlay after initialization
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 2000);
    }

    createStars() {
        const starsContainer = document.getElementById('stars');
        const starsCount = 200;
        
        for (let i = 0; i < starsCount; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 3;
            const opacity = Math.random() * 0.8 + 0.2;
            
            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.opacity = opacity;
            
            const duration = Math.random() * 5 + 3;
            star.style.animation = `twinkle ${duration}s infinite alternate`;
            
            starsContainer.appendChild(star);
        }
    }

    createSatelliteTrails() {
        const trailsContainer = document.getElementById('satellite-trails');
        
        function createTrail() {
            const trail = document.createElement('div');
            trail.classList.add('satellite-trail');
            
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            const width = Math.random() * 100 + 50;
            
            trail.style.left = `${startX}%`;
            trail.style.top = `${startY}%`;
            trail.style.width = `${width}px`;
            
            const duration = Math.random() * 8 + 6;
            trail.style.animationDuration = `${duration}s`;
            
            trailsContainer.appendChild(trail);
            
            setTimeout(() => {
                if (trail.parentNode === trailsContainer) {
                    trailsContainer.removeChild(trail);
                }
            }, duration * 1000);
        }
        
        setInterval(createTrail, 1000);
        
        for (let i = 0; i < 5; i++) {
            setTimeout(createTrail, i * 500);
        }
    }

    initMap() {
        // Initialize Leaflet map
        this.map = L.map('satelliteMap', {
            zoomControl: false,
            attributionControl: false
        }).setView([20, 0], 2);

        // Add dark theme tile layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '©OpenStreetMap, ©CartoDB',
            subdomains: 'abcd',
            maxZoom: 18
        }).addTo(this.map);

        // Add zoom control
        L.control.zoom({
            position: 'topright'
        }).addTo(this.map);

        // Add scale control
        L.control.scale({
            imperial: false,
            position: 'bottomleft'
        }).addTo(this.map);

        // Custom satellite icon
        this.satelliteIcon = L.divIcon({
            className: 'satellite-marker',
            html: '<div style="width: 8px; height: 8px; background: #00f3ff; border: 2px solid white; border-radius: 50%;"></div>',
            iconSize: [12, 12],
            iconAnchor: [6, 6]
        });
    }

    loadSatelliteData() {
        // Mock satellite data
        this.satellites = [
            {
                id: 'iss',
                name: 'International Space Station',
                category: 'science',
                orbit: 'leo',
                latitude: 28.5,
                longitude: -80.6,
                altitude: 408,
                velocity: 7.66,
                inclination: 51.64,
                period: 92.9,
                description: 'The International Space Station is a modular space station in low Earth orbit.',
                country: 'International',
                launchDate: '1998-11-20',
                status: 'active'
            },
            {
                id: 'hubble',
                name: 'Hubble Space Telescope',
                category: 'science',
                orbit: 'leo',
                latitude: 34.2,
                longitude: -118.3,
                altitude: 547,
                velocity: 7.5,
                inclination: 28.5,
                period: 95.4,
                description: 'The Hubble Space Telescope is a space telescope that was launched into low Earth orbit in 1990.',
                country: 'USA',
                launchDate: '1990-04-24',
                status: 'active'
            },
            {
                id: 'gps-iif',
                name: 'GPS IIF-12',
                category: 'navigation',
                orbit: 'meo',
                latitude: 35.1,
                longitude: -75.2,
                altitude: 20200,
                velocity: 3.87,
                inclination: 55.0,
                period: 718.0,
                description: 'GPS satellite for global navigation and positioning.',
                country: 'USA',
                launchDate: '2015-02-15',
                status: 'active'
            },
            {
                id: 'goes-16',
                name: 'GOES-16',
                category: 'weather',
                orbit: 'geo',
                latitude: 0.0,
                longitude: -75.2,
                altitude: 35786,
                velocity: 3.07,
                inclination: 0.1,
                period: 1436.1,
                description: 'Geostationary weather satellite monitoring North and South America.',
                country: 'USA',
                launchDate: '2016-11-19',
                status: 'active'
            },
            {
                id: 'landsat-8',
                name: 'Landsat 8',
                category: 'science',
                orbit: 'leo',
                latitude: -15.3,
                longitude: 45.8,
                altitude: 705,
                velocity: 7.5,
                inclination: 98.2,
                period: 99.0,
                description: 'Earth observation satellite for land imaging.',
                country: 'USA',
                launchDate: '2013-02-11',
                status: 'active'
            },
            {
                id: 'sentinel-6',
                name: 'Sentinel-6 Michael Freilich',
                category: 'science',
                orbit: 'leo',
                latitude: 52.5,
                longitude: 13.4,
                altitude: 1336,
                velocity: 7.2,
                inclination: 66.0,
                period: 112.0,
                description: 'Ocean monitoring satellite for sea level measurement.',
                country: 'ESA',
                launchDate: '2020-11-21',
                status: 'active'
            }
        ];

        this.updateSatelliteDisplay();
        this.populateSatelliteList();
    }

    updateSatelliteDisplay() {
        // Clear existing markers and orbits
        this.markers.forEach(marker => this.map.removeLayer(marker));
        this.orbitLayers.forEach(layer => this.map.removeLayer(layer));
        this.markers = [];
        this.orbitLayers = [];

        // Add filtered satellites
        this.satellites.forEach(satellite => {
            if (this.categories[satellite.category] && this.orbitTypes[satellite.orbit]) {
                this.addSatelliteToMap(satellite);
            }
        });
    }

    addSatelliteToMap(satellite) {
        // Create marker
        const marker = L.marker([satellite.latitude, satellite.longitude], {
            icon: this.satelliteIcon
        }).addTo(this.map);

        // Add popup
        marker.bindPopup(`
            <div class="satellite-popup">
                <h4>${satellite.name}</h4>
                <p><strong>Category:</strong> ${satellite.category}</p>
                <p><strong>Altitude:</strong> ${satellite.altitude} km</p>
                <p><strong>Velocity:</strong> ${satellite.velocity} km/s</p>
                <button onclick="tracker.selectSatellite('${satellite.id}')" class="track-btn">Track</button>
            </div>
        `);

        // Store reference
        marker.satelliteId = satellite.id;
        this.markers.push(marker);

        // Add click event
        marker.on('click', () => {
            this.selectSatellite(satellite.id);
        });

        // Add orbit path if enabled
        if (document.getElementById('showOrbits').checked) {
            this.addOrbitPath(satellite);
        }
    }

    addOrbitPath(satellite) {
        // Create a simple circular orbit path
        const orbitPoints = [];
        const steps = 36;
        const radius = 0.5; // degrees for visualization

        for (let i = 0; i <= steps; i++) {
            const angle = (i / steps) * 2 * Math.PI;
            const lat = satellite.latitude + radius * Math.cos(angle);
            const lng = satellite.longitude + radius * Math.sin(angle);
            orbitPoints.push([lat, lng]);
        }

        const orbitPath = L.polyline(orbitPoints, {
            color: '#00ff88',
            weight: 1,
            opacity: 0.6,
            dashArray: '5, 5'
        }).addTo(this.map);

        this.orbitLayers.push(orbitPath);
    }

    selectSatellite(satelliteId) {
        this.selectedSatellite = this.satellites.find(s => s.id === satelliteId);
        this.updateSatelliteInfo();
        
        // Center map on selected satellite
        const satellite = this.selectedSatellite;
        this.map.setView([satellite.latitude, satellite.longitude], 4);
        
        // Highlight the selected satellite
        this.markers.forEach(marker => {
            if (marker.satelliteId === satelliteId) {
                marker.getElement().style.background = '#ff2a6d';
                marker.getElement().style.transform = 'scale(1.5)';
            } else {
                marker.getElement().style.background = '#00f3ff';
                marker.getElement().style.transform = 'scale(1)';
            }
        });
    }

    updateSatelliteInfo() {
        const satellite = this.selectedSatellite;
        const infoPanel = document.getElementById('selectedSatellite');
        const telemetryPanel = document.getElementById('telemetryData');

        if (!satellite) {
            infoPanel.innerHTML = `
                <div class="no-selection">
                    <i class="fas fa-satellite"></i>
                    <p>Click on a satellite to view details</p>
                </div>
            `;
            return;
        }

        infoPanel.innerHTML = `
            <div class="satellite-details">
                <h4>${satellite.name}</h4>
                <div class="detail-item">
                    <span class="label">Category:</span>
                    <span class="value">${satellite.category}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Country:</span>
                    <span class="value">${satellite.country}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Launch Date:</span>
                    <span class="value">${satellite.launchDate}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Status:</span>
                    <span class="value status-${satellite.status}">${satellite.status}</span>
                </div>
                <p class="description">${satellite.description}</p>
            </div>
        `;

        telemetryPanel.innerHTML = `
            <div class="telemetry-item">
                <span class="label">Altitude:</span>
                <span class="value">${satellite.altitude} km</span>
            </div>
            <div class="telemetry-item">
                <span class="label">Velocity:</span>
                <span class="value">${satellite.velocity} km/s</span>
            </div>
            <div class="telemetry-item">
                <span class="label">Inclination:</span>
                <span class="value">${satellite.inclination}°</span>
            </div>
            <div class="telemetry-item">
                <span class="label">Period:</span>
                <span class="value">${satellite.period} min</span>
            </div>
        `;
    }

    populateSatelliteList() {
        const listContainer = document.getElementById('satelliteList');
        
        this.satellites.forEach(satellite => {
            const card = document.createElement('div');
            card.className = 'satellite-card';
            card.innerHTML = `
                <div class="satellite-card-header">
                    <div class="satellite-name">${satellite.name}</div>
                    <div class="satellite-category">${satellite.category}</div>
                </div>
                <div class="satellite-card-body">
                    <p class="satellite-description">${satellite.description}</p>
                    <div class="satellite-stats">
                        <div class="satellite-stat">
                            <div class="stat-value">${satellite.altitude} km</div>
                            <div class="stat-label">Altitude</div>
                        </div>
                        <div class="satellite-stat">
                            <div class="stat-value">${satellite.velocity} km/s</div>
                            <div class="stat-label">Velocity</div>
                        </div>
                    </div>
                </div>
                <div class="satellite-card-footer">
                    <button class="track-btn" onclick="tracker.selectSatellite('${satellite.id}')">
                        <i class="fas fa-crosshairs"></i> Track
                    </button>
                    <div class="status-indicator">
                        <div class="status-dot status-${satellite.status}"></div>
                        <span>${satellite.status}</span>
                    </div>
                </div>
            `;
            
            listContainer.appendChild(card);
        });
    }

    startSimulation() {
        this.isSimulationRunning = true;
        this.simulationInterval = setInterval(() => {
            this.updateSatellitePositions();
        }, 5000 / this.simulationSpeed);
    }

    updateSatellitePositions() {
        // Simulate satellite movement
        this.satellites.forEach(satellite => {
            // Simple orbital motion simulation
            satellite.longitude += (Math.random() - 0.5) * 10;
            satellite.latitude += (Math.random() - 0.5) * 5;
            
            // Keep within bounds
            if (satellite.longitude > 180) satellite.longitude = -180;
            if (satellite.longitude < -180) satellite.longitude = 180;
            if (satellite.latitude > 85) satellite.latitude = 85;
            if (satellite.latitude < -85) satellite.latitude = -85;
        });

        this.updateSatelliteDisplay();
        
        // Update selected satellite info if any
        if (this.selectedSatellite) {
            this.selectedSatellite = this.satellites.find(s => s.id === this.selectedSatellite.id);
            this.updateSatelliteInfo();
        }
    }

    updateUTCTime() {
        const updateTime = () => {
            const now = new Date();
            const utcTime = now.toUTCString().split(' ')[4];
            document.getElementById('utcTime').textContent = `UTC: ${utcTime}`;
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    initCharts() {
        // Initialize orbit distribution chart
        const ctx = document.getElementById('orbitDistributionChart').getContext('2d');
        this.orbitChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['LEO', 'MEO', 'GEO', 'HEO'],
                datasets: [{
                    data: [1842, 134, 562, 56],
                    backgroundColor: [
                        '#00f3ff',
                        '#b967ff',
                        '#00ff88',
                        '#ffd166'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                cutout: '70%'
            }
        });
    }

    setupEventListeners() {
        // Category filters
        document.querySelectorAll('.category-checkbox input').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const category = e.target.dataset.category;
                this.categories[category] = e.target.checked;
                this.updateSatelliteDisplay();
            });
        });

        // Orbit type filters
        document.querySelectorAll('.orbit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orbit = e.target.dataset.orbit;
                
                // Toggle active state
                document.querySelectorAll('.orbit-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                // Update orbit types
                Object.keys(this.orbitTypes).forEach(key => {
                    this.orbitTypes[key] = false;
                });
                this.orbitTypes[orbit] = true;
                
                this.updateSatelliteDisplay();
            });
        });

        // Search functionality
        document.getElementById('satelliteSearch').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Tracking options
        document.getElementById('showOrbits').addEventListener('change', () => {
            this.updateSatelliteDisplay();
        });

        // Simulation speed
        document.getElementById('timeSpeed').addEventListener('input', (e) => {
            this.simulationSpeed = parseInt(e.target.value);
            this.restartSimulation();
        });

        // Map controls
        document.getElementById('zoomIn').addEventListener('click', () => {
            this.map.zoomIn();
        });

        document.getElementById('zoomOut').addEventListener('click', () => {
            this.map.zoomOut();
        });

        document.getElementById('resetView').addEventListener('click', () => {
            this.map.setView([20, 0], 2);
        });

        // Action buttons
        document.getElementById('predictOrbit').addEventListener('click', () => {
            this.showOrbitPrediction();
        });

        document.getElementById('shareTracking').addEventListener('click', () => {
            this.shareTracking();
        });

        document.getElementById('exportData').addEventListener('click', () => {
            this.exportData();
        });
    }

    handleSearch(query) {
        const resultsContainer = document.getElementById('searchResults');
        
        if (query.length < 2) {
            resultsContainer.innerHTML = '';
            return;
        }

        const results = this.satellites.filter(satellite =>
            satellite.name.toLowerCase().includes(query.toLowerCase())
        );

        resultsContainer.innerHTML = '';
        results.forEach(satellite => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.textContent = satellite.name;
            resultItem.addEventListener('click', () => {
                this.selectSatellite(satellite.id);
                resultsContainer.innerHTML = '';
                document.getElementById('satelliteSearch').value = '';
            });
            resultsContainer.appendChild(resultItem);
        });
    }

    showOrbitPrediction() {
        if (!this.selectedSatellite) {
            alert('Please select a satellite first.');
            return;
        }

        // Simulate orbit prediction
        const prediction = {
            nextPass: new Date(Date.now() + 90 * 60 * 1000).toUTCString(),
            duration: '6 minutes',
            maxElevation: '65°',
            visibility: 'Good'
        };

        alert(`Orbit Prediction for ${this.selectedSatellite.name}:
Next Pass: ${prediction.nextPass}
Duration: ${prediction.duration}
Max Elevation: ${prediction.maxElevation}
Visibility: ${prediction.visibility}`);
    }

    shareTracking() {
        if (!this.selectedSatellite) {
            alert('Please select a satellite first.');
            return;
        }

        const url = `${window.location.origin}${window.location.pathname}?track=${this.selectedSatellite.id}`;
        
        // Copy to clipboard
        navigator.clipboard.writeText(url).then(() => {
            alert(`Tracking link for ${this.selectedSatellite.name} copied to clipboard!`);
        });
    }

    exportData() {
        const data = this.selectedSatellite || this.satellites;
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.selectedSatellite ? `${this.selectedSatellite.name}.json` : 'satellites.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    restartSimulation() {
        clearInterval(this.simulationInterval);
        this.startSimulation();
    }
}

// Initialize the tracker when the page loads
let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new SatelliteTracker();
});

// Utility function for showing notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff2a6d' : type === 'success' ? '#00ff88' : '#00f3ff'};
        color: #0a0e17;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        transform: translateX(150%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}