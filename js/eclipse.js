// --- Button References ---
const solarBtn = document.getElementById("solarBtn");
const lunarBtn = document.getElementById("lunarBtn");

// --- Solar Button Click ---
solarBtn.addEventListener("click", () => {
  window.location.href = "../projectRoot/solarE.html"; // redirect to solar page
});

// --- Lunar Button Click ---
lunarBtn.addEventListener("click", () => {
  window.location.href = "lunarE.html"; // redirect to lunar page
});
