/* Shared helpers. */
window.Ginga = window.Ginga || {};

Ginga.utils = {
  // DOM query shortcuts.
  $: (selector, root = document) => root.querySelector(selector),
  $$: (selector, root = document) => [...root.querySelectorAll(selector)],

  // Escape HTML special characters.
  escape: (text) => String(text).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  )),

  // Render the value, or a "to confirm" tag when null.
  orPlaceholder(value, label) {
    if (value) return Ginga.utils.escape(value);
    if (!Ginga.business.showPlaceholders) return '';
    return `<span class="todo">${Ginga.utils.escape(label)}: to confirm</span>`;
  },

  mapsUrl: (query) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(query),

  // '08:00' -> '8am'
  time(hhmm) {
    const [hour, minute] = hhmm.split(':').map(Number);
    return `${hour % 12 || 12}${minute ? ':' + String(minute).padStart(2, '0') : ''}${hour < 12 ? 'am' : 'pm'}`;
  },

  // Restart a CSS animation by toggling the class across a reflow.
  replay(element, className, ms = 1500) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    clearTimeout(element.replayTimer);
    element.replayTimer = setTimeout(() => element.classList.remove(className), ms);
  },

  // Respects prefers-reduced-motion.
  reducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};
