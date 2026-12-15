import { translations } from './translations.js';

export const LANGUAGES = ['en', 'bg'];

// Each binding says how to find translatable elements and how to read/write their text.
// English source text lives in the HTML, so it is captured from the page on start.
const attributeBinding = (attribute, datasetKey) => ({
  selector: `[data-i18n-${attribute}]`,
  key: (element) => element.dataset[datasetKey],
  read: (element) => element.getAttribute(attribute),
  write: (element, value) => element.setAttribute(attribute, value)
});

const BINDINGS = [
  {
    selector: '[data-i18n]',
    key: (element) => element.dataset.i18n,
    read: (element) => element.textContent.trim().replace(/\s+/g, ' '),
    write: (element, value) => { element.textContent = value; }
  },
  attributeBinding('aria-label', 'i18nAriaLabel'),
  attributeBinding('content', 'i18nContent')
];

export function createTranslator(root = document) {
  const english = { ...translations.en, title: document.title };
  const targets = [];

  for (const binding of BINDINGS) {
    for (const element of root.querySelectorAll(binding.selector)) {
      const key = binding.key(element);
      english[key] ??= binding.read(element);
      targets.push({ element, key, write: binding.write });
    }
  }

  let language = 'en';

  const translate = (key) =>
    (language === 'en' ? undefined : translations[language]?.[key]) ?? english[key] ?? key;

  function setLanguage(nextLanguage) {
    language = LANGUAGES.includes(nextLanguage) ? nextLanguage : 'en';
    document.documentElement.lang = language;
    document.title = translate('title');
    targets.forEach(({ element, key, write }) => write(element, translate(key)));
  }

  return {
    translate,
    setLanguage,
    get language() {
      return language;
    }
  };
}
