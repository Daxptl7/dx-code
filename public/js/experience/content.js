import { TextLinesReveal } from './textLinesReveal.js';

/**
 * Class representing a Content element (.content)
 */
export class Content {
  DOM = {
    el: null,
    title: null,
    titleInner: null,
    metaInner: null,
    text: null,
    thumbs: null,
  };
  multiLine;

  /**
   * Constructor.
   * @param {Element} DOM_el - main element (.content)
   */
  constructor(DOM_el) {
    this.DOM.el = DOM_el;
    this.DOM.title = this.DOM.el.querySelector('.content__title');
    this.DOM.titleInner = [...this.DOM.title.querySelectorAll('.oh__inner')];
    this.DOM.metaInner = this.DOM.el.querySelector('.content__meta > .oh__inner');
    this.DOM.text = this.DOM.el.querySelector('.content__text');
    this.multiLine = new TextLinesReveal(this.DOM.text);
    this.DOM.thumbs = [...this.DOM.el.querySelectorAll('.content__thumbs-item')];
  }
}
