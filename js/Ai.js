const chatWindow = document.getElementById("chatWindow");
const input = document.getElementById("userInput");
const sendBtn = document.querySelector(".action-btn");
const clearBtn = document.getElementById("clearChat");

// API Configuration
const NASA_API_KEY = "DEMO_KEY"; // Free from api.nasa.gov
const SOLAR_SYSTEM_API = "https://api.le-systeme-solar.net/rest/bodies/";

// Event Listeners
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});
clearBtn.addEventListener("click", clearChat);

// Quick action buttons
document.querySelectorAll('.quick-btn, .suggestion-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        input.value = e.target.getAttribute('data-msg');
        sendMessage();
    });
});

async function sendMessage() {
    const msg = input.value.trim();
    if (!msg) return;

    // Add user message
    addMessage(msg, 'user');
    input.value = "";

    // Show typing indicator
    showTypingIndicator();

    try {
        const response = await getAIResponse(msg);
        removeTypingIndicator();
        addMessage(response, 'bot');
    } catch (error) {
        removeTypingIndicator();
        addMessage("I'm having trouble connecting to space data right now. Please try again! 🌌", 'bot');
    }
}

function showTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.className = "message bot-message";
    typingDiv.id = "typingIndicator";
    typingDiv.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="bubble">
            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    chatWindow.appendChild(typingDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById("typingIndicator");
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

async function getAIResponse(message) {
    const lowerMsg = message.toLowerCase();

    // NASA APOD API
    if (lowerMsg.includes("picture") || lowerMsg.includes("photo") || lowerMsg.includes("image")) {
        return await getNASAPicture();
    }

    // Real planet data from Solar System API
    if (lowerMsg.includes("mercury")) return await getPlanetData("mercure");
    if (lowerMsg.includes("venus")) return await getPlanetData("venus");
    if (lowerMsg.includes("earth")) return await getPlanetData("terre");
    if (lowerMsg.includes("mars")) return await getPlanetData("mars");
    if (lowerMsg.includes("jupiter")) return await getPlanetData("jupiter");
    if (lowerMsg.includes("saturn")) return await getPlanetData("saturne");
    if (lowerMsg.includes("uranus")) return await getPlanetData("uranus");
    if (lowerMsg.includes("neptune")) return await getPlanetData("neptune");

    // ISS Location
    if (lowerMsg.includes("iss") || lowerMsg.includes("space station")) {
        return await getISSLocation();
    }

    // Astronauts in space
    if (lowerMsg.includes("astronaut") || lowerMsg.includes("people in space")) {
        return await getAstronautsInSpace();
    }

    // Default to smart response
    return getSmartResponse(lowerMsg);
}

// NASA Astronomy Picture of the Day
async function getNASAPicture() {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
        const data = await response.json();
        
        return `🚀 **NASA Astronomy Picture of the Day**\n\n**${data.title}**\n${data.explanation}\n\n${data.url}`;
    } catch (error) {
        return "Sorry, I couldn't fetch today's NASA picture. But every day NASA shares amazing space images! 🌟";
    }
}

// Real Planet Data from Solar System API
async function getPlanetData(planetName) {
    try {
        const response = await fetch(`${SOLAR_SYSTEM_API}${planetName}`);
        const planet = await response.json();
        
        return `🪐 **${planet.englishName}**\n
• **Discovery:** ${planet.discoveryDate || 'Ancient times'}
• **Radius:** ${(planet.equaRadius || 0).toFixed(0)} km
• **Mass:** ${(planet.mass?.massValue || 0).toExponential(2)} kg
• **Gravity:** ${(planet.gravity || 0).toFixed(2)} m/s²
• **Moons:** ${planet.moons?.length || 0}
• **Orbital Period:** ${(planet.sideralOrbit || 0).toFixed(2)} days\n
${planet.name === 'Earth' ? '🌍 Our home planet!' : 'An amazing celestial body!'}`;
    } catch (error) {
        return getBasicPlanetInfo(planetName);
    }
}

// ISS Real-time Location
async function getISSLocation() {
    try {
        const response = await fetch('http://api.open-notify.org/iss-now.json');
        const data = await response.json();
        const position = data.iss_position;
        
        return `🛰️ **International Space Station Current Location**\n
• **Latitude:** ${position.latitude}°
• **Longitude:** ${position.longitude}°
• **Altitude:** ~408 km
• **Speed:** 27,600 km/h\n
The ISS orbits Earth every 90 minutes!`;
    } catch (error) {
        return "The ISS is currently orbiting Earth at 408 km altitude, traveling at 27,600 km/h! 🌍";
    }
}

// Astronauts currently in space
async function getAstronautsInSpace() {
    try {
        const response = await fetch('http://api.open-notify.org/astros.json');
        const data = await response.json();
        
        let astronautList = data.people.map(person => 
            `• ${person.name} (${person.craft})`
        ).join('\n');
        
        return `👨‍🚀 **People in Space Right Now:** ${data.number}\n\n${astronautList}`;
    } catch (error) {
        return "There are currently astronauts living and working on the International Space Station! 🚀";
    }
}

function getSmartResponse(message) {
    // Your existing smart response logic
    if (message.includes("solar system")) return "Our Solar System has 8 planets orbiting the Sun! I can give you real data about any planet - just ask!";
    if (message.includes("black hole")) return "Black holes are fascinating! The first image of a black hole was captured in 2019. They're regions where gravity is so strong that nothing can escape.";
    
    const defaultResponses = [
        "I can fetch real-time space data for you! Ask me about planets, NASA pictures, or the ISS location.",
        "Want to see today's NASA Astronomy Picture? Or get real data about any planet? Just ask!",
        "I'm connected to space APIs! Try: 'Show NASA picture', 'ISS location', or ask about specific planets."
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}-message`;
    
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
        <div class="bubble">
            <div class="text">${text}</div>
            <div class="time">${time}</div>
        </div>
    `;
    
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function clearChat() {
    const messages = chatWindow.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        if (index > 0) {
            msg.remove();
        }
    });
}