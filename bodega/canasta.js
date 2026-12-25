/* ==========================================================================
   canasta.js — Modal interactivo de Canasta de Pedido Rápido en S/ (Ejemplo)
   - Catálogo de 4 destacados + 4 básicos de bodega (precios de ejemplo)
   - Botones "+ Agregar" desde las tarjetas + controles +/- dentro del modal
   - Recojo gratis vs. Delivery (+S/ 3.00, gratis desde S/ 45.00 ejemplo)
   - Confirmación local con código BD-XXXX (sin envío a servidor)
   ========================================================================== */

(() => {
  const CATALOG = [
    { id: "frescos", name: "Canasta de Frutas y Verduras", price: 24.0 },
    { id: "panaderia", name: "Bolsa de Pan Artesanal", price: 9.5 },
    { id: "abarrotes", name: "Pack Desayuno de Barrio", price: 18.9 },
    { id: "bebidas", name: "Trío de Jugos Naturales", price: 14.5 },
    { id: "arroz", name: "Arroz Superior 1 kg", price: 4.8 },
    { id: "aceite", name: "Aceite Vegetal 1 L", price: 8.9 },
    { id: "queso", name: "Queso Fresco 250 g", price: 7.5 },
    { id: "agua", name: "Agua sin Gas 2.5 L", price: 3.5 },
  ];

  const DELIVERY_FEE = 3.0;
  const FREE_DELIVERY_THRESHOLD = 45.0;

  const modal = document.getElementById("canasta-modal");
  const closeBtn = document.getElementById("cart-modal-close");
  const openTriggers = Array.from(document.querySelectorAll("[data-open-cart]"));
  const addButtons = Array.from(document.querySelectorAll("[data-add-item]"));
  const headerCountEl = document.getElementById("header-cart-count");

  const catalogListEl = document.getElementById("cart-catalog-list");
  const deliveryBtns = Array.from(document.querySelectorAll("[data-delivery-mode]"));
  const payBtns = Array.from(document.querySelectorAll("[data-pay-method]"));

  const itemsCountEl = document.getElementById("cart-items-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const shippingEl = document.getElementById("cart-shipping");
  const totalEl = document.getElementById("cart-total");

  const form = document.getElementById("cart-form");
  const nombreInput = document.getElementById("cart-nombre");
  const addressGroup = document.getElementById("cart-address-group");
  const addressInput = document.getElementById("cart-direccion");
  const submitBtn = document.getElementById("cart-submit");

  const confirmBox = document.getElementById("cart-confirmacion");
  const confirmDetails = document.getElementById("cart-confirmacion-detalles");
  const nuevoBtn = document.getElementById("cart-nuevo");
  const cancelarBtn = document.getElementById("cart-cancelar");

  if (!modal || !catalogListEl || !form) return;

  const state = {
    quantities: {},
    deliveryMode: "recojo",
    payMethod: "Yape / Plin",
  };

  function formatSoles(amount) {
    return `S/ ${amount.toLocaleString("es-PE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  function getTotals() {
    let count = 0;
    let subtotal = 0;
    CATALOG.forEach((item) => {
      const qty = state.quantities[item.id] || 0;
      count += qty;
      subtotal += qty * item.price;
    });

    const isDelivery = state.deliveryMode === "delivery";
    const shipping = !isDelivery || count === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + shipping;
    return { count, subtotal, shipping, total };
  }

  function renderCatalog() {
    catalogListEl.innerHTML = CATALOG.map((item) => {
      const qty = state.quantities[item.id] || 0;
      return `
        <li class="cart-item-row ${qty > 0 ? "has-qty" : ""}">
          <div class="cart-item-info">
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">${formatSoles(item.price)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}" aria-label="Quitar ${item.name}">−</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}" aria-label="Agregar ${item.name}">+</button>
          </div>
        </li>
      `;
    }).join("");
  }

  function updateSummary() {
    const { count, subtotal, shipping, total } = getTotals();

    if (headerCountEl) headerCountEl.textContent = String(count);
    if (itemsCountEl) itemsCountEl.textContent = String(count);
    if (subtotalEl) subtotalEl.textContent = formatSoles(subtotal);
    if (shippingEl) {
      shippingEl.textContent =
        state.deliveryMode === "delivery" && subtotal >= FREE_DELIVERY_THRESHOLD && count > 0
          ? "Gratis (≥ S/ 45)"
          : shipping === 0
            ? "Gratis"
            : formatSoles(shipping);
    }
    if (totalEl) totalEl.textContent = formatSoles(total);
    if (submitBtn) submitBtn.disabled = count === 0;

    if (addressGroup && addressInput) {
      const showAddr = state.deliveryMode === "delivery";
      addressGroup.hidden = !showAddr;
      addressInput.required = showAddr;
    }
  }

  function showFormView() {
    if (confirmBox) confirmBox.hidden = true;
    form.hidden = false;
  }

  function adjustQty(itemId, delta) {
    const current = state.quantities[itemId] || 0;
    const next = Math.max(0, Math.min(20, current + delta));
    state.quantities[itemId] = next;
    renderCatalog();
    updateSummary();
  }

  // Delegación +/- dentro del modal
  catalogListEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-qty-delta]");
    if (!btn) return;
    adjustQty(btn.dataset.itemId, Number(btn.dataset.qtyDelta));
  });

  // Botones "+ Agregar" en las 4 tarjetas principales
  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.addItem;
      adjustQty(id, 1);
      showFormView();
      if (typeof modal.showModal === "function" && !modal.open) {
        modal.showModal();
      }
    });
  });

  // Cambio de modalidad de entrega
  deliveryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.deliveryMode = btn.dataset.deliveryMode;
      deliveryBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateSummary();
    });
  });

  // Cambio de medio de pago
  payBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.payMethod = btn.dataset.payMethod;
      payBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  // Confirmación de pedido demostrativo
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { count, total } = getTotals();
    if (count === 0) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }

    const code = `BD-${Math.floor(1000 + Math.random() * 9000)}`;
    const nombre = (nombreInput.value || "").trim() || "Vecino de ejemplo";
    const entrega =
      state.deliveryMode === "delivery"
        ? `Delivery (${(addressInput.value || "Barrio").trim()})`
        : "Recojo en bodega (Gratis)";

    confirmDetails.innerHTML = `
      <div class="confirm-row"><span>Código (ejemplo)</span><strong>${escapeHtml(code)}</strong></div>
      <div class="confirm-row"><span>Cliente</span><strong>${escapeHtml(nombre)}</strong></div>
      <div class="confirm-row"><span>Entrega</span><strong>${escapeHtml(entrega)}</strong></div>
      <div class="confirm-row"><span>Pago</span><strong>${escapeHtml(state.payMethod)}</strong></div>
      <div class="confirm-row"><span>Total (${escapeHtml(count)} ítems)</span><strong>${escapeHtml(formatSoles(total))}</strong></div>
    `;

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
    }, 250);
  });

  if (nuevoBtn) {
    nuevoBtn.addEventListener("click", () => {
      state.quantities = {};
      nombreInput.value = "";
      if (addressInput) addressInput.value = "";
      renderCatalog();
      updateSummary();
      showFormView();
    });
  }

  if (cancelarBtn) {
    cancelarBtn.addEventListener("click", () => {
      showFormView();
    });
  }

  // Apertura y cierre del modal
  if (typeof modal.showModal === "function") {
    let lastOpener = null;

    openTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lastOpener = trigger;
        const nav = document.querySelector(".site-nav");
        const navToggle = document.querySelector(".nav-toggle");
        if (nav && nav.classList.contains("is-open") && navToggle) {
          nav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Abrir menú de navegación");
        }
        showFormView();
        renderCatalog();
        updateSummary();
        modal.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.close());
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    });

    modal.addEventListener("close", () => {
      if (lastOpener) lastOpener.focus();
    });
  }

  renderCatalog();
  updateSummary();
})();
