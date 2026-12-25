/* ==========================================================================
   script.js — Navegación móvil, Reveal GPU, Filtro de Proyectos y Ficha Técnica
   ========================================================================== */

(() => {
  // 1. Menú móvil accesible
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("nav-principal");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });

    siteNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // 2. Animación Reveal GPU-only con IntersectionObserver
  const revealItems = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // 3. Filtro de proyectos con estado de carga suave y estado vacío
  const filterChips = Array.from(document.querySelectorAll(".filter-chip"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const projectsGrid = document.getElementById("projects-grid");
  const projectsStatus = document.getElementById("projects-status");
  const projectsEmpty = document.getElementById("projects-empty");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  function applyFilter(category) {
    filterChips.forEach((chip) => {
      const active = chip.dataset.filter === category;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-selected", String(active));
    });

    if (projectsGrid) projectsGrid.classList.add("is-loading");

    window.setTimeout(() => {
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const match = category === "todos" || card.dataset.category === category;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (projectsGrid) projectsGrid.classList.remove("is-loading");
      if (projectsEmpty) projectsEmpty.hidden = visibleCount > 0;
      if (projectsStatus) {
        projectsStatus.textContent =
          visibleCount === 1
            ? "Mostrando 1 obra destacada."
            : `Mostrando ${visibleCount} obras destacadas.`;
      }
    }, 140);
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => applyFilter(chip.dataset.filter));
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => applyFilter("todos"));
  }

  // 4. Modal de Ficha Técnica de Proyectos
  const SPECS = {
    residencial: {
      cat: "Residencial · Llave en mano",
      title: "Casa Cantilever",
      summary:
        "Vivienda unifamiliar de dos niveles diseñada para maximizar la luz natural y la ventilación cruzada, ejecutada con concreto arquitectónico caravista y carpintería de cedro tratado.",
      area: "410 m²",
      plazo: "11 meses",
      ubicacion: "La Molina, Lima",
      sistema: "Pórticos y placas de concreto armado",
      highlights: [
        "Compatibilización BIM completa (arquitectura, estructuras, eléctricas y sanitarias).",
        "Voladizo principal de 4.8 m postensado con control de deflexión.",
        "Espejo de agua frontal con sistema de recirculación de bajo consumo.",
        "Entregada en fecha contractual con 0% de adicionales no aprobados.",
      ],
    },
    edificio: {
      cat: "Edificios · Multifamiliar",
      title: "Torre Piedra Alta",
      summary:
        "Edificio residencial boutique de 10 pisos y 3 sótanos con 18 departamentos, fachada ventilada en piedra natural y terrazas ajardinadas integradas.",
      area: "3,200 m²",
      plazo: "18 meses",
      ubicacion: "Miraflores, Lima",
      sistema: "Muros estructurales sismorresistentes E.030",
      highlights: [
        "Calzaduras y muros pantalla ejecutados bajo monitoreo topográfico diario.",
        "Control semanal de avance con curva S y bitácora fotográfica compartida.",
        "Aislamiento acústico entre losas y ventanas herméticas de doble vidrio.",
        "Certificación de seguridad SST sin incidentes registrables.",
      ],
    },
    comercial: {
      cat: "Comercial · Corporativo",
      title: "Atrio Corporativo Kanto",
      summary:
        "Habilitación arquitectónica integral de doble altura para sede corporativa, integrando concreto expuesto, listones de roble natural y luminarias lineales empotradas.",
      area: "860 m²",
      plazo: "6 meses",
      ubicacion: "San Isidro, Lima",
      sistema: "Estructura mixta acero-concreto y drywall acústico",
      highlights: [
        "Ejecución acelerada en doble turno para cumplir fecha de inauguración.",
        "Tratamiento acústico certificado en lobby y salas de directorio.",
        "Integración invisible de climatización VRF y automatización DALI.",
        "Dossier as-built entregado junto con manual de mantenimiento.",
      ],
    },
    industrial: {
      cat: "Industrial · Logística",
      title: "Hub Logístico Sur",
      summary:
        "Centro de distribución de alto estándar con nave libre de columnas intermedias, paneles prefabricados de concreto y losa industrial superplana para racks de 12 metros.",
      area: "2,150 m²",
      plazo: "9 meses",
      ubicacion: "Lurín, Lima",
      sistema: "Pórticos metálicos de alma llena y losa fibrosa",
      highlights: [
        "Losa industrial nivelada con láser (FF50/FL35) para montacargas retráctiles.",
        "Lucernarios geométricos que reducen el consumo de iluminación diurna.",
        "Sistema contra incendios NFPA con cisterna dedicada y rociadores.",
        "Obra ejecutada sin interrumpir la operación del lote adyacente.",
      ],
    },
  };

  const specModal = document.getElementById("modal-ficha");
  const specCat = document.getElementById("ficha-cat");
  const specTitle = document.getElementById("ficha-titulo");
  const specBody = document.getElementById("ficha-body");
  const specQuoteBtn = document.getElementById("ficha-quote-btn");
  let currentSpecKey = "residencial";
  let lastTriggerEl = null;

  function openSpecModal(key, triggerEl) {
    const data = SPECS[key];
    if (!data || !specModal) return;

    currentSpecKey = key;
    lastTriggerEl = triggerEl || document.activeElement;

    specCat.textContent = data.cat;
    specTitle.textContent = data.title;
    specBody.innerHTML = `
      <p>${data.summary}</p>
      <dl class="spec-grid">
        <div><dt>Área construida</dt><dd>${data.area}</dd></div>
        <div><dt>Plazo ejecutado</dt><dd>${data.plazo}</dd></div>
        <div><dt>Ubicación</dt><dd>${data.ubicacion}</dd></div>
        <div><dt>Sistema estructural</dt><dd>${data.sistema}</dd></div>
      </dl>
      <div>
        <p class="eyebrow">Hitos técnicos destacados</p>
        <ul class="spec-highlights">
          ${data.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `;

    specModal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = specModal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeSpecModal() {
    if (!specModal || specModal.hidden) return;
    specModal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-open-spec]").forEach((btn) => {
    btn.addEventListener("click", () => openSpecModal(btn.dataset.openSpec, btn));
  });

  if (specModal) {
    specModal.addEventListener("click", (e) => {
      if (e.target === specModal || e.target.closest("[data-close-modal]")) {
        closeSpecModal();
      }
    });
  }

  if (specQuoteBtn) {
    specQuoteBtn.addEventListener("click", () => {
      closeSpecModal();
      window.dispatchEvent(new CustomEvent("vertice:open-quote", { detail: { type: currentSpecKey } }));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSpecModal();
    }
  });
})();
