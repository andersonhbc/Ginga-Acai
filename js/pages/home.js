/* Home: bowl and next-market banner. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, time } = Ginga.utils;

  Ginga.initBowl();

  /* ---------- Next market ---------- */
  function updateNextStop() {
    const place = Ginga.business.locations[0];
    const show = (long, short, count) => {
      $('[data-next-stop-text]').textContent = long;
      $('[data-next-stop-short]').textContent = short;
      $('[data-next-stop-count]').textContent = count;
    };

    const closes = Ginga.openUntil(place);
    if (closes) return show(`Open now at ${place.name}, until ${time(closes)}`, `Open now, ${place.name}`, 'come by!');

    const opening = Ginga.nextOpening(place);
    if (!opening) return;
    const shortDate = new Intl.DateTimeFormat('en-AU', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Australia/Brisbane' }).format(opening).replace(',', '');
    show(
      `Next stop: ${Ginga.longDate(opening)}, ${time(place.opens)}, ${place.name}`,
      `Next stop: ${shortDate}, ${time(place.opens)}`,
      Ginga.timeLeft(opening),
    );
  }
  updateNextStop();
  setInterval(updateNextStop, 60000);
};
