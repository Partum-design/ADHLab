(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var body = document.body;
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelectorAll(".nav a");
  var backTop = document.querySelector(".back-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (backTop) backTop.classList.toggle("show", y > 480);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      body.classList.toggle("nav-open");
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      body.classList.remove("nav-open");
    });
  });

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });

    /* Safety net: guarantee visibility even if an element never
       intersects (e.g. taller-than-viewport content, edge cases). */
    window.setTimeout(function () {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 2500);
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("cf-name").value.trim();
      var phone = document.getElementById("cf-phone").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var service = document.getElementById("cf-service");
      var serviceText = service ? service.options[service.selectedIndex].text : "";
      var message = document.getElementById("cf-message").value.trim();

      var lines = [
        "Hola ADH, me gustaria solicitar informacion.",
        "Nombre: " + name,
        "Telefono: " + phone
      ];
      if (email) lines.push("Correo: " + email);
      if (service && service.value) lines.push("Estudio de interes: " + serviceText);
      if (message) lines.push("Mensaje: " + message);

      var text = encodeURIComponent(lines.join("\n"));
      var whatsappUrl = "https://wa.me/524523071775?text=" + text;

      var successBox = document.getElementById("form-success");
      if (successBox) successBox.classList.add("show");

      window.open(whatsappUrl, "_blank", "noopener");
      contactForm.reset();
    });
  }
})();
