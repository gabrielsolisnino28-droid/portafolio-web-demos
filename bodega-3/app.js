(() => {
  'use strict';

  /* ========================================================================
     1. CATÁLOGO DE COMBOS RÁPIDOS (Precios de ejemplo en soles S/)
     ======================================================================== */
  const FREE_SHIPPING_MIN = 35.0;
  const DELIVERY_FEE = 3.5;

  const CATEGORIES = {
    desayuno: {
      title: 'Combo Desayuno',
      description: 'Pan del horno, café pasado y frescos para arrancar el día sin salir de casa.',
      bundleIds: ['pan-frances', 'cafe-pasado', 'queso-fresco', 'palta-fuerte'],
      items: [
        { id: 'pan-frances', name: 'Pan francés del horno', unit: 'Bolsa x 6 unid.', price: 2.5 },
        { id: 'cafe-pasado', name: 'Esencia de café pasado', unit: 'Frasco 250 ml', price: 6.5 },
        { id: 'queso-fresco', name: 'Queso fresco serrano', unit: 'Molde 250 g', price: 7.5 },
        { id: 'palta-fuerte', name: 'Palta fuerte madura', unit: '2 unidades', price: 5.8 },
        { id: 'leche-evaporada', name: 'Leche evaporada entera', unit: 'Lata 390 g', price: 4.3 },
        { id: 'jugo-naranja', name: 'Jugo de naranja recién exprimido', unit: 'Botella 500 ml', price: 6.0 }
      ]
    },
    almuerzo: {
      title: 'Combo Almuerzo',
      description: 'Básicos de cocina listos para resolver el menú del mediodía en minutos.',
      bundleIds: ['arroz-superior', 'filete-atun', 'ensalada-fresca', 'chicha-morada'],
      items: [
        { id: 'arroz-superior', name: 'Arroz superior seleccionado', unit: 'Bolsa 1 kg', price: 4.9 },
        { id: 'filete-atun', name: 'Filete de atún en aceite vegetal', unit: 'Pack x 2 latas', price: 11.4 },
        { id: 'ensalada-fresca', name: 'Mix de lechuga y tomate lavado', unit: 'Bandeja 300 g', price: 5.6 },
        { id: 'chicha-morada', name: 'Chicha morada casera helada', unit: 'Botella 1 L', price: 6.5 },
        { id: 'fideos-tallarin', name: 'Tallarín grueso + salsa roja', unit: 'Combo cocina', price: 7.2 },
        { id: 'aceite-vegetal', name: 'Aceite vegetal clásico', unit: 'Botella 900 ml', price: 8.9 }
      ]
    },
    peliculas: {
      title: 'Combo Noche de películas',
      description: 'Canchita, piqueos crocantes y bebidas bien heladas hasta la medianoche.',
      bundleIds: ['canchita-mantequilla', 'papas-artesanales', 'gaseosa-15l', 'helado-litro'],
      items: [
        { id: 'canchita-mantequilla', name: 'Canchita para microondas', unit: 'Pack x 2 bolsas', price: 6.4 },
        { id: 'papas-artesanales', name: 'Papas nativas crocantes', unit: 'Bolsa 140 g', price: 6.8 },
        { id: 'gaseosa-15l', name: 'Gaseosa helada 1.5 L', unit: 'Sabor clásico o cola', price: 7.5 },
        { id: 'helado-litro', name: 'Helado cremoso de lúcuma', unit: 'Envase 900 ml', price: 14.9 },
        { id: 'galletas-saladas', name: 'Galletas saladas con dip de queso', unit: 'Pack piqueo', price: 6.2 },
        { id: 'chocolate-bitter', name: 'Tableta de chocolate 60% cacao', unit: 'Barra 70 g', price: 7.9 }
      ]
    },
    emergencia: {
      title: 'Combo Emergencia',
      description: 'Salvavidas de casa para apagones, visitas inesperadas o compras de última hora.',
      bundleIds: ['agua-25l', 'papel-higienico', 'foco-led', 'pilas-aa'],
      items: [
        { id: 'agua-25l', name: 'Agua de mesa sin gas', unit: 'Botella 2.5 L', price: 3.8 },
        { id: 'papel-higienico', name: 'Papel higiénico doble hoja', unit: 'Pack x 4 rollos', price: 7.9 },
        { id: 'foco-led', name: 'Foco LED luz cálida 9W', unit: '1 unidad', price: 8.5 },
        { id: 'pilas-aa', name: 'Pilas alcalinas AA', unit: 'Blíster x 4', price: 7.4 },
        { id: 'pan-molde', name: 'Pan de molde blanco grande', unit: 'Bolsa 620 g', price: 8.2 },
        { id: 'botiquin-basico', name: 'Alcohol 70° + gasas estériles', unit: 'Kit hogar', price: 9.6 }
      ]
    }
  };

  // Mapa rápido id -> producto
  const ALL_ITEMS = new Map();
  Object.values(CATEGORIES).forEach((cat) => {
    cat.items.forEach((item) => ALL_ITEMS.set(item.id, item));
  });

  /* ========================================================================
     2. ESTADO DE LA APLICACIÓN
     ======================================================================== */
  let activeCategory = 'desayuno';
  const cart = new Map(); // id -> quantity

  /* ========================================================================
     3. REFERENCIAS DEL DOM
     ======================================================================== */
  const headerCartCount = document.getElementById('header-cart-count');
  const tabButtons = document.querySelectorAll('.cat-tab');
  const heroComboButtons = document.querySelectorAll('[data-hero-combo]');
  const categoryTitleEl = document.getElementById('category-title');
  const categoryDescEl = document.getElementById('category-desc');
  const addBundleBtn = document.getElementById('add-bundle-btn');
  const catalogPanel = document.getElementById('catalog-panel');

  const cartEmptyEl = document.getElementById('cart-empty');
  const emptyLoadComboBtn = document.getElementById('empty-load-combo-btn');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalsEl = document.getElementById('cart-totals');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const deliveryThresholdNote = document.getElementById('delivery-threshold-note');

  const subtotalAmountEl = document.getElementById('subtotal-amount');
  const shippingLabelEl = document.getElementById('shipping-label');
  const shippingAmountEl = document.getElementById('shipping-amount');
  const totalAmountEl = document.getElementById('total-amount');

  const checkoutForm = document.getElementById('checkout-form');
  const deliveryModeInputs = document.querySelectorAll('input[name="deliveryMode"]');
  const customerNameInput = document.getElementById('customer-name');
  const customerAddressInput = document.getElementById('customer-address');
  const addressFieldWrap = document.getElementById('address-field-wrap');
  const paymentMethodSelect = document.getElementById('payment-method');
  const formErrorEl = document.getElementById('form-error');
  const submitOrderBtn = document.getElementById('submit-order-btn');

  const orderConfirmationEl = document.getElementById('order-confirmation');
  const confirmOrderIdEl = document.getElementById('confirm-order-id');
  const confirmSummaryTextEl = document.getElementById('confirm-summary-text');
  const confirmItemsListEl = document.getElementById('confirm-items-list');
  const confirmTotalAmountEl = document.getElementById('confirm-total-amount');
  const newOrderBtn = document.getElementById('new-order-btn');

  /* ========================================================================
     4. UTILIDADES DE FORMATO Y CÁLCULO
     ======================================================================== */
  function formatSoles(amount) {
    return `S/ ${amount.toFixed(2)}`;
  }

  function getDeliveryMode() {
    const checked = document.querySelector('input[name="deliveryMode"]:checked');
    return checked ? checked.value : 'delivery';
  }

  function getCartMetrics() {
    let itemCount = 0;
    let subtotal = 0;
    cart.forEach((qty, id) => {
      const product = ALL_ITEMS.get(id);
      if (product && qty > 0) {
        itemCount += qty;
        subtotal += product.price * qty;
      }
    });
    const mode = getDeliveryMode();
    const isFreeShipping = mode === 'pickup' || subtotal >= FREE_SHIPPING_MIN || subtotal === 0;
    const shipping = isFreeShipping ? 0 : DELIVERY_FEE;
    const total = subtotal + shipping;
    return { itemCount, subtotal, shipping, total, mode };
  }

  /* ========================================================================
     5. RENDERIZADO DEL CATÁLOGO Y CARRITO
     ======================================================================== */
  function renderCatalog() {
    const category = CATEGORIES[activeCategory];
    categoryTitleEl.textContent = category.title;
    categoryDescEl.textContent = category.description;
    addBundleBtn.textContent = `Cargar ${category.title.toLowerCase()}`;
    emptyLoadComboBtn.textContent = `Cargar ${category.title.toLowerCase()}`;
    catalogPanel.setAttribute('aria-labelledby', `tab-${activeCategory}`);

    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.category === activeCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    const fragment = document.createDocumentFragment();
    category.items.forEach((item) => {
      const qty = cart.get(item.id) || 0;
      const row = document.createElement('div');
      row.className = 'product-row';

      const info = document.createElement('div');
      info.className = 'product-info';
      info.innerHTML = `
        <div class="product-name">${item.name}</div>
        <div class="product-unit">${item.unit}</div>
      `;

      const actions = document.createElement('div');
      actions.className = 'product-actions';

      const price = document.createElement('span');
      price.className = 'product-price';
      price.textContent = formatSoles(item.price);
      actions.appendChild(price);

      if (qty > 0) {
        const stepper = document.createElement('div');
        stepper.className = 'qty-stepper';
        stepper.innerHTML = `
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Quitar uno de ${item.name}">−</button>
          <span class="qty-val" aria-live="polite">${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Agregar uno más de ${item.name}">+</button>
        `;
        actions.appendChild(stepper);
      } else {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'add-item-btn';
        addBtn.dataset.action = 'inc';
        addBtn.dataset.id = item.id;
        addBtn.setAttribute('aria-label', `Agregar ${item.name} a tu bolsa`);
        addBtn.textContent = '+ Sumar';
        actions.appendChild(addBtn);
      }

      row.appendChild(info);
      row.appendChild(actions);
      fragment.appendChild(row);
    });

    catalogPanel.innerHTML = '';
    catalogPanel.appendChild(fragment);
  }

  function renderCart() {
    const { itemCount, subtotal, shipping, total, mode } = getCartMetrics();
    headerCartCount.textContent = String(itemCount);

    const hasItems = itemCount > 0;
    cartEmptyEl.hidden = hasItems;
    cartItemsEl.hidden = !hasItems;
    cartTotalsEl.hidden = !hasItems;
    clearCartBtn.hidden = !hasItems;

    // Mensaje de envío gratis
    if (mode === 'pickup') {
      deliveryThresholdNote.textContent = 'Recojo en esquina Av. Urteaga 1428 · Sin costo de envío';
    } else if (!hasItems) {
      deliveryThresholdNote.textContent = `Envío gratis desde ${formatSoles(FREE_SHIPPING_MIN)} en Jesús María`;
    } else if (subtotal >= FREE_SHIPPING_MIN) {
      deliveryThresholdNote.textContent = '¡Ya tienes envío gratis en bici por Jesús María!';
    } else {
      const remaining = FREE_SHIPPING_MIN - subtotal;
      deliveryThresholdNote.textContent = `Te faltan ${formatSoles(remaining)} para envío gratis`;
    }

    if (hasItems) {
      const fragment = document.createDocumentFragment();
      cart.forEach((qty, id) => {
        const product = ALL_ITEMS.get(id);
        if (!product || qty <= 0) return;

        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
          <div class="cart-item-info">
            <strong>${product.name}</strong>
            <span>${qty} × ${formatSoles(product.price)} = ${formatSoles(product.price * qty)}</span>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="mini-btn" data-action="dec" data-id="${id}" aria-label="Reducir ${product.name}">−</button>
            <span class="mini-qty">${qty}</span>
            <button type="button" class="mini-btn" data-action="inc" data-id="${id}" aria-label="Aumentar ${product.name}">+</button>
          </div>
        `;
        fragment.appendChild(li);
      });
      cartItemsEl.innerHTML = '';
      cartItemsEl.appendChild(fragment);
    }

    subtotalAmountEl.textContent = formatSoles(subtotal);
    shippingLabelEl.textContent = mode === 'pickup' ? 'Recojo en esquina' : 'Envío en bici (Jesús María)';
    shippingAmountEl.textContent = shipping === 0 ? 'Gratis' : formatSoles(shipping);
    totalAmountEl.textContent = formatSoles(total);
  }

  function updateItemQty(id, delta) {
    if (!ALL_ITEMS.has(id)) return;
    const next = (cart.get(id) || 0) + delta;
    if (next <= 0) {
      cart.delete(id);
    } else {
      cart.set(id, Math.min(next, 20));
    }
    hideFormError();
    if (!orderConfirmationEl.hidden) {
      resetConfirmationView();
    }
    renderCatalog();
    renderCart();
  }

  function loadCategoryBundle(categoryKey) {
    const category = CATEGORIES[categoryKey];
    if (!category) return;
    category.bundleIds.forEach((id) => {
      cart.set(id, (cart.get(id) || 0) + 1);
    });
    hideFormError();
    if (!orderConfirmationEl.hidden) {
      resetConfirmationView();
    }
    renderCatalog();
    renderCart();
  }

  /* ========================================================================
     6. EVENTOS DE INTERACCIÓN Y FORMULARIO CON ESTADOS COMPLETOS
     ======================================================================== */
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      renderCatalog();
    });
  });

  heroComboButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const catKey = btn.dataset.heroCombo;
      if (!CATEGORIES[catKey]) return;
      activeCategory = catKey;
      loadCategoryBundle(catKey);
      const target = document.getElementById('armador-combos');
      if (target) {
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  addBundleBtn.addEventListener('click', () => loadCategoryBundle(activeCategory));
  emptyLoadComboBtn.addEventListener('click', () => loadCategoryBundle(activeCategory));

  clearCartBtn.addEventListener('click', () => {
    cart.clear();
    hideFormError();
    renderCatalog();
    renderCart();
  });

  function handleQtyClick(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action, id } = button.dataset;
    if (action === 'inc') updateItemQty(id, 1);
    if (action === 'dec') updateItemQty(id, -1);
  }

  catalogPanel.addEventListener('click', handleQtyClick);
  cartItemsEl.addEventListener('click', handleQtyClick);

  function syncDeliveryFields() {
    const isPickup = getDeliveryMode() === 'pickup';
    addressFieldWrap.hidden = isPickup;
    customerAddressInput.required = !isPickup;
    if (isPickup) {
      customerAddressInput.removeAttribute('aria-invalid');
    }
    renderCart();
  }

  deliveryModeInputs.forEach((input) => {
    input.addEventListener('change', syncDeliveryFields);
  });

  function showFormError(message, focusEl) {
    formErrorEl.textContent = message;
    formErrorEl.hidden = false;
    if (focusEl) {
      focusEl.setAttribute('aria-invalid', 'true');
      focusEl.focus();
    }
  }

  function hideFormError() {
    formErrorEl.hidden = true;
    formErrorEl.textContent = '';
    customerNameInput.removeAttribute('aria-invalid');
    customerAddressInput.removeAttribute('aria-invalid');
  }

  function resetConfirmationView() {
    orderConfirmationEl.hidden = true;
    checkoutForm.hidden = false;
  }

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    hideFormError();

    const metrics = getCartMetrics();
    if (metrics.itemCount === 0) {
      showFormError('Tu bolsa está vacía. Suma al menos un producto o carga un combo sugerido.');
      return;
    }

    const name = customerNameInput.value.trim();
    const address = customerAddressInput.value.trim();
    const isPickup = metrics.mode === 'pickup';

    if (name.length < 2) {
      showFormError('Escribe tu nombre para identificar el pedido en caja.', customerNameInput);
      return;
    }

    if (!isPickup && address.length < 6) {
      showFormError('Indica tu calle y cuadra en Jesús María para calcular el envío.', customerAddressInput);
      return;
    }

    // Estado cargando breve
    submitOrderBtn.disabled = true;
    submitOrderBtn.classList.add('is-loading');
    submitOrderBtn.setAttribute('aria-busy', 'true');
    submitOrderBtn.querySelector('.btn-label').textContent = 'Preparando orden...';

    window.setTimeout(() => {
      submitOrderBtn.disabled = false;
      submitOrderBtn.classList.remove('is-loading');
      submitOrderBtn.removeAttribute('aria-busy');
      submitOrderBtn.querySelector('.btn-label').textContent = 'Confirmar pedido de prueba';

      const randomCode = Math.floor(7240 + Math.random() * 750);
      confirmOrderIdEl.textContent = `#MV-${randomCode}`;

      const payment = paymentMethodSelect.value;
      confirmSummaryTextEl.textContent = isPickup
        ? `Listo para ${name}: recojo en Av. Horacio Urteaga 1428 en aprox. 5 min · Pago: ${payment}.`
        : `En camino para ${name} hacia ${address} (aprox. 15 min) · Pago: ${payment}.`;

      confirmItemsListEl.innerHTML = '';
      cart.forEach((qty, id) => {
        const product = ALL_ITEMS.get(id);
        if (!product || qty <= 0) return;
        const li = document.createElement('li');
        li.innerHTML = `<span>${qty} × ${product.name}</span><strong>${formatSoles(product.price * qty)}</strong>`;
        confirmItemsListEl.appendChild(li);
      });

      confirmTotalAmountEl.textContent = formatSoles(metrics.total);
      checkoutForm.hidden = true;
      orderConfirmationEl.hidden = false;
      orderConfirmationEl.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    }, 620);
  });

  newOrderBtn.addEventListener('click', () => {
    cart.clear();
    checkoutForm.reset();
    syncDeliveryFields();
    resetConfirmationView();
    renderCatalog();
    renderCart();
  });

  /* ========================================================================
     7. PARALLAX 2.5D LIMPIO POR GPU (perspective 900px, máx ±2.5°, scale 1.03)
     ======================================================================== */
  function initHeroParallax() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    const stage = document.getElementById('hero-parallax-stage');
    const card = document.getElementById('hero-parallax-card');
    if (!stage || !card) return;

    const MAX_DEG = 2.5;
    const SCALE = 1.03;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function tick() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      card.style.transform = `perspective(900px) rotateX(${currentX.toFixed(3)}deg) rotateY(${currentY.toFixed(3)}deg) scale(${SCALE})`;

      const settled = Math.abs(targetX - currentX) < 0.01 && Math.abs(targetY - currentY) < 0.01;
      if (settled) {
        rafId = null;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    }

    function requestTick() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    stage.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;  // -0.5 .. 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetY = nx * (MAX_DEG * 2);
      targetX = -ny * (MAX_DEG * 2);
      requestTick();
    });

    stage.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      requestTick();
    });
  }

  /* ========================================================================
     8. INICIALIZACIÓN
     ======================================================================== */
  renderCatalog();
  syncDeliveryFields();
  initHeroParallax();
})();
