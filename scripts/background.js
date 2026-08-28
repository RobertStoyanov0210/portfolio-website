const DOT_SPACING = 55;
const DOT_RADIUS = 1;
const MAX_STARS = 4;
const TARGET_FRAME_DURATION = 1000 / 30;

let canvas;
let context;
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

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function getThemeValue(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

class FallingStar {
  constructor(start, end) {
    this.start = start;
    this.end = end;
    this.current = { ...start };
    this.previous = { ...start };
    this.color = `hsl(${Math.floor(Math.random() * 360)}, 100%, ${getThemeValue('--star-lightness', '70%')})`;
    this.progress = 0;
    this.speed = randomBetween(0.3, 1.2);
  }

  update(deltaSeconds) {
    this.previous.x = this.current.x;
    this.previous.y = this.current.y;
    this.progress += this.speed * deltaSeconds;

    const progress = Math.min(this.progress, 1);
    this.current.x = this.start.x + (this.end.x - this.start.x) * progress;
    this.current.y = this.start.y + (this.end.y - this.start.y) * progress;
  }

  draw() {
    context.beginPath();
    context.moveTo(this.previous.x, this.previous.y);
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

function drawBackground(reset = false) {
  if (!context) return;

  context.fillStyle = reset
    ? getThemeValue('--canvas-background', '#101010')
    : getThemeValue('--canvas-trail', 'rgba(16, 16, 16, 0.2)');

  if (reset) context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  context.fillStyle = getThemeValue('--dot-color', 'rgba(255, 255, 255, 0.3)');
  dots.forEach((dot) => {
    context.beginPath();
    context.arc(dot.x, dot.y, DOT_RADIUS, 0, 2 * Math.PI);
    context.fill();
  });
}

function resizeCanvas() {
  if (!context) return;

  canvasWidth = document.documentElement.clientWidth;
  canvasHeight = document.documentElement.clientHeight;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(canvasWidth * pixelRatio);
  canvas.height = Math.round(canvasHeight * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  dots = generateDots(canvasWidth, canvasHeight);
  drawBackground(true);
}

function animate(timestamp) {
  animationFrameId = requestAnimationFrame(animate);

  const elapsed = timestamp - lastFrameTime;
  if (elapsed < TARGET_FRAME_DURATION) return;

  lastFrameTime = timestamp - (elapsed % TARGET_FRAME_DURATION);
  drawBackground();

  for (let index = stars.length - 1; index >= 0; index -= 1) {
    const star = stars[index];
    star.update(elapsed / 1000);
    star.draw();

    if (star.isDone()) stars.splice(index, 1);
  }
}

function createStar() {
  if (dots.length < 2 || stars.length >= MAX_STARS) return;

  const startIndex = Math.floor(Math.random() * dots.length);
  let endIndex;

  do {
    endIndex = Math.floor(Math.random() * dots.length);
  } while (endIndex === startIndex);

  stars.push(new FallingStar(dots[startIndex], dots[endIndex]));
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
  if (!context || reduceMotion.matches || animationFrameId !== null) return;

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

  if (reduceMotion.matches) stopAnimation();
  else startAnimation();
}

function start() {
  resizeCanvas();
  startAnimation();
}

export function refreshBackground() {
  stars = [];
  resizeCanvas();
}

export function initBackground() {
  if (initialized) return;

  canvas = document.getElementById('background-canvas');
  context = canvas?.getContext('2d');
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  initialized = true;

  if (!context) return;

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });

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
