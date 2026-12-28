(() => {
  "use strict";

  /* -----------------------------------------
   * 1. Marquesina pausable de sabores
   * ----------------------------------------- */
  const marqueeTrack = document.getElementById("marqueeTrack");
  const marqueeToggle = document.getElementById("marqueeToggle");
  const marqueeToggleText = document.getElementById("marqueeToggleText");

  if (marqueeTrack && marqueeToggle && marqueeToggleText) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isPaused = prefersReduced;

    const syncMarqueeState = () => {
      marqueeTrack.classList.toggle("is-paused", isPaused);
      marqueeToggle.setAttribute("aria-pressed", String(isPaused));
      marqueeToggleText.textContent = isPaused ? "Reanudar sabores" : "Pausar sabores";
    };

    syncMarqueeState();

    marqueeToggle.addEventListener("click", () => {
      isPaused = !isPaused;
      syncMarqueeState();
    });
  }

  /* -----------------------------------------
   * 2. Carta filtrable (Café frío, Espresso, Brunch, Dulces)
   * ----------------------------------------- */
  const MENU_ITEMS = [
    {
      name: "Cold brew con cáscara de naranja",
      category: "cafe-frio",
      categoryLabel: "Café frío",
      price: "S/ 14",
      desc: "Macerado 16 horas con grano de Cajamarca, servido sobre hielo grande y piel de naranja fresca.",
      tags: ["Vegetal", "Sin azúcar"]
    },
    {
      name: "Latte helado de Villa Rica",
      category: "cafe-frio",
      categoryLabel: "Café frío",
      price: "S/ 15",
      desc: "Doble espresso balanceado con leche fresca del día o bebida de avena sin costo extra.",
      tags: ["Con avena opcional"]
    },
    {
      name: "Espresso tónico de maracuyá",
      category: "cafe-frio",
      categoryLabel: "Café frío",
      price: "S/ 16",
      desc: "Agua tónica fría, reducción suave de maracuyá y shot de espresso recién extraído.",
      tags: ["Refrescante", "Vegetal"]
    },
    {
      name: "Flat white de la casa",
      category: "espresso",
      categoryLabel: "Espresso",
      price: "S/ 13",
      desc: "Doble ristretto de tueste medio con microespuma sedosa, notas a cacao y panela.",
      tags: ["Caliente"]
    },
    {
      name: "Cortado doble",
      category: "espresso",
      categoryLabel: "Espresso",
      price: "S/ 11",
      desc: "Intenso y corto, con un toque exacto de leche vaporizada para arrancar la mañana.",
      tags: ["Caliente"]
    },
    {
      name: "Americano de origen",
      category: "espresso",
      categoryLabel: "Espresso",
      price: "S/ 10",
      desc: "Extracción limpia con agua filtrada a 92 °C. Ideal para acompañar la laptop.",
      tags: ["Sin lácteos"]
    },
    {
      name: "Tostón de palta fuerte y huevo pochado",
      category: "brunch",
      categoryLabel: "Brunch",
      price: "S/ 26",
      desc: "Pan campesino de masa madre, palta cremosa con limón sutil, brotes del huerto y chalaquita tibia.",
      tags: ["Todo el día", "Vegetariano"]
    },
    {
      name: "Sándwich tibio de queso andino y pesto",
      category: "brunch",
      categoryLabel: "Brunch",
      price: "S/ 25",
      desc: "Queso paria fundido, pesto de albahaca fresca y tomate confitado en pan ciabatta dorado.",
      tags: ["Todo el día", "Vegetariano"]
    },
    {
      name: "Bowl tibio de quinua, huevo y camote",
      category: "brunch",
      categoryLabel: "Brunch",
      price: "S/ 28",
      desc: "Quinua tricolar, camote asado al romero, espinaca salteada, palta y aderezo de tahini y limón.",
      tags: ["Todo el día", "Sin gluten"]
    },
    {
      name: "Brioche relleno de crema de lúcuma",
      category: "dulces",
      categoryLabel: "Dulces",
      price: "S/ 14",
      desc: "Masa suave horneada cada mañana con crema ligera de lúcuma natural y azúcar rubia.",
      tags: ["Horneado hoy"]
    },
    {
      name: "Queque tibio de plátano y pecanas",
      category: "dulces",
      categoryLabel: "Dulces",
      price: "S/ 12",
      desc: "Tajada generosa con pecanas tostadas de Ica y toque de canela. Perfecto con flat white.",
      tags: ["Vegetariano"]
    },
    {
      name: "Pan de yuca recién salido (3 unid.)",
      category: "dulces",
      categoryLabel: "Dulces",
      price: "S/ 13",
      desc: "Crocantes por fuera y tibios por dentro, hechos con queso fresco serrano.",
      tags: ["Sin gluten", "Tibio"]
    }
  ];

  const menuGrid = document.getElementById("menuGrid");
  const menuStatus = document.getElementById("menuStatus");
  const menuEmpty = document.getElementById("menuEmpty");
  const menuSearch = document.getElementById("menuSearch");
  const resetMenuFilters = document.getElementById("resetMenuFilters");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

  let activeCategory = "todos";
  let searchTerm = "";

  const normalizeText = (value) =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const renderMenu = () => {
    if (!menuGrid || !menuStatus || !menuEmpty) return;

    const query = normalizeText(searchTerm.trim());
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === "todos" || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = normalizeText(`${item.name} ${item.desc} ${item.categoryLabel} ${item.tags.join(" ")}`);
      return haystack.includes(query);
    });

    menuGrid.innerHTML = "";

    if (filtered.length === 0) {
      menuEmpty.hidden = false;
      menuStatus.textContent = "0 opciones encontradas con el filtro actual.";
      return;
    }

    menuEmpty.hidden = true;
    menuStatus.textContent =
      filtered.length === 1
        ? "Mostrando 1 opción de la carta."
        : `Mostrando ${filtered.length} opciones de la carta.`;

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
      const article = document.createElement("article");
      article.className = "menu-card";

      const tagsHtml = item.tags
        .map((tag) => `<span class="menu-tag">${tag}</span>`)
        .join("");

      article.innerHTML = `
        <div class="menu-card-head">
          <h3 class="menu-card-title">${item.name}</h3>
          <span class="menu-card-price">${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-tags">
          <span class="menu-tag">${item.categoryLabel}</span>
          ${tagsHtml}
        </div>
      `;
      fragment.appendChild(article);
    });

    menuGrid.appendChild(fragment);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "todos";
      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("is-active", isSelected);
        b.setAttribute("aria-pressed", String(isSelected));
      });
      renderMenu();
    });
  });

  if (menuSearch) {
    menuSearch.addEventListener("input", (event) => {
      searchTerm = event.target.value;
      renderMenu();
    });
  }

  if (resetMenuFilters) {
    resetMenuFilters.addEventListener("click", () => {
      activeCategory = "todos";
      searchTerm = "";
      if (menuSearch) menuSearch.value = "";
      filterButtons.forEach((b) => {
        const isAll = b.dataset.category === "todos";
        b.classList.toggle("is-active", isAll);
        b.setAttribute("aria-pressed", String(isAll));
      });
      renderMenu();
    });
  }

  renderMenu();

  /* -----------------------------------------
   * 3. Reservador de mesa con estados vacío, cargando, error y confirmación
   * ----------------------------------------- */
  const bookingForm = document.getElementById("bookingForm");
  const bookingErrorSummary = document.getElementById("bookingErrorSummary");
  const bookingSubmit = document.getElementById("bookingSubmit");
  const bookingReset = document.getElementById("bookingReset");

  const panelEmpty = document.getElementById("panelEmpty");
  const panelLoading = document.getElementById("panelLoading");
  const panelConfirmed = document.getElementById("panelConfirmed");
  const ticketCode = document.getElementById("ticketCode");
  const ticketGreeting = document.getElementById("ticketGreeting");
  const ticketDetails = document.getElementById("ticketDetails");
  const newBookingBtn = document.getElementById("newBookingBtn");

  const errorEls = {
    zona: document.getElementById("error-zona"),
    personas: document.getElementById("error-personas"),
    horario: document.getElementById("error-horario"),
    nombre: document.getElementById("error-nombre")
  };

  const ZONE_MAX_PEOPLE = {
    "Jardín": 6,
    "Barra": 2,
    "Mesa con enchufe": 4
  };

  const showPanel = (state) => {
    if (!panelEmpty || !panelLoading || !panelConfirmed) return;
    panelEmpty.hidden = state !== "empty";
    panelLoading.hidden = state !== "loading";
    panelConfirmed.hidden = state !== "confirmed";
  };

  const clearErrors = () => {
    if (bookingErrorSummary) {
      bookingErrorSummary.hidden = true;
      bookingErrorSummary.textContent = "";
    }
    Object.values(errorEls).forEach((el) => {
      if (el) el.textContent = "";
    });
    if (bookingForm) {
      bookingForm.querySelectorAll("[aria-invalid='true']").forEach((el) => {
        el.removeAttribute("aria-invalid");
      });
    }
  };

  const setFieldError = (key, message, inputEl) => {
    if (errorEls[key]) errorEls[key].textContent = message;
    if (inputEl) inputEl.setAttribute("aria-invalid", "true");
  };

  const resetAllBooking = () => {
    if (bookingForm) bookingForm.reset();
    clearErrors();
    showPanel("empty");
  };

  if (bookingReset) {
    bookingReset.addEventListener("click", resetAllBooking);
  }

  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", () => {
      resetAllBooking();
      if (bookingForm) {
        bookingForm.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      const formData = new FormData(bookingForm);
      const zona = String(formData.get("zona") || "");
      const personasStr = String(formData.get("personas") || "");
      const personas = Number(personasStr);
      const fecha = String(formData.get("fecha") || "Hoy");
      const horario = String(formData.get("horario") || "");
      const nombre = String(formData.get("nombre") || "").trim();
      const nota = String(formData.get("nota") || "").trim();

      const personasEl = document.getElementById("personas");
      const nombreEl = document.getElementById("nombre");

      const errors = [];

      if (!zona) {
        const msg = "Elige una zona: Jardín, Barra o Mesa con enchufe.";
        setFieldError("zona", msg);
        errors.push(msg);
      }

      if (!personasStr || Number.isNaN(personas) || personas < 1) {
        const msg = "Selecciona cuántas personas vienen.";
        setFieldError("personas", msg, personasEl);
        errors.push(msg);
      } else if (zona && ZONE_MAX_PEOPLE[zona] && personas > ZONE_MAX_PEOPLE[zona]) {
        const max = ZONE_MAX_PEOPLE[zona];
        const msg = `La zona ${zona} recibe hasta ${max} ${max === 1 ? "persona" : "personas"}. Elige otra zona o ajusta la cantidad.`;
        setFieldError("personas", msg, personasEl);
        errors.push(msg);
      }

      if (!horario) {
        const msg = "Selecciona un horario disponible.";
        setFieldError("horario", msg);
        errors.push(msg);
      }

      if (nombre.length < 2) {
        const msg = "Escribe tu nombre (mínimo 2 letras) para anotar la mesa.";
        setFieldError("nombre", msg, nombreEl);
        errors.push(msg);
      }

      if (errors.length > 0) {
        if (bookingErrorSummary) {
          bookingErrorSummary.textContent = `Revisa estos datos antes de confirmar: ${errors[0]}`;
          bookingErrorSummary.hidden = false;
        }
        return;
      }

      // Estado cargando breve
      showPanel("loading");
      if (bookingSubmit) {
        bookingSubmit.disabled = true;
        bookingSubmit.textContent = "Separando mesa...";
      }

      window.setTimeout(() => {
        const randomNum = Math.floor(200 + Math.random() * 799);
        const code = `PS-${randomNum}`;

        if (ticketCode) ticketCode.textContent = `Código ${code}`;
        if (ticketGreeting) ticketGreeting.textContent = `Te esperamos, ${nombre}`;

        if (ticketDetails) {
          const peopleLabel = personas === 1 ? "1 persona" : `${personas} personas`;
          const rows = [
            ["Zona", zona],
            ["Día", fecha],
            ["Horario", horario],
            ["Personas", peopleLabel]
          ];
          if (nota) rows.push(["Nota", nota]);

          ticketDetails.innerHTML = rows
            .map(([label, val]) => `<div><dt>${label}</dt><dd></dd></div>`)
            .join("");

          const dds = ticketDetails.querySelectorAll("dd");
          rows.forEach(([, val], idx) => {
            if (dds[idx]) dds[idx].textContent = val;
          });
        }

        if (bookingSubmit) {
          bookingSubmit.disabled = false;
          bookingSubmit.textContent = "Confirmar mesa";
        }
        showPanel("confirmed");
      }, 480);
    });
  }
})();
