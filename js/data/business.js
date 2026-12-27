/* ==========================================================================
   Business data: contact, hours, locations, Instagram.
   Unknown values stay null and render as a "to confirm" tag.
   ========================================================================== */
window.Ginga = window.Ginga || {};

Ginga.business = {
  name: 'Ginga Açaí',
  city: 'Townsville, Queensland',

  // Set to false to hide "to confirm" tags in production.
  showPlaceholders: true,

  contact: {
    email: null,                                  // e.g. 'hello@example.com'
    phone: null,                                  // e.g. '+61 400 000 000'
    instagramHandle: 'ginga_acai',
    instagramUrl: 'https://www.instagram.com/ginga_acai/',
    messageUrl: 'https://ig.me/m/ginga_acai',     // direct message link
  },

  // One object per recurring location.
  locations: [
    {
      name: 'Cotters Market',
      address: 'Flinders Street, Townsville City QLD',
      mapsQuery: 'Cotters Market, Flinders Street, Townsville QLD 4810',
      dayOfWeek: 0,                               // 0 = Sunday
      dayLabel: 'Every Sunday',
      opens: '08:00',
      closes: null,                               // e.g. '13:00'
      photo: 'assets/img/truck-cotters.webp',
      closedDates: [],                            // e.g. ['2027-01-03'] (no market)
      note: 'Look for the purple truck.',
    },
  ],

  // Past events (from Instagram, 2026-12-17).
  popups: ['Strand Park', 'Tasman Park', 'Townsville Showgrounds', 'Rotary Market', 'Strand Fitness'],

  instagram: {
    // Serverless endpoint in /api; keeps the access token server-side.
    endpoint: '/api/instagram',
    // Fallback: official Instagram embeds while the API is not configured.
    embedPosts: ['DeyQByjk_Lf', 'DhE2BRSkTOg', 'DgZRrtPT1oP', 'DddFYezk_U4'],
  },
};
