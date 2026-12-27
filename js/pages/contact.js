/* Contact: composes a message, copies it and opens Instagram DMs.
   Nothing is sent from the site. */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, escape } = Ginga.utils;

  const messages = {
    event: 'Oi Ginga! I’d love to have the purple truck at my event.\n\nWhat: \nWhen: \nWhere: \nHow many people: ',
    question: 'Oi Ginga! I have a question:\n\n',
    oi: 'Oi Ginga! Just wanted to say ',
  };
  const form = $('[data-talk]');
  const text = $('[data-talk-text]');
  const status = $('[data-talk-status]');

  text.value = messages.event;
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('change', (event) => {
    if (event.target.name === 'topic') text.value = messages[event.target.value];
  });

  // Copy the message before the link opens Instagram.
  $('[data-talk-send]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = 'Copied. Paste it in the chat that just opened.';
    } catch {
      text.select();                                        // clipboard blocked: select for manual copy
      status.textContent = 'Copy the text above and paste it in the chat.';
    }
  });

  /* ---------- Other channels ---------- */
  const links = Ginga.contactLinks();
  const place = Ginga.business.locations[0];
  const row = (label, content) => `<div><dt>${label}</dt><dd>${content}</dd></div>`;
  $('[data-talk-info]').innerHTML =
    row('Instagram', links.instagram) + row('Email', links.email) + row('Phone', links.phone) +
    row('In person', `${escape(place.name)}, ${escape(place.address)}<br>${Ginga.openingHours(place)}`);
};
