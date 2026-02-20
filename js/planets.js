// Enhanced planets data with additional information including the Sun
const planets = [
  { 
    name: "Sun", 
    img: "../images/hd_img/sun.jpeg", 
    page: "sun.html",
    type: "Star",
    diameter: "1,391,000 km",
    distance: "0 km",
    temperature: "5,772 K",
    description: "The star at the center of our Solar System, a nearly perfect sphere of hot plasma"
  },
  { 
    name: "Mercury", 
    img: "../images/hd_img/mercuryhd.jpeg", 
    page: "mercury.html",
    type: "Terrestrial",
    diameter: "4,879 km",
    distance: "57.9M km",
    temperature: "167°C",
    description: "The smallest and innermost planet in the Solar System"
  },
  { 
    name: "Venus", 
    img: "../images/hd_img/venushd.jpeg", 
    page: "venus.html",
    type: "Terrestrial",
    diameter: "12,104 km",
    distance: "108.2M km",
    temperature: "464°C",
    description: "The second planet from the Sun, often called Earth's sister"
  },
  { 
    name: "Earth", 
    img: "../images/hd_img/earth.jpeg", 
    page: "earth.html",
    type: "Terrestrial",
    diameter: "12,742 km",
    distance: "149.6M km",
    temperature: "15°C",
    description: "Our home planet, the only known planet to support life"
  },
  { 
    name: "Mars", 
    img: "../images/hd_img/marshd.jpeg", 
    page: "mars.html",
    type: "Terrestrial",
    diameter: "6,779 km",
    distance: "227.9M km",
    temperature: "-65°C",
    description: "The Red Planet, with similarities to Earth and potential for life"
  },
  { 
    name: "Jupiter", 
    img: "../images/hd_img/jupiterhd.jpeg", 
    page: "jupiter.html",
    type: "Gas Giant",
    diameter: "139,820 km",
    distance: "778.5M km",
    temperature: "-110°C",
    description: "The largest planet in our solar system, a gas giant with a Great Red Spot"
  },
  { 
    name: "Saturn", 
    img: "../images/hd_img/saturnhd.jpeg", 
    page: "saturn.html",
    type: "Gas Giant",
    diameter: "116,460 km",
    distance: "1.4B km",
    temperature: "-140°C",
    description: "Known for its spectacular ring system, the second largest planet"
  },
  { 
    name: "Uranus", 
    img: "../images/hd_img/uranushd.jpg", 
    page: "uranus.html",
    type: "Ice Giant",
    diameter: "50,724 km",
    distance: "2.9B km",
    temperature: "-195°C",
    description: "An ice giant that rotates on its side, with a unique blue-green color"
  },
  { 
    name: "Neptune", 
    img: "../images/hd_img/neptunehd.jpeg", 
    page: "neptune.html",
    type: "Ice Giant",
    diameter: "49,244 km",
    distance: "4.5B km",
    temperature: "-200°C",
    description: "The windiest planet with the strongest storms in the solar system"
  },
  { 
    name: "Moon", 
    img: "../images/hd_img/moonhd.jpeg", 
    page: "moon.html",
    type: "Satellite",
    diameter: "3,474 km",
    distance: "384,400 km",
    temperature: "-173°C to 127°C",
    description: "Earth's only natural satellite, the fifth largest moon in the solar system"
  }
];

// DOM Elements
const grid = document.getElementById("planetGrid");
const searchInput = document.getElementById("planetSearch");
const loadingState = document.getElementById("loadingState");
const totalCelestial = document.getElementById("totalCelestial");
const themeToggle = document.getElementById("themeToggle");

// Initialize the page
function init() {
  if (!grid) {
    console.error("planetGrid element not found — check planets.html markup and script path.");
    return;
  }
  
  // Show loading state
  showLoading();
  
  // Simulate loading for better UX
  setTimeout(() => {
    renderPlanetCards();
    hideLoading();
    initEventListeners();
    initScrollEffects();
  }, 1000);
}

// Show loading state
function showLoading() {
  if (loadingState) {
    loadingState.style.display = 'flex';
    grid.style.display = 'none';
  }
}

// Hide loading state
function hideLoading() {
  if (loadingState) {
    loadingState.style.display = 'none';
    grid.style.display = 'grid';
  }
}

// Render planet cards
function renderPlanetCards(filteredPlanets = planets) {
  grid.innerHTML = '';
  
  totalCelestial.textContent = filteredPlanets.length;
  
  filteredPlanets.forEach(planet => {
    const card = createPlanetCard(planet);
    grid.appendChild(card);
  });
  
  // Add fade-in animation after a brief delay
  setTimeout(() => {
    const cards = document.querySelectorAll('.planet-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('fade-in', 'visible');
      }, index * 100);
    });
  }, 50);
}

// Create individual planet card
function createPlanetCard(planet) {
  const card = document.createElement("a");
  card.href = planet.page;
  card.className = planet.name === "Sun" ? "planet-card sun-card fade-in" : "planet-card fade-in";
  
  const imgSrc = planet.img;
  const fallbackSrc = '../images/placeholder.png';
  
  // Different stats for Sun vs planets
  let statsHTML = '';
  if (planet.name === "Sun") {
    statsHTML = `
      <div class="planet-stats">
        <div class="stat">
          <div class="stat-value">${planet.diameter}</div>
          <div class="stat-label">Diameter</div>
        </div>
        <div class="stat">
          <div class="stat-value">${planet.temperature}</div>
          <div class="stat-label">Surface Temp</div>
        </div>
      </div>
    `;
  } else {
    statsHTML = `
      <div class="planet-stats">
        <div class="stat">
          <div class="stat-value">${planet.diameter}</div>
          <div class="stat-label">Diameter</div>
        </div>
        <div class="stat">
          <div class="stat-value">${planet.distance}</div>
          <div class="stat-label">Distance</div>
        </div>
      </div>
    `;
  }
  
  card.innerHTML = `
    <div class="planet-image">
      <img src="${imgSrc}" alt="${planet.name}" 
           onerror="this.onerror=null;this.src='${fallbackSrc}'">
    </div>
    <div class="planet-info">
      <h3>${planet.name}</h3>
      <p>${planet.description}</p>
      ${statsHTML}
      <div class="planet-tag">${planet.type}</div>
    </div>
  `;
  
  // Add error handling for images
  const img = card.querySelector('img');
  img.addEventListener('error', () => {
    console.warn('Image not found for', planet.name, 'tried:', imgSrc);
    img.src = fallbackSrc;
  });
  
  return card;
}

// Initialize event listeners
function initEventListeners() {
  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Theme toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Header scroll effect
  window.addEventListener('scroll', handleHeaderScroll);
}

// Handle search input
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim();
  
  if (searchTerm === '') {
    renderPlanetCards(planets);
    return;
  }
  
  const filteredPlanets = planets.filter(planet => 
    planet.name.toLowerCase().includes(searchTerm) ||
    planet.type.toLowerCase().includes(searchTerm) ||
    planet.description.toLowerCase().includes(searchTerm)
  );
  
  renderPlanetCards(filteredPlanets);
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle('light-theme');
  const icon = themeToggle.querySelector('i');
  
  if (document.body.classList.contains('light-theme')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// Handle header scroll effect
function handleHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// Initialize scroll animations
function initScrollEffects() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all cards for fade-in animation
  document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { planets, init };
}