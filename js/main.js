(function () {
  'use strict';

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelectorAll('.nav-link');
  var backToTop = document.getElementById('backToTop');
  var yearEl = document.getElementById('year');
  var contactForm = document.getElementById('contactForm');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header shadow + back-to-top visibility on scroll
  function onScroll() {
    var scrolled = window.scrollY > 12;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  function closeNav() {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  navToggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Active link highlight on scroll (scrollspy)
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('main section[id], main#inicio')
  );
  function onSpy() {
    var scrollPos = window.scrollY + 120;
    var currentId = sections[0] && sections[0].id;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', match);
    });
  }
  window.addEventListener('scroll', onSpy, { passive: true });
  onSpy();

  // Back to top
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Contact form -> WhatsApp
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var message = document.getElementById('message').value.trim();

      var text = 'Hola, soy ' + name + ' (tel. ' + phone + '). ' + message;
      var url = 'https://wa.me/524523071775?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener');
    });
  }
})();
