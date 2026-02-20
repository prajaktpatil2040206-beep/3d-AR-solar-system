// Star data for each category
const spectralData = [
    { 
        name: "O-Type Stars", 
        img: "../images/StarImg/O-TypeStars.jpg", 
        type: "Hot Blue Stars",
        description: "Very hot and bright blue stars with temperatures over 30,000K. They have strong ultraviolet emission and short lifespans.",
        page: "../projectRoot/spectral-o.html"
    }, 
    { 
        name: "B-Type Stars", 
        img: "../images/StarImg/B-TypeStars.jpeg", 
        type: "Blue-White Stars",
        description: "Hot blue-white stars with temperatures between 10,000-30,000K. Rigel in Orion is a famous B-type star.",
        page: "../projectRoot/B-Type.html"
    },
    { 
        name: "A-Type Stars", 
        img: "../images/StarImg/A-Type Stars.webp", 
        type: "White Stars",
        description: "White stars with strong hydrogen lines and temperatures between 7,500-10,000K. Sirius is the brightest A-type star.",
        page: "../projectRoot/A-Type.html"
    },
    { 
        name: "F-Type Stars", 
        img: "../images/StarImg/F-TypeStars.jpeg", 
        type: "Yellow-White Stars",
        description: "Yellow-white stars with temperatures between 6,000-7,500K. They show stronger metallic lines than A-type stars.",
        page: "../projectRoot/F-type.html"
    },
    { 
        name: "G-Type Stars", 
        img: "../images/StarImg/G-TypeStars.jpeg", 
        type: "Yellow Stars",
        description: "Yellow stars like our Sun with temperatures between 5,200-6,000K. They are stable and can host planetary systems.",
        page: "../projectRoot/G-type.html"
    },
    { 
        name: "K-Type Stars", 
        img: "../images/StarImg/k-TypeStars.jpeg", 
        type: "Orange Stars",
        description: "Orange stars cooler than the Sun with temperatures between 3,700-5,200K. They are more common than G-type stars.",
        page: "../projectRoot/K-type.html"
    },
    { 
        name: "M-Type Stars", 
        img: "../images/StarImg/M-TypeStars.jpeg", 
        type: "Red Dwarfs",
        description: "Red dwarfs, the most common stars in the universe. They have temperatures below 3,700K and extremely long lifespans.",
        page: "../projectRoot/M-type.html"
    }
];

const evolutionData = [
    { 
        name: "Protostar", 
        img: "../images/StarImg/Protostar.jpg", 
        type: "Formation Stage",
        description: "Early stage of star formation from collapsing gas clouds. Gravity pulls material together, heating the core.",
        page: "../projectRoot/protostar.html"
    },
    { 
        name: "T Tauri Star", 
        img: "../images/StarImg/T Tauri Star.jpg", 
        type: "Pre-Main Sequence",
        description: "Young variable stars that haven't begun nuclear fusion. They are still contracting and have strong stellar winds.",
        page: "../projectRoot/TtauriStar.html"
    },
    { 
        name: "Main Sequence", 
        img: "../images/StarImg/Main Sequence.png", 
        type: "Stable Phase",
        description: "Stable phase where stars fuse hydrogen into helium in their cores. Our Sun is in this stage.",
        page: "../projectRoot/main-sequence.html"
    },
    { 
        name: "Red Giant", 
        img: "../images/StarImg/Red Giant.jpeg", 
        type: "Expansion Phase",
        description: "Expanded phase after main sequence for medium-mass stars. The star swells as hydrogen shell burning begins.",
        page: "../projectRoot/red-giant.html"
    },
    { 
        name: "Supergiant", 
        img: "../images/StarImg/Supergiant.jpeg", 
        type: "Massive Star Phase",
        description: "Massive stars that expand dramatically after main sequence. They fuse heavier elements in their cores.",
        page: "../projectRoot/supergiant.html"
    },
    { 
        name: "White Dwarf", 
        img: "../images/StarImg/White Dwarf.jpeg", 
        type: "Final Stage",
        description: "Final stage for low to medium mass stars. A dense Earth-sized remnant that slowly cools over billions of years.",
        page: "../projectRoot/white-dwarf.html"
    }
];

const lifecycleData = [
    { 
        name: "Stellar Nebula", 
        img: "../images/StarImg/Stellar Nebula.jpg", 
        type: "Birthplace",
        description: "Clouds of gas and dust where stars are born. Gravity causes regions to collapse, forming protostars.",
        page: "../projectRoot/StellarNebula.html"
    },
    { 
        name: "Low Mass Stars", 
        img: "../images/StarImg/Low Mass Stars.jpeg", 
        type: "< 8 Solar Masses",
        description: "Stars less than 8 solar masses ending as white dwarfs. They have long lifespans and become red giants.",
        page: "../projectRoot/low-mass-stars.html"
    },
    { 
        name: "Medium Mass Stars", 
        img: "../images/StarImg/Medium Mass Stars.jpeg", 
        type: "8-25 Solar Masses",
        description: "Stars between 8-25 solar masses ending as neutron stars. They go supernova after iron core collapse.",
        page: "../projectRoot/medium-mass-stars.html"
    },
    { 
        name: "High Mass Stars", 
        img: "../images/StarImg/High Mass Stars.jpeg", 
        type: "> 25 Solar Masses",
        description: "Stars over 25 solar masses ending as black holes. They have short, violent lives ending in supernovae.",
        page: "../projectRoot/high-mass-stars.html"
    },
    { 
        name: "Supernova", 
        img: "../images/StarImg/Supernova.jpg", 
        type: "Catastrophic Event",
        description: "Catastrophic explosion of massive stars. These events scatter heavy elements through space.",
        page: "../projectRoot/supernova.html"
    },
    { 
        name: "Stellar Remnants", 
        img: "../images/StarImg/Stellar Remnants.jpeg", 
        type: "Final Products",
        description: "Final products: white dwarfs, neutron stars, black holes. What remains after a star's death.",
        page: "../projectRoot/stellar-remnants.html"
    }
];

// Function to show cards for a specific category
function showCards(category) {
    // Remove active class from all category boxes
    document.querySelectorAll('.category-box').forEach(box => {
        box.classList.remove('active');
    });
    
    // Add active class to clicked category
    event.currentTarget.classList.add('active');
    
    // Get the cards section
    const cardsSection = document.getElementById('cards-section');
    
    // Clear previous content
    cardsSection.innerHTML = '';
    
    // Set the title based on category
    let title, data;
    if (category === 'spectral') {
        title = 'Spectral Classification';
        data = spectralData;
    } else if (category === 'evolution') {
        title = 'Evolutionary Stages';
        data = evolutionData;
    } else if (category === 'lifecycle') {
        title = 'Life Cycles';
        data = lifecycleData;
    }
    
    // Create and add the title
    const titleElement = document.createElement('h2');
    titleElement.className = 'cards-title';
    titleElement.textContent = title;
    cardsSection.appendChild(titleElement);
    
    // Create the cards grid
    const cardsGrid = document.createElement('div');
    cardsGrid.className = 'cards-grid fade-in';
    
    // Populate the cards grid
    data.forEach(item => {
        // Create card container
        const cardContainer = document.createElement('div');
        cardContainer.className = 'star-card';
        
        // Create clickable link wrapper
        const cardLink = document.createElement('a');
        cardLink.href = item.page;
        cardLink.className = 'star-card-link';
        
        // Card content
        cardLink.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="star-img" onerror="this.src='https://via.placeholder.com/300x180/1a2332/8fa3bf?text=Star+Image'">
            <div class="star-content">
                <h3 class="star-name">${item.name}</h3>
                <span class="star-type">${item.type}</span>
                <p class="star-desc">${item.description}</p>
            </div>
            <div class="card-hover-info">
                <i class="fas fa-external-link-alt"></i>
                Click to explore ${item.name}
            </div>
        `;
        
        cardContainer.appendChild(cardLink);
        cardsGrid.appendChild(cardContainer);
    });
    
    cardsSection.appendChild(cardsGrid);
    
    // Initialize scroll animations for new cards
    initScrollEffects();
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

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// Initialize header scroll effect
function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.site-header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Add event listeners to category boxes
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.category-box').forEach(box => {
        box.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showCards(category);
        });
    });
    
    // Initialize effects
    initHeaderScroll();
    initScrollEffects();
    
    // Show spectral classification by default
    document.querySelector('.category-box[data-category="spectral"]').click();
});