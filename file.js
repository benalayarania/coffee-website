(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Sticky header shadow + active nav link on scroll
  --------------------------------------------------------- */
  var header = document.getElementById("siteHeader");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".navlink"));

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);

    var scrollPos = window.scrollY + 140;
    var current = sections[0] && sections[0].id;
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + current;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    var backToTop = document.getElementById("backToTop");
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var navCollapse = document.getElementById("navMenu");

  function closeMobileNav() {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navCollapse.classList.remove("is-open");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    navCollapse.classList.toggle("is-open", !isOpen);
  });

  navCollapse.addEventListener("click", function (event) {
    if (event.target.matches("[data-nav], .nav-cta")) {
      closeMobileNav();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      closeMobileNav();
      navToggle.focus();
    }
  });

  /* ---------------------------------------------------------
     Menu tabs (accessible tablist pattern)
  --------------------------------------------------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".menu-panel"));

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      var show = panel.id === "panel-" + tab.dataset.tab;
      panel.classList.toggle("is-active", show);
      panel.hidden = !show;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab);
    });
    tab.addEventListener("keydown", function (event) {
      var newIndex = null;
      if (event.key === "ArrowRight") newIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") newIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") newIndex = 0;
      if (event.key === "End") newIndex = tabs.length - 1;
      if (newIndex !== null) {
        event.preventDefault();
        tabs[newIndex].focus();
        activateTab(tabs[newIndex]);
      }
    });
  });

  /* ---------------------------------------------------------
     Testimonial carousel (auto-rotate, pause on hover/focus/
     reduced-motion, keyboard + dot navigation)
  --------------------------------------------------------- */
  var track = document.getElementById("testimonialTrack");
  var slides = Array.prototype.slice.call(track.querySelectorAll(".testimonial-slide"));
  var dotsWrap = document.getElementById("testimonialDots");
  var prevBtn = document.getElementById("testimonialPrev");
  var nextBtn = document.getElementById("testimonialNext");
  var pauseBtn = document.getElementById("testimonialPause");
  var current = 0;
  var timer = null;
  var isPaused = prefersReducedMotion;

  slides.forEach(function (slide, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
    dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
    if (i === 0) dot.classList.add("is-active");
    dot.addEventListener("click", function () {
      goTo(i);
      restartTimer();
    });
    dotsWrap.appendChild(dot);
  });

  var dots = Array.prototype.slice.call(dotsWrap.children);

  function goTo(index) {
    slides[current].hidden = true;
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    dots[current].setAttribute("aria-selected", "false");

    current = (index + slides.length) % slides.length;

    slides[current].hidden = false;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
    dots[current].setAttribute("aria-selected", "true");
  }

  function startTimer() {
    if (isPaused) return;
    timer = window.setInterval(function () {
      goTo(current + 1);
    }, 6000);
  }

  function stopTimer() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function restartTimer() {
    stopTimer();
    startTimer();
  }

  prevBtn.addEventListener("click", function () {
    goTo(current - 1);
    restartTimer();
  });
  nextBtn.addEventListener("click", function () {
    goTo(current + 1);
    restartTimer();
  });

  pauseBtn.addEventListener("click", function () {
    isPaused = !isPaused;
    pauseBtn.setAttribute("aria-pressed", String(isPaused));
    pauseBtn.setAttribute("aria-label", isPaused ? "Resume automatic rotation" : "Pause automatic rotation");
    pauseBtn.querySelector(".icon-pause").hidden = isPaused;
    pauseBtn.querySelector(".icon-play").hidden = !isPaused;
    if (isPaused) {
      stopTimer();
    } else {
      startTimer();
    }
  });

  var carousel = document.querySelector(".testimonial-carousel");
  carousel.addEventListener("mouseenter", stopTimer);
  carousel.addEventListener("mouseleave", function () {
    if (!isPaused) startTimer();
  });
  carousel.addEventListener("focusin", stopTimer);
  carousel.addEventListener("focusout", function () {
    if (!isPaused) startTimer();
  });

  if (isPaused) {
    pauseBtn.setAttribute("aria-pressed", "true");
    pauseBtn.setAttribute("aria-label", "Resume automatic rotation");
    pauseBtn.querySelector(".icon-pause").hidden = true;
    pauseBtn.querySelector(".icon-play").hidden = false;
  } else {
    startTimer();
  }

  /* ---------------------------------------------------------
     Gallery lightbox
  --------------------------------------------------------- */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxPrev = document.getElementById("lightboxPrev");
  var lightboxNext = document.getElementById("lightboxNext");
  var galleryIndex = 0;
  var lastFocusedBeforeLightbox = null;

  function openLightbox(index) {
    galleryIndex = index;
    var item = galleryItems[galleryIndex];
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.dataset.caption;
    lightboxCaption.textContent = item.dataset.caption;
    lastFocusedBeforeLightbox = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lightboxImage.src = "";
    if (lastFocusedBeforeLightbox) lastFocusedBeforeLightbox.focus();
  }

  function showLightboxAt(index) {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    var item = galleryItems[galleryIndex];
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.dataset.caption;
    lightboxCaption.textContent = item.dataset.caption;
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", function () {
    showLightboxAt(galleryIndex - 1);
  });
  lightboxNext.addEventListener("click", function () {
    showLightboxAt(galleryIndex + 1);
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showLightboxAt(galleryIndex - 1);
    if (event.key === "ArrowRight") showLightboxAt(galleryIndex + 1);
    if (event.key === "Tab") {
      var focusables = [lightboxClose, lightboxPrev, lightboxNext];
      var idx = focusables.indexOf(document.activeElement);
      event.preventDefault();
      if (event.shiftKey) {
        focusables[(idx - 1 + focusables.length) % focusables.length].focus();
      } else {
        focusables[(idx + 1) % focusables.length].focus();
      }
    }
  });

  /* ---------------------------------------------------------
     Back to top
  --------------------------------------------------------- */
  document.getElementById("backToTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------------------------------------------------------
     Scroll reveal (IntersectionObserver)
  --------------------------------------------------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------------------------------------------------------
     Contact form validation (inline + focusable error summary,
     preserves input on failure)
  --------------------------------------------------------- */
  var form = document.getElementById("contactForm");
  var errorSummary = document.getElementById("formErrorSummary");
  var errorList = document.getElementById("formErrorList");
  var successMessage = document.getElementById("formSuccess");

  var fieldConfig = [
    { id: "nameField", label: "Full name", validate: function (v) { return v.trim().length > 0; }, message: "Enter your full name" },
    { id: "emailField", label: "Email address", validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }, message: "Enter a valid email address" },
    { id: "subjectField", label: "Subject", validate: function (v) { return v.trim().length > 0; }, message: "Enter a subject" },
    { id: "messageField", label: "Message", validate: function (v) { return v.trim().length >= 10; }, message: "Enter a message of at least 10 characters" }
  ];

  function setFieldError(field, message) {
    var input = document.getElementById(field.id);
    var errorEl = document.getElementById(field.id + "Error");
    var wrapper = input.closest(".form-field");
    if (message) {
      wrapper.classList.add("has-error");
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", field.id + "Error");
    } else {
      wrapper.classList.remove("has-error");
      errorEl.textContent = "";
      input.removeAttribute("aria-invalid");
    }
  }

  fieldConfig.forEach(function (field) {
    var input = document.getElementById(field.id);
    input.addEventListener("blur", function () {
      var ok = field.validate(input.value);
      setFieldError(field, ok ? "" : field.message);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.hidden = true;

    var failed = [];
    fieldConfig.forEach(function (field) {
      var input = document.getElementById(field.id);
      var ok = field.validate(input.value);
      setFieldError(field, ok ? "" : field.message);
      if (!ok) failed.push(field);
    });

    if (failed.length) {
      errorList.innerHTML = "";
      failed.forEach(function (field) {
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + field.id;
        link.textContent = field.message;
        link.addEventListener("click", function (e) {
          e.preventDefault();
          document.getElementById(field.id).focus();
        });
        li.appendChild(link);
        errorList.appendChild(li);
      });
      errorSummary.hidden = false;
      errorSummary.focus();
      return;
    }

    errorSummary.hidden = true;

    var submitBtn = form.querySelector(".form-submit");
    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;

    window.setTimeout(function () {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
      successMessage.hidden = false;
      form.reset();
      fieldConfig.forEach(function (field) {
        setFieldError(field, "");
      });
    }, 900);
  });
})();
