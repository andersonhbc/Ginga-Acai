/* Header: mobile menu, desktop sliding highlight and scrolled state. */
window.Ginga = window.Ginga || {};

Ginga.initNavigation = () => {
  const { $, $$, replay } = Ginga.utils;
  const root = document.documentElement;
  const header = $('[data-header]');
  const burger = $('[data-burger]');
  const list = $('.nav__list');
  const blob = $('[data-blob]');
  const links = $$('a', list);
  const current = links.find((link) => link.hasAttribute('aria-current'));

  /* ---------- Mobile menu ---------- */
  function toggle(open) {
    burger.setAttribute('aria-expanded', open);
    $('.visually-hidden', burger).textContent = open ? 'Close navigation' : 'Open navigation';
    root.classList.toggle('nav-open', open);
    // stagger icon animations on open
    if (open) links.forEach((link, i) => setTimeout(() => replay(link, 'is-playing'), 260 + i * 70));
  }
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('nav-open')) { toggle(false); burger.focus(); }
  });

  /* ---------- Desktop highlight ---------- */
  function moveBlob(link) {
    links.forEach((item) => item.classList.toggle('is-lit', item === link));
    blob.style.width = link.offsetWidth + 'px';
    blob.style.translate = `${link.offsetLeft}px 0`;
    // active page uses --btn from CSS; other items use their own --c
    blob.style.backgroundColor = link === current ? '' : getComputedStyle(link).getPropertyValue('--c');
  }
  const rest = () => moveBlob(current);                    // return to active item
  links.forEach((link) => {
    link.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') moveBlob(link); });
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) moveBlob(link); });
  });
  list.addEventListener('pointerleave', rest);
  list.addEventListener('focusout', rest);
  window.addEventListener('resize', rest);
  document.fonts.ready.then(rest);                         // re-measure once web fonts load

  // Close the mobile menu when the viewport grows past the breakpoint.
  window.matchMedia('(min-width: 1240px)').addEventListener('change', () => { toggle(false); rest(); });
  // Reset menu state when restored from bfcache.
  window.addEventListener('pageshow', (event) => { if (event.persisted) toggle(false); });

  /* ---------- Scrolled state ---------- */
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
};
