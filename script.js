'use strict';

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#mainNav');

function closeMenu() {
  if (!menuButton || !mainNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Hap menynë');
  mainNav.classList.remove('is-open');
}

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Hap menynë' : 'Mbyll menynë');
    mainNav.classList.toggle('is-open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
}

const bookingForm = document.querySelector('#bookingForm');
const bookingStatus = document.querySelector('#bookingStatus');

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(bookingForm);
  const details = [
    ['Shërbimi', fields.get('service')],
    ['Emri', fields.get('name')],
    ['Telefoni', fields.get('phone')],
    ['Zona', fields.get('area')],
    ['Data e preferuar', fields.get('date')],
    ['Detaje shtesë', fields.get('notes')]
  ].filter(([, value]) => String(value || '').trim());

  const message = [
    'Përshëndetje Çelësi i Pastërtisë, dua të rezervoj një pastrim.',
    '',
    ...details.map(([label, value]) => `${label}: ${String(value).trim()}`)
  ].join('\n');
  const whatsappUrl = 'https://wa.me/355696076397?text=' + encodeURIComponent(message);
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  if (bookingStatus) {
    const fallbackLink = document.createElement('a');
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener noreferrer';
    fallbackLink.textContent = 'Hap WhatsApp me kërkesën gati';
    bookingStatus.replaceChildren(
      document.createTextNode('Mesazhi është përgatitur. Dërgojeni në WhatsApp për të konfirmuar rezervimin. '),
      fallbackLink
    );
  }
});

document.querySelector('#year')?.replaceChildren(document.createTextNode(String(new Date().getFullYear())));
