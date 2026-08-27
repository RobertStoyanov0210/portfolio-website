document.querySelector('.current-year').textContent = new Date().getFullYear();

const canvas = document.getElementById('background-canvas');
const ctx = canvas?.getContext('2d');

const dotSpacing = 55;
const dotRadius = 1;
const dotColor = 'rgba(255, 255, 255, 0.3)';
const maxStars = 4;
const targetFrameDuration = 1000 / 30;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let dots = [];
let stars = [];
let canvasWidth = 0;
let canvasHeight = 0;
let pixelRatio = 1;
let animationFrameId = null;
let starTimer = null;
let lastFrameTime = 0;
let resizeTimeout;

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
    this.speed = randomBetween(0.3, 1.2);
  }

  update(deltaSeconds) {
    this.previous.x = this.current.x;
    this.previous.y = this.current.y;

    this.progress += this.speed * deltaSeconds;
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
  if (!ctx) return;

  canvasWidth = document.documentElement.clientWidth;
  canvasHeight = document.documentElement.clientHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(canvasWidth * pixelRatio);
  canvas.height = Math.round(canvasHeight * pixelRatio);
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  dots = generateDots(canvasWidth, canvasHeight);

  drawBackground(true);
}

function drawBackground(reset = false) {
  if (!ctx) return;

  if (reset) {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.fillStyle = '#111';
  } else {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
  }
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.fillStyle = dotColor;
  for (const dot of dots) {
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dotRadius, 0, 2 * Math.PI);
    ctx.fill();
  }
}

// --- Animation Loop ---
function animate(timestamp) {
  animationFrameId = requestAnimationFrame(animate);

  const elapsed = timestamp - lastFrameTime;
  if (elapsed < targetFrameDuration) return;

  lastFrameTime = timestamp - (elapsed % targetFrameDuration);
  drawBackground();

  for (let i = stars.length - 1; i >= 0; i--) {
    const star = stars[i];
    star.update(elapsed / 1000);
    star.draw(ctx);
    if (star.isDone()) stars.splice(i, 1);
  }
}

// --- Star Generator ---
function createStar() {
  if (dots.length < 2 || stars.length >= maxStars) return;

  let startIndex = Math.floor(Math.random() * dots.length);
  let endIndex;
  do {
    endIndex = Math.floor(Math.random() * dots.length);
  } while (endIndex === startIndex);

  const star = new FallingStar(dots[startIndex], dots[endIndex]);
  stars.push(star);
}

function scheduleStar() {
  clearTimeout(starTimer);
  if (reduceMotion.matches || document.hidden) return;

  starTimer = setTimeout(() => {
    createStar();
    scheduleStar();
  }, randomBetween(400, 2200));
}

function startAnimation() {
  if (!ctx || reduceMotion.matches || animationFrameId !== null) return;

  lastFrameTime = performance.now();
  animationFrameId = requestAnimationFrame(animate);
  scheduleStar();
}

function stopAnimation() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  clearTimeout(starTimer);
  starTimer = null;
}

function handleMotionPreference() {
  stars = [];
  drawBackground(true);

  if (reduceMotion.matches) {
    stopAnimation();
  } else {
    startAnimation();
  }
}

// --- Init ---
window.addEventListener('load', () => {
  resizeCanvas();
  startAnimation();
});

window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(resizeCanvas, 200);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAnimation();
  } else {
    startAnimation();
  }
});

reduceMotion.addEventListener('change', handleMotionPreference);

const timelineItems = document.querySelectorAll('.timeline-item');
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// --- Intersection Observer for Fade-in Animation ---
if ('IntersectionObserver' in window && timelineItems.length > 0) {
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.2 // 20% of the item must be visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, observerOptions);

  document.documentElement.classList.add('timeline-animations');
  timelineItems.forEach(item => observer.observe(item));
}


