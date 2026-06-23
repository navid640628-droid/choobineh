/* چوبینه | Choobineh — main.js (Vanilla JS, no dependencies) */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
  // Defensive fallback: guarantee all reveal content is visible even in
  // edge-case environments where IntersectionObserver exists but never fires.
  setTimeout(function () {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }, 2500);

  /* ---------- Portfolio: filter + search ----------
     Operates on already-rendered cards (data-category / data-title
     attributes), no re-fetching of JSON needed at runtime. */
  var portfolioGrid = document.querySelector("[data-portfolio-grid]");
  if (portfolioGrid) {
    var cards = Array.prototype.slice.call(portfolioGrid.querySelectorAll("[data-category]"));
    var filterBtns = document.querySelectorAll("[data-filter]");
    var searchInput = document.querySelector("[data-search-input]");
    var emptyState = document.querySelector("[data-empty-state]");
    var activeCategory = "all";

    function applyFilters() {
      var query = (searchInput && searchInput.value.trim().toLowerCase()) || "";
      var visibleCount = 0;
      cards.forEach(function (card) {
        var matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
        var title = (card.dataset.title || "").toLowerCase();
        var city = (card.dataset.city || "").toLowerCase();
        var matchesQuery = !query || title.indexOf(query) !== -1 || city.indexOf(query) !== -1;
        var show = matchesCategory && matchesQuery;
        card.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? "block" : "none";
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        activeCategory = btn.dataset.filter;
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    /* Apply category from URL (?category=) if present, e.g. linked from services page */
    var params = new URLSearchParams(window.location.search);
    var presetCategory = params.get("category");
    if (presetCategory) {
      var matchingBtn = document.querySelector('[data-filter="' + presetCategory + '"]');
      if (matchingBtn) {
        matchingBtn.click();
      }
    }
  }

  /* ---------- Contact form (static front-end demo) ----------
     No backend is wired up; this provides instant client-side
     feedback. Replace with a real form endpoint (e.g. Formspree,
     Cloudflare Pages Functions) before going live. */
  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var successBox = document.querySelector("[data-form-success]");
      if (successBox) {
        successBox.classList.add("is-shown");
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      contactForm.reset();
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.querySelector("[data-current-year]");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
