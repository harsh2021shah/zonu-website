/*
 * ZONU! website behaviour.
 * A dependency-light port of the parts of the Axino template this site uses.
 * Optional libraries (Swiper, AOS, GSAP, ScrollTrigger, SplitType) are only used if loaded.
 */
(function () {
  "use strict";

  var config = window.ZONU_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Store links ---------- */
  function initStoreLinks() {
    var urls = { apple: config.appStoreUrl, google: config.playStoreUrl };
    $$("[data-store]").forEach(function (link) {
      var url = urls[link.getAttribute("data-store")];
      if (url) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
        link.removeAttribute("aria-disabled");
      } else {
        link.classList.add("is-coming-soon");
        link.setAttribute("title", "Coming soon");
        var label = $(".btn-sub", link);
        if (label) label.textContent = "Coming soon";
      }
    });
  }

  /* ---------- Preloader ---------- */
  function hidePreloader() {
    var pre = $(".preloader");
    if (!pre) return;
    pre.classList.add("is-hidden");
    setTimeout(function () { pre.remove(); }, 700);
  }

  /* ---------- Header: sticky + back to top ---------- */
  var header = $(".main-header");
  var sticky = $(".main-header .sticky-header");
  var backTop = $(".back-to-top-wrapper");
  function onScroll() {
    var y = window.pageYOffset;
    if (sticky) {
      sticky.classList.toggle("fixed-header", y > 100);
      sticky.classList.toggle("animated", y > 100);
      sticky.classList.toggle("slideInDown", y > 100);
    }
    if (header) header.classList.toggle("fixed-header", y > 1);
    if (backTop) backTop.classList.toggle("back-to-top-btn-show", y > 300);
    activateNav(y);
  }

  /* ---------- Mobile + sticky menu (copies the main navigation) ---------- */
  function initMenus() {
    var source = $(".main-header .main-menu .navigation");
    if (!source) return;
    $$(".mobile-menu .navigation, .sticky-header .navigation").forEach(function (target) {
      target.innerHTML = source.innerHTML;
    });
    var body = document.body;
    var close = function () {
      body.classList.remove("mobile-menu-visible");
      $$(".mobile-nav-toggler").forEach(function (t) { t.setAttribute("aria-expanded", "false"); });
    };
    $$(".mobile-nav-toggler").forEach(function (t) {
      t.addEventListener("click", function () {
        body.classList.add("mobile-menu-visible");
        t.setAttribute("aria-expanded", "true");
      });
    });
    $$(".mobile-menu .menu-backdrop, .mobile-menu .close-btn").forEach(function (el) {
      el.addEventListener("click", close);
    });
    $$(".mobile-menu .navigation a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- Highlight the menu item of the section in view (home page) ---------- */
  var navSections = [];
  function initNavSections() {
    $$(".main-menu .navigation a[href^='#']").forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var section = id && document.getElementById(id);
      if (section && navSections.indexOf(section) === -1) navSections.push(section);
    });
  }
  function activateNav(y) {
    if (!navSections.length) return;
    var current = null;
    navSections.forEach(function (s) {
      if (s.getBoundingClientRect().top + y - 160 <= y) current = s.id;
    });
    $$(".navigation li").forEach(function (li) {
      var a = li.querySelector("a");
      li.classList.toggle("current", !!current && a && a.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    var btn = $("#back_to_top");
    if (btn) btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
  }

  /* ---------- FAQ accordion ---------- */
  function initAccordion() {
    $$(".accordion-box").forEach(function (box) {
      $$(".acc-btn", box).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var open = btn.classList.contains("active");
          $$(".acc-btn", box).forEach(function (b) {
            b.classList.remove("active");
            b.setAttribute("aria-expanded", "false");
            b.nextElementSibling.classList.remove("current");
            b.parentElement.classList.remove("active-block");
          });
          if (!open) {
            btn.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            btn.nextElementSibling.classList.add("current");
            btn.parentElement.classList.add("active-block");
          }
        });
      });
    });
  }

  /* ---------- Carousels ---------- */
  function initSwipers() {
    if (typeof Swiper === "undefined") return;
    if ($(".clients-swiper")) {
      new Swiper(".clients-swiper", {
        slidesPerView: "auto",
        spaceBetween: 24,
        speed: 4000,
        loop: true,
        allowTouchMove: false,
        autoplay: reduceMotion ? false : { delay: 0, disableOnInteraction: false }
      });
    }
    if ($(".feature-swiper-h2")) {
      new Swiper(".feature-swiper-h2", {
        slidesPerView: 1.4,
        centeredSlides: true,
        spaceBetween: 20,
        speed: 600,
        loop: true,
        grabCursor: true,
        autoplay: reduceMotion ? false : { delay: 2500, disableOnInteraction: false },
        breakpoints: {
          576: { slidesPerView: 2.2, centeredSlides: false },
          768: { slidesPerView: 3, centeredSlides: false },
          992: { slidesPerView: 4, centeredSlides: false },
          1200: { slidesPerView: 5, centeredSlides: false },
          1400: { slidesPerView: 6, centeredSlides: false }
        }
      });
    }
  }

  /* ---------- Scroll animations ---------- */
  function initAnimations() {
    if (typeof AOS !== "undefined") AOS.init({ once: true, disable: reduceMotion });
    if (reduceMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // Headline colour reveal, letter by letter
    if (typeof SplitType !== "undefined") {
      $$(".text-reveal-anim").forEach(function (el) {
        var split = new SplitType(el, { types: "words,chars" });
        gsap.from(split.chars, {
          scrollTrigger: { trigger: el, start: "top 75%", end: "top 25%", scrub: true },
          color: "var(--theme-color1)",
          stagger: 5,
          ease: "back.out"
        });
      });
    }

    // Background shapes drift slowly
    $$(".tm-gsap-img-parallax").forEach(function (container) {
      var img = container.querySelector("img");
      if (!img) return;
      gsap.timeline({ scrollTrigger: { trigger: container, scrub: 0.5 } })
        .from(img, { yPercent: -30, ease: "none" })
        .to(img, { yPercent: 30, ease: "none" });
    });

    // Large outline word in the footer
    $$(".scroll-text").forEach(function (section) {
      var text = section.querySelector(".text1");
      if (!text) return;
      gsap.from(text, {
        xPercent: 20,
        scrollTrigger: { trigger: section, start: "top 100%", end: "bottom top", scrub: 1 }
      });
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStoreLinks();
    initMenus();
    initNavSections();
    initBackToTop();
    initAccordion();
    initSwipers();
    initYear();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  });

  window.addEventListener("load", function () {
    hidePreloader();
    initAnimations();
  });

  // Never leave the preloader up if a slow asset delays "load"
  setTimeout(hidePreloader, 4000);
})();
