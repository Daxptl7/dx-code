import { Content } from './content.js';

/**
 * Class representing a Preview element (.preview)
 */
export class Preview {
  DOM = {
    el: null,
    imageWrap: null,
    image: null,
    imageInner: null,
    title: null,
    titleInner: null,
    description: null,
  };
  content;

  /**
   * Constructor.
   * @param {Element} DOM_el - main element (.preview)
   * @param {Element} content_el - corresponding content element (.content)
   */
  constructor(DOM_el, content_el) {
    this.DOM.el = DOM_el;
    this.content = new Content(content_el);
    this.DOM.imageWrap = this.DOM.el.querySelector('.preview__img-wrap');
    this.DOM.image = this.DOM.imageWrap.querySelector('.preview__img');
    this.DOM.imageInner = this.DOM.image.querySelector('.preview__img-inner');
    this.DOM.title = this.DOM.el.querySelector('.preview__title');
    this.DOM.titleInner = [...this.DOM.title.querySelectorAll('.oh__inner')];
    this.DOM.description = this.DOM.el.querySelector('.preview__desc');
  }
}
