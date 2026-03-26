/* ============================================================
   PORTFOLIO — SCRIPT.JS
   Pure Vanilla JavaScript + GSAP Animations + EmailJS
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1. LOADING SCREEN
     ============================================================ */
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingBarFill = document.getElementById('loadingBarFill');
  let loadProgress = 0;

  function advanceLoader() {
    if (loadProgress >= 100) {
      // Fade out loading screen with GSAP
      gsap.to(loadingScreen, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: function () {
          loadingScreen.style.display = 'none';
          document.body.style.overflow = '';
          initHeroAnimations();
        }
      });
      return;
    }
    const increment = Math.random() * 18 + 5;
    loadProgress = Math.min(loadProgress + increment, 100);
    loadingBarFill.style.width = loadProgress + '%';
    setTimeout(advanceLoader, 120 + Math.random() * 180);
  }

  document.body.style.overflow = 'hidden';
  setTimeout(advanceLoader, 400);

  /* ============================================================
     2. CUSTOM CURSOR
     ============================================================ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover detection
  const hoverTargets = 'a, button, .btn-gradient, .btn-outline, .project-card, .cert-card, .achievement-card, input, textarea';
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest(hoverTargets)) {
      cursorDot.classList.add('hovering');
      cursorRing.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest(hoverTargets)) {
      cursorDot.classList.remove('hovering');
      cursorRing.classList.remove('hovering');
    }
  });

  /* ============================================================
     3. THEME TOGGLE
     ============================================================ */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlEl = document.documentElement;

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (theme === 'light') {
      themeIcon.className = 'fas fa-moon';
    } else {
      themeIcon.className = 'fas fa-sun';
    }
  }

  // Restore saved theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);

  themeToggle.addEventListener('click', function () {
    const current = htmlEl.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ============================================================
     4. SCROLL PROGRESS BAR
     ============================================================ */
  const scrollProgress = document.getElementById('scrollProgress');

  window.addEventListener('scroll', function () {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  });

  /* ============================================================
     5. NAVBAR — HAMBURGER & ACTIVE SECTION
     ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active section highlight with IntersectionObserver
  const sections = document.querySelectorAll('.section, .hero');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinkEls.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-64px 0px 0px 0px' });

  sections.forEach(function (sec) { sectionObserver.observe(sec); });

  /* ============================================================
     6. EMBER PARTICLES
     ============================================================ */
  function createEmbers() {
    document.querySelectorAll('.embers').forEach(function (container) {
      for (var i = 0; i < 18; i++) {
        var ember = document.createElement('div');
        ember.classList.add('ember');
        ember.style.left = Math.random() * 100 + '%';
        ember.style.bottom = -(Math.random() * 40) + 'px';
        ember.style.animationDuration = (4 + Math.random() * 8) + 's';
        ember.style.animationDelay = (Math.random() * 6) + 's';
        ember.style.width = (2 + Math.random() * 3) + 'px';
        ember.style.height = ember.style.width;
        container.appendChild(ember);
      }
    });
  }
  createEmbers();

  /* ============================================================
     7. TYPEWRITER EFFECT
     ============================================================ */
  var typewriterEl = document.getElementById('typewriterText');
  var phrases = ['AI & ML Enthusiast', 'Full Stack Developer', 'Problem Solver', 'Innovation Driven'];
  var phraseIndex = 0, charIndex = 0, isDeleting = false;

  function typewrite() {
    var current = phrases[phraseIndex];
    if (isDeleting) {
      charIndex--;
      typewriterEl.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      typewriterEl.textContent = current.substring(0, charIndex);
    }

    var speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }
    setTimeout(typewrite, speed);
  }

  /* ============================================================
     8. MAGNETIC BUTTON EFFECT
     ============================================================ */
  document.querySelectorAll('.magnetic-btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.3) + 'px)';
    });
    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });

  /* ============================================================
     9. 3D TILT ON PROJECT CARDS
     ============================================================ */
  document.querySelectorAll('.tilt-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'perspective(600px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg) scale(1.02)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  /* ============================================================
     10. GSAP HERO ANIMATIONS
     ============================================================ */
  function initHeroAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Animate hero photo
    tl.from('#heroPhoto', { opacity: 0, x: -60, duration: 0.8 });

    // Animate hero name letter by letter
    var nameEl = document.getElementById('heroName');
    var nameText = nameEl.textContent;
    nameEl.innerHTML = '';
    for (var i = 0; i < nameText.length; i++) {
      var span = document.createElement('span');
      span.textContent = nameText[i] === ' ' ? '\u00A0' : nameText[i];
      nameEl.appendChild(span);
    }
    tl.to('#heroName span', {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      duration: 0.4
    }, '-=0.3');

    gsap.set('#heroName span', { opacity: 0, y: 30 });
    tl.to('#heroName span', { opacity: 1, y: 0, stagger: 0.05, duration: 0.4 }, '-=0.3');

    // Start typewriter after name appears
    tl.call(typewrite, null, '+=0.2');

    // Animate CTA
    tl.from('#heroCta', { opacity: 0, y: 20, duration: 0.5 }, '+=0.3');

    /* ============================================================
       11. GSAP SCROLL ANIMATIONS
       ============================================================ */

    // About section
    gsap.from('.about-bio', {
      scrollTrigger: { trigger: '.about', start: 'top 75%' },
      opacity: 0, y: 40, duration: 0.8
    });

    // Skills — progress bars
    document.querySelectorAll('.skill-row').forEach(function (row) {
      var pct = row.getAttribute('data-percent');
      var fill = row.querySelector('.skill-fill');
      gsap.to(fill, {
        width: pct + '%',
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: row, start: 'top 85%' }
      });
    });

    // Skills — soft skill tags
    gsap.to('.pill-tag', {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.soft-skills', start: 'top 80%' }
    });

    // Project cards
    gsap.from('.project-card', {
      scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
      opacity: 0, y: 50, stagger: 0.15, duration: 0.7
    });

    // Certificate cards
    gsap.from('.cert-card', {
      scrollTrigger: { trigger: '.certificates-grid', start: 'top 80%' },
      opacity: 0, y: 50, stagger: 0.15, duration: 0.7
    });

    // Achievement cards
    gsap.from('.achievement-card', {
      scrollTrigger: { trigger: '.achievements-grid', start: 'top 80%' },
      opacity: 0, scale: 0.8, stagger: 0.15, duration: 0.6
    });

    // Timeline nodes
    gsap.utils.toArray('.timeline-node').forEach(function (node, i) {
      var xDir = node.classList.contains('node-left') ? -50 : 50;
      gsap.from(node, {
        scrollTrigger: { trigger: node, start: 'top 85%' },
        opacity: 0, x: xDir, duration: 0.7, delay: i * 0.15
      });
    });

    // Resume section
    gsap.from('.resume-heading', {
      scrollTrigger: { trigger: '.resume-section', start: 'top 75%' },
      opacity: 0, y: 40, duration: 0.8
    });

    // Contact section
    gsap.from('.contact-form', {
      scrollTrigger: { trigger: '.contact', start: 'top 75%' },
      opacity: 0, y: 40, duration: 0.8
    });
    gsap.from('.contact-info', {
      scrollTrigger: { trigger: '.contact-info', start: 'top 90%' },
      opacity: 0, y: 30, duration: 0.6
    });
  }

  /* ============================================================
     12. EMAILJS — CONTACT FORM
     ============================================================ */
  var contactForm = document.getElementById('contactForm');
  var formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    /*
     * ====================================================
     * HOW TO SET UP EMAILJS:
     *
     * 1. Go to https://www.emailjs.com and create a free account
     * 2. Create an Email Service (e.g., Gmail) — note your SERVICE ID
     * 3. Create an Email Template — note your TEMPLATE ID
     * 4. Go to Account > API Keys — copy your PUBLIC KEY
     * 5. Replace the placeholders below with your actual IDs:
     * ====================================================
     */

    // Replace 'YOUR_PUBLIC_KEY' with your EmailJS Public Key
    emailjs.init('YOUR_PUBLIC_KEY');

    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' below
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
      .then(function () {
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(function () {
          formSuccess.classList.remove('show');
        }, 4000);
      }, function (error) {
        console.error('EmailJS error:', error);
        alert('Failed to send message. Please try again later.');
      });
  });

})();
