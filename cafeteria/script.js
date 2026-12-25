/* ==========================================================================
   Bruma & Grano — Interacciones ligeras (sin dependencias externas)
   - Animaciones al hacer scroll con IntersectionObserver (respetando reduced-motion)
   - Navegación móvil accesible
   - Filtro interactivo del menú destacado
   - Lightbox nativo <dialog> para la galería
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Sombra sutil en header al hacer scroll
  const header = document.querySelector(".site-header");
  if (header) {
    const toggleHeaderState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    };
    toggleHeaderState();
    window.addEventListener("scroll", toggleHeaderState, { passive: true });
  }

  // 2. Navegación móvil accesible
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

  // 3. Animaciones suaves al hacer scroll (solo transform y opacity)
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
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // 4. Filtro del menú destacado
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");
  const menuStatus = document.getElementById("menu-status");

  if (filterButtons.length > 0 && menuCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        menuCards.forEach((card) => {
          const matches = selected === "todos" || card.dataset.category === selected;
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            visibleCount += 1;
            card.classList.add("is-visible");
          }
        });

        if (menuStatus) {
          menuStatus.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "producto" : "productos"} de ejemplo.`;
        }
      });
    });
  }

  // 5. Lightbox accesible con <dialog> nativo y <picture> AVIF + JPG para la galería
  const lightbox = document.getElementById("galeria-lightbox");
  const lightboxAvif = document.getElementById("lightbox-avif");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  const galleryTriggers = document.querySelectorAll(".gallery-trigger");

  if (lightbox && lightboxImg && lightboxCaption && typeof lightbox.showModal === "function") {
    let lastTrigger = null;

    galleryTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const slug = trigger.dataset.lightboxSlug;
        const caption = trigger.dataset.lightboxCaption || "";
        const img = trigger.querySelector("img");

        lastTrigger = trigger;
        if (slug) {
          if (lightboxAvif) {
            lightboxAvif.srcset = `assets/img/${slug}-480.avif 480w, assets/img/${slug}-1280.avif 1280w, assets/img/${slug}-2400.avif 2400w`;
          }
          lightboxImg.srcset = `assets/img/${slug}-480.jpg 480w, assets/img/${slug}-1280.jpg 1280w, assets/img/${slug}-2400.jpg 2400w`;
          lightboxImg.src = `assets/img/${slug}-1280.jpg`;
        }
        lightboxImg.alt = img ? img.alt : caption;
        lightboxCaption.textContent = caption;
        lightbox.showModal();
      });
    });

    const closeLightbox = () => {
      if (lightbox.open) {
        lightbox.close();
      }
    };

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox.addEventListener("close", () => {
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });
  }
})();
