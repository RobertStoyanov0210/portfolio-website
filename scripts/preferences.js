import { translations } from './translations.js';
import { getPreference, savePreference } from './storage.js';

const LANGUAGE_KEY = 'portfolio-language';
const THEME_KEY = 'portfolio-theme';

export function initPreferences({ onThemeChange = () => {} } = {}) {
  const root = document.documentElement;
  const languageToggle = document.getElementById('language-toggle');
  const themeToggle = document.getElementById('theme-toggle');

  let language = getPreference(LANGUAGE_KEY, 'bg');
  let theme = getPreference(THEME_KEY, 'dark');

  if (!translations[language]) language = 'bg';
  if (!['dark', 'light'].includes(theme)) theme = 'dark';

  function updateLabels() {
    const isBulgarian = language === 'bg';
    const isDark = theme === 'dark';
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

  function applyLanguage(nextLanguage) {
    language = translations[nextLanguage] ? nextLanguage : 'bg';
    root.lang = language;
    document.title = translations[language].title;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (value) element.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const value = translations[language][element.dataset.i18nHtml];
      if (value) element.innerHTML = value;
    });

    savePreference(LANGUAGE_KEY, language);
    updateLabels();
  }

  function applyTheme(nextTheme, notify = true) {
    theme = nextTheme === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    savePreference(THEME_KEY, theme);
    updateLabels();

    if (notify) onThemeChange();
  }

  languageToggle?.addEventListener('click', () => {
    applyLanguage(language === 'bg' ? 'en' : 'bg');
  });

  themeToggle?.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });

  applyTheme(theme, false);
  applyLanguage(language);
}
