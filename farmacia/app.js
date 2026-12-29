(() => {
  "use strict";

  const CATEGORIES = [
    { id: "todos", label: "Todas" },
    { id: "cuidado-diario", label: "Cuidado diario" },
    { id: "higiene-personal", label: "Higiene personal" },
    { id: "botiquin", label: "Botiquín y curaciones" },
    { id: "mama-bebe", label: "Mamá y bebé" },
    { id: "dermocosmetica", label: "Dermocosmética" },
    { id: "vitaminas", label: "Vitaminas de venta libre" }
  ];

  const PRODUCTS = [
    // Cuidado diario
    {
      id: "cui-solar",
      category: "cuidado-diario",
      categoryLabel: "Cuidado diario",
      name: "Protector solar corporal FPS 50+",
      pack: "Frasco 150 ml · uso diario",
      price: 42.90,
      stock: "En mostrador"
    },
    {
      id: "cui-crema",
      category: "cuidado-diario",
      categoryLabel: "Cuidado diario",
      name: "Crema hidratante corporal sin fragancia",
      pack: "Pote 400 ml · piel sensible",
      price: 34.50,
      stock: "En mostrador"
    },
    {
      id: "cui-labial",
      category: "cuidado-diario",
      categoryLabel: "Cuidado diario",
      name: "Bálsamo labial humectante",
      pack: "Barra 4.8 g · presentación individual",
      price: 12.90,
      stock: "En mostrador"
    },
    {
      id: "cui-suero",
      category: "cuidado-diario",
      categoryLabel: "Cuidado diario",
      name: "Solución salina en spray de higiene",
      pack: "Frasco spray 50 ml",
      price: 18.50,
      stock: "Consultar turno"
    },

    // Higiene personal
    {
      id: "hig-jabon",
      category: "higiene-personal",
      categoryLabel: "Higiene personal",
      name: "Jabón líquido neutro con dispensador",
      pack: "Frasco 400 ml · uso familiar",
      price: 19.90,
      stock: "En mostrador"
    },
    {
      id: "hig-pasta",
      category: "higiene-personal",
      categoryLabel: "Higiene personal",
      name: "Pasta dental de uso diario",
      pack: "Tubo 125 ml · caja sellada",
      price: 11.50,
      stock: "En mostrador"
    },
    {
      id: "hig-enjuague",
      category: "higiene-personal",
      categoryLabel: "Higiene personal",
      name: "Enjuague bucal sin alcohol",
      pack: "Botella 500 ml · menta suave",
      price: 21.90,
      stock: "En mostrador"
    },
    {
      id: "hig-shampoo",
      category: "higiene-personal",
      categoryLabel: "Higiene personal",
      name: "Shampoo suave de uso frecuente",
      pack: "Frasco 375 ml",
      price: 24.50,
      stock: "En mostrador"
    },

    // Botiquín y curaciones
    {
      id: "bot-gasas",
      category: "botiquin",
      categoryLabel: "Botiquín y curaciones",
      name: "Gasas estériles 10 × 10 cm",
      pack: "Caja por 10 sobres individuales",
      price: 9.80,
      stock: "En mostrador"
    },
    {
      id: "bot-termo",
      category: "botiquin",
      categoryLabel: "Botiquín y curaciones",
      name: "Termómetro digital de lectura rápida",
      pack: "Unidad con estuche rígido",
      price: 22.00,
      stock: "En mostrador"
    },
    {
      id: "bot-cinta",
      category: "botiquin",
      categoryLabel: "Botiquín y curaciones",
      name: "Esparadrapo de tela hipoalergénico",
      pack: "Rollo 2.5 cm × 5 m",
      price: 8.50,
      stock: "En mostrador"
    },
    {
      id: "bot-curitas",
      category: "botiquin",
      categoryLabel: "Botiquín y curaciones",
      name: "Curitas adhesivas surtidas",
      pack: "Caja por 40 unidades",
      price: 10.90,
      stock: "En mostrador"
    },
    {
      id: "bot-alcohol",
      category: "botiquin",
      categoryLabel: "Botiquín y curaciones",
      name: "Alcohol en gel para manos 70%",
      pack: "Frasco con dosificador 250 ml",
      price: 11.90,
      stock: "En mostrador"
    },

    // Mamá y bebé
    {
      id: "bebe-panales",
      category: "mama-bebe",
      categoryLabel: "Mamá y bebé",
      name: "Pañales descartables talla G",
      pack: "Paquete por 44 unidades",
      price: 49.90,
      stock: "En mostrador"
    },
    {
      id: "bebe-toallas",
      category: "mama-bebe",
      categoryLabel: "Mamá y bebé",
      name: "Toallitas húmedas sin perfume",
      pack: "Empaque con tapa por 80 unidades",
      price: 13.50,
      stock: "En mostrador"
    },
    {
      id: "bebe-crema",
      category: "mama-bebe",
      categoryLabel: "Mamá y bebé",
      name: "Crema protectora para cambio de pañal",
      pack: "Tubo 100 g",
      price: 28.90,
      stock: "En mostrador"
    },
    {
      id: "bebe-shampoo",
      category: "mama-bebe",
      categoryLabel: "Mamá y bebé",
      name: "Shampoo suave infantil sin lágrimas",
      pack: "Frasco 400 ml",
      price: 23.90,
      stock: "En mostrador"
    },

    // Dermocosmética
    {
      id: "dermo-gel",
      category: "dermocosmetica",
      categoryLabel: "Dermocosmética",
      name: "Gel limpiador facial suave",
      pack: "Frasco con bomba 200 ml",
      price: 58.00,
      stock: "En mostrador"
    },
    {
      id: "dermo-micelar",
      category: "dermocosmetica",
      categoryLabel: "Dermocosmética",
      name: "Agua micelar dermatológica",
      pack: "Botella 250 ml · sin enjuague",
      price: 46.50,
      stock: "En mostrador"
    },
    {
      id: "dermo-solar",
      category: "dermocosmetica",
      categoryLabel: "Dermocosmética",
      name: "Protector solar facial toque seco FPS 50+",
      pack: "Tubo 50 ml · acabado mate",
      price: 74.00,
      stock: "Consultar turno"
    },
    {
      id: "dermo-locion",
      category: "dermocosmetica",
      categoryLabel: "Dermocosmética",
      name: "Loción hidratante facial ligera",
      pack: "Frasco 89 ml",
      price: 62.00,
      stock: "En mostrador"
    },

    // Vitaminas de venta libre
    {
      id: "vit-c",
      category: "vitaminas",
      categoryLabel: "Vitaminas de venta libre",
      name: "Vitamina C efervescente (venta libre)",
      pack: "Tubo por 10 tabletas efervescentes",
      price: 16.50,
      stock: "En mostrador"
    },
    {
      id: "vit-b",
      category: "vitaminas",
      categoryLabel: "Vitaminas de venta libre",
      name: "Complejo B presentación frasco (venta libre)",
      pack: "Frasco por 60 tabletas",
      price: 29.00,
      stock: "En mostrador"
    },
    {
      id: "vit-magnesio",
      category: "vitaminas",
      categoryLabel: "Vitaminas de venta libre",
      name: "Suplemento de magnesio (venta libre)",
      pack: "Frasco por 60 cápsulas",
      price: 38.00,
      stock: "En mostrador"
    },
    {
      id: "vit-calcio",
      category: "vitaminas",
      categoryLabel: "Vitaminas de venta libre",
      name: "Suplemento de calcio + vitamina D3 (venta libre)",
      pack: "Frasco por 60 tabletas",
      price: 35.50,
      stock: "Consultar turno"
    }
  ];

  const state = {
    activeCategory: "todos",
    searchQuery: "",
    items: [], // { id, name, pack, price (number|null), qty }
    modalidad: "recojo",
    lastFocused: null
  };

  // Referencias DOM
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("navegacion-principal");
  const navStockCount = document.getElementById("nav-stock-count");

  const categoryTabsEl = document.getElementById("category-tabs");
  const searchInput = document.getElementById("catalog-search-input");
  const searchClearBtn = document.getElementById("catalog-search-clear");
  const catalogStatusEl = document.getElementById("catalog-status");
  const productGridEl = document.getElementById("product-grid");
  const catalogEmptyEl = document.getElementById("catalog-empty");
  const emptyAddCustomBtn = document.getElementById("empty-add-custom");
  const emptyResetFilterBtn = document.getElementById("empty-reset-filter");

  const consultShell = document.getElementById("consult-shell");
  const consultItemCount = document.getElementById("consult-item-count");
  const customProductInput = document.getElementById("custom-product-input");
  const customProductBtn = document.getElementById("custom-product-btn");
  const customProductError = document.getElementById("custom-product-error");
  const consultEmptyEl = document.getElementById("consult-empty");
  const consultListEl = document.getElementById("consult-list");
  const consultListFooter = document.getElementById("consult-list-footer");
  const clearConsultListBtn = document.getElementById("clear-consult-list");
  const consultSubtotalAmount = document.getElementById("consult-subtotal-amount");
  const quickPicksEl = document.getElementById("quick-picks");

  const consultForm = document.getElementById("consult-form");
  const modeRadios = consultForm.querySelectorAll('input[name="modalidad"]');
  const deliveryFields = document.getElementById("delivery-fields");
  const zonaSelect = document.getElementById("zona-select");
  const direccionInput = document.getElementById("direccion-input");
  const nombreInput = document.getElementById("vecino-nombre");
  const horarioSelect = document.getElementById("horario-preferido");
  const notaInput = document.getElementById("nota-consulta");
  const summaryShipping = document.getElementById("summary-shipping");
  const summaryTotal = document.getElementById("summary-total");

  const errorLista = document.getElementById("error-lista");
  const errorZona = document.getElementById("error-zona");
  const errorDireccion = document.getElementById("error-direccion");
  const errorNombre = document.getElementById("error-nombre");
  const inlineConfirmation = document.getElementById("inline-confirmation");

  const toastEl = document.getElementById("toast");
  const modalBackdrop = document.getElementById("consult-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalAcceptBtn = document.getElementById("modal-accept-btn");

  let toastTimer = null;
  let highlightTimer = null;

  function formatSoles(amount) {
    return "S/ " + amount.toFixed(2);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function initImageFallback() {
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

  function initMobileNav() {
    if (!navToggle || !siteNav) return;

    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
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

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function highlightConsultPanel() {
    if (!consultShell) return;
    consultShell.classList.remove("is-highlighted");
    void consultShell.offsetWidth;
    consultShell.classList.add("is-highlighted");
    window.clearTimeout(highlightTimer);
    highlightTimer = window.setTimeout(() => {
      consultShell.classList.remove("is-highlighted");
    }, 1100);
  }

  function renderCategoryTabs() {
    categoryTabsEl.innerHTML = CATEGORIES.map((cat) => {
      const selected = cat.id === state.activeCategory;
      return `
        <button
          type="button"
          class="category-tab"
          role="tab"
          aria-selected="${selected}"
          data-category="${cat.id}"
        >${escapeHtml(cat.label)}</button>
      `;
    }).join("");
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = state.activeCategory === "todos" || product.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.pack.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query)
      );
    });
  }

  function isProductInList(productId) {
    return state.items.some((item) => item.id === productId);
  }

  function renderProducts() {
    const filtered = getFilteredProducts();
    const activeCatObj = CATEGORIES.find((c) => c.id === state.activeCategory);
    const catName = activeCatObj ? activeCatObj.label : "Todas";

    searchClearBtn.hidden = state.searchQuery.trim().length === 0;

    if (filtered.length === 0) {
      productGridEl.innerHTML = "";
      productGridEl.hidden = true;
      catalogEmptyEl.hidden = false;
      catalogStatusEl.textContent = `Sin coincidencias para "${state.searchQuery.trim()}" en ${catName}.`;
      return;
    }

    productGridEl.hidden = false;
    catalogEmptyEl.hidden = true;
    catalogStatusEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "producto" : "productos"} en ${catName}. Precios referenciales en soles (S/).`;

    productGridEl.innerHTML = filtered.map((product) => {
      const added = isProductInList(product.id);
      return `
        <article class="product-card">
          <div>
            <div class="product-card__meta">
              <span class="product-card__cat">${escapeHtml(product.categoryLabel)}</span>
              <span class="product-card__stock">${escapeHtml(product.stock)}</span>
            </div>
            <h3 class="product-card__title">${escapeHtml(product.name)}</h3>
            <p class="product-card__pack">${escapeHtml(product.pack)}</p>
          </div>
          <div class="product-card__footer">
            <span class="product-card__price">${formatSoles(product.price)}</span>
            <button
              type="button"
              class="btn btn--primary product-card__btn${added ? " is-added" : ""}"
              data-add-id="${product.id}"
            >${added ? "En tu consulta (+1)" : "Consultar stock"}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function addCatalogProduct(productId, shouldScroll) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.items.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.items.push({
        id: product.id,
        name: product.name,
        pack: product.pack,
        price: product.price,
        qty: 1
      });
    }

    clearError(errorLista);
    renderConsultList(product.id);
    renderProducts();
    highlightConsultPanel();
    showToast(`Agregado a tu consulta: ${product.name}`);

    if (shouldScroll) {
      document.getElementById("consultar-stock").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function addCustomProduct(rawText) {
    const clean = rawText.trim();
    if (clean.length < 2) {
      showError(customProductError, "Escribe el nombre del producto o presentación que deseas consultar.", customProductInput);
      return false;
    }

    clearError(customProductError, customProductInput);
    clearError(errorLista);

    const existing = state.items.find(
      (item) => item.price === null && item.name.toLowerCase() === clean.toLowerCase()
    );

    const itemId = existing ? existing.id : "custom-" + Date.now();

    if (existing) {
      existing.qty += 1;
    } else {
      state.items.push({
        id: itemId,
        name: clean,
        pack: "Precio y presentación a confirmar en mostrador",
        price: null,
        qty: 1
      });
    }

    customProductInput.value = "";
    renderConsultList(itemId);
    highlightConsultPanel();
    showToast(`Producto agregado: ${clean}`);
    return true;
  }

  function getShippingInfo() {
    if (state.modalidad !== "reparto") {
      return { fee: 0, label: "S/ 0.00 (Recojo en tienda)", zone: "", eta: "" };
    }
    const selectedOption = zonaSelect.options[zonaSelect.selectedIndex];
    if (!selectedOption || !selectedOption.value) {
      return { fee: 0, label: "Selecciona tu zona", zone: "", eta: "" };
    }
    const fee = parseFloat(selectedOption.dataset.fee || "0");
    const eta = selectedOption.dataset.eta || "30–45 min";
    return {
      fee,
      label: `${formatSoles(fee)} (${eta})`,
      zone: selectedOption.value,
      eta
    };
  }

  function calculateSubtotal() {
    return state.items.reduce((acc, item) => {
      if (typeof item.price === "number") {
        return acc + item.price * item.qty;
      }
      return acc;
    }, 0);
  }

  function updateSummaryTotals() {
    const subtotal = calculateSubtotal();
    const shipping = getShippingInfo();
    const hasCustom = state.items.some((item) => item.price === null);

    consultSubtotalAmount.textContent = formatSoles(subtotal) + (hasCustom ? " + por confirmar" : "");
    summaryShipping.textContent = shipping.label;

    const total = subtotal + shipping.fee;
    summaryTotal.textContent = formatSoles(total) + (hasCustom ? " + ítems por confirmar" : "");
  }

  function renderConsultList(freshItemId) {
    const totalUnits = state.items.reduce((acc, item) => acc + item.qty, 0);

    consultItemCount.textContent = `${totalUnits} ${totalUnits === 1 ? "producto" : "productos"}`;

    if (totalUnits > 0) {
      navStockCount.textContent = String(totalUnits);
      navStockCount.hidden = false;
    } else {
      navStockCount.hidden = true;
    }

    if (state.items.length === 0) {
      consultEmptyEl.hidden = false;
      consultListEl.hidden = true;
      consultListFooter.hidden = true;
      consultListEl.innerHTML = "";
      updateSummaryTotals();
      return;
    }

    consultEmptyEl.hidden = true;
    consultListEl.hidden = false;
    consultListFooter.hidden = false;

    consultListEl.innerHTML = state.items.map((item) => {
      const priceText =
        typeof item.price === "number"
          ? `${formatSoles(item.price)} c/u`
          : "Precio a confirmar";
      const isFresh = freshItemId && item.id === freshItemId;
      return `
        <li class="consult-item${isFresh ? " is-fresh" : ""}" data-item-id="${escapeHtml(item.id)}">
          <div class="consult-item__info">
            <p class="consult-item__name">${escapeHtml(item.name)}</p>
            <p class="consult-item__sub">${escapeHtml(item.pack)} · ${priceText}</p>
          </div>
          <div class="consult-item__controls">
            <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHtml(item.id)}" aria-label="Disminuir cantidad de ${escapeHtml(item.name)}">−</button>
            <span class="qty-value" aria-label="Cantidad">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Aumentar cantidad de ${escapeHtml(item.name)}">+</button>
            <button type="button" class="remove-btn" data-action="remove" data-id="${escapeHtml(item.id)}" aria-label="Quitar ${escapeHtml(item.name)}">Quitar</button>
          </div>
        </li>
      `;
    }).join("");

    if (freshItemId) {
      window.setTimeout(() => {
        const freshEl = consultListEl.querySelector(".consult-item.is-fresh");
        if (freshEl) freshEl.classList.remove("is-fresh");
      }, 900);
    }

    updateSummaryTotals();
  }

  function showError(errorEl, message, inputEl) {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = false;
    if (inputEl) {
      inputEl.setAttribute("aria-invalid", "true");
    }
  }

  function clearError(errorEl, inputEl) {
    if (!errorEl) return;
    errorEl.textContent = "";
    errorEl.hidden = true;
    if (inputEl) {
      inputEl.removeAttribute("aria-invalid");
    }
  }

  function openModal(summaryHtml) {
    state.lastFocused = document.activeElement;
    modalBody.innerHTML = summaryHtml;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    clearError(errorLista);
    clearError(errorZona, zonaSelect);
    clearError(errorDireccion, direccionInput);
    clearError(errorNombre, nombreInput);

    let firstInvalid = null;

    if (state.items.length === 0) {
      showError(errorLista, "Agrega al menos un producto del catálogo o escríbelo arriba antes de consultar.");
      firstInvalid = customProductInput;
    }

    if (state.modalidad === "reparto") {
      if (!zonaSelect.value) {
        showError(errorZona, "Selecciona la zona de reparto para calcular el envío.", zonaSelect);
        if (!firstInvalid) firstInvalid = zonaSelect;
      }
      if (direccionInput.value.trim().length < 5) {
        showError(errorDireccion, "Escribe una dirección y referencia clara para el repartidor.", direccionInput);
        if (!firstInvalid) firstInvalid = direccionInput;
      }
    }

    if (nombreInput.value.trim().length < 2) {
      showError(errorNombre, "Indica tu nombre para identificar la consulta en mostrador.", nombreInput);
      if (!firstInvalid) firstInvalid = nombreInput;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const subtotal = calculateSubtotal();
    const shipping = getShippingInfo();
    const hasCustom = state.items.some((item) => item.price === null);
    const total = subtotal + shipping.fee;
    const totalLabel = formatSoles(total) + (hasCustom ? " + ítems por confirmar" : "");

    const itemsHtml = state.items.map((item) => {
      const linePrice =
        typeof item.price === "number"
          ? formatSoles(item.price * item.qty)
          : "Por confirmar";
      return `
        <li>
          <span><strong>${item.qty}×</strong> ${escapeHtml(item.name)}</span>
          <strong>${linePrice}</strong>
        </li>
      `;
    }).join("");

    const deliveryDetailsHtml =
      state.modalidad === "reparto"
        ? `
          <p><strong>Modalidad:</strong> Reparto a domicilio (${escapeHtml(shipping.zone)} · ${escapeHtml(shipping.eta)})</p>
          <p><strong>Dirección:</strong> ${escapeHtml(direccionInput.value.trim())}</p>
          <p><strong>Envío referencial:</strong> ${formatSoles(shipping.fee)}</p>
        `
        : `<p><strong>Modalidad:</strong> Recojo en mostrador (Av. Manuel Cipriano Dulanto 1482, Pueblo Libre · sin costo de envío)</p>`;

    const notaText = notaInput.value.trim();
    const notaHtml = notaText ? `<p><strong>Nota:</strong> ${escapeHtml(notaText)}</p>` : "";

    const summaryHtml = `
      <ul class="modal-summary-list">${itemsHtml}</ul>
      <div class="modal-meta">
        <p><strong>Nombre:</strong> ${escapeHtml(nombreInput.value.trim())}</p>
        ${deliveryDetailsHtml}
        <p><strong>Horario preferido:</strong> ${escapeHtml(horarioSelect.value)}</p>
        ${notaHtml}
        <p><strong>Total estimado:</strong> ${totalLabel}</p>
      </div>
    `;

    inlineConfirmation.innerHTML = `
      <h3>Consulta registrada en modo de ejemplo</h3>
      <p><strong>${escapeHtml(nombreInput.value.trim())}</strong>, armaste una consulta por <strong>${state.items.reduce((a, b) => a + b.qty, 0)} producto(s)</strong> (${state.modalidad === "reparto" ? "reparto en " + escapeHtml(shipping.zone) : "recojo en mostrador"}). Total estimado: <strong>${totalLabel}</strong>.</p>
      <p>Recuerda que esta es una página demostrativa de portafolio: no se realizan envíos ni contactos reales.</p>
    `;
    inlineConfirmation.hidden = false;

    openModal(summaryHtml);
  }

  function bindEvents() {
    categoryTabsEl.addEventListener("click", (event) => {
      const tab = event.target.closest(".category-tab");
      if (!tab) return;
      state.activeCategory = tab.dataset.category;
      renderCategoryTabs();
      renderProducts();
    });

    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      renderProducts();
    });

    searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      renderProducts();
      searchInput.focus();
    });

    emptyResetFilterBtn.addEventListener("click", () => {
      state.activeCategory = "todos";
      state.searchQuery = "";
      searchInput.value = "";
      renderCategoryTabs();
      renderProducts();
    });

    emptyAddCustomBtn.addEventListener("click", () => {
      const query = state.searchQuery.trim();
      if (query) {
        addCustomProduct(query);
        document.getElementById("consultar-stock").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    productGridEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-add-id]");
      if (!btn) return;
      addCatalogProduct(btn.dataset.addId, false);
    });

    quickPicksEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-quick-id]");
      if (!btn) return;
      addCatalogProduct(btn.dataset.quickId, false);
    });

    customProductBtn.addEventListener("click", () => {
      addCustomProduct(customProductInput.value);
    });

    customProductInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        addCustomProduct(customProductInput.value);
      }
    });

    consultListEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-action]");
      if (!btn) return;
      const { action, id } = btn.dataset;
      const index = state.items.findIndex((item) => item.id === id);
      if (index === -1) return;

      if (action === "inc") {
        state.items[index].qty += 1;
      } else if (action === "dec") {
        state.items[index].qty -= 1;
        if (state.items[index].qty <= 0) {
          state.items.splice(index, 1);
        }
      } else if (action === "remove") {
        state.items.splice(index, 1);
      }

      renderConsultList();
      renderProducts();
    });

    clearConsultListBtn.addEventListener("click", () => {
      state.items = [];
      renderConsultList();
      renderProducts();
      showToast("Lista de consulta vaciada.");
    });

    modeRadios.forEach((radio) => {
      radio.addEventListener("change", () => {
        state.modalidad = radio.value;
        const isDelivery = state.modalidad === "reparto";
        deliveryFields.hidden = !isDelivery;
        if (!isDelivery) {
          clearError(errorZona, zonaSelect);
          clearError(errorDireccion, direccionInput);
        }
        updateSummaryTotals();
      });
    });

    zonaSelect.addEventListener("change", () => {
      clearError(errorZona, zonaSelect);
      updateSummaryTotals();
    });

    direccionInput.addEventListener("input", () => {
      if (direccionInput.value.trim().length >= 5) {
        clearError(errorDireccion, direccionInput);
      }
    });

    nombreInput.addEventListener("input", () => {
      if (nombreInput.value.trim().length >= 2) {
        clearError(errorNombre, nombreInput);
      }
    });

    consultForm.addEventListener("submit", handleFormSubmit);

    modalCloseBtn.addEventListener("click", closeModal);
    modalAcceptBtn.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeModal();
      }
    });
  }

  function init() {
    initImageFallback();
    initMobileNav();
    renderCategoryTabs();
    renderProducts();
    renderConsultList();
    bindEvents();
  }

  init();
})();
