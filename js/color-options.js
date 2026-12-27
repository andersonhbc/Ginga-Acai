/* Color preview toggle (temporary). Persists across pages; ?color=1|2 preselects.
   Loaded in <head> without defer to avoid a flash of the wrong palette. */
(() => {
  const options = [['1', '#d8dc9a'], ['2', '#37182f']];
  const root = document.documentElement;
  const valid = (color) => options.some(([name]) => name === color);

  let saved = null;
  try { saved = localStorage.getItem('ginga-color'); } catch { /* storage unavailable */ }
  const asked = new URLSearchParams(location.search).get('color');

  function paint(color) {
    root.dataset.color = color;
    try { localStorage.setItem('ginga-color', color); } catch { /* storage unavailable */ }
  }
  paint([asked, saved].find(valid) || '1');

  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.className = 'color-options';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Colour options');
    const buttons = options.map(([name, dot]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `<i style="background:${dot}"></i>Option ${name}`;
      button.addEventListener('click', () => { paint(name); mark(); });
      bar.append(button);
      return button;
    });
    const mark = () => buttons.forEach((button, i) => button.setAttribute('aria-pressed', options[i][0] === root.dataset.color));
    mark();
    document.body.append(bar);
  });
})();
