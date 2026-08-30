import { bulgarianTranslations } from './translations.js';
import { getPreference, savePreference } from './storage.js';

const LANGUAGE_KEY = 'portfolio-language';
const THEME_KEY = 'portfolio-theme';

export function initPreferences({ onThemeChange = () => {} } = {}) {
  const root = document.documentElement;
  const languageToggle = document.getElementById('language-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const englishThemeLabels = {
    light: themeToggle?.getAttribute('aria-label'),
    dark: themeToggle?.dataset.darkLabel
  };
  const englishTitle = document.title;
  const textContent = [...document.querySelectorAll('[data-i18n]')].map((element) => ({
    element,
    key: element.dataset.i18n,
    english: element.textContent.trim()
  }));
  const ariaLabels = [...document.querySelectorAll('[data-i18n-aria-label]')].map((element) => ({
    element,
    key: element.dataset.i18nAriaLabel,
    english: element.getAttribute('aria-label')
  }));

  let language = getPreference(LANGUAGE_KEY, 'bg');
  let theme = getPreference(THEME_KEY, 'dark');

  if (!['bg', 'en'].includes(language)) language = 'bg';
  if (!['dark', 'light'].includes(theme)) theme = 'dark';

  function updateLabels() {
    const isBulgarian = language === 'bg';
    const isDark = theme === 'dark';
    const languageLabel = languageToggle?.querySelector('.control-label');

    if (languageLabel) languageLabel.textContent = isBulgarian ? 'EN' : 'BG';

    if (languageToggle) {
      languageToggle.title = languageToggle.getAttribute('aria-label');
    }

    if (themeToggle) {
      const label = isBulgarian
        ? bulgarianTranslations[isDark ? 'theme_light_label' : 'theme_dark_label']
        : englishThemeLabels[isDark ? 'light' : 'dark'];

      themeToggle.setAttribute('aria-label', label);
      themeToggle.title = label;
    }
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage === 'en' ? 'en' : 'bg';
    root.lang = language;
    document.title = language === 'bg' ? bulgarianTranslations.title : englishTitle;

    textContent.forEach(({ element, key, english }) => {
      element.textContent = language === 'bg' ? (bulgarianTranslations[key] ?? english) : english;
    });

    ariaLabels.forEach(({ element, key, english }) => {
      element.setAttribute(
        'aria-label',
        language === 'bg' ? (bulgarianTranslations[key] ?? english) : english
      );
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
