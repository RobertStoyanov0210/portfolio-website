// Two "planets" that link to Rob's other sites. CSS keeps them in place and makes them sway a little;
// this script only handles touch: the first tap (or a press and hold) shows where a planet leads,
// the next tap follows the link.

function setActive(planet, active) {
  planet.classList.toggle('planet--active', active);
}

export function initPlanets() {
  const planets = [...document.querySelectorAll('.planet')];

  for (const planet of planets) {
    let wasActive;

    planet.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse') wasActive = planet.classList.contains('planet--active');
    });
    planet.addEventListener('pointerup', (event) => {
      if (event.pointerType !== 'mouse' && !wasActive) setActive(planet, true);
    });
    planet.addEventListener('click', (event) => {
      if (wasActive === false) event.preventDefault();
      wasActive = undefined;
    });
    planet.addEventListener('contextmenu', (event) => event.preventDefault());
  }

  // A touch anywhere else hides the labels again.
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    for (const planet of planets) if (!planet.contains(event.target)) setActive(planet, false);
  });
}
