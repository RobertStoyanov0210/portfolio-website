# rstoyanov.com

Personal portfolio of Robert Stoyanov. Plain HTML, CSS and JavaScript modules, no build step.

## Structure

| Path | What it does |
| --- | --- |
| `index.html` | All page content (English) plus the icon sprite, SEO metadata and an import map |
| `style.css` | Styles. Shared values (radii, transitions, focus ring, tap size) are CSS custom properties in `:root` |
| `script.js` | Entry module, calls `initSite()` |
| `scripts/site.js` | Wires the features together |
| `scripts/i18n.js` | Generic translator: `data-i18n`, `data-i18n-aria-label`, `data-i18n-content` |
| `scripts/translations.js` | Bulgarian strings (English comes from the HTML) |
| `scripts/preferences.js` | Language and theme toggles, saved choices, system theme |
| `scripts/background.js` | Animated dot-grid canvas |
| `scripts/timeline.js` | Reveal-on-scroll for timeline entries |
| `ognishte/index.html` | "Каменно огнище", a self-contained idle game served at /ognishte/ (prototype, noindex). Saves to localStorage |

## Common edits

- **Add an icon:** add a `<symbol id="icon-NAME" viewBox="...">` to the sprite at the top of `<body>`, then use `<svg class="icon" aria-hidden="true"><use href="#icon-NAME" /></svg>`.
- **Add translatable text:** put `data-i18n="key"` on the element (English text stays in the HTML) and add `key` to `translations.bg`.
- **Deploy:** replace the date in every `?v=` in `index.html` (stylesheet and import map) so browsers fetch the new files. The server caches JS for 10 days.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. ES modules don't load from `file://`.
