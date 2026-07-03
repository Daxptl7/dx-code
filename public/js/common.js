/* ──────────────────────────────────────────────────────────
   COMMON.JS — Shared scripts & Overlay GSAP Navigation Menu
   ────────────────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", function() {
  // ─── Theme Toggle Logic ───
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeLabel = document.querySelector('[data-theme-label]');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    setTheme(savedTheme || (prefersDark.matches ? 'dark' : 'light'));
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.dataset.theme;
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  initTheme();

  // ─── Scroll Header State ───
  const header = document.querySelector('.nav_top-wrapper');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // ─── Intersection Observer for Reveal Elements ───
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll('.reveal').forEach((item) => {
    revealObserver.observe(item);
  });

  // ─── GSAP Full-Screen Overlay Menu Controller ───
  const navBottom = document.querySelector('[data-nav="bottom-wrapper"]');
  const linksImgWrapper = document.querySelectorAll('[data-nav="link-img"]');
  const linksImg = document.querySelectorAll('[data-nav="link-img"] img');
  const navTopLinks = document.querySelectorAll('[data-nav="top-link"]');
  const navBottomLinks = document.querySelectorAll('[data-nav="bottom-link"]');
  const allNavLines = document.querySelectorAll('[data-nav="bottom-line"]');
  const navMenuButton = document.querySelector('[data-nav="menu-button"]');
  const navMenuLines = document.querySelectorAll('[data-nav="menu-line"]');
  const heroTexts = document.querySelectorAll('[data-hero="text"]');

  if (!navBottom || !navMenuButton) {
    console.warn("GSAP Navigation Menu elements not found.");
    return;
  }

  // Fallback if SplitType isn't loaded
  if (typeof SplitType === 'undefined') {
    console.error("SplitType is not loaded. Please make sure the CDN is active.");
    return;
  }

  // Create split animation for each character in top and bottom navigation links
  const navBottomLinksSplits = Array.from(navBottomLinks, (n) =>
    new SplitType(n, { type: "chars" })
  );

  const navTopLinksSplits = Array.from(navTopLinks, (n) =>
    new SplitType(n, { type: "chars" })
  );

  // Set up initial styles for navBottom and link image wrappers
  gsap.set(navBottom, { display: "flex" });
  gsap.set(linksImgWrapper, {
    clipPath: (index) => (index % 2 === 1 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)")
  });

  // Function to create hover animation for top navigation links
  const createTopLinkHoverAnimation = (index) => {
    const chars = navTopLinksSplits[index].chars;
    const staggerFrom = index % 2 === 0 ? "start" : "end";
    
    const onEnter = () => {
      gsap.to(chars, {
        y: "-100%",
        stagger: { each: 0.02, from: staggerFrom }
      });
    };

    const onLeave = () => {
      gsap.to(chars, {
        y: 0,
        overwrite: true,
        stagger: { each: 0.02, from: staggerFrom }
      });
    };
    
    navTopLinks[index].addEventListener("mouseenter", onEnter);
    navTopLinks[index].addEventListener("mouseleave", onLeave);
  };

  navTopLinks.forEach((_, index) => createTopLinkHoverAnimation(index));

  // Function to create hover animation for bottom navigation links
  const createBottomLinkHoverAnimation = (index) => {
    const chars = navBottomLinksSplits[index].chars;
    const staggerFrom = index % 2 === 0 ? "start" : "end";
    
    const onEnter = () => {
      const tl = gsap.timeline();
      tl.to(chars, {
          y: "-100%",
          stagger: { each: 0.02, from: staggerFrom }
        })
        .to([linksImgWrapper[2 * index], linksImgWrapper[2 * index + 1]], {
          clipPath: "inset(0% 0% 0% 0%)"
        }, 0.2)
        .fromTo([linksImg[2 * index], linksImg[2 * index + 1]], { scale: 1.5 }, {
          scale: 1,
          duration: 0.75,
          ease: "expo.out"
        }, 0.2);
    };

    const onLeave = () => {
      const tl = gsap.timeline();
      tl.to(chars, {
          y: 0,
          overwrite: true,
          stagger: { each: 0.02, from: staggerFrom }
        })
        .to([linksImgWrapper[2 * index], linksImgWrapper[2 * index + 1]], {
          clipPath: (i) => (i % 2 === 1 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)")
        }, 0.2)
        .fromTo([linksImg[2 * index], linksImg[2 * index + 1]], { scale: 1 }, {
          scale: 1.5,
          duration: 0.75,
          ease: "power2.out"
        }, 0.2);
    };
    
    navBottomLinks[index].addEventListener("mouseenter", onEnter);
    navBottomLinks[index].addEventListener("mouseleave", onLeave);
  };

  navBottomLinks.forEach((_, index) => createBottomLinkHoverAnimation(index));

  // Define the open animation timeline for the menu
  const openAnimation = gsap.timeline({ paused: true })
    .fromTo(navBottom, { clipPath: "inset(0 0 100% 0)" },
    {
      clipPath: "inset(0 0 0% 0)",
      duration: 1.25,
      ease: "expo.inOut"
    })
    .from(allNavLines, {
      clipPath: (index) => (index % 2 === 1 ? "inset(1px 100% 1.15px 0%)" :
        "inset(1px 0% 1.15px 100%)"),
      duration: 1.25,
      ease: "power3.inOut"
    }, 0.25)
    .fromTo(navBottomLinksSplits.map(x => x.lines[0]), { y: "100%" }, {
      y: 0,
      duration: 1.5,
      ease: "power3.inOut"
    }, 0)
    .to(navTopLinks, {
      color: '#1e1d1a'
    }, 0.5)
    .to(navMenuLines, {
      backgroundColor: "#1e1d1a",
      duration: 0.125,
      ease: "power2.out"
    }, 0.5)
    .to(navMenuLines, {
      transform: (i) => `translate(0, ${i % 2 === 0 ? "4px" : "-5px"})`,
      duration: 0.5,
      ease: "power2.out"
    }, 0.5)
    .to(heroTexts, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut"
    }, 0);

  // Define the close animation timeline for the menu
  const closeAnimation = gsap.timeline({ paused: true })
    .to(navBottom, { clipPath: "inset(0 0 100% 0)", duration: 1.5, ease: "expo.inOut" })
    .to(allNavLines, {
      clipPath: (index) => (index % 2 === 1 ? "inset(1px 100% 1.15px 0%)" :
        "inset(1px 0% 1.15px 100%)"),
      duration: 1,
      ease: "power3.inOut"
    }, 0)
    .fromTo(navBottomLinksSplits.map(x => x.lines[0]), { y: 0 }, {
      y: "100%",
      duration: 1,
      ease: "power3.inOut"
    }, 0)
    .to(navTopLinks, {
      color: "white"
    }, "-=0.5")
    .to(navMenuLines, {
      backgroundColor: "white",
      duration: 0.125,
      ease: "power2.out"
    }, "-=0.5")
    .to(navMenuLines, {
      transform: "translate(0)",
      duration: 0.75,
      ease: "power2.out"
    }, "-=0.5")
    .to(heroTexts, {
      opacity: 1,
      duration: 1,
      ease: "power2.out"
    }, 0.5);

  let isClosed = false;

  navMenuButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (isClosed) {
      navBottomLinksSplits.forEach((n) => n.elements[0]?.classList.remove("fade-in"));
      closeAnimation.restart();
    } else {
      openAnimation.restart().call(() => {
        navBottomLinksSplits.forEach((n) => n.elements[0]?.classList.add("fade-in"));
      });
    }
    isClosed = !isClosed;
  });
});
