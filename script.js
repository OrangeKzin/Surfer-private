(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.getElementById("navToggle");
  var nav = document.querySelector(".nav");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  }

  function formatNumber(value) {
    return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = formatNumber(target);
      return;
    }
    var duration = 1300;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".pv-faq-item"));
  faqItems.forEach(function (item) {
    var summary = item.querySelector(".pv-faq-summary");
    var panel = item.querySelector(".pv-faq-panel");
    if (!summary || !panel) return;

    var expanded = item.open;
    var timer = null;

    function setHeight(value) {
      panel.style.setProperty("--pv-faq-h", value);
    }

    summary.addEventListener("click", function (event) {
      event.preventDefault();
      if (reduceMotion) {
        expanded = !expanded;
        item.open = expanded;
        return;
      }
      window.clearTimeout(timer);
      if (expanded) {
        expanded = false;
        setHeight(panel.scrollHeight + "px");
        void panel.offsetHeight;
        setHeight("0px");
        timer = window.setTimeout(function () {
          if (expanded) return;
          item.open = false;
          setHeight("auto");
        }, 320);
      } else {
        expanded = true;
        item.open = true;
        setHeight("0px");
        void panel.offsetHeight;
        setHeight(panel.scrollHeight + "px");
        timer = window.setTimeout(function () {
          if (expanded) setHeight("auto");
        }, 320);
      }
    });
  });
})();
