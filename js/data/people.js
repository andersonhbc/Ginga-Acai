/* ==========================================================================
   Team and history data. null fields render as "to confirm".
   ========================================================================== */
window.Ginga = window.Ginga || {};

Ginga.team = [
  { photo: 'assets/img/team-window.webp', alt: 'Two of the Ginga team smiling from the truck window', name: null, bio: null, favourite: null },
  { photo: 'assets/img/team-selfie.webp', alt: 'Two of the Ginga team inside the truck, one holding an açaí cup', name: null, bio: null, favourite: null },
];

// Sourced from @ginga_acai. First entry pending copy.
Ginga.history = [
  { when: 'Before the truck', title: 'Where it started', text: null, photo: null, alt: '', placeholder: 'your story: who you are, where in Brazil it comes from, why Townsville' },
  { when: 'June 2026', title: 'First Sunday at Cotters', text: 'We opened the trailer for the first time at Cotters Market, not knowing what to expect.', photo: 'assets/img/cotters-corner.webp', alt: 'The Ginga menu banner beside the truck, with tables and stools on Flinders Street' },
  { when: 'Winter to spring', title: 'All over town', text: 'Strand Park, Tasman Park, the Showgrounds, Rotary Market, Strand Fitness and even the Brazil vs Australia match.', photo: 'assets/img/truck-park.webp', alt: 'The purple Ginga Açaí truck parked by the trees, window open and disco ball hanging' },
  { when: 'December 2026', title: 'Six months in', text: 'You brought friends, waited in line with a smile and said “obrigado”. You made it feel like home.', photo: 'assets/img/cups-popup.webp', alt: 'Small açaí cups with wooden spoons in front of the Ginga truck' },
];

Ginga.stats = [
  { value: 4000, suffix: '',   decimals: 0, label: 'cups served' },
  { value: 1.3,  suffix: '',   decimals: 1, label: 'tonnes of açaí' },
];
