/* ==========================================================================
   script.js — Interacciones generales de SolFirme Microfinanzas (Ejemplo)
   - Header scroll state
   - Navegación móvil accesible
   - Animaciones al scroll con IntersectionObserver
   - Filtro de planes de préstamo
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const header = document.querySelector(".site-header");
  if (header) {
    const toggleHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    toggleHeaderState();
    window.addEventListener("scroll", toggleHeaderState, { passive: true });
  }

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  if (navToggle && siteNav) {
    const closeNav = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú de navegación");
      siteNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Abrir menú de navegación" : "Cerrar menú de navegación");
      siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  const revealElements = document.querySelectorAll("[data-reveal]");
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealElements.length > 0) {
    document.documentElement.classList.add("js-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".menu-card");
  const statusEl = document.getElementById("menu-status");

  if (filterButtons.length > 0 && cards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          const cats = (card.dataset.category || "").split(/\s+/);
          const matches = selected === "todos" || cats.includes(selected);
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            visibleCount += 1;
            card.classList.add("is-visible");
          }
        });

        if (statusEl) {
          statusEl.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "plan de préstamo" : "planes de préstamo"} de ejemplo.`;
        }
      });
    });
  }

  // Filtro de equipo de 8 asesores
  const advisorButtons = document.querySelectorAll("[data-advisor-filter]");
  const advisorCards = document.querySelectorAll(".advisor-card");
  const advisorStatus = document.getElementById("advisor-status");

  if (advisorButtons.length > 0 && advisorCards.length > 0) {
    advisorButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.advisorFilter;

        advisorButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        advisorCards.forEach((card) => {
          const cats = (card.dataset.advisorCat || "").split(/\s+/);
          const matches = selected === "todos" || cats.includes(selected);
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            visibleCount += 1;
            card.classList.add("is-visible");
          }
        });

        if (advisorStatus) {
          advisorStatus.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "asesor" : "asesores"} de ejemplo.`;
        }
      });
    });
  }
})();
