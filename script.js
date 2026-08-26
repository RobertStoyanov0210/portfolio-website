document.querySelector('.current-year').textContent = new Date().getFullYear();

const canvas = document.getElementById('background-canvas');
const ctx = canvas.getContext('2d');


const dotSpacing = 55;
const dotRadius = 1;
const dotColor = 'rgba(255, 255, 255, 0.3)';

let dots = [];
let stars = [];
let canvasWidth = 0;
let canvasHeight = 0;

// --- Utility ---
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// --- Star Class ---
class FallingStar {
  constructor(start, end) {
    this.start = start;
    this.end = end;

    this.current = { ...start };
    this.previous = { ...start };

    this.color = `hsl(${Math.floor(Math.random() * 360)}, 100%, 70%)`;
    this.progress = 0;
    this.speed = randomBetween(0.005, 0.02);
  }

  update() {
    this.previous.x = this.current.x;
    this.previous.y = this.current.y;

    this.progress += this.speed;
    const t = Math.min(this.progress, 1); // Clamp to avoid overshooting

    this.current.x = this.start.x + (this.end.x - this.start.x) * t;
    this.current.y = this.start.y + (this.end.y - this.start.y) * t;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.moveTo(this.previous.x, this.previous.y);
    ctx.lineTo(this.current.x, this.current.y);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  isDone() {
    return this.progress >= 1;
  }
}

// --- Setup Dots ---
function generateDots(width, height) {
  const newDots = [];
  for (let y = dotSpacing / 2; y < height; y += dotSpacing) {
    for (let x = dotSpacing / 2; x < width; x += dotSpacing) {
      newDots.push({ x, y });
    }
  }
  return newDots;
}

function resizeCanvas() {
  canvas.width = canvasWidth = document.body.scrollWidth;
  canvas.height = canvasHeight = document.body.scrollHeight;
  dots = generateDots(canvasWidth, canvasHeight);
}

// --- Animation Loop ---
function animate() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Draw static dots
  ctx.fillStyle = dotColor;
  for (const dot of dots) {
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dotRadius, 0, 2 * Math.PI);
    ctx.fill();
  }

  // Update and draw stars
  for (let i = stars.length - 1; i >= 0; i--) {
    const star = stars[i];
    star.update();
    star.draw(ctx);
    if (star.isDone()) stars.splice(i, 1);
  }

  requestAnimationFrame(animate);
}

// --- Star Generator ---
function createStar() {
  if (dots.length < 2) return;

  let startIndex = Math.floor(Math.random() * dots.length);
  let endIndex;
  do {
    endIndex = Math.floor(Math.random() * dots.length);
  } while (endIndex === startIndex);

  const star = new FallingStar(dots[startIndex], dots[endIndex]);
  stars.push(star);

  setTimeout(createStar, randomBetween(200, 2200));
}

// --- Debounced Resize Handler ---
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(resizeCanvas, 200);
});

// --- Init ---
window.addEventListener('load', () => {
  resizeCanvas();
  animate();
  createStar();
});

const timelineItems = document.querySelectorAll('.timeline-item');
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// --- Intersection Observer for Fade-in Animation ---
const observerOptions = {
  root: null, // viewport
  rootMargin: '0px',
  threshold: 0.2 // 20% of the item must be visible
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Optional: Unobserve the item once it's visible if you only want the animation to play once
      // observer.unobserve(entry.target);
    } else {
      // Optional: Remove 'is-visible' if you want the animation to reverse when scrolling out
      entry.target.classList.remove('is-visible');
    }
  });
}, observerOptions);

timelineItems.forEach(item => {
  observer.observe(item);
});


