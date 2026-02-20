// 3D Visualization System
class ThreeDVisualization {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.models = [];
        this.currentModel = null;
        this.rotationSpeed = 0.5;
        this.autoRotate = true;
        
        this.init();
    }

    init() {
        this.createFloatingElements();
        this.initThreeJS();
        this.loadModelData();
        this.setupEventListeners();
        this.animate();
        
        // Hide loading overlay
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 2000);
    }

    createFloatingElements() {
        const container = document.getElementById('floating-elements');
        const elements = ['🛰️', '🚀', '🌍', '🛸', '⭐', '🔭'];
        
        elements.forEach((element, index) => {
            const el = document.createElement('div');
            el.className = 'floating-element';
            el.textContent = element;
            el.style.left = `${Math.random() * 100}%`;
            el.style.top = `${Math.random() * 100}%`;
            el.style.animationDelay = `${index * 2}s`;
            container.appendChild(el);
        });
    }

    initThreeJS() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0e17);

        // Create camera
        this.camera = new THREE.PerspectiveCamera(75, 
            window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 5;

        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(
            document.getElementById('threejs-container').offsetWidth,
            document.getElementById('threejs-container').offsetHeight
        );
        this.renderer.setPixelRatio(window.devicePixelRatio);
        document.getElementById('threejs-container').appendChild(this.renderer.domElement);

        // Add orbit controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;

        // Add lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        this.scene.add(directionalLight);

        // Add a simple grid helper
        const gridHelper = new THREE.GridHelper(10, 10, 0x444444, 0x222222);
        this.scene.add(gridHelper);

        // Add axes helper
        const axesHelper = new THREE.AxesHelper(5);
        this.scene.add(axesHelper);

        // Handle window resize
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }

    loadModelData() {
        // Mock model data - in real implementation, this would load actual 3D models
        this.models = [
            {
                id: 'hubble',
                name: 'Hubble Space Telescope',
                category: 'satellites',
                type: 'Space Observatory',
                launchDate: 'April 24, 1990',
                mass: '11,110 kg',
                dimensions: '13.2 m × 4.2 m',
                description: 'The Hubble Space Telescope is a space telescope that was launched into low Earth orbit in 1990 and remains in operation.',
                vertices: 12584,
                scale: '1:1'
            },
            {
                id: 'iss',
                name: 'International Space Station',
                category: 'stations',
                type: 'Space Station',
                launchDate: 'November 20, 1998',
                mass: '419,725 kg',
                dimensions: '109 m × 73 m',
                description: 'The International Space Station is a modular space station in low Earth orbit.',
                vertices: 85632,
                scale: '1:100'
            },
            {
                id: 'falcon-heavy',
                name: 'Falcon Heavy',
                category: 'spacecraft',
                type: 'Rocket',
                launchDate: 'February 6, 2018',
                mass: '1,420,788 kg',
                dimensions: '70 m × 12.2 m',
                description: 'Falcon Heavy is a partially reusable heavy-lift launch vehicle.',
                vertices: 23456,
                scale: '1:50'
            },
            {
                id: 'voyager',
                name: 'Voyager 1',
                category: 'spacecraft',
                type: 'Space Probe',
                launchDate: 'September 5, 1977',
                mass: '825.5 kg',
                dimensions: '1.8 m × 0.5 m',
                description: 'Voyager 1 is a space probe launched by NASA to study the outer Solar System.',
                vertices: 8923,
                scale: '1:1'
            },
            {
                id: 'james-webb',
                name: 'James Webb Telescope',
                category: 'satellites',
                type: 'Space Observatory',
                launchDate: 'December 25, 2021',
                mass: '6,161 kg',
                dimensions: '21.2 m × 14.2 m',
                description: 'The James Webb Space Telescope is the premier observatory of the next decade.',
                vertices: 18765,
                scale: '1:1'
            },
            {
                id: 'mars-rover',
                name: 'Perseverance Rover',
                category: 'spacecraft',
                type: 'Mars Rover',
                launchDate: 'July 30, 2020',
                mass: '1,025 kg',
                dimensions: '3 m × 2.7 m × 2.2 m',
                description: 'Perseverance is a car-sized Mars rover designed to explore the crater Jezero on Mars.',
                vertices: 15678,
                scale: '1:1'
            }
        ];

        this.populateModelList();
        this.populateGallery();
        this.loadDefaultModel();
    }

    populateModelList() {
        const modelList = document.getElementById('modelList');
        modelList.innerHTML = '';

        this.models.forEach(model => {
            const modelItem = document.createElement('div');
            modelItem.className = 'model-item';
            modelItem.innerHTML = `
                <span class="model-icon">🛰️</span>
                <span>${model.name}</span>
            `;
            modelItem.addEventListener('click', () => {
                this.loadModel(model.id);
            });
            modelList.appendChild(modelItem);
        });
    }

    populateGallery() {
        const gallery = document.getElementById('modelGallery');
        gallery.innerHTML = '';

        this.models.forEach(model => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <div class="gallery-image">
                    <i class="fas fa-satellite"></i>
                </div>
                <div class="gallery-content">
                    <h4>${model.name}</h4>
                    <p>${model.description.substring(0, 100)}...</p>
                </div>
            `;
            galleryItem.addEventListener('click', () => {
                this.loadModel(model.id);
                // Scroll to viewer section
                document.querySelector('.viewer-section').scrollIntoView({ behavior: 'smooth' });
            });
            gallery.appendChild(galleryItem);
        });
    }

    loadDefaultModel() {
        this.loadModel('hubble');
    }

    loadModel(modelId) {
        const model = this.models.find(m => m.id === modelId);
        if (!model) return;

        // Clear previous model
        if (this.currentModel) {
            this.scene.remove(this.currentModel);
        }

        // Create a simple geometric representation
        // In real implementation, this would load actual 3D models
        const geometry = new THREE.BoxGeometry(2, 1, 1);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x00f3ff,
            shininess: 100
        });
        
        this.currentModel = new THREE.Mesh(geometry, material);
        this.scene.add(this.currentModel);

        // Update UI
        document.getElementById('currentModel').textContent = model.name;
        this.updateModelInfo(model);
        document.getElementById('vertexCount').textContent = model.vertices.toLocaleString();
        document.getElementById('modelScale').textContent = model.scale;

        // Update active states
        document.querySelectorAll('.model-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.model-item').forEach(item => {
            if (item.textContent.includes(model.name)) {
                item.classList.add('active');
            }
        });
    }

    updateModelInfo(model) {
        const modelInfo = document.getElementById('modelInfo');
        modelInfo.innerHTML = `
            <div class="info-item">
                <span class="label">Name:</span>
                <span class="value">${model.name}</span>
            </div>
            <div class="info-item">
                <span class="label">Type:</span>
                <span class="value">${model.type}</span>
            </div>
            <div class="info-item">
                <span class="label">Launch Date:</span>
                <span class="value">${model.launchDate}</span>
            </div>
            <div class="info-item">
                <span class="label">Mass:</span>
                <span class="value">${model.mass}</span>
            </div>
            <div class="info-item">
                <span class="label">Dimensions:</span>
                <span class="value">${model.dimensions}</span>
            </div>
        `;
    }

    onWindowResize() {
        const container = document.getElementById('threejs-container');
        this.camera.aspect = container.offsetWidth / container.offsetHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(container.offsetWidth, container.offsetHeight);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        if (this.autoRotate && this.currentModel) {
            this.currentModel.rotation.y += this.rotationSpeed * 0.01;
        }

        this.controls.update();
        this.renderer.render(this.scene, this.camera);

        // Update FPS counter
        this.updateFPSCounter();
    }

    updateFPSCounter() {
        // Simple FPS counter (in real implementation, use proper FPS measurement)
        const fpsCounter = document.getElementById('fpsCounter');
        fpsCounter.textContent = '60';
    }

    setupEventListeners() {
        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.filterModelsByCategory(category);
                
                // Update active state
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Control sliders
        document.getElementById('rotationSpeed').addEventListener('input', (e) => {
            this.rotationSpeed = parseInt(e.target.value);
        });

        document.getElementById('zoomLevel').addEventListener('input', (e) => {
            const zoom = parseInt(e.target.value) / 50;
            this.camera.zoom = zoom;
            this.camera.updateProjectionMatrix();
        });

        document.getElementById('lightIntensity').addEventListener('input', (e) => {
            const intensity = parseInt(e.target.value) / 100;
            this.scene.children.forEach(child => {
                if (child.isLight) {
                    child.intensity = intensity;
                }
            });
        });

        // Display options
        document.getElementById('autoRotate').addEventListener('change', (e) => {
            this.autoRotate = e.target.checked;
        });

        document.getElementById('showGrid').addEventListener('change', (e) => {
            this.scene.children.forEach(child => {
                if (child.isGridHelper) {
                    child.visible = e.target.checked;
                }
            });
        });

        // Camera views
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.setCameraView(view);
                
                // Update active state
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Canvas controls
        document.getElementById('screenshot').addEventListener('click', () => {
            this.takeScreenshot();
        });

        document.getElementById('fullscreen').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        document.getElementById('resetView').addEventListener('click', () => {
            this.resetCamera();
        });

        // Interactive features
        document.getElementById('explodeView').addEventListener('click', () => {
            this.toggleExplodeView();
        });

        document.getElementById('showWireframe').addEventListener('click', () => {
            this.toggleWireframe();
        });

        // Export options
        document.getElementById('exportImage').addEventListener('click', () => {
            this.exportImage();
        });

        document.getElementById('exportModel').addEventListener('click', () => {
            this.exportModel();
        });

        document.getElementById('shareModel').addEventListener('click', () => {
            this.shareModel();
        });
    }

    filterModelsByCategory(category) {
        const modelList = document.getElementById('modelList');
        modelList.innerHTML = '';

        const filteredModels = this.models.filter(model => model.category === category);
        
        filteredModels.forEach(model => {
            const modelItem = document.createElement('div');
            modelItem.className = 'model-item';
            modelItem.innerHTML = `
                <span class="model-icon">🛰️</span>
                <span>${model.name}</span>
            `;
            modelItem.addEventListener('click', () => {
                this.loadModel(model.id);
            });
            modelList.appendChild(modelItem);
        });
    }

    setCameraView(view) {
        switch(view) {
            case 'front':
                this.camera.position.set(0, 0, 5);
                this.camera.lookAt(0, 0, 0);
                break;
            case 'top':
                this.camera.position.set(0, 5, 0);
                this.camera.lookAt(0, 0, 0);
                break;
            case 'side':
                this.camera.position.set(5, 0, 0);
                this.camera.lookAt(0, 0, 0);
                break;
            case 'free':
                this.camera.position.set(3, 3, 3);
                this.camera.lookAt(0, 0, 0);
                break;
        }
        this.controls.update();
    }

    resetCamera() {
        this.camera.position.set(3, 3, 3);
        this.camera.lookAt(0, 0, 0);
        this.controls.reset();
    }

    takeScreenshot() {
        this.renderer.render(this.scene, this.camera);
        const dataURL = this.renderer.domElement.toDataURL('image/png');
        
        const link = document.createElement('a');
        link.download = 'solarshpere-3d-screenshot.png';
        link.href = dataURL;
        link.click();
        
        this.showNotification('Screenshot saved successfully!', 'success');
    }

    toggleFullscreen() {
        const container = document.getElementById('threejs-container');
        
        if (!document.fullscreenElement) {
            container.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    toggleExplodeView() {
        // Simple explode view effect
        if (this.currentModel) {
            const exploded = this.currentModel.userData.exploded || false;
            
            if (!exploded) {
                // Create exploded view
                this.currentModel.position.y = 1;
                this.currentModel.scale.set(1.2, 1.2, 1.2);
                this.currentModel.userData.exploded = true;
            } else {
                // Reset to normal
                this.currentModel.position.y = 0;
                this.currentModel.scale.set(1, 1, 1);
                this.currentModel.userData.exploded = false;
            }
        }
    }

    toggleWireframe() {
        if (this.currentModel) {
            this.currentModel.material.wireframe = !this.currentModel.material.wireframe;
        }
    }

    exportImage() {
        this.takeScreenshot();
    }

    exportModel() {
        this.showNotification('3D model export feature coming soon!', 'info');
    }

    shareModel() {
        const currentModel = document.getElementById('currentModel').textContent;
        const shareText = `Check out this 3D model of ${currentModel} on SolarSphere!`;
        
        if (navigator.share) {
            navigator.share({
                title: 'SolarSphere 3D Model',
                text: shareText,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(shareText + ' ' + window.location.href);
            this.showNotification('Share link copied to clipboard!', 'success');
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification';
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
}

// Initialize the 3D visualization when the page loads
let visualization;
document.addEventListener('DOMContentLoaded', () => {
    visualization = new ThreeDVisualization();
});