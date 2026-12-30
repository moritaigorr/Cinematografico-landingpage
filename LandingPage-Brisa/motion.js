(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.manifesto > div, .moment-image, .moment-copy, .section-head, .flavor-item, .closing > :not(.closing-star):not(.fluid-shape)'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  targets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
    target.addEventListener('focusin', () => {
      target.classList.add('is-visible');
      observer.unobserve(target);
    }, { once: true });
  });

  reducedMotion.addEventListener('change', (event) => {
    if (!event.matches) return;
    observer.disconnect();
    targets.forEach((target) => target.classList.add('is-visible'));
  });
})();
