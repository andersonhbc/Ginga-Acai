/* History: scroll-drawn timeline and stats. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, $$, escape, orPlaceholder } = Ginga.utils;
  const line = $('[data-history]');

  const photo = (item) => {
    if (item.photo) return `<img src="${escape(item.photo)}" alt="${escape(item.alt)}" loading="lazy">`;
    return Ginga.business.showPlaceholders ? `<div class="timeline__empty">${orPlaceholder(null, 'photo')}</div>` : '';
  };

  line.innerHTML = Ginga.history
    // Hide empty entries when placeholders are disabled.
    .filter((item) => item.text || Ginga.business.showPlaceholders)
    .map((item) => `
    <li class="timeline__item" data-reveal>
      ${photo(item)}
      <div>
        <p class="timeline__when">${escape(item.when)}</p>
        <h2 class="timeline__title">${escape(item.title)}</h2>
        <p>${orPlaceholder(item.text, item.placeholder)}</p>
      </div>
      <svg class="timeline__dot" viewBox="0 0 100 100" aria-hidden="true"><use href="#shape-flower"/></svg>
    </li>`).join('') + '<li class="timeline__fill" aria-hidden="true"></li>';

  /* Scroll progress (--p, 0-1) extends the line and activates reached markers. */
  const items = $$('.timeline__item', line);
  function update() {
    const box = line.getBoundingClientRect();
    const reach = window.innerHeight * 0.62;                // line tip at 62% of viewport height
    const progress = Math.max(0, Math.min(1, (reach - box.top) / box.height));
    line.style.setProperty('--p', progress.toFixed(3));
    items.forEach((item) => {
      const dot = $('.timeline__dot', item).getBoundingClientRect();
      item.classList.toggle('is-passed', dot.top < reach);
    });
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* Stats count-up is handled by js/motion.js (data-count). */
  $('[data-stats]').innerHTML = Ginga.stats.map((stat) => `
    <div class="stat">
      <dd data-count="${stat.value}" data-decimals="${stat.decimals}" data-suffix="${escape(stat.suffix)}">${
        stat.value.toLocaleString('en-AU', { minimumFractionDigits: stat.decimals })}${escape(stat.suffix)}</dd>
      <dt>${escape(stat.label)}</dt>
    </div>`).join('');
};
