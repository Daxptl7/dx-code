/**
 * Preload images utility using imagesLoaded.
 * @param {string} selector - CSS selector.
 * @returns {Promise}
 */
export const preloadImages = (selector = 'img') => {
  return new Promise((resolve) => {
    imagesLoaded(document.querySelectorAll(selector), { background: true }, resolve);
  });
};
