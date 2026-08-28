export function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');

  if (!('IntersectionObserver' in window) || items.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
  });

  document.documentElement.classList.add('timeline-animations');
  items.forEach((item) => observer.observe(item));
}
