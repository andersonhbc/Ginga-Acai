/* Page transitions: stores the click point so the next page reveals from it
   (animation in css/08-motion.css). Loaded in <head> without defer because
   "pagereveal" fires before deferred scripts run. */
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || link.target === '_blank') return;
  const box = link.getBoundingClientRect();
  // keyboard activation: use the link center
  const x = event.detail ? event.clientX : box.left + box.width / 2;
  const y = event.detail ? event.clientY : box.top + box.height / 2;
  try { sessionStorage.setItem('ginga-click', JSON.stringify([x, y])); } catch { /* storage unavailable: reveal from center */ }
});

window.addEventListener('pagereveal', (event) => {
  if (!event.viewTransition) return;
  try {
    const [x, y] = JSON.parse(sessionStorage.getItem('ginga-click'));
    document.documentElement.style.setProperty('--x', x + 'px');
    document.documentElement.style.setProperty('--y', y + 'px');
  } catch { /* no stored point */ }
});
