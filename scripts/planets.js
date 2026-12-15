// Two floating "planets" that link to Rob's other sites. They drift around the viewport,
// bounce off its edges and each other, and show where they lead on hover, focus or touch.

const SPEED = 28; // px per second
const EDGE = 8;   // gap kept between a planet and the viewport edge

let planets = [];
let frameId = null;
let lastTime = 0;
let reduceMotion;

function viewport() {
  return { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight };
}

function place(planet) {
  planet.element.style.transform = `translate3d(${planet.x}px, ${planet.y}px, 0)`;
}

// Keeps the label inside the screen by flipping it to the other side of the planet near an edge.
function positionLabel(planet) {
  const { width, height } = viewport();
  planet.element.classList.toggle('planet--label-left', planet.x + planet.size / 2 > width / 2);
  planet.element.classList.toggle('planet--label-up', planet.y + planet.size / 2 > height - 90);
}

function clamp(planet) {
  const { width, height } = viewport();
  planet.x = Math.min(Math.max(planet.x, EDGE), Math.max(EDGE, width - planet.size - EDGE));
  planet.y = Math.min(Math.max(planet.y, EDGE), Math.max(EDGE, height - planet.size - EDGE));
}

function bounceOffEdges(planet) {
  const { width, height } = viewport();
  const maxX = width - planet.size - EDGE;
  const maxY = height - planet.size - EDGE;

  if (planet.x <= EDGE || planet.x >= maxX) planet.vx = planet.x <= EDGE ? Math.abs(planet.vx) : -Math.abs(planet.vx);
  if (planet.y <= EDGE || planet.y >= maxY) planet.vy = planet.y <= EDGE ? Math.abs(planet.vy) : -Math.abs(planet.vy);
  clamp(planet);
}

// Equal-mass elastic bounce: swap the velocity components along the line between the centers.
function bounceOffEachOther(a, b) {
  const dx = (b.x + b.size / 2) - (a.x + a.size / 2);
  const dy = (b.y + b.size / 2) - (a.y + a.size / 2);
  const distance = Math.hypot(dx, dy) || 1;
  const minDistance = (a.size + b.size) / 2;
  if (distance >= minDistance) return;

  const nx = dx / distance;
  const ny = dy / distance;
  const relative = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (relative > 0) {
    a.vx -= relative * nx; a.vy -= relative * ny;
    b.vx += relative * nx; b.vy += relative * ny;
  }

  const push = (minDistance - distance) / 2;
  a.x -= nx * push; a.y -= ny * push;
  b.x += nx * push; b.y += ny * push;
}

function step(time) {
  const seconds = Math.min((time - lastTime) / 1000, 0.1);
  lastTime = time;

  for (const planet of planets) {
    if (planet.paused) continue;
    planet.x += planet.vx * seconds;
    planet.y += planet.vy * seconds;
    bounceOffEdges(planet);
  }
  for (let i = 0; i < planets.length; i += 1) {
    for (let j = i + 1; j < planets.length; j += 1) bounceOffEachOther(planets[i], planets[j]);
  }
  for (const planet of planets) {
    clamp(planet);
    place(planet);
    positionLabel(planet);
  }

  frameId = requestAnimationFrame(step);
}

function start() {
  if (frameId !== null || reduceMotion.matches || document.hidden) return;
  lastTime = performance.now();
  frameId = requestAnimationFrame(step);
}

function stop() {
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
}

function setActive(planet, active) {
  planet.paused = active;
  planet.element.classList.toggle('planet--active', active);
  positionLabel(planet);
}

function bindInteractions(planet) {
  const { element } = planet;
  element.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') setActive(planet, true); });
  element.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') setActive(planet, false); });
  element.addEventListener('focus', () => setActive(planet, true));
  element.addEventListener('blur', () => setActive(planet, false));

  // Touch: the first tap (or a press and hold) shows where the planet leads, the next tap follows the link.
  element.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') planet.wasActive = planet.element.classList.contains('planet--active');
  });
  element.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'mouse' && !planet.wasActive) setActive(planet, true);
  });
  element.addEventListener('click', (event) => {
    if (planet.wasActive === false) {
      event.preventDefault();
      planet.wasActive = undefined;
    }
  });
  element.addEventListener('contextmenu', (event) => event.preventDefault());
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' && !element.contains(event.target)) setActive(planet, false);
  });
}

export function initPlanets() {
  const elements = [...document.querySelectorAll('.planet')];
  if (!elements.length) return;

  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const { width, height } = viewport();

  planets = elements.map((element, index) => {
    const size = element.offsetWidth || 64;
    const angle = Math.random() * Math.PI * 2;
    const planet = {
      element,
      size,
      // Start in opposite corners so the two planets don't spawn on top of each other.
      x: index % 2 ? width - size - 40 : 40,
      y: index % 2 ? height - size - 60 : height * 0.35,
      vx: Math.cos(angle) * SPEED,
      vy: Math.sin(angle) * SPEED,
      paused: false
    };
    clamp(planet);
    place(planet);
    positionLabel(planet);
    bindInteractions(planet);
    element.classList.add('planet--ready');
    return planet;
  });

  start();
  window.addEventListener('resize', () => planets.forEach((planet) => { clamp(planet); place(planet); positionLabel(planet); }));
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener('change', () => (reduceMotion.matches ? stop() : start()));
}
