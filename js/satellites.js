// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    createShootingStars();
    setupAnimations();
    setupAgencyCards();
});

// Create stars for the background
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starsCount = 200;
    
    for (let i = 0; i < starsCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size
        const size = Math.random() * 3;
        
        // Random opacity
        const opacity = Math.random() * 0.8 + 0.2;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.opacity = opacity;
        
        // Random twinkling animation
        const duration = Math.random() * 5 + 3;
        const delay = Math.random() * 5;
        star.style.animation = `twinkle ${duration}s infinite ${delay}s alternate`;
        
        starsContainer.appendChild(star);
    }
}

// Create shooting stars
function createShootingStars() {
    const shootingStarsContainer = document.getElementById('shooting-stars');
    
    function createShootingStar() {
        const shootingStar = document.createElement('div');
        shootingStar.classList.add('shooting-star');
        
        // Random starting position
        const startX = Math.random() * 20;
        const startY = Math.random() * 20;
        
        // Random size
        const width = Math.random() * 100 + 50;
        const height = 2;
        
        shootingStar.style.left = `${startX}%`;
        shootingStar.style.top = `${startY}%`;
        shootingStar.style.width = `${width}px`;
        shootingStar.style.height = `${height}px`;
        
        // Random animation duration
        const duration = Math.random() * 2 + 2;
        shootingStar.style.animationDuration = `${duration}s`;
        
        shootingStarsContainer.appendChild(shootingStar);
        
        // Remove shooting star after animation
        setTimeout(() => {
            if (shootingStar.parentNode === shootingStarsContainer) {
                shootingStarsContainer.removeChild(shootingStar);
            }
        }, duration * 1000);
    }
    
    // Create shooting stars at intervals
    setInterval(createShootingStar, 2000);
    
    // Create initial shooting stars
    for (let i = 0; i < 3; i++) {
        setTimeout(createShootingStar, i * 800);
    }
}

// Setup agency cards interactions
function setupAgencyCards() {
    const agencyCards = document.querySelectorAll('.agency-card');
    
    agencyCards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 150);
        });
    });
}

// Open agency specific page
function openAgencyPage(agency) {
    // Create notification
    showNotification(`Opening ${agency.toUpperCase()} satellites page...`);
    
    // Redirect to agency specific page with correct path
    setTimeout(() => {
        if (agency === 'nasa') {
            window.location.href = '../projectRoot/nasa.html';
        } else if (agency === 'isro') {
            window.location.href = '../projectRoot/isro.html';
        } else if (agency === 'esa') {
            window.location.href = '../projectRoot/esa.html';
        } else if (agency === 'rsa') {
            window.location.href = '../projectRoot/rsa.html';
        }
    }, 1000);
}

// Show satellite details with notification
function showSatelliteDetails(featureName) {
    showNotification(`Launching ${featureName}...`);
    
    // Here you can add actual functionality for each feature
    switch(featureName) { 
        case 'Real-time Tracking':
            // Redirect to tracking page
            setTimeout(() => {
                window.location.href = '../projectRoot/real-time-tracking.html';
            }, 1500);
            break;
        case '3D Models':
            // Redirect to 3D models page
            setTimeout(() => {
                window.location.href = '../projectRoot/3d-visualization.html';
            }, 1500);
            break;
        case 'Live Data':
            // Redirect to live data page
            setTimeout(() => {
                window.location.href = '../projectRoot/live-data.html';
            }, 1500);
            break;
        case 'AI Insights':
            // Redirect to AI insights page
            setTimeout(() => {
                window.location.href = '../projectRoot/ai-insights.html';
            }, 1500);
            break;
        default:
            // Default notification behavior
            break;
    }
}

// Show notification
function showNotification(message) {
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Setup additional animations
function setupAnimations() {
    // Add parallax effect to stars on mouse move
    document.addEventListener('mousemove', function(e) {
        const stars = document.querySelectorAll('.star');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        stars.forEach((star, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * speed * 10;
            const y = (mouseY - 0.5) * speed * 10;
            
            star.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Animate elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // If it's a feature card or agency card, add a staggered animation
                if (entry.target.classList.contains('feature-card') || 
                    entry.target.classList.contains('agency-card') ||
                    entry.target.classList.contains('quick-access-card')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    entry.target.style.transition = `all 0.5s ease ${delay}ms`;
                }
            }
        });
    }, observerOptions);
    
    // Observe cards
    document.querySelectorAll('.feature-card, .agency-card, .quick-access-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        observer.observe(el);
    });
}

// Make functions globally available for onclick attributes
window.showSatelliteDetails = showSatelliteDetails;
window.openAgencyPage = openAgencyPage;