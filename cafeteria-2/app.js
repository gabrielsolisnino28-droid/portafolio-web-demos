(() => {
  "use strict";

  const ORIGINS = {
    cajamarca: {
      id: "cajamarca",
      name: "Cajamarca",
      title: "Jaén — Finca El Mirador",
      sub: "Cajamarca · 1 920 m s. n. m. · Caturra y Bourbon",
      process: "Lavado con fermentación de 36 h",
      notes: "Chancaca, mandarina madura y cacao dulce",
      brew: "V60, Kalita y espresso balanceado",
      prices: { "250g": 36, "500g": 68, "1kg": 128 }
    },
    cusco: {
      id: "cusco",
      name: "Cusco",
      title: "La Convención — Lote Valle Alto",
      sub: "Cusco · 2 050 m s. n. m. · Typica y Geisha",
      process: "Lavado en altura con secado en camas elevadas",
      notes: "Aguaymanto, jazmín y miel de abeja",
      brew: "V60, Chemex y filtrados limpios",
      prices: { "250g": 40, "500g": 76, "1kg": 144 }
    },
    villarrica: {
      id: "villarrica",
      name: "Villa Rica",
      title: "Oxapampa — Finca Santa Elena",
      sub: "Pasco · 1 780 m s. n. m. · Catimor y Catuai",
      process: "Honey dorado secado al sol",
      notes: "Cacao de Piura, avellana tostada y panela",
      brew: "Espresso, moka italiana y prensa francesa",
      prices: { "250g": 34, "500g": 64, "1kg": 120 }
    }
  };

  const GRIND_GUIDES = {
    "Grano entero": "Grano entero: conserva los aromas intactos hasta el instante en que mueles en casa.",
    "Espresso": "Molienda fina y uniforme, calibrada para cafeteras espresso domésticas o semiprofesionales.",
    "Prensa": "Molienda gruesa limpia, pensada para inmersión de 4 minutos sin sedimentos excesivos.",
    "V60": "Molienda media-fina para vertido manual con flujo constante y taza cristalina."
  };

  const BAR_MENU = [
    {
      id: "v60-origen",
      category: "filtrados",
      name: "V60 de origen del día",
      desc: "Extracción manual de 250 ml con lote rotativo de Cajamarca o Cusco.",
      price: 15
    },
    {
      id: "kalita-cusco",
      category: "filtrados",
      name: "Kalita Wave — Cusco",
      desc: "Cuerpo sedoso y dulzor limpio de aguaymanto, preparado al momento.",
      price: 16
    },
    {
      id: "prensa-mesa",
      category: "filtrados",
      name: "Prensa francesa para compartir",
      desc: "Jarra de 500 ml ideal para dos tazas, con lote Honey de Villa Rica.",
      price: 24
    },
    {
      id: "espresso-doble",
      category: "espresso",
      name: "Espresso doble",
      desc: "Extracción corta con crema avellanada de nuestro lote de Villa Rica.",
      price: 11
    },
    {
      id: "flat-white",
      category: "espresso",
      name: "Flat White",
      desc: "Doble ristretto con leche fresca texturizada o bebida de avena.",
      price: 14
    },
    {
      id: "cortado-niebla",
      category: "espresso",
      name: "Cortado Alta Niebla",
      desc: "Partes iguales de espresso balanceado y leche vaporizada.",
      price: 12
    },
    {
      id: "cold-brew",
      category: "frios",
      name: "Cold Brew 16 horas",
      desc: "Infusión en frío de Villa Rica servida sobre hielo cristalino y piel de naranja.",
      price: 15
    },
    {
      id: "queque-platano",
      category: "frios",
      name: "Tajada de queque de plátano y cacao",
      desc: "Horneado cada mañana con nueces tostadas y cacao peruano al 70 %.",
      price: 13
    }
  ];

  const SHIPPING_COST = 10;

  const state = {
    heroOrigin: "cajamarca",
    bagOrigin: "cajamarca",
    bagWeight: "250g",
    bagGrind: "Grano entero",
    bagQty: 1,
    menuFilter: "todos",
    deliveryMode: "retiro",
    cart: []
  };

  // DOM references
  const heroOriginTabs = document.querySelectorAll("[data-origin-tab]");
  const heroOriginIndicator = document.getElementById("hero-origin-indicator");
  const heroOriginPanel = document.getElementById("hero-origin-panel");
  const originTitle = document.getElementById("origin-title");
  const originSub = document.getElementById("origin-sub");
  const originPrice = document.getElementById("origin-price");
  const originProcess = document.getElementById("origin-process");
  const originNotes = document.getElementById("origin-notes");
  const originBrew = document.getElementById("origin-brew");
  const heroSelectOriginBtn = document.getElementById("hero-select-origin-btn");

  const bagOriginButtons = document.querySelectorAll("[data-bag-origin]");
  const bagWeightButtons = document.querySelectorAll("[data-weight]");
  const bagGrindButtons = document.querySelectorAll("[data-grind]");
  const bagQtyMinus = document.getElementById("bag-qty-minus");
  const bagQtyPlus = document.getElementById("bag-qty-plus");
  const bagQtyValue = document.getElementById("bag-qty-value");
  const liveBagPrice = document.getElementById("live-bag-price");
  const grindGuide = document.getElementById("grind-guide");
  const configSelectionSummary = document.getElementById("config-selection-summary");
  const addBagBtn = document.getElementById("add-bag-btn");

  const menuTabs = document.querySelectorAll("[data-menu-filter]");
  const menuTabIndicator = document.getElementById("menu-tab-indicator");
  const menuItemsGrid = document.getElementById("menu-items-grid");

  const headerCartCount = document.getElementById("header-cart-count");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const orderEmptyState = document.getElementById("order-empty-state");
  const orderItemsList = document.getElementById("order-items-list");
  const orderTotals = document.getElementById("order-totals");
  const orderSubtotal = document.getElementById("order-subtotal");
  const orderShipping = document.getElementById("order-shipping");
  const orderTotal = document.getElementById("order-total");

  const orderForm = document.getElementById("order-form");
  const customerNameInput = document.getElementById("customer-name");
  const deliveryModeSelect = document.getElementById("delivery-mode");
  const districtField = document.getElementById("district-field");
  const customerDistrictInput = document.getElementById("customer-district");
  const orderError = document.getElementById("order-error");
  const submitOrderBtn = document.getElementById("submit-order-btn");

  const orderConfirmation = document.getElementById("order-confirmation");
  const confirmationCode = document.getElementById("confirmation-code");
  const confirmationDetails = document.getElementById("confirmation-details");
  const newOrderBtn = document.getElementById("new-order-btn");

  function formatSoles(amount) {
    return `S/ ${amount.toFixed(2)}`;
  }

  function moveIndicator(indicatorEl, index) {
    if (!indicatorEl) return;
    indicatorEl.style.transform = `translateX(${index * 100}%)`;
  }

  // Hero Origin Switcher
  function updateHeroOrigin(originKey, tabIndex) {
    const data = ORIGINS[originKey];
    if (!data) return;

    state.heroOrigin = originKey;
    moveIndicator(heroOriginIndicator, tabIndex);

    heroOriginTabs.forEach((btn) => {
      const isSelected = btn.dataset.originTab === originKey;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    heroOriginPanel.classList.add("is-swapping");
    window.setTimeout(() => {
      originTitle.textContent = data.title;
      originSub.textContent = data.sub;
      originPrice.textContent = `Desde S/ ${data.prices["250g"]}`;
      originProcess.textContent = data.process;
      originNotes.textContent = data.notes;
      originBrew.textContent = data.brew;
      heroOriginPanel.setAttribute("aria-labelledby", `tab-origin-${originKey}`);
      heroOriginPanel.classList.remove("is-swapping");
    }, 110);
  }

  heroOriginTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      updateHeroOrigin(btn.dataset.originTab, Number(btn.dataset.index || 0));
    });
  });

  heroSelectOriginBtn.addEventListener("click", () => {
    setBagOrigin(state.heroOrigin);
    document.getElementById("pedido").scrollIntoView({ behavior: "smooth" });
  });

  // Bag Configurator
  function setBagOrigin(originKey) {
    if (!ORIGINS[originKey]) return;
    state.bagOrigin = originKey;
    bagOriginButtons.forEach((btn) => {
      const active = btn.dataset.bagOrigin === originKey;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-checked", String(active));
    });
    renderBagConfig();
  }

  function renderBagConfig() {
    const origin = ORIGINS[state.bagOrigin];
    const unitPrice = origin.prices[state.bagWeight];
    const linePrice = unitPrice * state.bagQty;

    liveBagPrice.textContent = formatSoles(linePrice);
    bagQtyValue.textContent = String(state.bagQty);
    grindGuide.textContent = GRIND_GUIDES[state.bagGrind];
    configSelectionSummary.textContent = `${origin.name} · ${state.bagWeight} · ${state.bagGrind} (x${state.bagQty})`;
  }

  bagOriginButtons.forEach((btn) => {
    btn.addEventListener("click", () => setBagOrigin(btn.dataset.bagOrigin));
  });

  bagWeightButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bagWeight = btn.dataset.weight;
      bagWeightButtons.forEach((b) => {
        const active = b.dataset.weight === state.bagWeight;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-checked", String(active));
      });
      renderBagConfig();
    });
  });

  bagGrindButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bagGrind = btn.dataset.grind;
      bagGrindButtons.forEach((b) => {
        const active = b.dataset.grind === state.bagGrind;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-checked", String(active));
      });
      renderBagConfig();
    });
  });

  bagQtyMinus.addEventListener("click", () => {
    if (state.bagQty > 1) {
      state.bagQty -= 1;
      renderBagConfig();
    }
  });

  bagQtyPlus.addEventListener("click", () => {
    if (state.bagQty < 12) {
      state.bagQty += 1;
      renderBagConfig();
    }
  });

  addBagBtn.addEventListener("click", () => {
    const origin = ORIGINS[state.bagOrigin];
    const unitPrice = origin.prices[state.bagWeight];
    const itemKey = `bag-${origin.id}-${state.bagWeight}-${state.bagGrind}`;

    addToCart({
      key: itemKey,
      title: `Bolsa ${origin.name} (${state.bagWeight})`,
      meta: `Molienda: ${state.bagGrind}`,
      unitPrice,
      qty: state.bagQty
    });

    state.bagQty = 1;
    renderBagConfig();
  });

  // Bar Menu Filterable Tabs
  function renderBarMenu() {
    const filtered = state.menuFilter === "todos"
      ? BAR_MENU
      : BAR_MENU.filter((item) => item.category === state.menuFilter);

    menuItemsGrid.innerHTML = "";

    filtered.forEach((item) => {
      const article = document.createElement("article");
      article.className = "menu-item";
      article.innerHTML = `
        <div class="menu-item__info">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <div class="menu-item__meta">
          <span class="menu-item__price">${formatSoles(item.price)}</span>
          <button type="button" class="menu-add-btn" data-menu-add="${item.id}">Agregar</button>
        </div>
      `;
      menuItemsGrid.appendChild(article);
    });
  }

  menuTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.menuFilter = btn.dataset.menuFilter;
      moveIndicator(menuTabIndicator, Number(btn.dataset.index || 0));
      menuTabs.forEach((b) => {
        const active = b.dataset.menuFilter === state.menuFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderBarMenu();
    });
  });

  menuItemsGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-menu-add]");
    if (!addBtn) return;

    const item = BAR_MENU.find((entry) => entry.id === addBtn.dataset.menuAdd);
    if (!item) return;

    addToCart({
      key: `bar-${item.id}`,
      title: item.name,
      meta: "Barra San Isidro",
      unitPrice: item.price,
      qty: 1
    });
  });

  // Cart & Order Summary
  function addToCart(newItem) {
    orderConfirmation.hidden = true;
    orderForm.hidden = false;
    hideError();

    const existing = state.cart.find((item) => item.key === newItem.key);
    if (existing) {
      existing.qty += newItem.qty;
    } else {
      state.cart.push({ ...newItem });
    }
    renderCart();
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((item) => item.key !== key);
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    headerCartCount.textContent = String(totalCount);

    const isEmpty = state.cart.length === 0;
    orderEmptyState.hidden = !isEmpty;
    orderTotals.hidden = isEmpty;
    clearCartBtn.hidden = isEmpty;

    orderItemsList.innerHTML = "";
    let subtotal = 0;

    state.cart.forEach((item) => {
      const lineTotal = item.unitPrice * item.qty;
      subtotal += lineTotal;

      const li = document.createElement("li");
      li.className = "order-list__item";
      li.innerHTML = `
        <div>
          <span class="order-list__title">${item.qty} × ${item.title}</span>
          <span class="order-list__meta">${item.meta}</span>
        </div>
        <div class="order-list__right">
          <strong>${formatSoles(lineTotal)}</strong>
          <button type="button" class="order-remove-btn" data-remove-key="${item.key}">Quitar</button>
        </div>
      `;
      orderItemsList.appendChild(li);
    });

    const shipping = !isEmpty && state.deliveryMode === "envio" ? SHIPPING_COST : 0;
    orderSubtotal.textContent = formatSoles(subtotal);
    orderShipping.textContent = shipping > 0 ? formatSoles(shipping) : "Retiro gratis en barra";
    orderTotal.textContent = formatSoles(subtotal + shipping);
  }

  orderItemsList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-remove-key]");
    if (!btn) return;
    removeFromCart(btn.dataset.removeKey);
  });

  clearCartBtn.addEventListener("click", () => {
    state.cart = [];
    hideError();
    renderCart();
  });

  deliveryModeSelect.addEventListener("change", () => {
    state.deliveryMode = deliveryModeSelect.value;
    districtField.hidden = state.deliveryMode !== "envio";
    renderCart();
  });

  function showError(message) {
    orderError.textContent = message;
    orderError.hidden = false;
  }

  function hideError() {
    orderError.textContent = "";
    orderError.hidden = true;
  }

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideError();

    if (state.cart.length === 0) {
      showError("Agrega al menos una bolsa de café o una bebida de barra antes de confirmar.");
      return;
    }

    const name = customerNameInput.value.trim();
    if (name.length < 2) {
      showError("Escribe tu nombre para registrar el pedido de muestra.");
      customerNameInput.focus();
      return;
    }

    const district = customerDistrictInput.value.trim();
    if (state.deliveryMode === "envio" && district.length < 3) {
      showError("Indica tu distrito en Lima para calcular el envío.");
      customerDistrictInput.focus();
      return;
    }

    // Brief loading state before demo confirmation
    submitOrderBtn.disabled = true;
    submitOrderBtn.textContent = "Registrando pedido…";

    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const shipping = state.deliveryMode === "envio" ? SHIPPING_COST : 0;
    const grandTotal = subtotal + shipping;
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

    window.setTimeout(() => {
      const demoCode = `AN-${Math.floor(1000 + Math.random() * 9000)}`;
      const deliverySummary = state.deliveryMode === "envio"
        ? `envío en ${district}`
        : "retiro en barra (Calle Las Begonias 412, San Isidro)";

      confirmationCode.textContent = `Orden ${demoCode}`;
      confirmationDetails.textContent = `Gracias, ${name}. Registramos ${itemCount} ${itemCount === 1 ? "artículo" : "artículos"} por ${formatSoles(grandTotal)} con ${deliverySummary}. Esta es una confirmación de muestra sin cobro real.`;

      orderForm.hidden = true;
      orderConfirmation.hidden = false;
      submitOrderBtn.disabled = false;
      submitOrderBtn.textContent = "Confirmar pedido de muestra";
    }, 550);
  });

  newOrderBtn.addEventListener("click", () => {
    state.cart = [];
    orderForm.reset();
    state.deliveryMode = "retiro";
    districtField.hidden = true;
    orderConfirmation.hidden = true;
    orderForm.hidden = false;
    hideError();
    renderCart();
  });

  // Initial render
  renderBagConfig();
  renderBarMenu();
  renderCart();
})();
