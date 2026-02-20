// Starfield background animation
const starCanvas = document.getElementById('starCanvas');
const ctx = starCanvas.getContext('2d');

let stars = [];
const starCount = 200;

// Initialize canvas
function initCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  
  // Create stars
  stars = [];
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.5 + 0.1,
      brightness: Math.random() * 0.5 + 0.5
    });
  }
}

// Draw stars
function drawStars() {
  ctx.fillStyle = 'rgba(10, 14, 23, 0.1)';
  ctx.fillRect(0, 0, starCanvas.width, starCanvas.height);
  
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
    ctx.fill();
    
    // Move stars
    star.x -= star.speed;
    if (star.x < -10) {
      star.x = starCanvas.width + 10;
      star.y = Math.random() * starCanvas.height;
    }
  });
  
  requestAnimationFrame(drawStars);
}

// Header scroll effect
function handleHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Open SolarSphere button
function initSolarButton() {
  const openSolarBtn = document.getElementById('open-solar');
  if (openSolarBtn) {
    openSolarBtn.addEventListener('click', () => {
      // Add loading animation
      openSolarBtn.innerHTML = '<span class="btn-icon">⏳</span> Loading...';
      openSolarBtn.disabled = true;
      
      // Simulate loading then redirect
      setTimeout(() => {
        window.location.href = "../projectRoot/index.html";
      }, 1000);
    });
  }
}

// Add floating animation to feature cards
function initFloatingAnimations() {
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
    card.classList.add('float-in');
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initCanvas();
  drawStars();
  initSmoothScroll();
  initSolarButton();
  initFloatingAnimations();
  
  window.addEventListener('scroll', handleHeaderScroll);
  window.addEventListener('resize', initCanvas);
});

// Add CSS for floating animation
const style = document.createElement('style');
style.textContent = `
  .float-in {
    animation: floatIn 0.8s ease-out forwards;
    opacity: 0;
    transform: translateY(30px);
  }
  
  @keyframes floatIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// Add particle effect on button hover
document.querySelectorAll('button.primary, a.ghost').forEach(button => {
  button.addEventListener('mouseenter', function(e) {
    const particles = 8;
    for (let i = 0; i < particles; i++) {
      createParticle(e.clientX, e.clientY, this);
    }
  });
});

function createParticle(x, y, element) {
  const particle = document.createElement('div');
  particle.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: 4px;
    height: 4px;
    background: var(--accent-primary);
    border-radius: 50%;
    pointer-events: none;
    z-index: 1000;
  `;
  
  document.body.appendChild(particle);
  
  const angle = Math.random() * Math.PI * 2;
  const speed = 2 + Math.random() * 2;
  const vx = Math.cos(angle) * speed;
  const vy = Math.sin(angle) * speed;
  
  let opacity = 1;
  const animate = () => {
    particle.style.left = `${parseFloat(particle.style.left) + vx}px`;
    particle.style.top = `${parseFloat(particle.style.top) + vy}px`;
    opacity -= 0.02;
    particle.style.opacity = opacity;
    
    if (opacity > 0) {
      requestAnimationFrame(animate);
    } else {
      particle.remove();
    }
  };
  
  animate();
}

console.log('SolarSphere initialized successfully!');