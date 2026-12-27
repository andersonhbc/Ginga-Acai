/* Team: flip cards and truck hatch. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, escape, orPlaceholder } = Ginga.utils;

  /* ---------- Polaroids ---------- */
  const team = $('[data-team]');
  team.innerHTML = Ginga.team.map((person) => `
    <button class="flip" type="button" aria-pressed="false" aria-label="Turn the photo over">
      <span class="flip__in">
        <span class="flip__side">
          <img src="${escape(person.photo)}" alt="${escape(person.alt)}">
          <span class="flip__hand">${person.name ? escape(person.name) : 'Tap to say oi'}</span>
        </span>
        <span class="flip__side flip__side--back">
          ${orPlaceholder(person.name, 'names')}
          ${orPlaceholder(person.bio, 'short intro')}
          ${orPlaceholder(person.favourite, 'favourite cup')}
        </span>
      </span>
    </button>`).join('');

  // aria-pressed holds the flip state; CSS handles the animation
  team.addEventListener('click', (event) => {
    const card = event.target.closest('.flip');
    if (card) card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') !== 'true');
  });

  /* ---------- Truck hatch (.is-open) ---------- */
  const truck = $('[data-truck]');
  truck.addEventListener('click', () => {
    const open = truck.classList.toggle('is-open');
    truck.setAttribute('aria-pressed', open);
  });
};
