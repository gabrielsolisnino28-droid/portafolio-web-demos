(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "campesina",
      name: "Hogaza Campesina 850 g",
      category: "masa-madre",
      categoryLabel: "Masa madre",
      batch: "07:00 · 11:00 · 16:30",
      price: 24.0,
      desc: "Trigo molido a la piedra, 15 % centeno integral y sal de Maras. Corteza tostada y miga húmeda."
    },
    {
      id: "centeno-50",
      name: "Pan de Centeno 50 %",
      category: "masa-madre",
      categoryLabel: "Masa madre",
      batch: "07:00 · 16:30",
      price: 26.0,
      desc: "Miga densa y aromática, ideal para mantequilla salada, palta o quesos maduros."
    },
    {
      id: "semillas-andinas",
      name: "Hogaza de Semillas Andinas",
      category: "masa-madre",
      categoryLabel: "Masa madre",
      batch: "11:00 · 16:30",
      price: 27.0,
      desc: "Quinua tostada, chía, linaza y ajonjolí por dentro y en toda la corteza."
    },
    {
      id: "focaccia-romero",
      name: "Focaccia de Romero y Sal de Maras",
      category: "masa-madre",
      categoryLabel: "Masa madre",
      batch: "11:00 · 16:30",
      price: 18.0,
      desc: "Aceite de oliva extra virgen de Tacna, romero fresco y burbujas crujientes."
    },
    {
      id: "croissant-clasico",
      name: "Croissant de Mantequilla",
      category: "bolleria",
      categoryLabel: "Bollería",
      batch: "07:00 · 11:00",
      price: 11.5,
      desc: "Laminado de 72 horas con mantequilla de pastura al 82 %, alvéolos abiertos y bordes crujientes."
    },
    {
      id: "pain-au-chocolat",
      name: "Pain au Chocolat 65 % Piura",
      category: "bolleria",
      categoryLabel: "Bollería",
      batch: "07:00 · 11:00",
      price: 13.5,
      desc: "Doble bastón de chocolate peruano oscuro envuelto en hojaldre tibio."
    },
    {
      id: "roll-cardamomo",
      name: "Nudo de Cardamomo y Naranja",
      category: "bolleria",
      categoryLabel: "Bollería",
      batch: "07:00 · 11:00",
      price: 12.0,
      desc: "Masa brioche suave trenzada a mano con cardamomo recién molido y ralladura de naranja."
    },
    {
      id: "sandwich-jamon-queso",
      name: "Sándwich de Jamón Artesanal y Andino",
      category: "sandwiches",
      categoryLabel: "Sándwiches",
      batch: "11:00 · 16:30",
      price: 22.0,
      desc: "En baguette de masa madre con mantequilla de hierbas, queso andino fundente y mostaza antigua."
    },
    {
      id: "sandwich-palta-huevo",
      name: "Tostón de Palta, Huevo de Campo y Ají",
      category: "sandwiches",
      categoryLabel: "Sándwiches",
      batch: "07:00 · 11:00",
      price: 21.0,
      desc: "Rebanada gruesa de campesina, palta fuerte machacada, huevo pochado y aceite de ají limo suave."
    },
    {
      id: "tarta-queso",
      name: "Porción de Tarta Vasca de Queso",
      category: "dulces",
      categoryLabel: "Dulces",
      batch: "11:00 · 16:30",
      price: 16.5,
      desc: "Horneada a alta temperatura para lograr tapa caramelizada y centro cremoso."
    },
    {
      id: "galleta-cacao-sal",
      name: "Galleta de Cacao, Pecana y Sal",
      category: "dulces",
      categoryLabel: "Dulces",
      batch: "07:00 · 11:00 · 16:30",
      price: 9.5,
      desc: "Borde firme, centro suave con trozos de chocolate al 70 % y pecanas tostadas de Ica."
    }
  ];

  const BATCHES = {
    "07:00": {
      status: "Tanda de mañana · En mostrador",
      pickup: "07:30",
      featuredId: "campesina",
      featuredLabel: "Hogaza Campesina 850 g · S/ 24.00",
      items: [
        { name: "Hogaza Campesina 850 g", qty: "9 disponibles" },
        { name: "Croissant de Mantequilla", qty: "14 disponibles" },
        { name: "Pain au Chocolat 65 % Piura", qty: "8 disponibles" }
      ]
    },
    "11:00": {
      status: "Segunda tanda · Fermentando",
      pickup: "11:30",
      featuredId: "semillas-andinas",
      featuredLabel: "Hogaza de Semillas Andinas · S/ 27.00",
      items: [
        { name: "Hogaza de Semillas Andinas", qty: "12 disponibles" },
        { name: "Focaccia de Romero y Sal de Maras", qty: "10 disponibles" },
        { name: "Sándwich de Jamón Artesanal", qty: "8 disponibles" }
      ]
    },
    "16:30": {
      status: "Horneada de tarde · Abierta a reserva",
      pickup: "17:00",
      featuredId: "centeno-50",
      featuredLabel: "Pan de Centeno 50 % · S/ 26.00",
      items: [
        { name: "Pan de Centeno 50 %", qty: "11 disponibles" },
        { name: "Hogaza Campesina 850 g", qty: "15 disponibles" },
        { name: "Porción de Tarta Vasca de Queso", qty: "6 disponibles" }
      ]
    }
  };

  const state = {
    activeBatch: "07:00",
    activeCategory: "todos",
    bag: new Map()
  };

  const formatSoles = (amount) => `S/ ${amount.toFixed(2)}`;

  // Referencias DOM
  const batchTabs = document.querySelectorAll(".slate__tab");
  const batchPanel = document.getElementById("panel-tanda");
  const batchStatusEl = document.getElementById("batch-status");
  const batchPickupEl = document.getElementById("batch-pickup");
  const batchItemsEl = document.getElementById("batch-items");
  const batchFeaturedEl = document.getElementById("batch-featured-name");
  const batchQuickReserveBtn = document.getElementById("batch-quick-reserve");

  const grainTriggers = document.querySelectorAll(".grain-card__trigger");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const catalogGrid = document.getElementById("catalog-grid");

  const headerBagCount = document.getElementById("header-bag-count");
  const bagClearBtn = document.getElementById("bag-clear-btn");
  const bagEmpty = document.getElementById("bag-empty");
  const bagList = document.getElementById("bag-list");
  const bagSummary = document.getElementById("bag-summary");
  const bagTotal = document.getElementById("bag-total");
  const reservationForm = document.getElementById("reservation-form");
  const formFeedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("submit-reservation");
  const bagLoading = document.getElementById("bag-loading");
  const bagConfirmation = document.getElementById("bag-confirmation");
  const confCode = document.getElementById("conf-code");
  const confSummary = document.getElementById("conf-summary");
  const confItems = document.getElementById("conf-items");
  const newReservationBtn = document.getElementById("new-reservation-btn");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Pizarra de Horneadas de hoy (Hero)
  function renderBatch(batchKey, animate = false) {
    const data = BATCHES[batchKey];
    if (!data) return;

    const applyContent = () => {
      batchStatusEl.textContent = data.status;
      batchPickupEl.textContent = `Recojo sugerido: ${data.pickup}`;
      batchFeaturedEl.textContent = data.featuredLabel;

      batchItemsEl.innerHTML = data.items
        .map(
          (item) =>
            `<li class="slate__item">
              <span class="slate__item-name">${item.name}</span>
              <span class="slate__item-qty">${item.qty}</span>
            </li>`
        )
        .join("");
    };

    if (animate && !prefersReducedMotion) {
      batchPanel.classList.add("is-switching");
      window.setTimeout(() => {
        applyContent();
        batchPanel.classList.remove("is-switching");
      }, 140);
    } else {
      applyContent();
    }
  }

  batchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextBatch = tab.dataset.batch;
      if (nextBatch === state.activeBatch) return;

      state.activeBatch = nextBatch;
      batchTabs.forEach((btn) => {
        const isSelected = btn.dataset.batch === nextBatch;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      });
      renderBatch(nextBatch, true);
    });
  });

  batchQuickReserveBtn.addEventListener("click", () => {
    const data = BATCHES[state.activeBatch];
    if (!data) return;

    addToBag(data.featuredId);

    const matchingPickup = reservationForm.querySelector(
      `input[name="pickup"][value="${data.pickup}"]`
    );
    if (matchingPickup) {
      matchingPickup.checked = true;
    }

    const bagSection = document.getElementById("bolsa-reserva");
    if (bagSection) {
      bagSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  });

  // 2. Tarjetas desplegables de harinas y fermentación
  grainTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  // 3. Pizarra filtrable de productos
  function renderCatalog() {
    const visibleProducts =
      state.activeCategory === "todos"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === state.activeCategory);

    catalogGrid.innerHTML = visibleProducts
      .map((product) => {
        const inBagQty = state.bag.get(product.id) || 0;
        const btnLabel = inBagQty > 0 ? `Sumar otra (${inBagQty})` : "Agregar a bolsa";

        return `
          <article class="product-card">
            <div>
              <div class="product-card__top">
                <span class="product-card__cat">${product.categoryLabel}</span>
                <span class="product-card__batch">Tanda ${product.batch}</span>
              </div>
              <h3 class="product-card__name">${product.name}</h3>
              <p class="product-card__desc">${product.desc}</p>
            </div>
            <div class="product-card__bottom">
              <span class="product-card__price">${formatSoles(product.price)}</span>
              <button type="button" class="product-card__add" data-add-id="${product.id}">
                ${btnLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      filterBtns.forEach((item) => {
        const active = item.dataset.category === state.activeCategory;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderCatalog();
    });
  });

  catalogGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-add-id]");
    if (!btn) return;
    addToBag(btn.dataset.addId);
  });

  // 4. Bolsa de reserva en soles
  function addToBag(productId) {
    // Si estaba en confirmación, volver al estado de edición
    if (!bagConfirmation.hidden) {
      resetToEditing();
    }

    const current = state.bag.get(productId) || 0;
    state.bag.set(productId, current + 1);
    hideError();
    renderBag();
    renderCatalog();
  }

  function updateBagQty(productId, delta) {
    const current = state.bag.get(productId) || 0;
    const next = current + delta;
    if (next <= 0) {
      state.bag.delete(productId);
    } else {
      state.bag.set(productId, next);
    }
    renderBag();
    renderCatalog();
  }

  function getBagTotal() {
    let total = 0;
    state.bag.forEach((qty, id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (product) total += product.price * qty;
    });
    return total;
  }

  function getBagItemCount() {
    let count = 0;
    state.bag.forEach((qty) => {
      count += qty;
    });
    return count;
  }

  function renderBag() {
    const count = getBagItemCount();
    headerBagCount.textContent = String(count);

    if (count === 0) {
      bagEmpty.hidden = false;
      bagList.hidden = true;
      bagSummary.hidden = true;
      bagClearBtn.hidden = true;
      bagList.innerHTML = "";
      bagTotal.textContent = formatSoles(0);
      return;
    }

    bagEmpty.hidden = true;
    bagList.hidden = false;
    bagSummary.hidden = false;
    bagClearBtn.hidden = false;

    const rows = [];
    state.bag.forEach((qty, id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      rows.push(`
        <li class="bag-item">
          <div class="bag-item__info">
            <span class="bag-item__name">${product.name}</span>
            <span class="bag-item__price">${formatSoles(product.price * qty)}</span>
          </div>
          <div class="bag-item__controls">
            <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="-1" aria-label="Quitar una unidad de ${product.name}">−</button>
            <span class="qty-val" aria-label="Cantidad">${qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${id}" data-delta="1" aria-label="Agregar una unidad de ${product.name}">+</button>
          </div>
        </li>
      `);
    });

    bagList.innerHTML = rows.join("");
    bagTotal.textContent = formatSoles(getBagTotal());
  }

  bagList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-qty-id]");
    if (!btn) return;
    updateBagQty(btn.dataset.qtyId, Number(btn.dataset.delta));
  });

  bagClearBtn.addEventListener("click", () => {
    state.bag.clear();
    hideError();
    renderBag();
    renderCatalog();
  });

  function showError(message, focusTarget) {
    formFeedback.textContent = message;
    formFeedback.hidden = false;
    if (focusTarget) {
      focusTarget.focus();
    }
  }

  function hideError() {
    formFeedback.textContent = "";
    formFeedback.hidden = true;
  }

  function resetToEditing() {
    bagConfirmation.hidden = true;
    bagLoading.hidden = true;
    reservationForm.hidden = false;
    submitBtn.disabled = false;
    hideError();
  }

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideError();

    if (getBagItemCount() === 0) {
      showError("Agrega al menos una pieza de la pizarra antes de confirmar tu reserva.");
      return;
    }

    const customerName = nameInput.value.trim();
    if (customerName.length < 2) {
      showError("Escribe tu nombre para etiquetar tu bolsa en mostrador.", nameInput);
      return;
    }

    const rawDigits = phoneInput.value.replace(/\D/g, "");
    if (rawDigits.length < 7) {
      showError("Ingresa un teléfono de contacto válido (al menos 7 dígitos).", phoneInput);
      return;
    }

    const pickupRadio = reservationForm.querySelector('input[name="pickup"]:checked');
    const pickupTime = pickupRadio ? pickupRadio.value : "07:30";

    // Estado de carga breve
    submitBtn.disabled = true;
    reservationForm.hidden = true;
    bagList.hidden = true;
    bagClearBtn.hidden = true;
    bagLoading.hidden = false;

    window.setTimeout(() => {
      const codeNumber = String(Math.floor(100 + Math.random() * 899));
      const totalAmount = getBagTotal();
      const summaryLines = [];

      state.bag.forEach((qty, id) => {
        const product = PRODUCTS.find((p) => p.id === id);
        if (product) {
          summaryLines.push(`<li>${qty} × ${product.name} (${formatSoles(product.price * qty)})</li>`);
        }
      });

      confCode.textContent = `LM-${codeNumber}`;
      confSummary.textContent = `A nombre de ${customerName} · Recojo a las ${pickupTime} · Total en mostrador: ${formatSoles(totalAmount)}.`;
      confItems.innerHTML = summaryLines.join("");

      bagLoading.hidden = true;
      bagConfirmation.hidden = false;
    }, prefersReducedMotion ? 120 : 550);
  });

  newReservationBtn.addEventListener("click", () => {
    state.bag.clear();
    reservationForm.reset();
    resetToEditing();
    renderBag();
    renderCatalog();
  });

  // Inicialización
  renderBatch(state.activeBatch, false);
  renderCatalog();
  renderBag();
})();
