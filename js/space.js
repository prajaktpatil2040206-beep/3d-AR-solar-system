// Starfield background animation
class Starfield {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.resize();
        this.createStars();
        this.animate();
        this.bindEvents();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createStars() {
        const starCount = Math.min(200, Math.floor((this.canvas.width * this.canvas.height) / 2000));
        this.stars = [];

        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 0.5 + 0.1,
                brightness: Math.random() * 0.5 + 0.5,
                pulseSpeed: Math.random() * 0.05 + 0.02,
                pulseDirection: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createStars();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    animate() {
        this.ctx.fillStyle = 'rgba(1, 9, 22, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.stars.forEach(star => {
            // Pulsing effect
            star.brightness += star.pulseSpeed * star.pulseDirection;
            if (star.brightness > 1 || star.brightness < 0.3) {
                star.pulseDirection *= -1;
            }

            // Mouse interaction
            const dx = star.x - this.mouse.x;
            const dy = star.y - this.mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                star.x += (dx / distance) * 2;
                star.y += (dy / distance) * 2;
            }

            // Move stars
            star.x -= star.speed;
            if (star.x < -10) {
                star.x = this.canvas.width + 10;
                star.y = Math.random() * this.canvas.height;
            }

            // Draw star
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            
            // Create gradient for star glow
            const gradient = this.ctx.createRadialGradient(
                star.x, star.y, 0,
                star.x, star.y, star.size * 3
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${star.brightness})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Planet scroller functionality
class PlanetScroller {
    constructor() {
        this.scroller = document.getElementById('planetScroller');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.planets = document.querySelectorAll('.planet-item');
        this.currentIndex = 0;
        this.init();
    }

    init() {
        this.prevBtn.addEventListener('click', () => this.scroll(-1));
        this.nextBtn.addEventListener('click', () => this.scroll(1));
        
        // Add click handlers for planets
        this.planets.forEach(planet => {
            planet.addEventListener('click', () => {
                const planetName = planet.dataset.planet;
                this.navigateToPlanet(planetName);
            });
        });

        // Auto-scroll
        setInterval(() => this.scroll(1), 5000);
    }

    scroll(direction) {
        this.currentIndex += direction;
        
        if (this.currentIndex < 0) {
            this.currentIndex = this.planets.length - 1;
        } else if (this.currentIndex >= this.planets.length) {
            this.currentIndex = 0;
        }

        const scrollAmount = this.currentIndex * 185; // 160px width + 25px gap
        this.scroller.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }

    navigateToPlanet(planetName) {
        if (planetName === 'stars') {
            window.location.href = '../projectRoot/stars.html';
        } else {
            window.location.href = `../projectRoot/planets.html#${planetName}`;
        }
    }
}

// Floating elements animation
class FloatingAnimation {
    constructor() {
        this.elements = document.querySelectorAll('.feature-card, .planet-item, .fact-card');
        this.init();
    }

    init() {
        this.elements.forEach((element, index) => {
            // Staggered entrance animation
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
}

// Interactive background effects
class BackgroundEffects {
    constructor() {
        this.particles = [];
        this.init();
    }

    init() {
        this.createParticles();
        this.animate();
    }

    createParticles() {
        // Create some floating particles for the nebula effect
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }

    animate() {
        // This would be used for additional background effects
        // Currently handled by CSS animations
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize starfield
    const canvas = document.getElementById('starCanvas');
    new Starfield(canvas);

    // Initialize planet scroller
    new PlanetScroller();

    // Initialize floating animations
    new FloatingAnimation();

    // Initialize background effects
    new BackgroundEffects();

    // Add scroll-based animations
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.feature-card, .planet-item');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.02);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Add console welcome message
    console.log(`
    🌌 Welcome to SolarSphere!
    Explore the cosmos with our interactive space experience.
    
    Features:
    • Interactive starfield background
    • Animated planet explorer
    • Cosmic quick facts
    • Responsive design
    
    Enjoy your journey through space! 🚀
    `);
});

// Add some interactive cursor effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.width = '6px';
    cursor.style.height = '6px';
    cursor.style.background = 'rgba(100, 181, 246, 0.5)';
    cursor.style.borderRadius = '50%';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    document.body.appendChild(cursor);

    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    const scroller = document.getElementById('planetScroller');
    
    switch(e.key) {
        case 'ArrowLeft':
            scroller.scrollBy({ left: -200, behavior: 'smooth' });
            break;
        case 'ArrowRight':
            scroller.scrollBy({ left: 200, behavior: 'smooth' });
            break;
    }
});