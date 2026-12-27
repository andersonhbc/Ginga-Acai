/* Shared business info: footer, links and next market date (from js/data/business.js). */
window.Ginga = window.Ginga || {};

/* Townsville is fixed at UTC+10 (Queensland has no DST).
   Returns the next opening as a timestamp in ms, or null. */
Ginga.nextOpening = (place, now = Date.now()) => {
  const OFFSET = 10 * 60 * 60 * 1000;
  const DAY = 24 * 60 * 60 * 1000;
  const [hour, minute] = place.opens.split(':').map(Number);
  const local = new Date(now + OFFSET);
  const midnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  let days = (place.dayOfWeek - local.getUTCDay() + 7) % 7;
  for (let tries = 0; tries < 60; tries++, days += 7) {
    const opening = midnight + days * DAY + (hour * 60 + minute) * 60 * 1000;
    const date = new Date(opening).toISOString().slice(0, 10);
    if (opening - OFFSET > now && !place.closedDates.includes(date)) return opening - OFFSET;
  }
  return null;
};

// Returns today's closing time ('13:00') if open now; requires `closes`.
Ginga.openUntil = (place, now = Date.now()) => {
  if (!place.closes) return null;
  const local = new Date(now + 10 * 60 * 60 * 1000).toISOString();     // Townsville time
  const [date, clock] = [local.slice(0, 10), local.slice(11, 16)];
  const open = new Date(date).getUTCDay() === place.dayOfWeek && !place.closedDates.includes(date)
    && clock >= place.opens && clock < place.closes;
  return open ? place.closes : null;
};

// Relative label: 'in 6 days', 'tomorrow', or 'in 7h 49m' within 24h.
Ginga.timeLeft = (moment, now = Date.now()) => {
  const minutes = Math.floor((moment - now) / 60000);
  if (minutes < 60) return `in ${minutes}m`;
  if (minutes < 1440) return `in ${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  // Count calendar days in Townsville time.
  const day = (time) => Math.floor((time / 3600000 + 10) / 24);
  const days = day(moment) - day(now);
  return days === 1 ? 'tomorrow' : `in ${days} days`;
};

Ginga.longDate = (moment) => new Intl.DateTimeFormat('en-AU', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Australia/Brisbane',
}).format(moment);

// 'Every Sunday, from 8am to 1pm'
Ginga.openingHours = (place) => {
  const { escape, time } = Ginga.utils;
  return `${escape(place.dayLabel)}, from ${time(place.opens)}${place.closes ? ' to ' + time(place.closes) : ''}`;
};

// Email/phone as links, or a "to confirm" tag.
Ginga.contactLinks = () => {
  const { escape, orPlaceholder } = Ginga.utils;
  const { email, phone, instagramUrl, instagramHandle } = Ginga.business.contact;
  return {
    email: email ? `<a href="mailto:${escape(email)}">${escape(email)}</a>` : orPlaceholder(null, 'email'),
    phone: phone ? `<a href="tel:${escape(phone.replace(/\s/g, ''))}">${escape(phone)}</a>` : orPlaceholder(null, 'phone'),
    instagram: `<a href="${escape(instagramUrl)}" target="_blank" rel="noopener">@${escape(instagramHandle)}</a>`,
  };
};

Ginga.initBusinessInfo = () => {
  const { $, $$, escape, mapsUrl } = Ginga.utils;
  const { locations, contact } = Ginga.business;

  // Shared links
  const point = (selector, url) => $$(selector).forEach((link) => { link.href = url; link.target = '_blank'; link.rel = 'noopener'; });
  point('[data-directions]', mapsUrl(locations[0].mapsQuery));
  point('[data-instagram-link]', contact.instagramUrl);
  point('[data-message-link]', contact.messageUrl);

  // Footer
  const links = Ginga.contactLinks();
  if (!$('.footer')) return;                 // Home has no footer
  $('[data-footer-location]').innerHTML = locations.map((place) => `
    <p><strong>${escape(place.name)}</strong><br>${escape(place.address)}<br>${Ginga.openingHours(place)}</p>`).join('');
  $('[data-footer-contact]').innerHTML = `<p>${links.email}</p><p>${links.phone}</p><p>${links.instagram}</p>`;
  $('[data-year]').textContent = new Date().getFullYear();
};
