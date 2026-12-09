'use strict';

document.body.classList.add('js-ready');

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

const hero = document.querySelector('#krye');
const sparkles = Array.from(hero?.querySelectorAll('.hero-sparkle') ?? []);
const reduceBannerMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sparkleTimer = 0;
let sparkleIndex = 0;

function showSparkle() {
  if (reduceBannerMotion.matches || document.hidden || sparkles.length === 0) return;
  const sparkle = sparkles[sparkleIndex % sparkles.length];
  sparkleIndex += 1;
  sparkle.style.setProperty('--spark-x', (5 + Math.random() * 90) + '%');
  sparkle.style.setProperty('--spark-y', (7 + Math.random() * 86) + '%');
  sparkle.style.setProperty('--spark-size', (7 + Math.random() * 9) + 'px');
  sparkle.style.setProperty('--spark-color', '#62c9ee');
  sparkle.style.setProperty('--spark-duration', (1.8 + Math.random() * 1.1) + 's');
  sparkle.classList.remove('is-pulsing');
  void sparkle.offsetWidth;
  sparkle.classList.add('is-pulsing');
  window.clearTimeout(sparkleTimer);
  sparkleTimer = window.setTimeout(showSparkle, 330 + Math.random() * 300);
}

if (hero && sparkles.length && !reduceBannerMotion.matches) showSparkle();
document.addEventListener('visibilitychange', () => {
  window.clearTimeout(sparkleTimer);
  if (!document.hidden && !reduceBannerMotion.matches && sparkles.length) showSparkle();
});

document.querySelectorAll('[data-comparison-slider]').forEach((slider) => {
  const range = slider.querySelector('input[type="range"]');
  if (!range) return;
  const updateSplit = () => slider.style.setProperty('--split', range.value + '%');
  const setSplitFromPointer = (event) => {
    const bounds = slider.getBoundingClientRect();
    if (!bounds.width) return;
    const value = Math.round(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) * 100);
    range.value = String(value);
    updateSplit();
  };
  let isDragging = false;
  range.addEventListener('input', updateSplit);
  slider.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    isDragging = true;
    slider.setPointerCapture(event.pointerId);
    event.preventDefault();
    setSplitFromPointer(event);
  });
  slider.addEventListener('pointermove', (event) => {
    if (isDragging) setSplitFromPointer(event);
  });
  const stopDragging = (event) => {
    isDragging = false;
    if (slider.hasPointerCapture(event.pointerId)) slider.releasePointerCapture(event.pointerId);
  };
  slider.addEventListener('pointerup', stopDragging);
  slider.addEventListener('pointercancel', stopDragging);
  updateSplit();
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -45px 0px', threshold: 0.08 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const bookingForm = document.querySelector('#bookingForm');
const bookingStatus = document.querySelector('#bookingStatus');
const serviceSelect = bookingForm?.querySelector('[name="service"]');

document.querySelectorAll('[data-service]').forEach((choice) => {
  choice.addEventListener('click', () => {
    if (!serviceSelect) return;
    const serviceName = choice.dataset.service;
    const matchingOption = Array.from(serviceSelect.options).find((option) => option.value.trim() === serviceName);
    if (matchingOption) serviceSelect.value = matchingOption.value;
  });
});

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
