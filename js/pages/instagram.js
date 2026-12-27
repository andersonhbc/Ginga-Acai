/* ==========================================================================
   Instagram feed
   Fetches /api/instagram; falls back to official embeds of real posts.
   ========================================================================== */
window.Ginga = window.Ginga || {};

Ginga.initPage = () => {
  const { $, escape } = Ginga.utils;
  const { endpoint, embedPosts } = Ginga.business.instagram;
  const feed = $('[data-feed]');

  const post = (item) => `
    <a class="feed__post" href="${escape(item.permalink)}" target="_blank" rel="noopener">
      <img src="${escape(item.image)}" alt="${escape((item.caption || 'Instagram post').slice(0, 120))}" loading="lazy">
      ${item.tagged ? `<span class="feed__tag">@${escape(item.username || 'tagged us')}</span>` : ''}
    </a>`;

  const embed = (code) => `
    <div class="feed__embed">
      <iframe src="https://www.instagram.com/p/${encodeURIComponent(code)}/embed/" title="Instagram post by @ginga_acai" loading="lazy" scrolling="no"></iframe>
    </div>`;

  async function load() {
    try {
      if (!location.protocol.startsWith('http')) throw new Error('aberto como arquivo, sem servidor');
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('API respondeu ' + response.status);
      const { posts } = await response.json();
      // Accept https URLs only.
      const valid = posts.filter((item) => /^https:\/\//.test(item.permalink) && /^https:\/\//.test(item.image));
      if (!valid.length) throw new Error('nenhum post');
      feed.innerHTML = valid.map(post).join('');
    } catch (error) {
      console.info('Instagram: usando posts incorporados.', error.message);
      feed.innerHTML = embedPosts.map(embed).join('');
    }
  }

  // Load when the section nears the viewport.
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    load();
  }, { rootMargin: '600px' });
  observer.observe(feed);

  const slide = (direction) => feed.scrollBy({ left: direction * feed.clientWidth * 0.8, behavior: 'smooth' });
  $('[data-feed-prev]').addEventListener('click', () => slide(-1));
  $('[data-feed-next]').addEventListener('click', () => slide(1));
};
