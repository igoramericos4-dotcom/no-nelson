// Lightbox do Portfólio
(function () {
  const items = [...document.querySelectorAll('.pf-item')];
  const box = document.querySelector('.pf-box');
  if (!box || !box.showModal) return; // sem suporte: o link abre a própria imagem

  const img = box.querySelector('img');
  const caption = box.querySelector('p');
  let current = 0, start = null;

  function show(i) {
    current = (i + items.length) % items.length;
    const thumb = items[current].querySelector('img');
    img.src = items[current].href;
    img.alt = thumb.alt;
    caption.textContent = items[current].dataset.name + ' · ' + (current + 1) + ' de ' + items.length;
  }

  items.forEach((item, i) => item.addEventListener('click', e => {
    e.preventDefault();
    show(i);
    box.showModal();
    document.body.style.overflow = 'hidden';
  }));

  box.addEventListener('close', () => {
    document.body.style.overflow = '';
    items[current].focus();
  });

  box.addEventListener('click', e => {
    if (e.target.closest('.pf-prev')) return show(current - 1);
    if (e.target.closest('.pf-next')) return show(current + 1);
    if (e.target.closest('.pf-close') || e.target === box) return box.close();
    if (e.target === img) {
      // object-fit deixa margens dentro do <img>: tocar nelas também fecha
      const r = img.getBoundingClientRect();
      const s = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight);
      if (Math.abs(e.clientX - r.left - r.width / 2) > img.naturalWidth * s / 2 ||
          Math.abs(e.clientY - r.top - r.height / 2) > img.naturalHeight * s / 2) box.close();
    }
  });

  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  box.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  box.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.01;
    if (!zoomed && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
