(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScroll(); initMobileNav(); initScrollReveal();
    initBackToTop(); initFaq(); initGalleryFilter(); initLightbox();
    initContactForm(); setCurrentYear();
  });

  function initHeaderScroll() {
    var h = document.querySelector(".site-header");
    if (!h) return;
    function s() { window.scrollY > 8 ? h.classList.add("scrolled") : h.classList.remove("scrolled"); }
    s(); window.addEventListener("scroll", s, { passive: true });
  }

  function initMobileNav() {
    var t = document.querySelector(".nav-toggle"), n = document.querySelector(".main-nav");
    var overlay = document.querySelector(".nav-sidebar-overlay");
    var closeBtn = n ? n.querySelector(".nav-close-btn") : null;
    if (!t || !n) return;
    function open() {
      n.classList.add("open");
      t.classList.add("is-active");
      t.setAttribute("aria-expanded", "true");
      if (overlay) { overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); }
      document.documentElement.classList.add("nav-open");
      document.body.classList.add("nav-open");
    }
    function close() {
      n.classList.remove("open");
      t.classList.remove("is-active");
      t.setAttribute("aria-expanded", "false");
      if (overlay) { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); }
      document.documentElement.classList.remove("nav-open");
      document.body.classList.remove("nav-open");
    }
    t.addEventListener("click", function (e) { e.stopPropagation(); n.classList.contains("open") ? close() : open(); });
    n.addEventListener("click", function (e) { e.stopPropagation(); });
    if (closeBtn) closeBtn.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    if (overlay) overlay.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    n.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { close(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && n.classList.contains("open")) { close(); t.focus(); } });
  }

  function initScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(function (el) { obs.observe(el); });
  }

  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;
    window.addEventListener("scroll", function () { window.scrollY > 100 ? btn.classList.add("show") : btn.classList.remove("show"); }, { passive: true });
    btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
      if (!q || !a) return;
      q.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach(function (o) {
          o.classList.remove("open");
          var oa = o.querySelector(".faq-a"); if (oa) oa.style.maxHeight = null;
          var oq = o.querySelector(".faq-q"); if (oq) oq.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) { item.classList.add("open"); a.style.maxHeight = a.scrollHeight + "px"; q.setAttribute("aria-expanded", "true"); }
      });
    });
  }

  function initGalleryFilter() {
    var filters = document.querySelectorAll(".filter-btn");
    if (!filters.length) return;
    filters.forEach(function (btn) {
      if (btn.dataset.filterBound) return;
      btn.dataset.filterBound = "true";
      btn.addEventListener("click", function () {
        filters.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        document.querySelectorAll(".gallery-item").forEach(function (item) {
          item.hidden = !(cat === "all" || item.getAttribute("data-category") === cat);
        });
      });
    });
  }

  function initLightbox() {
    var lb = document.querySelector(".lightbox");
    if (!lb) return;
    var imgEl = lb.querySelector("img"), closeBtn = lb.querySelector(".lightbox-close");
    var prevBtn = lb.querySelector(".lightbox-nav.prev"), nextBtn = lb.querySelector(".lightbox-nav.next");
    var triggers = Array.prototype.slice.call(document.querySelectorAll(".gallery-item img"));
    var cur = 0;
    function visible() { return triggers.filter(function (i) { var p = i.closest(".gallery-item"); return p && !p.hidden; }); }
    function open(i) { var l = visible(); if (!l.length) return; cur = i; imgEl.src = l[cur].src; imgEl.alt = l[cur].alt || ""; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
    function close() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
    function step(d) { var l = visible(); if (!l.length) return; cur = (cur + d + l.length) % l.length; imgEl.src = l[cur].src; imgEl.alt = l[cur].alt || ""; }
    triggers.forEach(function (img) { img.addEventListener("click", function () { var l = visible(); var i = l.indexOf(img); open(i < 0 ? 0 : i); }); });
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) { if (!lb.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  }

  function initContactForm() {
    var form = document.querySelector("#contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name"), phone = form.querySelector("#phone"), msg = form.querySelector("#message"), status = form.querySelector(".form-status");
      if (!name.value.trim() || !phone.value.trim() || !msg.value.trim()) {
        if (status) { status.textContent = "कृपया सर्व आवश्यक माहिती भरा."; status.style.color = "#b23b3b"; }
        return;
      }
      var text = "नमस्कार OM Glass Sliding & Windows, माझे नाव " + name.value.trim() + " आहे. फोन: " + phone.value.trim() + ". संदेश: " + msg.value.trim();
      var wa = "https://wa.me/918888949447?text=" + encodeURIComponent(text);
      if (status) { status.textContent = "धन्यवाद! तुमचा संदेश WhatsApp वर पाठवला जात आहे..."; status.style.color = "#25923d"; }
      window.open(wa, "_blank"); form.reset();
    });
  }

  function setCurrentYear() { var el = document.querySelector("#current-year"); if (el) el.textContent = new Date().getFullYear(); }

  window.initGalleryFilter = initGalleryFilter;
  window.initLightbox = initLightbox;
  window.initScrollReveal = initScrollReveal;
})();
