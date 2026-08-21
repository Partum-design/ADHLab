(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Preloader ---------------- */
  var preloader = document.getElementById('preloader');
  if (preloader) {
    document.body.classList.add('is-loading');
    var minTime = 1500;
    var start = Date.now();
    var hidden = false;

    function hidePreloader() {
      if (hidden) return;
      hidden = true;
      var elapsed = Date.now() - start;
      var wait = Math.max(0, minTime - elapsed);
      setTimeout(function () {
        preloader.classList.add('is-hidden');
        document.body.classList.remove('is-loading');
        setTimeout(function () {
          if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
        }, 800);
      }, wait);
    }

    window.addEventListener('load', hidePreloader);
    // Fallback in case load event is delayed by slow third-party assets.
    setTimeout(hidePreloader, 3500);
  }

  /* ---------------- Header / nav ---------------- */
  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelectorAll('.nav-link');
  var backToTop = document.getElementById('backToTop');
  var yearEl = document.getElementById('year');
  var contactForm = document.getElementById('contactForm');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var scrollProgressBar = document.getElementById('scrollProgressBar');

  function onScroll() {
    var scrolled = window.scrollY > 12;
    if (header) header.classList.toggle('scrolled', scrolled);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 480);
    if (scrollProgressBar) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgressBar.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    });
  }
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Scrollspy — only meaningful on the home page, where sections live in-page.
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('main section[id], main#inicio')
  );
  if (sections.length) {
    function onSpy() {
      var scrollPos = window.scrollY + 140;
      var currentId = sections[0] && sections[0].id;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= scrollPos) currentId = sec.id;
      });
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href') || '';
        var match = href === '#' + currentId || href === '/#' + currentId || href === './#' + currentId;
        if (link.hasAttribute('data-page-link')) return;
        link.classList.toggle('active', match);
      });
    }
    window.addEventListener('scroll', onSpy, { passive: true });
    onSpy();
  }

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- Contact form -> WhatsApp ---------------- */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('name') || {}).value || '';
      var phone = (document.getElementById('phone') || {}).value || '';
      var study = document.getElementById('study');
      var message = (document.getElementById('message') || {}).value || '';

      var text = 'Hola, soy ' + name.trim() + ' (tel. ' + phone.trim() + ').';
      if (study && study.value) text += ' Me interesa: ' + study.value + '.';
      if (message.trim()) text += ' ' + message.trim();

      var url = 'https://wa.me/524523071775?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(function (el, i) {
        el.style.transitionDelay = (i % 4) * 90 + 'ms';
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---------------- Hero photo parallax ---------------- */
  var heroPhoto = document.querySelector('.hero-photo-frame img, .page-hero-media img');
  if (heroPhoto && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var offset = Math.min(window.scrollY * 0.08, 40);
      heroPhoto.style.transform = 'translateY(' + offset + 'px) scale(1.04)';
    }, { passive: true });
  }

  /* ---------------- Hero photo tilt (mouse) ---------------- */
  var heroVisual = document.querySelector('.hero-visual');
  var heroFrame = heroVisual && heroVisual.querySelector('.hero-photo-frame');
  if (heroVisual && heroFrame && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heroVisual.addEventListener('mousemove', function (e) {
      var rect = heroVisual.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      heroFrame.style.transform = 'rotateY(' + (px * 8) + 'deg) rotateX(' + (py * -8) + 'deg)';
    });
    heroVisual.addEventListener('mouseleave', function () {
      heroFrame.style.transform = '';
    });
  }

  /* ---------------- Service filters (servicios page) ---------------- */
  var filterChips = document.querySelectorAll('.filter-chip');
  var filterCards = document.querySelectorAll('[data-category]');
  if (filterChips.length && filterCards.length) {
    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        filterChips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        var filter = chip.getAttribute('data-filter');
        filterCards.forEach(function (card) {
          var show = filter === 'all' || card.getAttribute('data-category') === filter;
          card.hidden = !show;
        });
      });
    });
  }

  /* ---------------- Horizontal sticky scroll ("scroll right") ---------------- */
  var hScroll = document.querySelector('.h-scroll');
  if (hScroll) {
    var track = hScroll.querySelector('.h-scroll-track');
    var viewport = hScroll.querySelector('.h-scroll-viewport');
    var progressBar = hScroll.querySelector('.h-scroll-progress-bar');
    var pin = hScroll.querySelector('.h-scroll-pin');
    var ticking = false;
    var mqDesktop = window.matchMedia('(min-width: 761px)');

    function updateHScroll() {
      ticking = false;
      if (!mqDesktop.matches || reduceMotion) {
        if (track) track.style.transform = '';
        return;
      }
      var rect = hScroll.getBoundingClientRect();
      var total = hScroll.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      var progress = (-rect.top) / total;
      progress = Math.max(0, Math.min(1, progress));

      var maxScroll = Math.max(0, track.scrollWidth - viewport.clientWidth);
      var x = -(progress * maxScroll);
      track.style.transform = 'translateX(' + x + 'px)';
      if (progressBar) progressBar.style.width = (progress * 100) + '%';
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHScroll);
      }
    }

    if (track && viewport) {
      window.addEventListener('scroll', requestTick, { passive: true });
      window.addEventListener('resize', requestTick);
      updateHScroll();
    }
  }
})();
