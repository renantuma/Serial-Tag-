  // ── Mobile menu toggle ──
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobile-nav');
  const menuOpen    = document.getElementById('menu-open');
  const menuClose   = document.getElementById('menu-close');
 
  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuOpen.style.display  = isOpen ? 'none' : 'block';
    menuClose.style.display = isOpen ? 'block' : 'none';
  });
 
  // Close mobile menu on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuOpen.style.display  = 'block';
      menuClose.style.display = 'none';
    });
  });
 
  // ── Scroll-triggered animations ──
  const animEls = document.querySelectorAll('.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-scale');
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
 
  animEls.forEach(el => {
    // Elements already in viewport on load (hero) are handled by CSS animated class already set
    if (!el.closest('#hero')) {
      el.classList.remove('animated');
      observer.observe(el);
    }
  });
 
  // ── Smooth active nav highlight on scroll ──
  const sections = document.querySelectorAll('section[id], #hero');
  const navLinks = document.querySelectorAll('nav.desktop a[href^="#"]');
 
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--indigo-600)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
 
  sections.forEach(s => navObserver.observe(s));