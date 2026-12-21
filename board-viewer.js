(() => {
  const dialog = document.getElementById('board-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = document.getElementById('board-title');
  const img = document.getElementById('board-image');
  const stage = document.getElementById('board-stage');
  const zoom = document.getElementById('board-zoom');
  const close = document.getElementById('board-close');
  let openingLink = null;

  function setZoom(actual) {
    dialog.classList.toggle('board-actual', actual);
    zoom.setAttribute('aria-pressed', String(actual));
    zoom.textContent = actual ? 'Fit screen' : 'Actual size';
    stage.scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-board]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openingLink = link;
    title.textContent = link.dataset.board;
    img.alt = link.dataset.board;
    img.src = link.href;
    setZoom(false);
    dialog.showModal();
    document.body.classList.add('board-open');
    close.focus();
  });

  close.addEventListener('click', () => dialog.close());
  zoom.addEventListener('click', () => setZoom(!dialog.classList.contains('board-actual')));
  dialog.addEventListener('close', () => {
    document.body.classList.remove('board-open');
    setZoom(false);
    if (openingLink) openingLink.focus({preventScroll: true});
  });
})();
