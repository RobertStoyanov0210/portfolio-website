import { createTranslator, LANGUAGES } from './i18n.js';
import { getPreference, savePreference } from './storage.js';

// Keep these keys in sync with the inline script in index.html's <head>.
const LANGUAGE_KEY = 'portfolio-language';
const THEME_KEY = 'portfolio-theme';
const THEMES = ['dark', 'light'];

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const browserLanguage = () => (navigator.language?.toLowerCase().startsWith('bg') ? 'bg' : 'en');
const otherOf = (value, [first, second]) => (value === first ? second : first);

export function initPreferences({ onThemeChange = () => {} } = {}) {
  const root = document.documentElement;
  const i18n = createTranslator();
  const languageToggle = document.getElementById('language-toggle');
  const languageLabel = languageToggle?.querySelector('.control-label');
  const themeToggle = document.getElementById('theme-toggle');
  const themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');
  const systemLight = window.matchMedia('(prefers-color-scheme: light)');

  // The head script already picked the theme, so read it back instead of deciding twice.
  let theme = pick(root.dataset.theme, THEMES, 'dark');
  const language = pick(getPreference(LANGUAGE_KEY), LANGUAGES, browserLanguage());

  function updateControls() {
    if (languageLabel) languageLabel.textContent = otherOf(i18n.language, LANGUAGES).toUpperCase();
    if (languageToggle) languageToggle.title = languageToggle.getAttribute('aria-label');

    if (themeToggle) {
      const label = i18n.translate(theme === 'dark' ? 'theme_light_label' : 'theme_dark_label');
      themeToggle.setAttribute('aria-label', label);
      themeToggle.title = label;
    }
  }

  function syncThemeColor() {
    const color = getComputedStyle(root).getPropertyValue('--canvas-background').trim();
    themeColorMetas.forEach((meta) => { meta.content = color; });
  }

  function applyLanguage(nextLanguage) {
    i18n.setLanguage(nextLanguage);
    updateControls();
    root.classList.remove('i18n-pending');
  }

  function applyTheme(nextTheme) {
    if (nextTheme === theme) return;

    theme = nextTheme;
    root.dataset.theme = theme;
    updateControls();
    syncThemeColor();
    onThemeChange();
  }

  languageToggle?.addEventListener('click', () => {
    const next = otherOf(i18n.language, LANGUAGES);
    savePreference(LANGUAGE_KEY, next);
    applyLanguage(next);
  });

  themeToggle?.addEventListener('click', () => {
    const next = otherOf(theme, THEMES);
    savePreference(THEME_KEY, next);
    applyTheme(next);
  });

  // Follow the operating system's theme until the visitor picks one on the site.
  systemLight.addEventListener('change', (event) => {
    if (!getPreference(THEME_KEY)) applyTheme(event.matches ? 'light' : 'dark');
  });

  applyLanguage(language);
  syncThemeColor();
}
