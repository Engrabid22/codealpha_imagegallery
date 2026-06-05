(() => {
  const gallery = document.querySelector('.gallery');
  const cards = Array.from(document.querySelectorAll('.card'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');

  let activeFilter = 'all';
  let visibleCards = cards;
  let activeIndex = 0;

  function setActiveFilter(nextFilter) {
    activeFilter = nextFilter;

    for (const btn of filterButtons) {
      btn.classList.toggle('is-active', btn.dataset.filter === activeFilter);
    }

    for (const card of cards) {
      const category = card.dataset.category;
      const shouldShow = activeFilter === 'all' || category === activeFilter;
      card.classList.toggle('is-hidden', !shouldShow);
    }

    visibleCards = cards.filter((card) => !card.classList.contains('is-hidden'));

    // If lightbox is open and the current image is filtered out, close it.
    if (lightbox.classList.contains('is-open')) {
      const currentCard = visibleCards[activeIndex];
      if (!currentCard) closeLightbox();
    }
  }

  function openLightboxByCard(card) {
    visibleCards = cards.filter((c) => !c.classList.contains('is-hidden'));
    activeIndex = Math.max(0, visibleCards.indexOf(card));

    const img = card.querySelector('img');
    const caption = card.querySelector('.caption');

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = caption?.textContent?.trim() || '';

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Clear src to stop loading and avoid showing old image during next open.
    lightboxImg.src = '';
    lightboxImg.alt = '';
    lightboxCaption.textContent = '';
  }

  function showByIndex(nextIndex) {
    visibleCards = cards.filter((c) => !c.classList.contains('is-hidden'));
    if (visibleCards.length === 0) return;

    activeIndex = (nextIndex + visibleCards.length) % visibleCards.length;
    const card = visibleCards[activeIndex];

    const img = card.querySelector('img');
    const caption = card.querySelector('.caption');

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = caption?.textContent?.trim() || '';
  }

  function next() {
    showByIndex(activeIndex + 1);
  }

  function prev() {
    showByIndex(activeIndex - 1);
  }

  // Gallery click → open lightbox
  gallery?.addEventListener('click', (e) => {
    const button = e.target.closest('.card-btn');
    if (!button) return;

    const card = button.closest('.card');
    if (!card || card.classList.contains('is-hidden')) return;

    openLightboxByCard(card);
  });

  // Filters
  for (const btn of filterButtons) {
    btn.addEventListener('click', () => {
      setActiveFilter(btn.dataset.filter || 'all');
    });
  }

  // Lightbox controls
  lightbox?.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-action');
    if (action === 'close') closeLightbox();
    if (action === 'next') next();
    if (action === 'prev') prev();
  });

  // Initialize
  setActiveFilter(activeFilter);
})();
