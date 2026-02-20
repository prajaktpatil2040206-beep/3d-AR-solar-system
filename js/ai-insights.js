// AI Insights System
class AIInsightsSystem {
    constructor() {
        this.charts = {};
        this.currentModel = 'predictive';
        this.chatHistory = [];
        this.isGenerating = false;
        
        this.init();
    }

    init() {
        this.createNeuralNetwork();
        this.initCharts();
        this.setupEventListeners();
        this.startRealTimeUpdates();
        
        // Hide loading overlay
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 2000);
    }

    createNeuralNetwork() {
        const container = document.getElementById('neural-network');
        const nodeCount = 50;
        const connectionCount = 100;
        
        // Create nodes
        for (let i = 0; i < nodeCount; i++) {
            const node = document.createElement('div');
            node.className = 'neural-node';
            
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 3;
            
            node.style.left = `${left}%`;
            node.style.top = `${top}%`;
            node.style.animationDelay = `${delay}s`;
            
            container.appendChild(node);
        }
        
        // Create connections
        for (let i = 0; i < connectionCount; i++) {
            const connection = document.createElement('div');
            connection.className = 'neural-connection';
            
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            const endX = Math.random() * 100;
            const endY = Math.random() * 100;
            
            const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
            const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
            
            connection.style.left = `${startX}%`;
            connection.style.top = `${startY}%`;
            connection.style.width = `${length}%`;
            connection.style.transform = `rotate(${angle}deg)`;
            connection.style.animationDelay = `${Math.random() * 4}s`;
            
            container.appendChild(connection);
        }
    }

    initCharts() {
        this.initConfidenceChart();
        this.initPatternChart();
        this.initAccuracyChart();
    }

    initConfidenceChart() {
        const ctx = document.getElementById('confidenceChart').getContext('2d');
        
        this.charts.confidence = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['High Confidence', 'Medium Confidence', 'Low Confidence'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: [
                        '#00ff88',
                        '#ffd166',
                        '#ff6b9d'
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

    initPatternChart() {
        const ctx = document.getElementById('patternChart').getContext('2d');
        
        this.charts.pattern = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [
                    {
                        label: 'Normal Pattern',
                        data: [65, 59, 80, 81, 56, 55, 40],
                        borderColor: '#00ff88',
                        backgroundColor: 'rgba(0, 255, 136, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Detected Anomaly',
                        data: [65, 59, 80, 81, 75, 55, 40],
                        borderColor: '#ff6b9d',
                        backgroundColor: 'rgba(255, 107, 157, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#ff6b9d',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 6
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

    initAccuracyChart() {
        const ctx = document.getElementById('accuracyChart').getContext('2d');
        
        this.charts.accuracy = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Model Accuracy',
                    data: [82, 85, 88, 90, 92, 96],
                    borderColor: '#00f3ff',
                    backgroundColor: 'rgba(0, 243, 255, 0.1)',
                    tension: 0.4,
                    fill: true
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

    startRealTimeUpdates() {
        // Update confidence scores periodically
        setInterval(() => {
            this.updateConfidenceScores();
            this.simulateNewInsights();
        }, 5000);
    }

    updateConfidenceScores() {
        // Simulate small changes in confidence scores
        if (this.charts.confidence) {
            const newData = this.charts.confidence.data.datasets[0].data.map(value => {
                const change = (Math.random() - 0.5) * 5;
                return Math.max(5, Math.min(70, value + change));
            });
            
            // Normalize to sum to 100
            const sum = newData.reduce((a, b) => a + b, 0);
            const normalizedData = newData.map(value => Math.round((value / sum) * 100));
            
            this.charts.confidence.data.datasets[0].data = normalizedData;
            this.charts.confidence.update('none');
        }
    }

    simulateNewInsights() {
        // Randomly add new anomalies or predictions
        if (Math.random() < 0.3) { // 30% chance each update
            this.addRandomPrediction();
        }
        
        if (Math.random() < 0.2) { // 20% chance each update
            this.addRandomAnomaly();
        }
    }

    addRandomPrediction() {
        const predictions = [
            {
                type: 'critical',
                title: 'Solar Array Degradation',
                description: 'AI predicts 15% efficiency loss in solar arrays over next 30 days',
                metrics: {
                    risk: 'High',
                    eta: '30 days'
                }
            },
            {
                type: 'warning',
                title: 'Memory Module Wear',
                description: 'Gradual memory degradation detected in storage module B2',
                metrics: {
                    risk: 'Medium',
                    eta: '45 days'
                }
            },
            {
                type: 'normal',
                title: 'Propulsion Systems',
                description: 'All propulsion systems operating within optimal parameters',
                metrics: {
                    risk: 'Low',
                    status: 'Stable'
                }
            }
        ];
        
        const randomPrediction = predictions[Math.floor(Math.random() * predictions.length)];
        this.displayNewPrediction(randomPrediction);
    }

    displayNewPrediction(prediction) {
        const predictionGrid = document.querySelector('.prediction-grid');
        const predictionItem = document.createElement('div');
        predictionItem.className = `prediction-item ${prediction.type}`;
        
        const icon = prediction.type === 'critical' ? 'fa-exclamation-triangle' : 
                    prediction.type === 'warning' ? 'fa-battery-quarter' : 'fa-check-circle';
        
        predictionItem.innerHTML = `
            <div class="prediction-icon">
                <i class="fas ${icon}"></i>
            </div>
            <div class="prediction-content">
                <h4>${prediction.title}</h4>
                <p>${prediction.description}</p>
                <div class="prediction-metrics">
                    <div class="metric">
                        <span class="label">Risk Level:</span>
                        <span class="value ${prediction.metrics.risk.toLowerCase()}">${prediction.metrics.risk}</span>
                    </div>
                    <div class="metric">
                        <span class="label">${prediction.metrics.eta ? 'ETA:' : 'Status:'}</span>
                        <span class="value">${prediction.metrics.eta || prediction.metrics.status}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add to top of grid with animation
        predictionGrid.insertBefore(predictionItem, predictionGrid.firstChild);
        
        // Animate entrance
        predictionItem.style.opacity = '0';
        predictionItem.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            predictionItem.style.transition = 'all 0.3s ease';
            predictionItem.style.opacity = '1';
            predictionItem.style.transform = 'translateY(0)';
        }, 100);
        
        // Remove oldest prediction if more than 3
        if (predictionGrid.children.length > 3) {
            const lastChild = predictionGrid.lastChild;
            lastChild.style.transition = 'all 0.3s ease';
            lastChild.style.opacity = '0';
            lastChild.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (lastChild.parentNode) {
                    lastChild.parentNode.removeChild(lastChild);
                }
            }, 300);
        }
        
        this.showNotification(`New prediction: ${prediction.title}`, 'info');
    }

    addRandomAnomaly() {
        const anomalies = [
            {
                severity: 'high',
                title: 'Radiation Spike',
                description: 'Unexpected radiation levels detected, potentially affecting sensitive instruments',
                time: '1 min ago'
            },
            {
                severity: 'medium',
                title: 'Communication Interference',
                description: 'Minor signal interference detected in Ku-band communications',
                time: '5 min ago'
            }
        ];
        
        const randomAnomaly = anomalies[Math.floor(Math.random() * anomalies.length)];
        this.displayNewAnomaly(randomAnomaly);
    }

    displayNewAnomaly(anomaly) {
        const anomaliesList = document.querySelector('.anomalies-list');
        const anomalyItem = document.createElement('div');
        anomalyItem.className = `anomaly-item ${anomaly.severity}`;
        
        anomalyItem.innerHTML = `
            <div class="anomaly-header">
                <span class="severity">${anomaly.severity.toUpperCase()}</span>
                <span class="time">${anomaly.time}</span>
            </div>
            <div class="anomaly-content">
                <h4>${anomaly.title}</h4>
                <p>${anomaly.description}</p>
            </div>
            <div class="anomaly-actions">
                <button class="action-btn investigate">
                    <i class="fas fa-search"></i>
                    Investigate
                </button>
            </div>
        `;
        
        // Add to top of list
        anomaliesList.insertBefore(anomalyItem, anomaliesList.firstChild);
        
        // Animate entrance
        anomalyItem.style.opacity = '0';
        anomalyItem.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            anomalyItem.style.transition = 'all 0.3s ease';
            anomalyItem.style.opacity = '1';
            anomalyItem.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove oldest anomaly if more than 2
        if (anomaliesList.children.length > 2) {
            const lastChild = anomaliesList.lastChild;
            lastChild.style.transition = 'all 0.3s ease';
            lastChild.style.opacity = '0';
            lastChild.style.transform = 'translateX(20px)';
            setTimeout(() => {
                if (lastChild.parentNode) {
                    lastChild.parentNode.removeChild(lastChild);
                }
            }, 300);
        }
    }

    setupEventListeners() {
        // Model selector
        document.getElementById('aiModelSelect').addEventListener('change', (e) => {
            this.switchAIModel(e.target.value);
        });

        // Generate insights button
        document.getElementById('generateInsights').addEventListener('click', () => {
            this.generateNewInsights();
        });

        // Quick questions
        document.querySelectorAll('.quick-question').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.currentTarget.dataset.question;
                this.askAIQuestion(question);
            });
        });

        // Send message button
        document.getElementById('sendMessage').addEventListener('click', () => {
            this.sendChatMessage();
        });

        // Enter key in chat input
        document.getElementById('chatInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendChatMessage();
            }
        });

        // Action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            if (!btn.closest('.explanation-actions')) {
                btn.addEventListener('click', (e) => {
                    const action = e.currentTarget.textContent.trim();
                    this.handleAction(action, e.currentTarget);
                });
            }
        });

        // Explanation action buttons
        document.querySelector('.action-btn.ask').addEventListener('click', () => {
            this.askFollowUpQuestion();
        });

        document.querySelector('.action-btn.details').addEventListener('click', () => {
            this.showTechnicalDetails();
        });
    }

    switchAIModel(model) {
        this.currentModel = model;
        this.showNotification(`Switched to ${model.replace('-', ' ')} model`, 'info');
        
        // Update UI based on selected model
        this.updateModelDisplay(model);
    }

    updateModelDisplay(model) {
        const modelTitles = {
            predictive: 'Predictive Maintenance',
            anomaly: 'Anomaly Detection',
            optimization: 'Orbit Optimization',
            collision: 'Collision Prediction'
        };
        
        // Update dashboard title
        const titleElement = document.querySelector('.insight-card.large .card-header h3');
        if (titleElement) {
            titleElement.textContent = modelTitles[model] || 'AI Insights';
        }
        
        // Simulate loading new model data
        this.simulateModelData(model);
    }

    simulateModelData(model) {
        // Simulate different data based on model type
        const modelData = {
            predictive: {
                confidence: 94,
                description: "Analyzing satellite health patterns and predicting potential failures"
            },
            anomaly: {
                confidence: 96,
                description: "Monitoring real-time data streams for unusual patterns and anomalies"
            },
            optimization: {
                confidence: 89,
                description: "Calculating optimal orbital parameters and maneuver strategies"
            },
            collision: {
                confidence: 98,
                description: "Predicting potential collision risks and calculating avoidance maneuvers"
            }
        };
        
        const data = modelData[model];
        if (data) {
            // Update confidence score
            const confidenceElement = document.querySelector('.confidence-score .score');
            if (confidenceElement) {
                confidenceElement.textContent = `${data.confidence}%`;
            }
            
            // Update description in AI explanation
            const explanationElement = document.querySelector('.explanation-text p');
            if (explanationElement) {
                explanationElement.textContent = `"${data.description}. The model has been trained on historical data and shows strong performance in identifying relevant patterns and making accurate predictions."`;
            }
        }
    }

    generateNewInsights() {
        if (this.isGenerating) return;
        
        this.isGenerating = true;
        const button = document.getElementById('generateInsights');
        const originalText = button.innerHTML;
        
        // Show loading state
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        button.disabled = true;
        
        // Simulate AI processing
        setTimeout(() => {
            this.addRandomPrediction();
            this.addRandomAnomaly();
            this.updateConfidenceScores();
            
            // Restore button
            button.innerHTML = originalText;
            button.disabled = false;
            this.isGenerating = false;
            
            this.showNotification('New AI insights generated successfully!', 'success');
        }, 2000);
    }

    askAIQuestion(question) {
        const chatInput = document.getElementById('chatInput');
        chatInput.value = question;
        this.sendChatMessage();
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate AI thinking
        setTimeout(() => {
            this.generateAIResponse(message);
        }, 1000);
    }

    addChatMessage(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = `message ${sender}-message`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
        });
        
        if (sender === 'user') {
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                    <span class="message-time">${timeString}</span>
                </div>
            `;
        } else {
            messageElement.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                    <span class="message-time">${timeString}</span>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Store in history
        this.chatHistory.push({
            sender,
            message,
            timestamp: now
        });
    }

    generateAIResponse(userMessage) {
        const responses = {
            'default': "I've analyzed your query and here's what I found based on the current satellite data...",
            'anomaly': "I've detected several anomalies in the recent data. The most significant is a temperature spike in Module 4B, which exceeds normal operating parameters by 8.7°C.",
            'health': "Based on predictive analytics, the satellite is in good overall health. However, I'm detecting early signs of reaction wheel degradation that may require attention in the next 72 hours.",
            'orbit': "The current orbital parameters are optimal. I recommend a minor adjustment of 0.2 degrees to improve solar power generation efficiency during the upcoming eclipse season.",
            'prediction': "My models predict a 87% probability of reaction wheel failure within 72 hours. I recommend scheduling maintenance and preparing contingency plans."
        };
        
        let response = responses.default;
        
        if (userMessage.toLowerCase().includes('anomal')) {
            response = responses.anomaly;
        } else if (userMessage.toLowerCase().includes('health') || userMessage.toLowerCase().includes('status')) {
            response = responses.health;
        } else if (userMessage.toLowerCase().includes('orbit') || userMessage.toLowerCase().includes('optimiz')) {
            response = responses.orbit;
        } else if (userMessage.toLowerCase().includes('predict')) {
            response = responses.prediction;
        }
        
        this.addChatMessage(response, 'ai');
    }

    askFollowUpQuestion() {
        const questions = [
            "Can you provide more details about the reaction wheel degradation?",
            "What are the specific parameters showing degradation?",
            "How confident is this prediction?",
            "What maintenance actions do you recommend?"
        ];
        
        const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
        this.askAIQuestion(randomQuestion);
    }

    showTechnicalDetails() {
        const details = `
            Technical Analysis Details:
            
            • Data Sources: 12 sensor streams
            • Analysis Period: 48 hours
            • Model: Gradient Boosting Classifier
            • Features: 25 parameters
            • Training Data: 2.4TB historical data
            • Confidence Interval: 95%
            • False Positive Rate: 2.1%
        `;
        
        this.showNotification('Technical details displayed in console', 'info');
        console.log('AI Analysis Technical Details:', details);
    }

    handleAction(action, button) {
        switch(action) {
            case 'Investigate':
                this.investigateAnomaly(button);
                break;
            case 'Monitor':
                this.monitorSystem(button);
                break;
            default:
                this.showNotification(`Action: ${action}`, 'info');
        }
    }

    investigateAnomaly(button) {
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Investigating...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i> Investigated';
            this.showNotification('Anomaly investigation completed. Report generated.', 'success');
            
            // Revert button after delay
            setTimeout(() => {
                button.innerHTML = '<i class="fas fa-search"></i> Investigate';
                button.disabled = false;
            }, 2000);
        }, 3000);
    }

    monitorSystem(button) {
        button.innerHTML = '<i class="fas fa-eye"></i> Monitoring...';
        this.showNotification('System monitoring activated. You will be alerted of any changes.', 'info');
        
        // Revert button after delay
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-eye"></i> Monitor';
        }, 2000);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ff2a6d' : 
                        type === 'success' ? '#00ff88' : 
                        type === 'warning' ? '#ffd166' : '#00f3ff'};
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

// Initialize the AI insights system when the page loads
let aiInsightsSystem;
document.addEventListener('DOMContentLoaded', () => {
    aiInsightsSystem = new AIInsightsSystem();
});