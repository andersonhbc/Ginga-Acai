/* Entry point: runs shared modules, then the page module (Ginga.initPage).
   Each module is isolated so one failure does not block the rest. */
[
  'initBusinessInfo',
  'initPage',
  'initNavigation',
  'initMotion',                 // last: depends on rendered content
].forEach((name) => {
  try { Ginga[name]?.(); } catch (error) { console.error('Erro em ' + name, error); }
});

// Animate the page badge icon on tap.
Ginga.utils.$$('[data-play]').forEach((button) => {
  button.addEventListener('click', () => Ginga.utils.replay(button, 'is-playing'));
});
