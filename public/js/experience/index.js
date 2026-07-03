import { preloadImages, isInViewport } from './utils.js';
import { Preview } from './preview.js';

// Setup GSAP plugins using globals
const gsap = window.gsap;
const Flip = window.Flip;
const ScrollTrigger = window.ScrollTrigger;
const Lenis = window.Lenis;

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);

const ANIMATION_CONFIG = { duration: 1.5, ease: 'power4.inOut' };

const previewElems = [...document.querySelectorAll('.preview')];
const contentElems = [...document.querySelectorAll('.content')];
const previewItems = [];

previewElems.forEach((item, pos) => {
  previewItems.push(new Preview(item, contentElems[pos]));
});

const backCtrl = document.querySelector('.action--back');

let lenis;
let currentItem = -1;
let isAnimating = false;

const initSmoothScrolling = () => {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      lerp: 0.1,
      smooth: true,
      direction: 'vertical',
    });
    const scrollFn = () => {
      lenis.raf();
      requestAnimationFrame(scrollFn);
    };
    requestAnimationFrame(scrollFn);
  }
};

const animateOnScroll = () => {
  for (const item of previewItems) {
    gsap.set(item.DOM.imageInner, { transformOrigin: '50% 0%' });
    
    item.scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: item.DOM.el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })
    .addLabel('start', 0)
    .to(item.DOM.title, {
      ease: 'none',
      yPercent: -100
    }, 'start')
    .to(item.DOM.imageInner, {
      ease: 'none',
      scaleY: 1.8,
    }, 'start');
  }
};

const getAdjacentItems = item => {
  let arr = [];
  for (const [position, otherItem] of previewItems.entries()) {
    if (item !== otherItem && isInViewport(otherItem.DOM.el)) {
      arr.push({ position: position, item: otherItem });
    }
  }
  return arr;
};

const showContent = item => {
  const itemIndex = previewItems.indexOf(item);
  const adjacentItems = getAdjacentItems(item);
  item.adjacentItems = adjacentItems;

  const tl = gsap.timeline({
    defaults: ANIMATION_CONFIG,
    onStart: () => {
      if (lenis) lenis.stop();
      
      document.body.classList.add('content-open');
      item.content.DOM.el.classList.add('content--current');

      gsap.set([item.content.DOM.titleInner, item.content.DOM.metaInner], {
        yPercent: -101,
        opacity: 0
      });
      gsap.set(item.content.DOM.thumbs, {
        transformOrigin: '0% 0%',
        scale: 0,
        yPercent: 150,
      });
      gsap.set([item.content.DOM.text, backCtrl], {
        opacity: 0
      });

      const scaleY = item.DOM.imageInner.getBoundingClientRect().height / item.DOM.imageInner.offsetHeight;
      item.imageInnerScaleYCached = scaleY;
    },
    onComplete: () => isAnimating = false
  })
  .addLabel('start', 0);

  for (const el of item.adjacentItems) {
    tl.to(el.item.DOM.el, {
      y: el.position < itemIndex ? -window.innerHeight : window.innerHeight
    }, 'start');
  }
  
  tl.add(() => {
    const flipstate = Flip.getState(item.DOM.image);
    item.content.DOM.el.appendChild(item.DOM.image);
    Flip.from(flipstate, {
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      absolute: true,
    });
  }, 'start')
  .to(item.DOM.titleInner, {
    yPercent: 101,
    opacity: 0,
    stagger: -0.03
  }, 'start')
  .to(item.DOM.description, {
    yPercent: 101,
    opacity: 0
  }, 'start')
  .to(item.DOM.imageInner, {
    scaleY: 1
  }, 'start')
  
  .addLabel('content', 0.15)
  .to(backCtrl, {
    opacity: 1
  }, 'content')
  .to(item.content.DOM.titleInner, {
    yPercent: 0,
    opacity: 1,
    stagger: -0.05
  }, 'content')
  .to(item.content.DOM.metaInner, {
    yPercent: 0,
    opacity: 1,
  }, 'content')
  .to(item.content.DOM.thumbs, {
    scale: 1,
    yPercent: 0,
    stagger: -0.05
  }, 'content')
  .add(() => {
    item.content.multiLine.in();
    gsap.set(item.content.DOM.text, {
      opacity: 1,
      delay: 0.01
    });
  }, 'content');
};

const hideContent = () => {
  const item = previewItems[currentItem];

  gsap.timeline({
    defaults: ANIMATION_CONFIG,
    onComplete: () => {
      if (lenis) lenis.start();
      document.body.classList.remove('content-open');
      item.content.DOM.el.classList.remove('content--current');
      isAnimating = false;
    }
  })
  .addLabel('start', 0)
  .to(backCtrl, {
    opacity: 0
  }, 'start')
  .to(item.content.DOM.titleInner, {
    yPercent: -101,
    opacity: 0,
    stagger: 0.05
  }, 'start')
  .to(item.content.DOM.metaInner, {
    yPercent: -101,
    opacity: 0,
  }, 'start')
  .to(item.content.DOM.thumbs, {
    scale: 0,
    yPercent: 150,
    stagger: -0.05
  }, 'start')
  .add(() => {
    item.content.multiLine.out();
  }, 'start')
  
  .addLabel('preview', 0.15)
  .to(item.adjacentItems.map(el => el.item.DOM.el), {
    y: 0
  }, 'preview')
  .add(() => {
    const flipstate = Flip.getState(item.DOM.image);
    item.DOM.imageWrap.appendChild(item.DOM.image);
    Flip.from(flipstate, {
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
      absolute: true,
    });
  }, 'preview')
  .to(item.DOM.titleInner, {
    yPercent: 0,
    opacity: 1,
    stagger: 0.03
  }, 'preview')
  .to(item.DOM.description, {
    yPercent: 0,
    opacity: 1
  }, 'preview')
  .to(item.DOM.imageInner, {
    scaleY: item.imageInnerScaleYCached
  }, 'preview');
};

const initEvents = () => {
  for (const [pos, item] of previewItems.entries()) {
    item.DOM.imageWrap.addEventListener('click', () => {
      if (isAnimating) return;
      isAnimating = true;
      currentItem = pos;
      showContent(item);
    });
  }

  if (backCtrl) {
    backCtrl.addEventListener('click', () => {
      if (isAnimating) return;
      isAnimating = true;
      hideContent();
    });
  }
};

preloadImages('.preview__img-inner, .content__thumbs-item').then(() => {
  document.body.classList.remove('loading');
  initSmoothScrolling();
  animateOnScroll();
  initEvents();
});
