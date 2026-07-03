/** Direction constants */
const NEXT = 1;
const PREV = -1;

/**
 * Slideshow Class
 * Manages slideshow functionality including navigation and GSAP animations.
 */
export class Slideshow {
  DOM = {
    el: null, // Main slideshow container
    slides: null, // Individual slides
    slidesInner: null, // Inner content of slides (images)
    captions: null, // Caption content blocks
  };
  current = 0;
  slidesTotal = 0;
  isAnimating = false;

  constructor(DOM_el) {
    this.DOM.el = DOM_el;
    this.DOM.slides = [...this.DOM.el.querySelectorAll('.slide')];
    this.DOM.slidesInner = this.DOM.slides.map((item) =>
      item.querySelector('.slide__img')
    );
    this.DOM.captions = this.DOM.slides.map((item) =>
      item.querySelector('.slide__caption')
    );

    // Set initial slide as current
    this.DOM.slides[this.current].classList.add('slide--current');
    
    // Animate initial caption in
    if (this.DOM.captions[this.current]) {
      const captionElements = this.DOM.captions[this.current].children;
      gsap.fromTo(captionElements, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.5 }
      );
    }

    this.slidesTotal = this.DOM.slides.length;
  }

  next() {
    this.navigate(NEXT);
  }

  prev() {
    this.navigate(PREV);
  }

  navigate(direction) {
    if (this.isAnimating) return false;
    this.isAnimating = true;

    const previous = this.current;
    this.current =
      direction === 1
        ? this.current < this.slidesTotal - 1
          ? ++this.current
          : 0
        : this.current > 0
        ? --this.current
        : this.slidesTotal - 1;

    const currentSlide = this.DOM.slides[previous];
    const currentInner = this.DOM.slidesInner[previous];
    const currentCaption = this.DOM.captions[previous];
    
    const upcomingSlide = this.DOM.slides[this.current];
    const upcomingInner = this.DOM.slidesInner[this.current];
    const upcomingCaption = this.DOM.captions[this.current];

    const tl = gsap.timeline({
      defaults: {
        duration: 1.5,
        ease: 'power4.inOut',
      },
      onStart: () => {
        this.DOM.slides[this.current].classList.add('slide--current');
      },
      onComplete: () => {
        this.DOM.slides[previous].classList.remove('slide--current');
        this.isAnimating = false;
      },
    });

    tl.addLabel('start', 0);

    // Slide and Inner image transitions (the core codrops effect)
    tl.to(currentSlide, {
      yPercent: -direction * 100,
    }, 'start');

    tl.to(currentInner, {
      yPercent: direction * 30,
    }, 'start');

    tl.fromTo(upcomingSlide, 
      { yPercent: direction * 100 },
      { yPercent: 0 },
      'start'
    );

    tl.fromTo(upcomingInner,
      { yPercent: -direction * 30 },
      { yPercent: 0 },
      'start'
    );

    // Caption animations
    if (currentCaption) {
      tl.to(currentCaption.children, {
        opacity: 0,
        y: -direction * 30,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.in',
      }, 'start');
    }

    if (upcomingCaption) {
      tl.fromTo(upcomingCaption.children,
        { opacity: 0, y: direction * 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          stagger: 0.1, 
          ease: 'power3.out' 
        },
        'start+=0.4'
      );
    }
  }
}
