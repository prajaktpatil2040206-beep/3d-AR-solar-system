// Live Data Visualization System
class LiveDataSystem {
    constructor() {
        this.charts = {};
        this.dataStreams = {};
        this.currentSatellite = 'hubble';
        this.updateInterval = null;
        this.isStreaming = false;
        
        this.init();
    }

    init() {
        this.createDataParticles();
        this.initCharts();
        this.startDataStream();
        this.setupEventListeners();
        this.updateLiveStats();
        
        // Hide loading overlay
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 2000);
    }

    createDataParticles() {
        const container = document.getElementById('data-streams');
        
        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'data-particle';
            
            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const delay = Math.random() * 4;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.animationDelay = `${delay}s`;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode === container) {
                    container.removeChild(particle);
                }
            }, 4000);
        }
        
        // Create initial particles
        for (let i = 0; i < 20; i++) {
            setTimeout(createParticle, i * 200);
        }
        
        // Continue creating particles
        setInterval(createParticle, 200);
    }

    initCharts() {
        this.initOrbitalChart();
        this.initPowerChart();
        this.initPerformanceChart();
        this.initVolumeChart();
    }

    initOrbitalChart() {
        const ctx = document.getElementById('orbitalChart').getContext('2d');
        
        this.charts.orbital = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.generateTimeLabels(12),
                datasets: [
                    {
                        label: 'Altitude (km)',
                        data: this.generateRandomData(12, 540, 560, 2),
                        borderColor: '#00f3ff',
                        backgroundColor: 'rgba(0, 243, 255, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Velocity (km/s)',
                        data: this.generateRandomData(12, 7.5, 7.7, 0.1),
                        borderColor: '#00ff88',
                        backgroundColor: 'rgba(0, 255, 136, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#a0c5ff'
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    }
                }
            }
        });
    }

    initPowerChart() {
        const ctx = document.getElementById('powerChart').getContext('2d');
        
        this.charts.power = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Solar', 'Battery', 'Systems', 'Payload', 'Comm'],
                datasets: [{
                    label: 'Power (kW)',
                    data: [2.1, 1.2, 0.8, 1.5, 0.6],
                    backgroundColor: [
                        '#00f3ff',
                        '#00ff88',
                        '#b967ff',
                        '#ffd166',
                        '#ff8c42'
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
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    }
                }
            }
        });
    }

    initPerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        this.charts.performance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.generateDayLabels(30),
                datasets: [
                    {
                        label: 'Uptime (%)',
                        data: this.generateRandomData(30, 98, 100, 0.5),
                        borderColor: '#00ff88',
                        backgroundColor: 'rgba(0, 255, 136, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Data Quality',
                        data: this.generateRandomData(30, 95, 99, 1),
                        borderColor: '#00f3ff',
                        backgroundColor: 'rgba(0, 243, 255, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#a0c5ff'
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#a0c5ff'
                        }
                    }
                }
            }
        });
    }

    initVolumeChart() {
        const ctx = document.getElementById('volumeChart').getContext('2d');
        
        this.charts.volume = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Science', 'Imagery', 'Telemetry', 'Navigation'],
                datasets: [{
                    data: [45, 30, 15, 10],
                    backgroundColor: [
                        '#00f3ff',
                        '#00ff88',
                        '#b967ff',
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
                        position: 'bottom',
                        labels: {
                            color: '#a0c5ff',
                            padding: 15
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    generateTimeLabels(count) {
        const now = new Date();
        return Array.from({ length: count }, (_, i) => {
            const time = new Date(now.getTime() - (count - i - 1) * 5 * 60 * 1000);
            return time.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false 
            });
        });
    }

    generateDayLabels(count) {
        const now = new Date();
        return Array.from({ length: count }, (_, i) => {
            const date = new Date(now.getTime() - (count - i - 1) * 24 * 60 * 60 * 1000);
            return date.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
            });
        });
    }

    generateRandomData(count, min, max, precision = 1) {
        return Array.from({ length: count }, () => {
            const value = Math.random() * (max - min) + min;
            return Math.round(value * (10 ** precision)) / (10 ** precision);
        });
    }

    startDataStream() {
        this.isStreaming = true;
        
        this.updateInterval = setInterval(() => {
            this.updateLiveData();
            this.updateCharts();
            this.updateLiveStats();
        }, 2000); // Update every 2 seconds
    }

    updateLiveData() {
        // Update telemetry values with realistic fluctuations
        this.updateTelemetryValues();
        
        // Randomly trigger anomalies
        if (Math.random() < 0.1) { // 10% chance every update
            this.triggerRandomAnomaly();
        }
    }

    updateTelemetryValues() {
        const telemetryItems = document.querySelectorAll('.telemetry-item');
        
        telemetryItems.forEach(item => {
            const valueElement = item.querySelector('.data-value');
            const trendElement = item.querySelector('.data-trend');
            const currentValue = parseFloat(valueElement.textContent);
            
            if (!isNaN(currentValue)) {
                // Generate small random change
                const change = (Math.random() - 0.5) * 2;
                const newValue = Math.max(0, currentValue + change);
                
                // Update value with appropriate formatting
                if (valueElement.textContent.includes('°C')) {
                    valueElement.textContent = `${newValue.toFixed(1)}°C`;
                } else if (valueElement.textContent.includes('%')) {
                    valueElement.textContent = `${Math.round(newValue)}%`;
                } else if (valueElement.textContent.includes('km/s')) {
                    valueElement.textContent = `${newValue.toFixed(1)} km/s`;
                } else if (valueElement.textContent.includes('km')) {
                    valueElement.textContent = `${Math.round(newValue)} km`;
                } else if (valueElement.textContent.includes('kW')) {
                    valueElement.textContent = `${newValue.toFixed(1)} kW`;
                }
                
                // Update trend indicator
                if (trendElement) {
                    const absChange = Math.abs(change);
                    if (absChange < 0.1) {
                        trendElement.textContent = '±0.0';
                        trendElement.className = 'data-trend stable';
                    } else if (change > 0) {
                        trendElement.textContent = `+${change.toFixed(1)}`;
                        trendElement.className = 'data-trend up';
                    } else {
                        trendElement.textContent = `${change.toFixed(1)}`;
                        trendElement.className = 'data-trend down';
                    }
                }
            }
        });
    }

    triggerRandomAnomaly() {
        const anomalies = [
            {
                title: 'Temperature Spike',
                description: 'Module temperature exceeding safe limits',
                severity: 'high'
            },
            {
                title: 'Memory Usage',
                description: 'System memory usage above 90%',
                severity: 'medium'
            },
            {
                title: 'Signal Strength',
                description: 'Communication signal degradation detected',
                severity: 'medium'
            },
            {
                title: 'Power Fluctuation',
                description: 'Unusual power consumption pattern',
                severity: 'low'
            }
        ];
        
        const randomAnomaly = anomalies[Math.floor(Math.random() * anomalies.length)];
        this.addAnomaly(randomAnomaly);
    }

    addAnomaly(anomaly) {
        const anomalyList = document.querySelector('.anomaly-list');
        const anomalyItem = document.createElement('div');
        anomalyItem.className = 'anomaly-item';
        
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
        
        anomalyItem.innerHTML = `
            <div class="anomaly-icon">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <div class="anomaly-details">
                <div class="anomaly-title">${anomaly.title}</div>
                <div class="anomaly-description">${anomaly.description}</div>
                <div class="anomaly-time">${timeString}</div>
            </div>
            <div class="anomaly-severity ${anomaly.severity}">${anomaly.severity.toUpperCase()}</div>
        `;
        
        // Add to top of list
        anomalyList.insertBefore(anomalyItem, anomalyList.firstChild);
        
        // Remove oldest anomaly if more than 5
        if (anomalyList.children.length > 5) {
            anomalyList.removeChild(anomalyList.lastChild);
        }
        
        // Show notification
        this.showNotification(`New anomaly detected: ${anomaly.title}`, 'warning');
    }

    updateCharts() {
        if (this.charts.orbital) {
            // Add new data point and remove oldest
            this.charts.orbital.data.labels.push(this.getCurrentTime());
            this.charts.orbital.data.labels.shift();
            
            this.charts.orbital.data.datasets.forEach(dataset => {
                const lastValue = dataset.data[dataset.data.length - 1];
                const change = (Math.random() - 0.5) * 2;
                dataset.data.push(Math.max(0, lastValue + change));
                dataset.data.shift();
            });
            
            this.charts.orbital.update('none');
        }
    }

    updateLiveStats() {
        // Update data rate with realistic fluctuations
        const dataRateElement = document.getElementById('dataRate');
        const currentRate = parseFloat(dataRateElement.textContent);
        const newRate = Math.max(1, currentRate + (Math.random() - 0.5) * 0.2);
        dataRateElement.textContent = `${newRate.toFixed(1)} GB/s`;
        
        // Update active feeds (small random changes)
        const activeFeedsElement = document.getElementById('activeFeeds');
        const currentFeeds = parseInt(activeFeedsElement.textContent);
        const change = Math.random() < 0.1 ? (Math.random() < 0.5 ? 1 : -1) : 0;
        const newFeeds = Math.max(40, Math.min(50, currentFeeds + change));
        activeFeedsElement.textContent = newFeeds.toString();
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
    }

    setupEventListeners() {
        // Refresh button
        document.getElementById('refreshData').addEventListener('click', () => {
            this.refreshData();
        });

        // Satellite tabs
        document.querySelectorAll('.satellite-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const satellite = e.currentTarget.dataset.satellite;
                this.switchSatellite(satellite);
                
                // Update active state
                document.querySelectorAll('.satellite-tab').forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Time range selector
        document.getElementById('timeRangeSelect').addEventListener('change', (e) => {
            this.changeTimeRange(e.target.value);
        });

        // Export buttons
        document.querySelectorAll('.export-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleExport(e.target.closest('.export-card'));
            });
        });

        // Action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.handleAction(action);
            });
        });

        // Trend time range
        document.getElementById('trendTimeRange').addEventListener('change', (e) => {
            this.updateTrendChart(e.target.value);
        });
    }

    refreshData() {
        this.showNotification('Refreshing live data...', 'info');
        
        // Simulate data refresh
        setTimeout(() => {
            this.updateLiveData();
            this.showNotification('Data refreshed successfully!', 'success');
        }, 1000);
    }

    switchSatellite(satellite) {
        this.currentSatellite = satellite;
        this.showNotification(`Switched to ${satellite.toUpperCase()} data stream`, 'info');
        
        // Update dashboard title and data
        this.updateSatelliteData(satellite);
    }

    updateSatelliteData(satellite) {
        // In a real implementation, this would fetch data for the selected satellite
        const satelliteData = {
            hubble: {
                name: 'Hubble Space Telescope',
                altitude: '547 km',
                velocity: '7.6 km/s'
            },
            iss: {
                name: 'International Space Station',
                altitude: '408 km',
                velocity: '7.66 km/s'
            },
            'james-webb': {
                name: 'James Webb Telescope',
                altitude: '1.5M km',
                velocity: '0.03 km/s'
            },
            gps: {
                name: 'GPS Satellite',
                altitude: '20,200 km',
                velocity: '3.87 km/s'
            },
            landsat: {
                name: 'Landsat 8',
                altitude: '705 km',
                velocity: '7.5 km/s'
            }
        };
        
        const data = satelliteData[satellite];
        if (data) {
            // Update relevant UI elements
            document.querySelectorAll('.data-value').forEach(element => {
                if (element.textContent.includes('km') && !element.textContent.includes('km/s')) {
                    element.textContent = data.altitude;
                } else if (element.textContent.includes('km/s')) {
                    element.textContent = data.velocity;
                }
            });
        }
    }

    changeTimeRange(range) {
        this.showNotification(`Time range updated to ${range}`, 'info');
        // In real implementation, this would update the data source
    }

    handleExport(exportCard) {
        const exportType = exportCard.querySelector('h3').textContent;
        
        switch(exportType) {
            case 'CSV Export':
                this.exportCSV();
                break;
            case 'API Access':
                this.showAPIDocs();
                break;
            case 'Live Feed':
                this.subscribeToFeed();
                break;
        }
    }

    exportCSV() {
        // Simulate CSV export
        this.showNotification('Preparing CSV download...', 'info');
        
        setTimeout(() => {
            const csvContent = "data:text/csv;charset=utf-8," +
                "Timestamp,Altitude,Velocity,Temperature,Battery\n" +
                "2024-01-01 12:00,547,7.6,42.7,78\n" +
                "2024-01-01 12:01,547,7.6,42.8,77\n" +
                "2024-01-01 12:02,548,7.6,42.6,77";
            
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", "satellite_data.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.showNotification('CSV file downloaded successfully!', 'success');
        }, 1500);
    }

    showAPIDocs() {
        this.showNotification('Opening API documentation...', 'info');
        // In real implementation, this would open API docs
    }

    subscribeToFeed() {
        this.showNotification('Subscribing to live data feed...', 'info');
        // In real implementation, this would handle subscription
    }

    handleAction(action) {
        switch(action) {
            case 'export':
                this.exportCurrentView();
                break;
            case 'fullscreen':
                this.toggleFullscreen();
                break;
        }
    }

    exportCurrentView() {
        this.showNotification('Exporting current view...', 'info');
        // In real implementation, this would export the current data view
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    updateTrendChart(range) {
        this.showNotification(`Updating trend data for ${range}`, 'info');
        // In real implementation, this would update the trend chart data
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff2a6d' : type === 'success' ? '#00ff88' : type === 'warning' ? '#ffd166' : '#00f3ff'};
            color: ${type === 'error' ? 'white' : '#0a0e17'};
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
}

// Initialize the live data system when the page loads
let liveDataSystem;
document.addEventListener('DOMContentLoaded', () => {
    liveDataSystem = new LiveDataSystem();
});