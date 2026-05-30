/* The Firehose - static prototype
   Minimal, dependency-free progressive enhancement.
   No tracking, no analytics, no network calls. */

(function () {
  "use strict";

  // Smooth-scroll for in-page anchors (respects reduced-motion via CSS).
  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute("href");
    if (id === "#" || id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move focus for accessibility without forcing a visible outline jump.
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  // Reveal sections as they enter the viewport. Falls back to fully visible.
  var supportsIO = "IntersectionObserver" in window;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsIO && !reduce) {
    var els = document.querySelectorAll(".item, .action-card, .stage, .guardrail");
    els.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });
    var show = function (el) {
      el.style.opacity = "1";
      el.style.transform = "none";
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden if the observer does not fire.
    window.setTimeout(function () { els.forEach(show); }, 2500);
  }
})();
