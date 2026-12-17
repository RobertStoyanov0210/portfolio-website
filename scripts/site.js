import { initBackground, refreshBackground } from './background.js';
import { initCurrentYear } from './current-year.js';
import { initPlanets } from './planets.js';
import { initPreferences } from './preferences.js';
import { initTimeline } from './timeline.js';

export function initSite() {
  initCurrentYear();
  initBackground();
  initPreferences({ onThemeChange: refreshBackground });
  initTimeline();
  initPlanets();
}
