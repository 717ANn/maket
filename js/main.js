// 1. Поява блоків під час прокручування
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// 2. Легкий паралакс фото в ліловій секції.
// Зсув дорівнює 0, коли центр секції збігається з центром екрана.
const section = document.querySelector('.cash');
const photos = document.querySelectorAll('.photo');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;

function parallax() {
  const rect = section.getBoundingClientRect();
  const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
  photos.forEach((photo) => {
    const speed = parseFloat(photo.style.getPropertyValue('--speed')) || 0;
    photo.style.setProperty('--shift', reduceMotion.matches ? '0px' : `${(offset * speed).toFixed(1)}px`);
  });
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(parallax);
}, { passive: true });
parallax();

