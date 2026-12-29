(function () {
  "use strict";

  const MODELS = [
    {
      id: "rutapro-150",
      name: "RutaPro 150 Trabajo",
      category: "moto",
      categoryLabel: "Moto lineal",
      cc: "150 cc",
      efficiency: "42 km/L ref.",
      warranty: "12 meses / 12,000 km",
      brakes: "Disco del. / Tambor tras.",
      cashPrice: 4890,
      monthlyPrice: 245,
      summary: "Parrilla reforzada de fábrica, arranque eléctrico y patada. Pensada para reparto diario en ciudad."
    },
    {
      id: "urbana-125",
      name: "Urbana 125 Delivery",
      category: "moto",
      categoryLabel: "Moto lineal",
      cc: "125 cc",
      efficiency: "48 km/L ref.",
      warranty: "12 meses / 12,000 km",
      brakes: "Tambor delantero y trasero",
      cashPrice: 4190,
      monthlyPrice: 210,
      summary: "Ligera, económica en combustible y con repuestos comerciales disponibles en cualquier mostrador."
    },
    {
      id: "torito-ruta-205",
      name: "Torito Ruta 205 Dual",
      category: "mototaxi",
      categoryLabel: "Mototaxi",
      cc: "205 cc",
      efficiency: "34 km/L ref.",
      warranty: "12 meses / 15,000 km",
      brakes: "Hidráulico en 3 ruedas",
      cashPrice: 13400,
      monthlyPrice: 620,
      summary: "Sistema preparado para gasolina y GLP, suspensión reforzada y carpa impermeable de lona gruesa."
    },
    {
      id: "bravo-200-techo",
      name: "Bravo 200 Techo Reforzado",
      category: "mototaxi",
      categoryLabel: "Mototaxi",
      cc: "198 cc",
      efficiency: "32 km/L ref.",
      warranty: "12 meses / 15,000 km",
      brakes: "Tambor reforzado",
      cashPrice: 12650,
      monthlyPrice: 585,
      summary: "Buen torque en subidas, tablero protegido contra lluvia y fácil acceso al motor para mantenimiento."
    },
    {
      id: "cargamax-250",
      name: "Furgón CargaMax 250",
      category: "carga",
      categoryLabel: "Carga",
      cc: "250 cc",
      efficiency: "24 km/L ref.",
      warranty: "12 meses / 12,000 km",
      brakes: "Tambor doble + freno mano",
      cashPrice: 11900,
      monthlyPrice: 550,
      summary: "Tolva abatible de 1.80 m con muelles de doble hoja y radiador de agua para reparto de abarrotes."
    },
    {
      id: "express-200",
      name: "Furgón Express 200",
      category: "carga",
      categoryLabel: "Carga",
      cc: "200 cc",
      efficiency: "27 km/L ref.",
      warranty: "12 meses / 12,000 km",
      brakes: "Tambor mecánico reforzado",
      cashPrice: 9850,
      monthlyPrice: 460,
      summary: "Tolva de 1.50 m ágil para pasajes y mercados. Incluye corona con reversa para maniobras estrechas."
    }
  ];

  const PARTS = [
    {
      code: "MR-AR-201",
      name: "Kit de arrastre reforzado paso 428H (15T/42T)",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Arrastre",
      compat: "Motos 125cc y 150cc chasis tipo CG / GL",
      stock: "En mostrador",
      inStock: true,
      price: 78
    },
    {
      code: "MR-FR-104",
      name: "Juego de pastillas de freno delantero cerámicas",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Frenos",
      compat: "Motos 150cc y 200cc con disco delantero doble pistón",
      stock: "En mostrador",
      inStock: true,
      price: 28
    },
    {
      code: "MR-FR-312",
      name: "Zapatas de freno trasero con resortes (juego x2)",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Frenos",
      compat: "Mototaxi 175cc, 200cc y 205cc tambor estándar",
      stock: "En mostrador",
      inStock: true,
      price: 42
    },
    {
      code: "MR-MT-088",
      name: "Kit de discos de embrague x5 reforzados",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Motor",
      compat: "Motores varilleros y cadenilleros 125cc / 150cc",
      stock: "En mostrador",
      inStock: true,
      price: 45
    },
    {
      code: "MR-MT-415",
      name: "Bujía de encendido punta cobre + capuchón",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Motor",
      compat: "Mototaxi 200cc / 205cc 4T (rosca larga)",
      stock: "En mostrador",
      inStock: true,
      price: 18
    },
    {
      code: "MR-EL-502",
      name: "Batería sellada de gel 12V 7Ah libre mantenimiento",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Eléctrico",
      compat: "Motos lineales 125cc a 200cc con arranque eléctrico",
      stock: "En mostrador",
      inStock: true,
      price: 115
    },
    {
      code: "MR-EL-619",
      name: "Regulador rectificador de voltaje 12V reforzado",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Eléctrico",
      compat: "Mototaxis 205cc con sistema de carga de 5 pines",
      stock: "A pedido 24 h",
      inStock: false,
      price: 68
    },
    {
      code: "MR-SU-710",
      name: "Par de amortiguadores traseros doble resorte",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Suspensión",
      compat: "Motos de trabajo 125cc / 150cc con parrilla",
      stock: "En mostrador",
      inStock: true,
      price: 135
    },
    {
      code: "MR-SU-824",
      name: "Amortiguador delantero hidráulico para horquilla",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Suspensión",
      compat: "Mototaxis 200cc y 205cc suspensión delantera",
      stock: "En mostrador",
      inStock: true,
      price: 92
    },
    {
      code: "MR-AR-330",
      name: "Palier completo con cruceta y guardapolvo",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Arrastre",
      compat: "Mototaxis 205cc transmisión posterior",
      stock: "A pedido 24 h",
      inStock: false,
      price: 148
    },
    {
      code: "MR-MT-209",
      name: "Carburador completo PZ27 con choke manual",
      vehicle: "moto",
      vehicleLabel: "Moto lineal",
      system: "Motor",
      compat: "Motos 150cc varilleras de trabajo y delivery",
      stock: "En mostrador",
      inStock: true,
      price: 95
    },
    {
      code: "MR-FR-408",
      name: "Bomba de freno maestro con depósito de líquido",
      vehicle: "mototaxi",
      vehicleLabel: "Mototaxi",
      system: "Frenos",
      compat: "Mototaxis 205cc con freno hidráulico integrado",
      stock: "A pedido 24 h",
      inStock: false,
      price: 86
    }
  ];

  const QUICK_VEHICLE_INFO = {
    moto: {
      hint: "Motos 125cc y 150cc para reparto y movilidad diaria, con mantenimiento cada 2,500 km.",
      ctaText: "Ver motos lineales",
      partVehicle: "moto",
      bookingVehicle: "Moto lineal"
    },
    mototaxi: {
      hint: "Mototaxis 200cc y 205cc con stock permanente de zapatas, cables, bujías y suspensión.",
      ctaText: "Ver mototaxis",
      partVehicle: "mototaxi",
      bookingVehicle: "Mototaxi"
    },
    carga: {
      hint: "Furgones de carga 200cc y 250cc con tolva reforzada y servicio preventivo programado.",
      ctaText: "Ver furgones de carga",
      partVehicle: "todos",
      bookingVehicle: "Mototaxi"
    }
  };

  const SERVICE_PRICES = {
    "Mantenimiento preventivo": "Desde S/ 55 (mano de obra ref.)",
    "Frenos y arrastre": "Desde S/ 40 (mano de obra ref.)",
    "Afinamiento de motor": "Desde S/ 85 (mano de obra ref.)",
    "Sistema eléctrico": "Desde S/ 45 (mano de obra ref.)",
    "Revisión general": "Desde S/ 50 (mano de obra ref.)"
  };

  const formatSoles = (amount) => "S/ " + amount.toLocaleString("es-PE");

  const normalizeText = (value) =>
    String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  /* 1. Manejo seguro de fotos faltantes (sin icono roto ni alt visible) */
  function initPhotoSlots() {
    const photos = document.querySelectorAll(".slot-photo");
    photos.forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.classList.add("is-missing");
      }
      img.addEventListener("error", () => {
        img.classList.add("is-missing");
      });
      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          img.classList.remove("is-missing");
        }
      });
    });
  }

  /* 2. Parallax 2.5D suave en Hero (GPU transform, respeta reduced-motion) */
  function initHeroParallax() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const frame = document.querySelector("[data-parallax-frame]");
    const media = document.querySelector("[data-parallax-media]");
    if (!frame || !media) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    function animate() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const rotY = currentX * 2.4;
      const rotX = -currentY * 2.4;
      const moveX = currentX * 6;
      const moveY = currentY * 6;

      media.style.transform =
        "scale(1.04) translate3d(" +
        moveX.toFixed(2) +
        "px, " +
        moveY.toFixed(2) +
        "px, 0) rotateX(" +
        rotX.toFixed(2) +
        "deg) rotateY(" +
        rotY.toFixed(2) +
        "deg)";

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    function requestTick() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    frame.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = frame.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      targetX = Math.max(-1, Math.min(1, relX * 2));
      targetY = Math.max(-1, Math.min(1, relY * 2));
      requestTick();
    });

    frame.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      requestTick();
    });
  }

  /* 3. Menú móvil */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("menu-principal");
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* 4. Modal accesible de ejemplo (sin WhatsApp ni teléfono real) */
  let lastFocusedTrigger = null;
  const modalBackdrop = document.getElementById("demo-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSummary = document.getElementById("modal-summary");
  const modalClose = document.getElementById("modal-close");
  const modalOk = document.getElementById("modal-ok");

  function openDemoModal({ kicker, title, description, rows, trigger }) {
    if (!modalBackdrop || !modalSummary) return;
    lastFocusedTrigger = trigger || document.activeElement;
    modalKicker.textContent = kicker || "PÁGINA DE EJEMPLO";
    modalTitle.textContent = title || "Resumen de consulta";
    modalDesc.textContent =
      description ||
      "Esta es una página demostrativa de portafolio: no abre WhatsApp, no realiza llamadas ni envía mensajes reales.";

    modalSummary.textContent = "";
    (rows || []).forEach(([label, value]) => {
      const wrapper = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      wrapper.appendChild(dt);
      wrapper.appendChild(dd);
      modalSummary.appendChild(wrapper);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalOk.focus();
  }

  function closeDemoModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function initModal() {
    if (!modalBackdrop) return;
    modalClose.addEventListener("click", closeDemoModal);
    modalOk.addEventListener("click", closeDemoModal);
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeDemoModal();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeDemoModal();
      }
    });

    const ctaQuoteBtn = document.getElementById("cta-open-quote");
    if (ctaQuoteBtn) {
      ctaQuoteBtn.addEventListener("click", () => {
        openDemoModal({
          kicker: "COTIZACIÓN DE EJEMPLO",
          title: "Solicitud de cotización para flota o unidad",
          description:
            "En una web real, aquí el cliente recibiría atención directa o confirmación en correo/WhatsApp del negocio. Esta es una vista demostrativa.",
          rows: [
            ["Local de referencia", "Av. Alfredo Mendiola 3840, Los Olivos"],
            ["Tipo de atención", "Cotización de unidades y lista de repuestos"],
            ["Horario referencial", "Lun–Sáb 8:30 a.m. – 6:30 p.m."]
          ],
          trigger: ctaQuoteBtn
        });
      });
    }
  }

  /* 5. Catálogo de modelos filtrable */
  let activeModelFilter = "todos";

  function renderModels(filter) {
    activeModelFilter = filter;
    const container = document.getElementById("modelos-lista");
    const counter = document.getElementById("modelos-contador");
    const tabs = document.querySelectorAll("[data-model-filter]");
    if (!container || !counter) return;

    tabs.forEach((tab) => {
      const isSelected = tab.dataset.modelFilter === filter;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    const filtered = filter === "todos" ? MODELS : MODELS.filter((m) => m.category === filter);
    counter.textContent =
      filtered.length === 1
        ? "Mostrando 1 modelo disponible"
        : "Mostrando " + filtered.length + " modelos disponibles";

    container.textContent = "";
    filtered.forEach((model) => {
      const card = document.createElement("article");
      card.className = "model-card";

      const head = document.createElement("div");
      head.className = "model-card__head";
      const cat = document.createElement("span");
      cat.className = "model-card__cat";
      cat.textContent = model.categoryLabel;
      const cc = document.createElement("span");
      cc.className = "model-card__cc";
      cc.textContent = model.cc;
      head.append(cat, cc);

      const title = document.createElement("h3");
      title.className = "model-card__title";
      title.textContent = model.name;

      const desc = document.createElement("p");
      desc.className = "model-card__desc";
      desc.textContent = model.summary;

      const specs = document.createElement("dl");
      specs.className = "specs-grid";
      const specPairs = [
        ["Rendimiento", model.efficiency],
        ["Garantía", model.warranty],
        ["Frenos", model.brakes],
        ["Cilindrada", model.cc]
      ];
      specPairs.forEach(([label, val]) => {
        const box = document.createElement("div");
        box.className = "spec-item";
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = val;
        box.append(dt, dd);
        specs.appendChild(box);
      });

      const pricing = document.createElement("div");
      pricing.className = "model-card__pricing";
      const cash = document.createElement("span");
      cash.className = "price-cash";
      cash.textContent = formatSoles(model.cashPrice);
      const monthly = document.createElement("span");
      monthly.className = "price-installment";
      monthly.textContent = "Cuota ref. desde " + formatSoles(model.monthlyPrice) + "/mes";
      pricing.append(cash, monthly);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--secondary btn--full";
      btn.textContent = "Consultar o separar unidad";
      btn.addEventListener("click", () => {
        openDemoModal({
          kicker: "CONSULTA DE UNIDAD · EJEMPLO",
          title: model.name,
          description:
            "Aviso de demostración: esta página no envía consultas ni procesa separaciones reales. Este es el resumen de la unidad que elegiste:",
          rows: [
            ["Categoría", model.categoryLabel],
            ["Cilindrada", model.cc],
            ["Precio contado ref.", formatSoles(model.cashPrice)],
            ["Cuota referencial", "Desde " + formatSoles(model.monthlyPrice) + "/mes"],
            ["Garantía", model.warranty]
          ],
          trigger: btn
        });
      });

      card.append(head, title, desc, specs, pricing, btn);
      container.appendChild(card);
    });
  }

  function initModelsCatalog() {
    document.querySelectorAll("[data-model-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        renderModels(tab.dataset.modelFilter);
      });
    });
    renderModels("todos");
  }

  /* 6. Buscador de repuestos en vivo */
  function initPartsFinder() {
    const searchInput = document.getElementById("parts-search");
    const clearInputBtn = document.getElementById("parts-clear-input");
    const vehicleSelect = document.getElementById("parts-vehicle");
    const systemSelect = document.getElementById("parts-system");
    const resetAllBtn = document.getElementById("parts-reset-all");
    const emptyResetBtn = document.getElementById("parts-empty-reset");
    const listContainer = document.getElementById("parts-list");
    const countLabel = document.getElementById("parts-count");
    const emptyState = document.getElementById("parts-empty");

    if (!searchInput || !vehicleSelect || !systemSelect || !listContainer) return;

    function renderParts() {
      const query = normalizeText(searchInput.value);
      const vehicle = vehicleSelect.value;
      const system = systemSelect.value;

      const hasFilters = query.length > 0 || vehicle !== "todos" || system !== "todos";
      clearInputBtn.hidden = query.length === 0;
      resetAllBtn.hidden = !hasFilters;

      const matches = PARTS.filter((part) => {
        const vehicleOk = vehicle === "todos" || part.vehicle === vehicle;
        const systemOk = system === "todos" || part.system === system;
        if (!vehicleOk || !systemOk) return false;
        if (!query) return true;

        const haystack = normalizeText(
          part.code + " " + part.name + " " + part.compat + " " + part.system + " " + part.vehicleLabel
        );
        return haystack.includes(query);
      });

      countLabel.textContent =
        matches.length === 1
          ? "Mostrando 1 repuesto"
          : "Mostrando " + matches.length + " de " + PARTS.length + " repuestos";

      listContainer.textContent = "";

      if (matches.length === 0) {
        emptyState.hidden = false;
        return;
      }

      emptyState.hidden = true;
      matches.forEach((part) => {
        const card = document.createElement("article");
        card.className = "part-card";

        const top = document.createElement("div");
        top.className = "part-card__top";
        const code = document.createElement("span");
        code.className = "part-code";
        code.textContent = part.code;
        const stock = document.createElement("span");
        stock.className = "stock-badge " + (part.inStock ? "stock-badge--ready" : "stock-badge--order");
        stock.textContent = part.stock;
        top.append(code, stock);

        const name = document.createElement("h3");
        name.className = "part-card__name";
        name.textContent = part.name;

        const compat = document.createElement("p");
        compat.className = "part-card__compat";
        compat.textContent = "Compatibilidad: " + part.compat;

        const tags = document.createElement("div");
        tags.className = "part-card__tags";
        const tagVehicle = document.createElement("span");
        tagVehicle.className = "mini-tag";
        tagVehicle.textContent = part.vehicleLabel;
        const tagSystem = document.createElement("span");
        tagSystem.className = "mini-tag";
        tagSystem.textContent = part.system;
        tags.append(tagVehicle, tagSystem);

        const footer = document.createElement("div");
        footer.className = "part-card__footer";
        const price = document.createElement("span");
        price.className = "part-price";
        price.textContent = formatSoles(part.price);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn--secondary btn--sm";
        btn.textContent = "Reservar";
        btn.addEventListener("click", () => {
          openDemoModal({
            kicker: "RESERVA DE REPUESTO · EJEMPLO",
            title: part.name,
            description:
              "Esta página es una muestra de portafolio. No se separan piezas reales ni se realizan cobros. Resumen de tu selección:",
            rows: [
              ["Código", part.code],
              ["Sistema", part.system],
              ["Vehículo", part.vehicleLabel],
              ["Disponibilidad ref.", part.stock],
              ["Precio referencial", formatSoles(part.price)]
            ],
            trigger: btn
          });
        });

        footer.append(price, btn);
        card.append(top, name, compat, tags, footer);
        listContainer.appendChild(card);
      });
    }

    function resetParts() {
      searchInput.value = "";
      vehicleSelect.value = "todos";
      systemSelect.value = "todos";
      renderParts();
      searchInput.focus();
    }

    searchInput.addEventListener("input", renderParts);
    vehicleSelect.addEventListener("change", renderParts);
    systemSelect.addEventListener("change", renderParts);
    clearInputBtn.addEventListener("click", () => {
      searchInput.value = "";
      renderParts();
      searchInput.focus();
    });
    resetAllBtn.addEventListener("click", resetParts);
    emptyResetBtn.addEventListener("click", resetParts);

    renderParts();

    return {
      setVehicleFilter(vehicle) {
        vehicleSelect.value = vehicle;
        renderParts();
      }
    };
  }

  /* 7. Selector rápido de vehículo en el Hero */
  function initHeroQuickSelector(partsApi) {
    const chips = document.querySelectorAll("[data-quick-vehicle]");
    const hint = document.getElementById("quick-vehicle-hint");
    const ctaModelos = document.getElementById("hero-cta-modelos");
    const ctaRepuestos = document.getElementById("hero-cta-repuestos");
    if (!chips.length || !hint || !ctaModelos) return;

    let selectedVehicle = "moto";

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectedVehicle = chip.dataset.quickVehicle;
        const info = QUICK_VEHICLE_INFO[selectedVehicle];
        if (!info) return;

        chips.forEach((item) => {
          const active = item === chip;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        hint.textContent = info.hint;
        ctaModelos.textContent = info.ctaText;

        renderModels(selectedVehicle);
        if (partsApi) {
          partsApi.setVehicleFilter(info.partVehicle);
        }

        const radio = document.querySelector('input[name="vehiculo"][value="' + info.bookingVehicle + '"]');
        if (radio) {
          radio.checked = true;
        }
      });
    });

    ctaModelos.addEventListener("click", () => {
      if (activeModelFilter !== selectedVehicle) {
        renderModels(selectedVehicle);
      }
    });

    if (ctaRepuestos && partsApi) {
      ctaRepuestos.addEventListener("click", () => {
        const info = QUICK_VEHICLE_INFO[selectedVehicle];
        if (info) {
          partsApi.setVehicleFilter(info.partVehicle);
        }
      });
    }
  }

  /* 8. Formulario de cita de taller + Ticket de confirmación */
  function initBookingForm() {
    const form = document.getElementById("booking-form");
    const ticket = document.getElementById("booking-ticket");
    const ticketCode = document.getElementById("ticket-code");
    const ticketDetails = document.getElementById("ticket-details");
    const newBtn = document.getElementById("ticket-new-btn");

    const servicioInput = document.getElementById("cita-servicio");
    const fechaInput = document.getElementById("cita-fecha");
    const turnoInput = document.getElementById("cita-turno");
    const placaInput = document.getElementById("cita-placa");
    const nombreInput = document.getElementById("cita-nombre");
    const notaInput = document.getElementById("cita-nota");

    if (!form || !ticket || !fechaInput) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayIso = yyyy + "-" + mm + "-" + dd;
    fechaInput.min = todayIso;
    fechaInput.value = todayIso;

    function setError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = message;
        return false;
      }
      input.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
      return true;
    }

    function clearFieldOnInput(input, errorId) {
      input.addEventListener("input", () => setError(input, errorId, ""));
      input.addEventListener("change", () => setError(input, errorId, ""));
    }

    clearFieldOnInput(servicioInput, "error-servicio");
    clearFieldOnInput(fechaInput, "error-fecha");
    clearFieldOnInput(placaInput, "error-placa");
    clearFieldOnInput(nombreInput, "error-nombre");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const validServicio = setError(
        servicioInput,
        "error-servicio",
        servicioInput.value ? "" : "Elige el servicio que necesita tu unidad."
      );

      let fechaMsg = "";
      if (!fechaInput.value) {
        fechaMsg = "Selecciona una fecha para tu cita.";
      } else if (fechaInput.value < todayIso) {
        fechaMsg = "La fecha no puede ser anterior a hoy.";
      }
      const validFecha = setError(fechaInput, "error-fecha", fechaMsg);

      const placaVal = placaInput.value.trim();
      const validPlaca = setError(
        placaInput,
        "error-placa",
        placaVal.length >= 3 ? "" : "Ingresa una placa o modelo referencial (mín. 3 caracteres)."
      );

      const nombreVal = nombreInput.value.trim();
      const validNombre = setError(
        nombreInput,
        "error-nombre",
        nombreVal.length >= 2 ? "" : "Escribe tu nombre para la orden de ingreso."
      );

      if (!validServicio || !validFecha || !validPlaca || !validNombre) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const vehiculoChecked = form.querySelector('input[name="vehiculo"]:checked');
      const vehiculo = vehiculoChecked ? vehiculoChecked.value : "Moto lineal";
      const servicio = servicioInput.value;
      const turno = turnoInput.value;
      const nota = notaInput.value.trim();
      const randomNum = Math.floor(100 + Math.random() * 899);
      const code = "MR-" + yyyy + "-" + randomNum;

      const [year, month, day] = fechaInput.value.split("-");
      const fechaLegible = day + "/" + month + "/" + year;

      ticketCode.textContent = code;
      ticketDetails.textContent = "";

      const rows = [
        ["Conductor", nombreVal],
        ["Vehículo", vehiculo],
        ["Placa / Modelo", placaVal],
        ["Servicio", servicio],
        ["Tarifa referencial", SERVICE_PRICES[servicio] || "Según diagnóstico"],
        ["Fecha y turno", fechaLegible + " · " + turno]
      ];
      if (nota) {
        rows.push(["Observación", nota]);
      }

      rows.forEach(([label, val]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = val;
        row.append(dt, dd);
        ticketDetails.appendChild(row);
      });

      form.hidden = true;
      ticket.hidden = false;
      ticket.focus();
    });

    if (newBtn) {
      newBtn.addEventListener("click", () => {
        form.reset();
        fechaInput.value = todayIso;
        form.hidden = false;
        ticket.hidden = true;
        servicioInput.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPhotoSlots();
    initHeroParallax();
    initMobileNav();
    initModal();
    initModelsCatalog();
    const partsApi = initPartsFinder();
    initHeroQuickSelector(partsApi);
    initBookingForm();
  });
})();
