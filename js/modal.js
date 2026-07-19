const updateBodyScrollLock = () => {
  const hasOpenOverlay = document.querySelector('.is-open');

  document.body.classList.toggle('no-scroll', Boolean(hasOpenOverlay));
};

const toggleOverlay = overlay => {
  overlay.classList.toggle('is-open');
  updateBodyScrollLock();
};

const handleOverlay = ({
  openButtonSelector,
  closeButtonSelector,
  overlaySelector,
}) => {
  const openButton = document.querySelector(`[${openButtonSelector}]`);
  const closeButton = document.querySelector(`[${closeButtonSelector}]`);
  const overlay = document.querySelector(`[${overlaySelector}]`);

  openButton.addEventListener('click', () => toggleOverlay(overlay));
  closeButton.addEventListener('click', () => toggleOverlay(overlay));
};

handleOverlay({
  openButtonSelector: 'data-modal-open',
  closeButtonSelector: 'data-modal-close',
  overlaySelector: 'data-modal',
});

handleOverlay({
  openButtonSelector: 'data-menu-open',
  closeButtonSelector: 'data-menu-close',
  overlaySelector: 'data-menu',
});
