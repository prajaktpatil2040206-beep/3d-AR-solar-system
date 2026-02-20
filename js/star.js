const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let w, h;
let offsetX = 0, offsetY = 0; // parallax shift
let targetX = 0, targetY = 0; // cursor target

function initStars() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;

  stars = [];
  for (let i = 0; i < 220; i++) {
    stars.push({
      baseX: Math.random() * w,
      baseY: Math.random() * h,
      radius: Math.random() * 1.2 + 0.4, // smaller dots
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.02 + 0.005,
    });
  }
}

// animate stars
function animateStars() {
  ctx.clearRect(0, 0, w, h);

  for (let star of stars) {
    // star position includes parallax shift
    let x = star.baseX + offsetX * (star.radius * 2);
    let y = star.baseY + offsetY * (star.radius * 2);

    ctx.beginPath();
    ctx.arc(x, y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();

    // twinkle
    star.alpha += star.speed;
    if (star.alpha <= 0.2 || star.alpha >= 1) star.speed *= -1;
  }

  // smooth transition to target (lerp)
  offsetX += (targetX - offsetX) * 0.5;
  offsetY += (targetY - offsetY) * 0.5;

  requestAnimationFrame(animateStars);
}

// on resize
window.addEventListener("resize", initStars);

// on mouse move → update parallax target
window.addEventListener("mousemove", (e) => {
  targetX = (e.clientX - w / 2) * 0.2; // stronger effect
  targetY = (e.clientY - h / 2) * 0.2;
});

initStars();
animateStars();
