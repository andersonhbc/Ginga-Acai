/* Scroll-driven effects: reveal, stroke draw and count-up. */
window.Ginga = window.Ginga || {};

Ginga.initMotion = () => {
  const { $$, reducedMotion } = Ginga.utils;
  if (reducedMotion()) return document.documentElement.classList.add('no-motion');

  const countUp = (element) => {
    const target = Number(element.dataset.count);
    const decimals = Number(element.dataset.decimals);
    const start = performance.now();
    const frame = (now) => {
      const progress = Math.min((now - start) / 1200, 1);
      const eased = 1 - (1 - progress) ** 3;              // ease-out cubic
      element.textContent = (target * eased).toLocaleString('en-AU', {
        minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      }) + element.dataset.suffix;
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('is-visible');
      if (target.dataset.count) countUp(target);
      observer.unobserve(target);                         // run once
    });
  }, { threshold: 0.15 });
  $$('[data-reveal], [data-count]').forEach((element) => observer.observe(element));
};
