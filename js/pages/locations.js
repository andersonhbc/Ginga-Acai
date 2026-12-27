/* Locations: countdown, cards and map. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, $$, escape, orPlaceholder, mapsUrl } = Ginga.utils;
  const { locations, popups } = Ginga.business;

  /* ---------- Countdown ---------- */
  const cells = $$('[data-count-cell]');                    // d, h, m, s
  function tick() {
    const opening = Ginga.nextOpening(locations[0]);
    if (!opening) return;
    const s = Math.max(0, Math.floor((opening - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((value, i) => { cells[i].textContent = String(value).padStart(2, '0'); });
    $('[data-count-date]').textContent = `${Ginga.longDate(opening)}, ${locations[0].name}`;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Cards ---------- */
  $('[data-locations]').innerHTML = locations.map((place) => `
    <article class="location">
      <div class="location__info">
        <h2 class="location__name">${escape(place.name)}</h2>
        <p>${escape(place.address)}</p>
        <p class="location__hours">${Ginga.openingHours(place)}</p>
        ${place.closes ? '' : `<p>${orPlaceholder(null, 'closing time')}</p>`}
        <p>${escape(place.note)}</p>
        <a class="button button--lime" href="${mapsUrl(place.mapsQuery)}" target="_blank" rel="noopener">Get directions</a>
      </div>
      <button class="location__map" type="button" data-map="${escape(place.mapsQuery)}">
        <img src="${escape(place.photo)}" alt="" loading="lazy">
        <span class="button button--cream">Show the map</span>
      </button>
    </article>`).join('');

  // Lazy-load the Google Maps embed on demand.
  $$('[data-map]').forEach((button) => button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.className = 'location__map';
    frame.title = 'Map: ' + button.dataset.map;
    frame.src = 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent(button.dataset.map);
    button.replaceWith(frame);
  }));

  $('[data-popups]').innerHTML = popups.map((name) => `<li>${escape(name)}</li>`).join('');
};
