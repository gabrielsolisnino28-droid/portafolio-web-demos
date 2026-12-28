(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 35;
  const DELIVERY_FEE = 3.5;

  const PRODUCTS = [
    {
      id: 'arroz-extra',
      name: 'Arroz extra costeño',
      category: 'Abarrotes',
      unit: 'Bolsa 1 kg',
      regularPrice: 5.60,
      price: 4.80,
      vale: 'Vale S/ 0.80'
    },
    {
      id: 'aceite-vegetal',
      name: 'Aceite vegetal clásico',
      category: 'Abarrotes',
      unit: 'Botella 900 ml',
      regularPrice: 9.80,
      price: 8.50,
      vale: 'Vale S/ 1.30'
    },
    {
      id: 'quinua-blanca',
      name: 'Quinua blanca lavada',
      category: 'Abarrotes',
      unit: 'Bolsa 500 g',
      regularPrice: 7.40,
      price: 6.20,
      vale: 'Vale S/ 1.20'
    },
    {
      id: 'fideo-tallarin',
      name: 'Tallarín grueso de casa',
      category: 'Abarrotes',
      unit: 'Paquete 500 g',
      regularPrice: 4.10,
      price: 3.50,
      vale: 'Vale S/ 0.60'
    },
    {
      id: 'leche-evaporada',
      name: 'Leche evaporada entera',
      category: 'Lácteos',
      unit: 'Pack x 3 tarros',
      regularPrice: 14.40,
      price: 12.60,
      vale: 'Vale S/ 1.80'
    },
    {
      id: 'queso-fresco',
      name: 'Queso fresco serrano',
      category: 'Lácteos',
      unit: 'Molde 400 g',
      regularPrice: 12.50,
      price: 10.90,
      vale: 'Vale S/ 1.60'
    },
    {
      id: 'yogur-fresa',
      name: 'Yogur bebible de fresa',
      category: 'Lácteos',
      unit: 'Botella 1 L',
      regularPrice: 7.90,
      price: 6.80,
      vale: 'Vale S/ 1.10'
    },
    {
      id: 'palta-fuerte',
      name: 'Palta fuerte escogida',
      category: 'Frutas',
      unit: '1 kg (3 a 4 unid.)',
      regularPrice: 11.20,
      price: 9.40,
      vale: 'Vale S/ 1.80'
    },
    {
      id: 'platano-seda',
      name: 'Plátano de seda',
      category: 'Frutas',
      unit: 'Mano de 6 unid.',
      regularPrice: 4.50,
      price: 3.80,
      vale: 'Vale S/ 0.70'
    },
    {
      id: 'mandarina-dulce',
      name: 'Mandarina sin pepa',
      category: 'Frutas',
      unit: 'Bolsa 1 kg',
      regularPrice: 6.20,
      price: 5.20,
      vale: 'Vale S/ 1.00'
    },
    {
      id: 'chicha-morada',
      name: 'Chicha morada de olla',
      category: 'Bebidas',
      unit: 'Botella 1.5 L',
      regularPrice: 8.50,
      price: 7.20,
      vale: 'Vale S/ 1.30'
    },
    {
      id: 'agua-sin-gas',
      name: 'Agua mineral sin gas',
      category: 'Bebidas',
      unit: 'Bidón 2.5 L',
      regularPrice: 4.40,
      price: 3.90,
      vale: 'Vale S/ 0.50'
    }
  ];

  const state = {
    category: 'Todos',
    search: '',
    basket: {}, // { productId: qty }
    displayedSavings: 0,
    isSubmitting: false
  };

  const els = {
    heroSearchForm: document.getElementById('hero-search-form'),
    heroSearchInput: document.getElementById('hero-search-input'),
    quickTerms: document.querySelectorAll('[data-quick-term]'),
    categoryTabs: document.querySelectorAll('.cat-tab'),
    catalogSearchInput: document.getElementById('catalog-search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    catalogCount: document.getElementById('catalog-count'),
    productGrid: document.getElementById('product-grid'),
    emptyCatalog: document.getElementById('empty-catalog'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    addStarterPackBtn: document.getElementById('add-starter-pack'),
    headerBasketCount: document.getElementById('header-basket-count'),
    savingsCounter: document.getElementById('savings-counter'),
    receiptDate: document.getElementById('receipt-date'),
    receiptEmpty: document.getElementById('receipt-empty'),
    receiptItems: document.getElementById('receipt-items'),
    receiptTotals: document.getElementById('receipt-totals'),
    totalRegular: document.getElementById('total-regular'),
    totalDiscount: document.getElementById('total-discount'),
    deliveryLabel: document.getElementById('delivery-label'),
    totalDelivery: document.getElementById('total-delivery'),
    deliveryHint: document.getElementById('delivery-hint'),
    totalFinal: document.getElementById('total-final'),
    orderForm: document.getElementById('order-form'),
    customerName: document.getElementById('customer-name'),
    customerAddress: document.getElementById('customer-address'),
    paymentMethod: document.getElementById('payment-method'),
    orderError: document.getElementById('order-error'),
    submitOrderBtn: document.getElementById('submit-order-btn'),
    clearBasketBtn: document.getElementById('clear-basket-btn'),
    orderConfirmation: document.getElementById('order-confirmation'),
    confirmName: document.getElementById('confirm-name'),
    confirmCode: document.getElementById('confirm-code'),
    confirmDetails: document.getElementById('confirm-details'),
    confirmSummary: document.getElementById('confirm-summary'),
    newOrderBtn: document.getElementById('new-order-btn')
  };

  let savingsAnimationId = null;

  function formatSoles(value) {
    return `S/ ${value.toFixed(2)}`;
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function animateSavings(targetValue) {
    if (savingsAnimationId) {
      cancelAnimationFrame(savingsAnimationId);
      savingsAnimationId = null;
    }

    const startValue = state.displayedSavings;
    if (prefersReducedMotion() || Math.abs(targetValue - startValue) < 0.01) {
      state.displayedSavings = targetValue;
      els.savingsCounter.textContent = formatSoles(targetValue);
      return;
    }

    const duration = 420;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (targetValue - startValue) * eased;
      state.displayedSavings = current;
      els.savingsCounter.textContent = formatSoles(current);

      if (progress < 1) {
        savingsAnimationId = requestAnimationFrame(step);
      } else {
        state.displayedSavings = targetValue;
        els.savingsCounter.textContent = formatSoles(targetValue);
        savingsAnimationId = null;
      }
    }

    savingsAnimationId = requestAnimationFrame(step);
  }

  function getFilteredProducts() {
    const query = normalizeText(state.search.trim());
    return PRODUCTS.filter((item) => {
      const matchesCat = state.category === 'Todos' || item.category === state.category;
      const matchesQuery =
        !query ||
        normalizeText(item.name).includes(query) ||
        normalizeText(item.category).includes(query) ||
        normalizeText(item.unit).includes(query);
      return matchesCat && matchesQuery;
    });
  }

  function renderProducts() {
    const filtered = getFilteredProducts();
    els.productGrid.innerHTML = '';

    const hasSearch = state.search.trim().length > 0;
    els.clearSearchBtn.hidden = !hasSearch;

    if (filtered.length === 0) {
      els.emptyCatalog.hidden = false;
      els.catalogCount.textContent = '0 productos encontrados';
      return;
    }

    els.emptyCatalog.hidden = true;
    const label = filtered.length === 1 ? 'producto' : 'productos';
    const catNote = state.category === 'Todos' ? '' : ` en ${state.category}`;
    els.catalogCount.textContent = `Mostrando ${filtered.length} ${label}${catNote}`;

    const fragment = document.createDocumentFragment();

    filtered.forEach((product) => {
      const qty = state.basket[product.id] || 0;
      const card = document.createElement('article');
      card.className = `offer-card${qty > 0 ? ' is-in-basket' : ''}`;
      card.dataset.productId = product.id;

      card.innerHTML = `
        <div>
          <div class="offer-card__top">
            <span class="offer-card__cat">${product.category}</span>
            <span class="offer-card__vale">${product.vale}</span>
          </div>
          <h3 class="offer-card__title">${product.name}</h3>
          <p class="offer-card__unit">${product.unit}</p>
        </div>
        <div class="offer-card__bottom">
          <div class="price-block">
            <span class="price-block__old">${formatSoles(product.regularPrice)}</span>
            <span class="price-block__now">${formatSoles(product.price)}</span>
          </div>
          <div class="qty-control" aria-label="Cantidad de ${product.name}">
            <button
              type="button"
              class="qty-btn"
              data-action="dec"
              data-id="${product.id}"
              aria-label="Quitar una unidad de ${product.name}"
              ${qty === 0 ? 'disabled' : ''}
            >−</button>
            <span class="qty-value" aria-live="polite">${qty}</span>
            <button
              type="button"
              class="qty-btn qty-btn--add"
              data-action="inc"
              data-id="${product.id}"
              aria-label="Agregar una unidad de ${product.name}"
            >+</button>
          </div>
        </div>
      `;

      fragment.appendChild(card);
    });

    els.productGrid.appendChild(fragment);
  }

  function calculateTotals() {
    let itemCount = 0;
    let regularSubtotal = 0;
    let promoSubtotal = 0;
    const lines = [];

    PRODUCTS.forEach((product) => {
      const qty = state.basket[product.id] || 0;
      if (qty > 0) {
        itemCount += qty;
        regularSubtotal += product.regularPrice * qty;
        promoSubtotal += product.price * qty;
        lines.push({
          ...product,
          qty,
          lineTotal: product.price * qty
        });
      }
    });

    const discount = Math.max(0, regularSubtotal - promoSubtotal);
    const delivery = itemCount === 0 ? 0 : promoSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const finalTotal = promoSubtotal + delivery;

    return {
      itemCount,
      regularSubtotal,
      promoSubtotal,
      discount,
      delivery,
      finalTotal,
      lines
    };
  }

  function renderReceipt() {
    const totals = calculateTotals();
    els.headerBasketCount.textContent = String(totals.itemCount);
    animateSavings(totals.discount);

    if (totals.itemCount === 0) {
      els.receiptEmpty.hidden = false;
      els.receiptItems.hidden = true;
      els.receiptTotals.hidden = true;
      els.clearBasketBtn.hidden = true;
      els.receiptItems.innerHTML = '';
      return;
    }

    els.receiptEmpty.hidden = true;
    els.receiptItems.hidden = false;
    els.receiptTotals.hidden = false;
    els.clearBasketBtn.hidden = false;

    els.receiptItems.innerHTML = totals.lines
      .map(
        (line) => `
        <li class="receipt-item">
          <div>
            <div class="receipt-item__name">${line.name}</div>
            <div class="receipt-item__meta">${line.qty} x ${formatSoles(line.price)} · ${line.unit}</div>
          </div>
          <div class="receipt-item__price">${formatSoles(line.lineTotal)}</div>
        </li>
      `
      )
      .join('');

    els.totalRegular.textContent = formatSoles(totals.regularSubtotal);
    els.totalDiscount.textContent = `- ${formatSoles(totals.discount)}`;
    els.totalDelivery.textContent = totals.delivery === 0 ? 'GRATIS' : formatSoles(totals.delivery);
    els.totalFinal.textContent = formatSoles(totals.finalTotal);

    if (totals.delivery === 0) {
      els.deliveryLabel.textContent = 'Reparto en bici (Gratis)';
      els.deliveryHint.textContent = '¡Ya tienes envío en bicicleta gratis!';
    } else {
      const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - totals.promoSubtotal);
      els.deliveryLabel.textContent = 'Reparto en bici';
      els.deliveryHint.textContent = `Te faltan ${formatSoles(remaining)} para envío gratis en bici.`;
    }
  }

  function updateQuantity(productId, delta) {
    const current = state.basket[productId] || 0;
    const next = Math.max(0, Math.min(20, current + delta));

    if (next === 0) {
      delete state.basket[productId];
    } else {
      state.basket[productId] = next;
    }

    // Si estaba viendo una confirmación previa, volver al formulario
    if (!els.orderConfirmation.hidden) {
      els.orderConfirmation.hidden = true;
      els.orderForm.hidden = false;
    }

    hideError();
    renderProducts();
    renderReceipt();

    // Efecto elástico breve en la tarjeta modificada
    if (!prefersReducedMotion()) {
      const card = els.productGrid.querySelector(`[data-product-id="${productId}"]`);
      if (card) {
        card.classList.add('is-bouncing');
        window.setTimeout(() => card.classList.remove('is-bouncing'), 200);
      }
    }
  }

  function setSearchTerm(term, scrollToCatalog = false) {
    state.search = term;
    els.catalogSearchInput.value = term;
    els.heroSearchInput.value = term;
    if (term.trim()) {
      state.category = 'Todos';
      syncCategoryTabs();
    }
    renderProducts();

    if (scrollToCatalog) {
      const target = document.getElementById('catalogo');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }
  }

  function syncCategoryTabs() {
    els.categoryTabs.forEach((tab) => {
      const isSelected = tab.dataset.category === state.category;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });
  }

  function showError(message, focusEl) {
    els.orderError.textContent = message;
    els.orderError.hidden = false;
    if (focusEl) {
      focusEl.focus();
    }
  }

  function hideError() {
    els.orderError.textContent = '';
    els.orderError.hidden = true;
  }

  function bindEvents() {
    // Búsqueda rápida en el Hero
    els.heroSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      setSearchTerm(els.heroSearchInput.value, true);
    });

    els.quickTerms.forEach((btn) => {
      btn.addEventListener('click', () => {
        const term = btn.dataset.quickTerm || '';
        setSearchTerm(term, true);
      });
    });

    // Pestañas de categoría
    els.categoryTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.category = tab.dataset.category || 'Todos';
        syncCategoryTabs();
        renderProducts();
      });
    });

    // Búsqueda en catálogo
    els.catalogSearchInput.addEventListener('input', (event) => {
      state.search = event.target.value;
      els.heroSearchInput.value = state.search;
      renderProducts();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      setSearchTerm('', false);
      els.catalogSearchInput.focus();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      state.category = 'Todos';
      syncCategoryTabs();
      setSearchTerm('', false);
    });

    // Canasta básica de ejemplo
    els.addStarterPackBtn.addEventListener('click', () => {
      state.basket = {
        'arroz-extra': 1,
        'leche-evaporada': 1,
        'palta-fuerte': 1,
        'chicha-morada': 1
      };
      els.orderConfirmation.hidden = true;
      els.orderForm.hidden = false;
      hideError();
      renderProducts();
      renderReceipt();
    });

    // Delegación +/- en tarjetas
    els.productGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'inc') updateQuantity(id, 1);
      if (action === 'dec') updateQuantity(id, -1);
    });

    // Vaciar canasta
    els.clearBasketBtn.addEventListener('click', () => {
      state.basket = {};
      hideError();
      renderProducts();
      renderReceipt();
    });

    // Envío de pedido de ejemplo
    els.orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (state.isSubmitting) return;

      const totals = calculateTotals();
      const name = els.customerName.value.trim();
      const address = els.customerAddress.value.trim();
      const payment = els.paymentMethod.value;

      if (totals.itemCount === 0) {
        showError('Agrega al menos un producto de la pizarra antes de enviar tu pedido de ejemplo.');
        return;
      }

      if (name.length < 2) {
        showError('Escribe tu nombre para emitir la boleta de ejemplo.', els.customerName);
        return;
      }

      if (address.length < 6) {
        showError('Indica una dirección de referencia en Surquillo para el reparto.', els.customerAddress);
        return;
      }

      hideError();
      state.isSubmitting = true;
      els.submitOrderBtn.disabled = true;
      const labelEl = els.submitOrderBtn.querySelector('.btn-label');
      labelEl.textContent = 'Armando tu boleta...';

      const delay = prefersReducedMotion() ? 120 : 650;
      window.setTimeout(() => {
        const orderNumber = `B001-${String(Math.floor(400 + Math.random() * 500)).padStart(5, '0')}`;
        els.confirmName.textContent = name;
        els.confirmCode.textContent = `Boleta ${orderNumber} · 20–30 min en bici`;
        els.confirmDetails.textContent = `Entrega de ejemplo en ${address}. Pago seleccionado: ${payment}.`;

        const summaryLines = totals.lines
          .map((line) => `${line.qty}x ${line.name} (${formatSoles(line.lineTotal)})`)
          .join('\n');

        els.confirmSummary.textContent =
          `${summaryLines}\n` +
          `------------------------\n` +
          `Ahorro con vales: ${formatSoles(totals.discount)}\n` +
          `Total a pagar: ${formatSoles(totals.finalTotal)}`;

        els.orderForm.hidden = true;
        els.orderConfirmation.hidden = false;

        state.isSubmitting = false;
        els.submitOrderBtn.disabled = false;
        labelEl.textContent = 'Enviar pedido de ejemplo';
      }, delay);
    });

    // Nuevo pedido
    els.newOrderBtn.addEventListener('click', () => {
      state.basket = {};
      els.orderForm.reset();
      els.orderConfirmation.hidden = true;
      els.orderForm.hidden = false;
      hideError();
      renderProducts();
      renderReceipt();
    });
  }

  function init() {
    const today = new Date();
    const formatted = today.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'short'
    });
    if (els.receiptDate) {
      els.receiptDate.textContent = `SURQUILLO · ${formatted.toUpperCase()}`;
    }

    // Estado inicial con 2 productos precargados para que el visitante vea el ahorro en vivo
    state.basket = {
      'arroz-extra': 1,
      'palta-fuerte': 1
    };

    bindEvents();
    renderProducts();
    renderReceipt();
  }

  init();
})();
