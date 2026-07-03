import { preloadImages } from './utils.js';
import { Slideshow } from './slideshow.js';

const slidesEl = document.querySelector('.slides');
const slideshow = new Slideshow(slidesEl);

// Bind Navigation buttons
document
  .querySelector('.slides-nav__item--prev')
  .addEventListener('click', () => slideshow.prev());
document
  .querySelector('.slides-nav__item--next')
  .addEventListener('click', () => slideshow.next());

// Setup Keyboard interaction
window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') slideshow.prev();
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') slideshow.next();
});

// Setup GSAP Observer for scroll, drag, touch transitions
Observer.create({
  type: 'wheel,touch,pointer',
  onDown: () => slideshow.prev(),
  onUp: () => slideshow.next(),
  wheelSpeed: -1,
  tolerance: 10,
});

// Preload slideshow images
preloadImages('.slide__img').then(() => {
  document.body.classList.remove('loading');
});
