document.querySelector('.current-year').textContent = new Date().getFullYear();

const translations = {
  en: {
    title: 'Robert Stoyanov | Portfolio',
    status: 'Online',
    hero: "Hey, I'm Robert.<br><span>I speak technology, but I think about people.</span>",
    intro: 'I enjoy connecting people with tools and systems that make their everyday work simpler, clearer and more effective.',
    experience: 'Experience',
    hr_title: 'HR Technology Specialist @ OJB Shalom',
    hr_1: "Created and maintained the organization's internal <strong>intranet</strong> for news, employee information, shared resources, and internal communication.",
    hr_2: 'Led the implementation of a new <strong>employee leave management platform</strong>, including requirements gathering, testing, feedback, and coordination with the external development team.',
    hr_3: 'Managed <strong>Google Workspace</strong>, employee accounts and access, onboarding and offboarding processes, as well as IT equipment inventory and allocation.',
    hr_4: "Supported the organization's day-to-day technology needs, including Wi-Fi, software, internal tools, vendors, and troubleshooting.",
    hr_5: 'Continuously improved internal workflows by identifying repetitive or unclear processes and finding simpler ways to handle them.',
    office_title: 'Office Assistant @ OJB Shalom',
    office_1: 'I helped plan and manage events for over 250 people, making sure everything ran smoothly.',
    office_2: 'I kept track of supplies, scheduled rooms, and helped coordinate staff for different projects.',
    education_title: 'Bachelor in Computer Science @ New Bulgarian University',
    web_title: 'Web Developer @ Hlebarov.com',
    web_1: 'I built WordPress websites from scratch, tailoring them to each client.',
    web_2: 'I added custom features using PHP and JavaScript to meet client needs.',
    web_3: 'I worked directly with clients to understand their vision and make decisions together.',
    leadership_title: 'Leadership Program via Adraha College',
    leadership_text: 'This two-year program helped me grow personally and learn to lead. I planned and ran creative activities for a Jewish summer camp, with a strong focus on teamwork and thinking outside the box.',
    tech_heading: 'Tech <small>(used in 10+ projects)</small>',
    volunteering: 'Volunteering',
    humanitarian_title: 'Humanitarian Support at Harmanli Refugee Center',
    humanitarian_text: 'I volunteered at the Harmanli Refugee Center, helping with food distribution and translating between Bulgarians and Americans. I also translated for a team building a kitchen for children in Cherven Bryag.',
    church_date: '2021 - Present',
    church_title: 'Tech Team Member @ First Baptist Church, Sofia',
    church_text: 'Since 2021, I have served on the tech team at First Baptist Church in Sofia. I operate cameras during Sunday services and other live events, coordinate a team of two to four camera operators, and manage livestreams on YouTube and Facebook. This volunteer work has strengthened my technical and coordination skills while allowing me to contribute meaningfully to my community.',
    dance_title: 'Dance Teacher @ ORT School',
    dance_1: 'I taught Jewish dances to children from first to fourth grade in after-school activities.',
    dance_2: 'I helped them prepare and present their skills at the end-of-school concert.',
    footer: 'Robert Stoyanov — Thanks for stopping by!'
  },
  bg: {
    title: 'Робърт Стоянов | Портфолио',
    status: 'Онлайн',
    hero: 'Здравейте, аз съм Робърт.<br><span>Говоря езика на технологиите, но мисля за хората.</span>',
    intro: 'Обичам да свързвам хората с инструменти и системи, които правят ежедневната им работа по-лесна, по-ясна и по-ефективна.',
    experience: 'Опит',
    hr_title: 'Специалист по HR технологии @ ОЕБ „Шалом“',
    hr_1: 'Създадох и поддържах вътрешния <strong>интранет</strong> на организацията за новини, информация за служителите, споделени ресурси и вътрешна комуникация.',
    hr_2: 'Ръководех внедряването на нова <strong>платформа за управление на отпуските</strong>, включително събиране на изисквания, тестване, обратна връзка и координация с външния екип за разработка.',
    hr_3: 'Администрирах <strong>Google Workspace</strong>, служебни акаунти и достъпи, процеси по назначаване и напускане, както и инвентаризацията и разпределението на IT техника.',
    hr_4: 'Подпомагах ежедневните технологични нужди на организацията, включително Wi-Fi, софтуер, вътрешни инструменти, доставчици и отстраняване на технически проблеми.',
    hr_5: 'Подобрявах вътрешните работни процеси, като откривах повтарящи се или неясни дейности и намирах по-лесни начини за изпълнението им.',
    office_title: 'Офис асистент @ ОЕБ „Шалом“',
    office_1: 'Помагах при планирането и организирането на събития с над 250 участници и следях всичко да протича гладко.',
    office_2: 'Следях наличностите, графика на помещенията и координацията на екипи за различни проекти.',
    education_title: 'Бакалавър по компютърни науки @ Нов български университет',
    web_title: 'Уеб разработчик @ Hlebarov.com',
    web_1: 'Създавах WordPress сайтове от нулата, съобразени с нуждите на всеки клиент.',
    web_2: 'Разработвах допълнителни функционалности с PHP и JavaScript според изискванията на клиентите.',
    web_3: 'Комуникирах директно с клиентите, за да разбера визията им и да вземаме решения заедно.',
    leadership_title: 'Лидерска програма към Adraha College',
    leadership_text: 'Тази двугодишна програма ми помогна да се развия личностно и да изградя лидерски умения. Планирах и провеждах творчески занимания в еврейски летен лагер с фокус върху екипната работа и нестандартното мислене.',
    tech_heading: 'Технологии <small>(използвани в над 10 проекта)</small>',
    volunteering: 'Доброволчество',
    humanitarian_title: 'Хуманитарна помощ в бежанския център в Харманли',
    humanitarian_text: 'Доброволствах в бежанския център в Харманли, където помагах при раздаването на храна и превеждах между българи и американци. Превеждах и на екип, който изграждаше кухня за деца в Червен бряг.',
    church_date: '2021 - досега',
    church_title: 'Част от техническия екип @ Първа баптистка църква, София',
    church_text: 'От 2021 г. служа в техническия екип на Първа баптистка църква в София. Работя с камери по време на неделни служби и други събития на живо, координирам екип от двама до четирима оператори и управлявам излъчванията в YouTube и Facebook. Тази доброволческа дейност разви техническите и организационните ми умения и ми дава възможност да допринасям за общността си.',
    dance_title: 'Учител по танци @ училище ОРТ',
    dance_1: 'Преподавах еврейски танци на деца от първи до четвърти клас в извънкласни занимания.',
    dance_2: 'Подготвях децата да представят наученото на концерта в края на учебната година.',
    footer: 'Робърт Стоянов — Благодаря, че разгледахте сайта ми!'
  }
};

const root = document.documentElement;
const languageToggle = document.getElementById('language-toggle');
const themeToggle = document.getElementById('theme-toggle');

const planetCursors = [
  {
    name: 'earth',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="25" fill="#2f9aff" stroke="#092c4c" stroke-width="3"/>
      <path d="M15 23c4-7 10-12 18-15l5 6-3 7-8 2-4 7-7-2-1-5Zm22 2 9-5c5 4 9 10 10 17l-8 3-6-4-7-2 2-9ZM20 36l8-3 7 5-2 9-8 7c-6-2-11-7-14-13l9-5Zm20 7 8-2 5 4c-3 5-8 9-14 11l-3-6 4-7Z" fill="#48c774"/>
      <path d="M20 15c8-5 20-4 28 2" fill="none" stroke="#aee6ff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>
    </svg>`
  },
  {
    name: 'saturn',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <ellipse cx="32" cy="33" rx="29" ry="10" fill="none" stroke="#d8aa5f" stroke-width="7" transform="rotate(-14 32 33)"/>
      <circle cx="32" cy="31" r="19" fill="#e8c779" stroke="#6e522b" stroke-width="2.5"/>
      <path d="M17 24h30M14 31h36M18 38h28" stroke="#b9824b" stroke-width="3" opacity=".65"/>
      <path d="M7 40c12 5 32 1 48-10" fill="none" stroke="#f2d99b" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'jupiter',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <defs><clipPath id="jupiter-clip"><circle cx="32" cy="32" r="25"/></clipPath></defs>
      <circle cx="32" cy="32" r="25" fill="#e6c29f" stroke="#654534" stroke-width="3"/>
      <g clip-path="url(#jupiter-clip)">
        <path d="M5 17h54M4 25h56M4 34h56M5 44h54M9 51h46" stroke="#a96845" stroke-width="4" opacity=".72"/>
        <path d="M4 21h56M4 39h56M8 48h48" stroke="#f4dfbd" stroke-width="3"/>
        <ellipse cx="44" cy="39" rx="8" ry="5" fill="#c84f38"/>
      </g>
    </svg>`
  },
  {
    name: 'venus',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="25" fill="#e5a83b" stroke="#69411e" stroke-width="3"/>
      <path d="M11 22c12-8 28-8 42 0M8 31c15-7 33-5 48 3M11 43c13-6 27-5 42 1" fill="none" stroke="#ffd881" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <path d="M19 14c5 3 8 6 9 10M38 39c5 3 8 7 9 12" fill="none" stroke="#b96c2d" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'mars',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="25" fill="#d9543f" stroke="#64271f" stroke-width="3"/>
      <path d="M14 22c8-6 21-9 34-3M13 42c10 5 25 6 38-2" fill="none" stroke="#f07a54" stroke-width="4" opacity=".7"/>
      <circle cx="23" cy="27" r="5" fill="#a63b30"/><circle cx="43" cy="39" r="7" fill="#a63b30"/><circle cx="39" cy="19" r="3" fill="#8d3029"/>
      <circle cx="21" cy="25" r="2" fill="#f18a66"/><circle cx="40" cy="36" r="3" fill="#e66f55"/>
    </svg>`
  },
  {
    name: 'neptune',
    size: 48,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="25" fill="#295dd7" stroke="#122a70" stroke-width="3"/>
      <path d="M9 22c14 5 31 4 46-1M8 34c15-4 32-3 48 2M13 46c11-3 25-2 38 1" fill="none" stroke="#69a6ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="43" cy="29" rx="7" ry="4" fill="#173d9b"/>
      <path d="M19 14c8-4 18-4 26 0" fill="none" stroke="#b9dcff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
    </svg>`
  },
  {
    name: 'sun',
    size: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 64 64">
      <g stroke="#ffb300" stroke-width="4" stroke-linecap="round">
        <path d="M32 3v8M32 53v8M3 32h8M53 32h8M11 11l6 6M47 47l6 6M53 11l-6 6M17 47l-6 6"/>
      </g>
      <circle cx="32" cy="32" r="20" fill="#ffd43b" stroke="#f08c00" stroke-width="3"/>
      <circle cx="26" cy="25" r="8" fill="#fff3a6" opacity=".65"/>
      <path d="M19 39c8 5 18 5 26 0" fill="none" stroke="#f59f00" stroke-width="3" stroke-linecap="round" opacity=".75"/>
    </svg>`
  }
];

let planetCursorIndex = 0;

function applyPlanetCursor() {
  const planet = planetCursors[planetCursorIndex];
  const hotspot = Math.round(planet.size / 2);
  const encodedSvg = encodeURIComponent(planet.svg);

  root.style.setProperty('--planet-cursor', `url("data:image/svg+xml,${encodedSvg}") ${hotspot} ${hotspot}`);
  root.dataset.cursorPlanet = planet.name;
}

document.addEventListener('click', () => {
  planetCursorIndex = (planetCursorIndex + 1) % planetCursors.length;
  applyPlanetCursor();
});

applyPlanetCursor();

function getSavedPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works when storage is unavailable.
  }
}

let currentLanguage = getSavedPreference('portfolio-language', 'bg');
let currentTheme = getSavedPreference('portfolio-theme', 'dark');

if (!translations[currentLanguage]) currentLanguage = 'bg';
if (!['dark', 'light'].includes(currentTheme)) currentTheme = 'dark';

function updateControlLabels() {
  const isBulgarian = currentLanguage === 'bg';
  const isDark = currentTheme === 'dark';
  const languageLabel = languageToggle?.querySelector('.control-label');
  const controls = document.querySelector('.site-controls');

  if (languageLabel) languageLabel.textContent = isBulgarian ? 'EN' : 'BG';
  if (controls) controls.setAttribute('aria-label', isBulgarian ? 'Настройки на сайта' : 'Site preferences');

  if (languageToggle) {
    const label = isBulgarian ? 'Превключи на английски' : 'Switch to Bulgarian';
    languageToggle.setAttribute('aria-label', label);
    languageToggle.title = label;
  }

  if (themeToggle) {
    const label = isBulgarian
      ? (isDark ? 'Превключи към светла тема' : 'Превключи към тъмна тема')
      : (isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : 'bg';
  root.lang = currentLanguage;
  document.title = translations[currentLanguage].title;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18n];
    if (value) element.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const value = translations[currentLanguage][element.dataset.i18nHtml];
    if (value) element.innerHTML = value;
  });

  savePreference('portfolio-language', currentLanguage);
  updateControlLabels();
}

function applyTheme(theme, redraw = true) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  root.dataset.theme = currentTheme;
  savePreference('portfolio-theme', currentTheme);
  updateControlLabels();

  if (redraw) {
    stars = [];
    resizeCanvas();
  }
}

languageToggle?.addEventListener('click', () => {
  applyLanguage(currentLanguage === 'bg' ? 'en' : 'bg');
});

themeToggle?.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

applyTheme(currentTheme, false);
applyLanguage(currentLanguage);

const canvas = document.getElementById('background-canvas');
const ctx = canvas?.getContext('2d');

const dotSpacing = 55;
const dotRadius = 1;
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

function getThemeValue(name, fallback) {
  return getComputedStyle(root).getPropertyValue(name).trim() || fallback;
}

// --- Star Class ---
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
    ctx.fillStyle = getThemeValue('--canvas-background', '#101010');
  } else {
    ctx.fillStyle = getThemeValue('--canvas-trail', 'rgba(16, 16, 16, 0.2)');
  }
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.fillStyle = getThemeValue('--dot-color', 'rgba(255, 255, 255, 0.3)');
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


