(() => {
  "use strict";

  const PRODUCTS = [
    // Desayunos y combos
    {
      id: "combo-mananero",
      name: "Combo Mañanero",
      category: "desayunos",
      categoryLabel: "Desayuno",
      moments: ["desayuno"],
      unit: "Combo · 2 panes + café pasado",
      price: 9.5,
      desc: "Dos panes francés calientes con mantequilla o mermelada y vaso de café pasado de 10 oz."
    },
    {
      id: "duo-empanada-cafe",
      name: "Dúo Empanada + Café",
      category: "desayunos",
      categoryLabel: "Desayuno",
      moments: ["desayuno", "lonche"],
      unit: "Combo · 1 empanada + bebida",
      price: 11.0,
      desc: "Empanada de carne o pollo recién salida del horno con café pasado o emoliente tibio."
    },
    {
      id: "box-oficina",
      name: "Box Oficina (6 empanadas)",
      category: "desayunos",
      categoryLabel: "Desayuno",
      moments: ["desayuno", "lonche"],
      unit: "Caja · 6 unidades + café 1 L",
      price: 46.0,
      desc: "Seis empanadas surtidas (carne, pollo y queso) más termo descartable de café pasado."
    },

    // Panes clásicos
    {
      id: "bolsa-frances",
      name: "Bolsa de Pan Francés",
      category: "panes",
      categoryLabel: "Panes clásicos",
      moments: ["desayuno", "lonche"],
      unit: "Bolsa · 6 unidades",
      price: 3.0,
      desc: "Corteza crocante y miga ligera, horneado cada hora desde las 6:30 a. m."
    },
    {
      id: "ciabatta-pack",
      name: "Pack Pan Ciabatta",
      category: "panes",
      categoryLabel: "Panes clásicos",
      moments: ["desayuno", "lonche"],
      unit: "Bolsa · 4 unidades",
      price: 4.5,
      desc: "Ideal para sanguchitos de palta, jamón del país o queso fresco."
    },
    {
      id: "yema-suavecito",
      name: "Pan de Yema Suavecito",
      category: "panes",
      categoryLabel: "Panes clásicos",
      moments: ["desayuno", "lonche"],
      unit: "Bolsa · 6 unidades",
      price: 4.8,
      desc: "Tierno, ligeramente dulce y con brillo dorado; favorito para el lonche de los chicos."
    },

    // Empanadas
    {
      id: "empanada-carne",
      name: "Empanada de Carne Criolla",
      category: "empanadas",
      categoryLabel: "Empanadas",
      moments: ["desayuno", "lonche"],
      unit: "Unidad · incluye limón",
      price: 6.5,
      desc: "Masa quebrada dorada, carne picada a cuchillo, pasas rubias, aceituna y huevo."
    },
    {
      id: "empanada-pollo",
      name: "Empanada de Pollo Deshilachado",
      category: "empanadas",
      categoryLabel: "Empanadas",
      moments: ["desayuno", "lonche"],
      unit: "Unidad · horneada",
      price: 6.5,
      desc: "Relleno jugoso de pollo con aderezo casero y un toque suave de ají amarillo."
    },
    {
      id: "empanada-queso",
      name: "Empanada de Queso Fundido",
      category: "empanadas",
      categoryLabel: "Empanadas",
      moments: ["lonche", "desayuno"],
      unit: "Unidad · sale tibiecita",
      price: 6.0,
      desc: "Mezcla de queso andino y mozzarella derretida con orégano seco."
    },
    {
      id: "combo-lonche-casa",
      name: "Combo Lonche en Casa",
      category: "desayunos",
      categoryLabel: "Lonche",
      moments: ["lonche"],
      unit: "Combo · 2 empanadas + 2 tortas",
      price: 26.0,
      desc: "Dos empanadas a elección y dos porciones de torta casera para compartir en casa."
    },

    // Tortas porción y enteras
    {
      id: "porcion-tres-leches",
      name: "Porción Tres Leches de Canela",
      category: "tortas",
      categoryLabel: "Tortas",
      moments: ["tortas", "lonche"],
      unit: "Porción individual en envase",
      price: 9.5,
      desc: "Bizcochuelo húmedo en tres leches, crema batida ligera y canela molida fresca."
    },
    {
      id: "porcion-chocolate",
      name: "Porción Torta de Chocolate",
      category: "tortas",
      categoryLabel: "Tortas",
      moments: ["tortas", "lonche"],
      unit: "Porción individual en envase",
      price: 10.5,
      desc: "Queque húmedo de cacao peruano relleno y cubierto con fudge casero."
    },
    {
      id: "torta-entera-tres-leches",
      name: "Torta Entera Tres Leches",
      category: "tortas",
      categoryLabel: "Tortas",
      moments: ["tortas"],
      unit: "Entera · 12 porciones en caja",
      price: 68.0,
      desc: "Lista en vitrina fría para llevar hoy mismo. Incluye tarjeta de saludo si la necesitas."
    },
    {
      id: "pie-limon-entero",
      name: "Pie de Limón Entero",
      category: "tortas",
      categoryLabel: "Tortas",
      moments: ["tortas"],
      unit: "Entero · 10 porciones en caja",
      price: 58.0,
      desc: "Base crocante de galleta con mantequilla, crema de limón norteño y merengue dorado."
    }
  ];

  const state = {
    moment: "desayuno",
    category: "todos",
    cart: new Map() // productId -> qty
  };

  // Referencias DOM
  const productsGrid = document.getElementById("products-grid");
  const catalogPanel = document.getElementById("panel-catalogo");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const filterChips = document.querySelectorAll(".filter-chip");
  const headerBagCount = document.getElementById("header-bag-count");
  const clearBagBtn = document.getElementById("clear-bag-btn");
  const trayEmpty = document.getElementById("tray-empty");
  const trayList = document.getElementById("tray-list");
  const traySummary = document.getElementById("tray-summary");
  const summaryCount = document.getElementById("summary-count");
  const summaryTotal = document.getElementById("summary-total");
  const quickFillBtn = document.getElementById("quick-fill-btn");
  const pickupForm = document.getElementById("pickup-form");
  const pickupName = document.getElementById("pickup-name");
  const pickupTime = document.getElementById("pickup-time");
  const pickupNote = document.getElementById("pickup-note");
  const formAlert = document.getElementById("form-alert");
  const submitOrderBtn = document.getElementById("submit-order-btn");
  const trayLoading = document.getElementById("tray-loading");
  const orderConfirmation = document.getElementById("order-confirmation");
  const confName = document.getElementById("conf-name");
  const confCode = document.getElementById("conf-code");
  const confTime = document.getElementById("conf-time");
  const confItems = document.getElementById("conf-items");
  const confNote = document.getElementById("conf-note");
  const confTotal = document.getElementById("conf-total");
  const newOrderBtn = document.getElementById("new-order-btn");
  const jumpTortasBtn = document.getElementById("jump-tortas-btn");

  const formatSoles = (amount) => `S/ ${amount.toFixed(2)}`;

  function getFilteredProducts() {
    return PRODUCTS.filter((item) => {
      const matchesMoment = item.moments.includes(state.moment);
      const matchesCategory = state.category === "todos" || item.category === state.category;
      return matchesMoment && matchesCategory;
    });
  }

  function renderProducts() {
    const items = getFilteredProducts();

    // Re-disparar animación sutil de panel
    catalogPanel.style.animation = "none";
    void catalogPanel.offsetWidth;
    catalogPanel.style.animation = "";

    if (items.length === 0) {
      productsGrid.innerHTML = `
        <div class="catalog-empty-filter">
          <p>En este momento del día no hay productos de esa categoría.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filter-btn">Ver todo el momento</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          setCategory("todos");
        });
      }
      return;
    }

    productsGrid.innerHTML = items
      .map((item) => {
        const qtyInBag = state.cart.get(item.id) || 0;
        const btnLabel = qtyInBag > 0 ? `Agregar (+1 · ${qtyInBag})` : "Agregar";
        return `
          <article class="product-card">
            <div>
              <div class="product-top">
                <div>
                  <span class="product-tag">${item.categoryLabel}</span>
                  <h3>${item.name}</h3>
                </div>
                <span class="product-price">${formatSoles(item.price)}</span>
              </div>
              <p class="product-desc">${item.desc}</p>
            </div>
            <div class="product-footer">
              <span class="product-unit">${item.unit}</span>
              <button
                type="button"
                class="btn-add"
                data-add-id="${item.id}"
                aria-label="Agregar ${item.name} por ${formatSoles(item.price)}"
              >${btnLabel}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderBag() {
    let totalUnits = 0;
    let totalAmount = 0;
    const rows = [];

    state.cart.forEach((qty, id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product || qty <= 0) return;
      totalUnits += qty;
      const lineTotal = product.price * qty;
      totalAmount += lineTotal;
      rows.push({ product, qty, lineTotal });
    });

    headerBagCount.textContent = String(totalUnits);
    const hasItems = rows.length > 0;

    trayEmpty.hidden = hasItems;
    traySummary.hidden = !hasItems;
    clearBagBtn.hidden = !hasItems;

    if (!hasItems) {
      trayList.innerHTML = "";
      summaryCount.textContent = "0";
      summaryTotal.textContent = formatSoles(0);
      return;
    }

    trayList.innerHTML = rows
      .map(
        ({ product, qty, lineTotal }) => `
        <li class="tray-item">
          <div>
            <span class="tray-item-name">${product.name}</span>
            <span class="tray-item-price">${formatSoles(product.price)} c/u · Subtotal ${formatSoles(lineTotal)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-action="dec" data-id="${product.id}" aria-label="Quitar uno de ${product.name}">−</button>
            <span class="qty-value" aria-live="polite">${qty}</span>
            <button type="button" class="qty-btn" data-qty-action="inc" data-id="${product.id}" aria-label="Sumar uno de ${product.name}">+</button>
          </div>
        </li>
      `
      )
      .join("");

    summaryCount.textContent = String(totalUnits);
    summaryTotal.textContent = formatSoles(totalAmount);
  }

  function hideAlert() {
    formAlert.hidden = true;
    formAlert.textContent = "";
  }

  function showAlert(message) {
    formAlert.textContent = message;
    formAlert.hidden = false;
  }

  function addItem(productId, triggerBtn) {
    const current = state.cart.get(productId) || 0;
    state.cart.set(productId, current + 1);

    // Si estaba visible una confirmación anterior, volver a mostrar el formulario
    if (!orderConfirmation.hidden) {
      orderConfirmation.hidden = true;
      pickupForm.hidden = false;
    }

    hideAlert();
    renderBag();
    renderProducts();

    // Micro-rebote suave en el botón recién pulsado
    if (triggerBtn) {
      const updatedBtn = productsGrid.querySelector(`[data-add-id="${productId}"]`);
      if (updatedBtn) {
        updatedBtn.classList.remove("is-bouncing");
        void updatedBtn.offsetWidth;
        updatedBtn.classList.add("is-bouncing");
        window.setTimeout(() => {
          updatedBtn.classList.remove("is-bouncing");
        }, 360);
      }
    }
  }

  function updateQty(productId, delta) {
    const current = state.cart.get(productId) || 0;
    const next = current + delta;
    if (next <= 0) {
      state.cart.delete(productId);
    } else {
      state.cart.set(productId, next);
    }
    hideAlert();
    renderBag();
    renderProducts();
  }

  function setMoment(moment) {
    state.moment = moment;
    state.category = "todos";

    tabButtons.forEach((btn) => {
      const active = btn.dataset.moment === moment;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active) {
        catalogPanel.setAttribute("aria-labelledby", btn.id);
      }
    });

    filterChips.forEach((chip) => {
      const active = chip.dataset.category === "todos";
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });

    renderProducts();
  }

  function setCategory(category) {
    state.category = category;
    filterChips.forEach((chip) => {
      const active = chip.dataset.category === category;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  }

  // Eventos de pestañas por momento del día
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setMoment(btn.dataset.moment);
    });
  });

  // Eventos de filtros por categoría
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setCategory(chip.dataset.category);
    });
  });

  // Delegación en catálogo
  productsGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (!addBtn) return;
    addItem(addBtn.dataset.addId, addBtn);
  });

  // Delegación en bolsa
  trayList.addEventListener("click", (event) => {
    const qtyBtn = event.target.closest("[data-qty-action]");
    if (!qtyBtn) return;
    const id = qtyBtn.dataset.id;
    const delta = qtyBtn.dataset.qtyAction === "inc" ? 1 : -1;
    updateQty(id, delta);
  });

  // Vaciar bolsa
  clearBagBtn.addEventListener("click", () => {
    state.cart.clear();
    hideAlert();
    renderBag();
    renderProducts();
  });

  // Botón de llenado rápido desde estado vacío
  quickFillBtn.addEventListener("click", () => {
    addItem("combo-mananero");
  });

  // Salto directo desde vitrina de tortas a la pestaña Tortas
  if (jumpTortasBtn) {
    jumpTortasBtn.addEventListener("click", () => {
      setMoment("tortas");
    });
  }

  // Envío demostrativo del pedido
  pickupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert();

    if (state.cart.size === 0) {
      showAlert("Agrega al menos un pan, empanada, torta o combo antes de confirmar.");
      return;
    }

    const nameVal = pickupName.value.trim();
    if (nameVal.length < 2) {
      showAlert("Escribe tu nombre para rotular la bolsa en mostrador.");
      pickupName.focus();
      return;
    }

    const timeVal = pickupTime.value;
    if (!timeVal) {
      showAlert("Selecciona la hora en la que pasarás a recoger tu pedido.");
      pickupTime.focus();
      return;
    }

    // Estado cargando breve
    submitOrderBtn.disabled = true;
    pickupForm.hidden = true;
    trayLoading.hidden = false;

    const snapshot = [];
    let total = 0;
    state.cart.forEach((qty, id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;
      const subtotal = product.price * qty;
      total += subtotal;
      snapshot.push({ name: product.name, qty, subtotal });
    });

    const noteVal = pickupNote.value.trim();
    const orderNumber = Math.floor(120 + Math.random() * 860);

    window.setTimeout(() => {
      trayLoading.hidden = true;
      submitOrderBtn.disabled = false;

      confName.textContent = nameVal;
      confCode.textContent = `PC-${orderNumber}`;
      confTime.textContent = timeVal;
      confItems.innerHTML = snapshot
        .map(
          (line) =>
            `<li><span>${line.qty}× ${line.name}</span><strong>${formatSoles(line.subtotal)}</strong></li>`
        )
        .join("");

      if (noteVal) {
        confNote.textContent = `Nota: ${noteVal}`;
        confNote.hidden = false;
      } else {
        confNote.hidden = true;
      }

      confTotal.textContent = formatSoles(total);
      orderConfirmation.hidden = false;
    }, 620);
  });

  // Armar otro pedido
  newOrderBtn.addEventListener("click", () => {
    state.cart.clear();
    pickupForm.reset();
    hideAlert();
    orderConfirmation.hidden = true;
    pickupForm.hidden = false;
    renderBag();
    renderProducts();
  });

  // Render inicial
  renderProducts();
  renderBag();
})();
