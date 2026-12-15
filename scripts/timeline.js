// Fades timeline entries in the first time they scroll into view.
export function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (items.length === 0 || reduceMotion || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });

  document.documentElement.classList.add('timeline-animations');
  items.forEach((item) => observer.observe(item));
}
