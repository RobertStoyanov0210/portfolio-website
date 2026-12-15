const DOT_SPACING = 55;
const DOT_RADIUS = 1;
const MAX_STARS = 4;
const TARGET_FRAME_DURATION = 1000 / 30;

let canvas;
let context;
let staticCanvas;
let staticContext;
let reduceMotion;
let dots = [];
let stars = [];
let canvasWidth = 0;
let canvasHeight = 0;
let animationFrameId = null;
let starTimer = null;
let lastFrameTime = 0;
let resizeTimeout;
let initialized = false;
let themeColors = {
  background: '#101010',
  dot: 'rgba(255, 255, 255, 0.3)',
  starLightness: '70%'
};

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function refreshThemeColors() {
  const styles = getComputedStyle(document.documentElement);

  themeColors = {
    background: styles.getPropertyValue('--canvas-background').trim() || '#101010',
    dot: styles.getPropertyValue('--dot-color').trim() || 'rgba(255, 255, 255, 0.3)',
    starLightness: styles.getPropertyValue('--star-lightness').trim() || '70%'
  };
}

class FallingStar {
  constructor(start, end) {
    this.start = start;
    this.end = end;
    this.current = { ...start };
    this.color = `hsl(${Math.floor(Math.random() * 360)}, 100%, ${themeColors.starLightness})`;
    this.progress = 0;
    this.speed = randomBetween(0.3, 1.2);
  }

  update(deltaSeconds) {
    this.progress += this.speed * deltaSeconds;

    const progress = Math.min(this.progress, 1);
    this.current.x = this.start.x + (this.end.x - this.start.x) * progress;
    this.current.y = this.start.y + (this.end.y - this.start.y) * progress;
  }

  draw() {
    const trailProgress = Math.max(0, Math.min(this.progress, 1) - 0.08);
    const trailX = this.start.x + (this.end.x - this.start.x) * trailProgress;
    const trailY = this.start.y + (this.end.y - this.start.y) * trailProgress;

    context.beginPath();
    context.moveTo(trailX, trailY);
    context.lineTo(this.current.x, this.current.y);
    context.strokeStyle = this.color;
    context.lineWidth = 2;
    context.stroke();
  }

  isDone() {
    return this.progress >= 1;
  }
}

function generateDots(width, height) {
  const nextDots = [];

  for (let y = DOT_SPACING / 2; y < height; y += DOT_SPACING) {
    for (let x = DOT_SPACING / 2; x < width; x += DOT_SPACING) {
      nextDots.push({ x, y });
    }
  }

  return nextDots;
}

function renderStaticBackground() {
  if (!staticContext) return;

  staticContext.fillStyle = themeColors.background;
  staticContext.fillRect(0, 0, canvasWidth, canvasHeight);
  staticContext.fillStyle = themeColors.dot;
  dots.forEach((dot) => {
    staticContext.beginPath();
    staticContext.arc(dot.x, dot.y, DOT_RADIUS, 0, 2 * Math.PI);
    staticContext.fill();
  });
}

function drawStaticBackground() {
  if (!context || !staticCanvas) return;

  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(staticCanvas, 0, 0);
  context.restore();
}

let pixelRatio = 1;

function resizeCanvas({ force = false } = {}) {
  if (!context) return;

  const nextWidth = document.documentElement.clientWidth;
  const nextHeight = document.documentElement.clientHeight;
  const nextPixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  // Mobile browsers fire resize while scrolling; skip the rebuild when nothing changed.
  if (!force && nextWidth === canvasWidth && nextHeight === canvasHeight && nextPixelRatio === pixelRatio) return;

  canvasWidth = nextWidth;
  canvasHeight = nextHeight;
  pixelRatio = nextPixelRatio;

  canvas.width = Math.round(canvasWidth * pixelRatio);
  canvas.height = Math.round(canvasHeight * pixelRatio);
  staticCanvas.width = canvas.width;
  staticCanvas.height = canvas.height;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  staticContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  dots = generateDots(canvasWidth, canvasHeight);
  stars = [];
  renderStaticBackground();
  drawStaticBackground();
}

function animate(timestamp) {
  const elapsed = timestamp - lastFrameTime;
  if (elapsed < TARGET_FRAME_DURATION) {
    animationFrameId = requestAnimationFrame(animate);
    return;
  }

  lastFrameTime = timestamp - (elapsed % TARGET_FRAME_DURATION);
  drawStaticBackground();

  for (let index = stars.length - 1; index >= 0; index -= 1) {
    const star = stars[index];
    star.update(elapsed / 1000);

    if (star.isDone()) stars.splice(index, 1);
    else star.draw();
  }

  if (stars.length > 0) animationFrameId = requestAnimationFrame(animate);
  else animationFrameId = null;
}

function startFrameLoop() {
  if (animationFrameId !== null || stars.length === 0) return;

  lastFrameTime = performance.now();
  animationFrameId = requestAnimationFrame(animate);
}

function createStar() {
  if (dots.length < 2 || stars.length >= MAX_STARS) return;

  const startIndex = Math.floor(Math.random() * dots.length);
  let endIndex;

  do {
    endIndex = Math.floor(Math.random() * dots.length);
  } while (endIndex === startIndex);

  stars.push(new FallingStar(dots[startIndex], dots[endIndex]));
  startFrameLoop();
}

function scheduleStar() {
  clearTimeout(starTimer);
  if (reduceMotion.matches || document.hidden) return;

  starTimer = setTimeout(() => {
    starTimer = null;
    createStar();
    scheduleStar();
  }, randomBetween(400, 2200));
}

function startAnimation() {
  if (!context || reduceMotion.matches || document.hidden) return;

  startFrameLoop();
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
  stopAnimation();
  drawStaticBackground();

  if (!reduceMotion.matches) startAnimation();
}

// Called after a theme change: only the colors change, so repaint without rebuilding the grid.
export function refreshBackground() {
  if (!context) return;

  refreshThemeColors();
  renderStaticBackground();
  drawStaticBackground();
}

export function initBackground() {
  if (initialized) return;

  canvas = document.getElementById('background-canvas');
  context = canvas?.getContext('2d');
  staticCanvas = document.createElement('canvas');
  staticContext = staticCanvas.getContext('2d');
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  initialized = true;

  if (!context || !staticContext) return;

  refreshThemeColors();
  resizeCanvas({ force: true });
  startAnimation();

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 200);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });

  reduceMotion.addEventListener('change', handleMotionPreference);
}
