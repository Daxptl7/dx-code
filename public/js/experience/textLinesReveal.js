import { wrapLines } from './utils.js';

/**
 * Class representing a text line element that reveals itself by animating its translateY value
 */
export class TextLinesReveal {
  DOM = {
    el: null
  };
  SplitTypeInstance;
  isVisible;
  inTimeline;
  outTimeline;

  /**
   * Constructor.
   * @param {Element} DOM_el - a text DOM element
   */
  constructor(DOM_el) {
    this.DOM = {
      el: DOM_el
    };

    const SplitTypeGlobal = window.SplitType || SplitType;
    this.SplitTypeInstance = new SplitTypeGlobal(this.DOM.el, { types: 'lines' });
    
    // Wrap the lines in a div with class .oh
    wrapLines(this.SplitTypeInstance.lines, 'div', 'oh');
    
    this.initEvents();
  }

  /**
   * Animates the lines in.
   * @return {GSAP Timeline} the animation timeline
   * @param {Boolean} animation - with or without animation.
   */
  in(animation = true) {
    this.isVisible = true;

    const gsap = window.gsap;
    gsap.killTweensOf(this.SplitTypeInstance.lines);
    
    this.inTimeline = gsap.timeline({
      defaults: {
        duration: 1.5, 
        ease: 'power4.inOut',
      }
    })
    .addLabel('start', 0)
    .set(this.SplitTypeInstance.lines, {
      yPercent: 105,
    }, 'start');
    
    if (animation) {
      this.inTimeline.to(this.SplitTypeInstance.lines, {
        yPercent: 0,
        stagger: 0.1
      }, 'start');
    } else {
      this.inTimeline.set(this.SplitTypeInstance.lines, {
        yPercent: 0
      }, 'start');
    }
    
    return this.inTimeline;
  }

  /**
   * Animates the lines out.
   * @param {Boolean} animation - with or without animation.
   * @return {GSAP Timeline} the animation timeline
   */
  out(animation = true) {
    this.isVisible = false;

    const gsap = window.gsap;
    gsap.killTweensOf(this.SplitTypeInstance.lines);
    
    this.outTimeline = gsap.timeline({
      defaults: {
        duration: 1.5, 
        ease: 'power4.inOut'
      }
    }).addLabel('start', 0);
    
    if (animation) {
      this.outTimeline.to(this.SplitTypeInstance.lines, {
        yPercent: -105,
        stagger: 0.02
      }, 'start');
    } else {
      this.outTimeline.set(this.SplitTypeInstance.lines, {
        yPercent: -105,
      }, 'start');
    }

    return this.outTimeline;
  }

  /**
   * Initializes resize events.
   */
  initEvents() {
    window.addEventListener('resize', () => {
      this.SplitTypeInstance.split();
      wrapLines(this.SplitTypeInstance.lines, 'div', 'oh');
          
      if (!this.isVisible) {
        window.gsap.set(this.SplitTypeInstance.lines, { yPercent: -105 });
      }
    });
  }
}
