/* ============================================
   Excellence Oral Care & Implant Centre
   Vanilla JavaScript — ES6+
   ============================================ */

(function () {
  'use strict';

  // ===== CONFIGURATION =====
  const WHATSAPP_NUMBER = '919876543210';
  const BASE_WA_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

  // ===== DOM ELEMENTS =====
  const header = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const faqItems = document.querySelectorAll('.faq-item');
  const resultTabs = document.querySelectorAll('.result-tab');
  const resultCards = document.querySelectorAll('.result-card');
  const baSliders = document.querySelectorAll('.ba-slider');

  // ===== 1. STICKY HEADER SCROLL EFFECT =====
  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }

  function updateHeader() {
    if (lastScrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ===== 2. ACTIVE NAV LINK ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ===== 3. MOBILE DRAWER NAVIGATION =====
  function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('open');
    isOpen ? closeDrawer() : openDrawer();
  });

  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);

  // Close drawer when a nav link is clicked
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // ===== 4. FAQ ACCORDION =====
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherAnswer = otherItem.querySelector('.faq-answer');
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAnswer.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('open');
        questionBtn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('open');
        questionBtn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ===== 5. BEFORE/AFTER INTERACTIVE SLIDER =====
  baSliders.forEach((slider) => {
    const beforeImage = slider.querySelector('.ba-before');
    const handle = slider.querySelector('.ba-handle');
    let isDragging = false;

    function getPosition(e) {
      const rect = slider.getBoundingClientRect();
      let x;
      if (e.touches) {
        x = e.touches[0].clientX - rect.left;
      } else {
        x = e.clientX - rect.left;
      }
      return Math.max(0, Math.min(x, rect.width));
    }

    function updateSlider(x) {
      const rect = slider.getBoundingClientRect();
      const percent = (x / rect.width) * 100;
      beforeImage.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      handle.style.left = percent + '%';
    }

    function startDrag(e) {
      e.preventDefault();
      isDragging = true;
      slider.style.cursor = 'grabbing';
      const x = getPosition(e);
      updateSlider(x);
    }

    function onDrag(e) {
      if (!isDragging) return;
      e.preventDefault();
      const x = getPosition(e);
      updateSlider(x);
    }

    function stopDrag() {
      isDragging = false;
      slider.style.cursor = 'col-resize';
    }

    // Mouse events
    slider.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', stopDrag);

    // Touch events
    slider.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('touchmove', onDrag, { passive: false });
    window.addEventListener('touchend', stopDrag);

    // Click to position
    slider.addEventListener('click', (e) => {
      const x = getPosition(e);
      updateSlider(x);
    });
  });

  // ===== 6. RESULT FILTER TABS =====
  resultTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      // Update active tab
      resultTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Filter cards
      resultCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp .4s var(--ease) both';
        } else {
          card.classList.add('hidden');
          card.style.animation = '';
        }
      });
    });
  });

  // ===== 7. SCROLL REVEAL ANIMATIONS =====
  function initScrollReveal() {
    // Add fade-in-up class to elements that should animate
    const animateElements = [
      ...document.querySelectorAll('.service-card'),
      ...document.querySelectorAll('.result-card'),
      ...document.querySelectorAll('.testimonial-card'),
      ...document.querySelectorAll('.faq-item'),
      ...document.querySelectorAll('.contact-card'),
      ...document.querySelectorAll('.doctor-photo-card'),
      ...document.querySelectorAll('.doctor-info'),
      ...document.querySelectorAll('.google-review-cta'),
      ...document.querySelectorAll('.map-wrapper'),
    ];

    animateElements.forEach((el) => el.classList.add('fade-in-up'));

    // Add stagger to grids
    const staggerContainers = [
      document.querySelector('.services-grid'),
      document.querySelector('.testimonials-grid'),
      document.querySelector('.results-grid'),
      document.querySelector('.faq-list'),
    ];
    staggerContainers.forEach((c) => {
      if (c) c.classList.add('stagger-children');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    animateElements.forEach((el) => observer.observe(el));
  }

  // ===== 8. SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72;
        const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // ===== 9. DYNAMIC WHATSAPP URL GENERATION =====
  // This function can be called from service-specific CTAs
  function generateWhatsAppURL(message) {
    const encodedMessage = encodeURIComponent(message);
    return `${BASE_WA_URL}?text=${encodedMessage}`;
  }

  // Make available globally for potential future use
  window.generateWhatsAppURL = generateWhatsAppURL;

  // ===== 10. WHATSAPP FLOAT LABEL SHOW/HIDE ON SCROLL =====
  const whatsappFloat = document.getElementById('whatsapp-float');
  let floatVisible = false;

  function toggleWhatsAppFloat() {
    if (window.scrollY > 300 && !floatVisible) {
      whatsappFloat.style.opacity = '1';
      whatsappFloat.style.transform = 'scale(1)';
      floatVisible = true;
    } else if (window.scrollY <= 300 && floatVisible) {
      whatsappFloat.style.opacity = '0';
      whatsappFloat.style.transform = 'scale(0.5)';
      floatVisible = false;
    }
  }

  // Initial state — hidden until scroll
  if (whatsappFloat) {
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.transform = 'scale(0.5)';
    whatsappFloat.style.transition = 'opacity 300ms ease, transform 300ms ease';
  }

  window.addEventListener('scroll', toggleWhatsAppFloat, { passive: true });

  // ===== INIT =====
  function init() {
    updateHeader();
    updateActiveNav();
    initScrollReveal();
    toggleWhatsAppFloat();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
