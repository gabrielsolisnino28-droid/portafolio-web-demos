(() => {
  'use strict';

  const TRADE_LABELS = {
    gasfiteria: 'Gasfitería',
    electricidad: 'Electricidad',
    pintura: 'Pintura',
    carpinteria: 'Carpintería',
    albanileria: 'Albañilería'
  };

  const PRODUCTS = [
    // Gasfitería
    { id: 'GAS-01', trade: 'gasfiteria', name: 'Tubo PVC agua fría 1/2" clase 10 (5 m)', unit: 'Tubo 5 m', price: 14.50 },
    { id: 'GAS-02', trade: 'gasfiteria', name: 'Llave de paso esférica de bronce 1/2"', unit: 'Unidad', price: 24.90 },
    { id: 'GAS-03', trade: 'gasfiteria', name: 'Pegamento PVC líquido de alta presión 1/4 gal', unit: 'Lata 1/4 gal', price: 28.00 },
    { id: 'GAS-04', trade: 'gasfiteria', name: 'Cinta teflón industrial 1/2" x 12 m', unit: 'Caja x 10', price: 18.00 },
    { id: 'GAS-05', trade: 'gasfiteria', name: 'Tubo PVC desagüe liviano 4" (3 m)', unit: 'Tubo 3 m', price: 26.50 },

    // Electricidad
    { id: 'ELE-01', trade: 'electricidad', name: 'Cable eléctrico THW-90 calibre 14 AWG', unit: 'Rollo 100 m', price: 148.00 },
    { id: 'ELE-02', trade: 'electricidad', name: 'Cable eléctrico THW-90 calibre 12 AWG', unit: 'Rollo 100 m', price: 218.00 },
    { id: 'ELE-03', trade: 'electricidad', name: 'Llave termomagnética riel DIN 2x20A', unit: 'Unidad', price: 32.00 },
    { id: 'ELE-04', trade: 'electricidad', name: 'Tomacorriente doble con línea a tierra', unit: 'Unidad', price: 13.50 },
    { id: 'ELE-05', trade: 'electricidad', name: 'Cinta aislante vinílica 18 m', unit: 'Rollo', price: 4.80 },

    // Pintura
    { id: 'PIN-01', trade: 'pintura', name: 'Pintura látex lavable blanco mate', unit: 'Galón', price: 54.00 },
    { id: 'PIN-02', trade: 'pintura', name: 'Imprimante sellador para muros exteriores', unit: 'Balde 4 gal', price: 96.00 },
    { id: 'PIN-03', trade: 'pintura', name: 'Esmalte sintético anticorrosivo gris', unit: 'Galón', price: 68.50 },
    { id: 'PIN-04', trade: 'pintura', name: 'Rodillo antigota 9" con mango reforzado', unit: 'Unidad', price: 19.50 },
    { id: 'PIN-05', trade: 'pintura', name: 'Lija al agua grano 180 para pared', unit: 'Paquete x 10', price: 16.00 },

    // Carpintería
    { id: 'CAR-01', trade: 'carpinteria', name: 'Tornillo drywall punta fina 6 x 1 1/4"', unit: 'Caja x 100', price: 9.50 },
    { id: 'CAR-02', trade: 'carpinteria', name: 'Cola sintética blanca para madera', unit: 'Galón', price: 42.00 },
    { id: 'CAR-03', trade: 'carpinteria', name: 'Bisagra cazoleta recta cierre suave', unit: 'Par', price: 14.00 },
    { id: 'CAR-04', trade: 'carpinteria', name: 'Disco de corte para madera 7 1/4" 40 dientes', unit: 'Unidad', price: 36.00 },
    { id: 'CAR-05', trade: 'carpinteria', name: 'Barniz marino brillante transparente', unit: 'Galón', price: 79.00 },

    // Albañilería
    { id: 'ALB-01', trade: 'albanileria', name: 'Cemento Portland Tipo I', unit: 'Bolsa 42.5 kg', price: 29.80 },
    { id: 'ALB-02', trade: 'albanileria', name: 'Pegamento blanco para porcelanato', unit: 'Bolsa 25 kg', price: 24.50 },
    { id: 'ALB-03', trade: 'albanileria', name: 'Fragua antihongos gris cemento', unit: 'Bolsa 1 kg', price: 7.50 },
    { id: 'ALB-04', trade: 'albanileria', name: 'Clavo de acero con cabeza 3"', unit: 'Kilo', price: 8.90 },
    { id: 'ALB-05', trade: 'albanileria', name: 'Badilejo forjado punta redonda N.° 8', unit: 'Unidad', price: 22.00 }
  ];

  const state = {
    activeTrade: 'todos',
    searchQuery: '',
    quoteItems: [],
    lastChangedId: null,
    deliveryMode: 'recojo',
    deliveryZone: ''
  };

  // Referencias DOM
  const els = {
    heroSearchForm: document.getElementById('hero-search-form'),
    heroSearchInput: document.getElementById('hero-search-input'),
    heroSampleInquiry: document.getElementById('hero-sample-inquiry'),
    quickTradeButtons: document.querySelectorAll('[data-quick-trade]'),
    tradeTabs: document.querySelectorAll('.trade-tab'),
    catalogSearch: document.getElementById('catalog-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    catalogCount: document.getElementById('catalog-count'),
    productGrid: document.getElementById('product-grid'),
    emptyCatalog: document.getElementById('empty-catalog'),
    emptyCatalogText: document.getElementById('empty-catalog-text'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    emptyAddCustomBtn: document.getElementById('empty-add-custom-btn'),

    headerQuoteCount: document.getElementById('header-quote-count'),
    quoteBadge: document.getElementById('quote-badge'),
    quoteTotalUnits: document.getElementById('quote-total-units'),
    quoteEmpty: document.getElementById('quote-empty'),
    quoteList: document.getElementById('quote-list'),
    quoteSubtotal: document.getElementById('quote-subtotal'),
    quoteCustomNote: document.getElementById('quote-custom-note'),
    quoteSubmitError: document.getElementById('quote-submit-error'),
    submitQuoteBtn: document.getElementById('submit-quote-btn'),
    clearQuoteBtn: document.getElementById('clear-quote-btn'),

    customForm: document.getElementById('custom-item-form'),
    customName: document.getElementById('custom-name'),
    customQty: document.getElementById('custom-qty'),
    customUnit: document.getElementById('custom-unit'),
    customFormError: document.getElementById('custom-form-error'),

    deliveryRadios: document.querySelectorAll('input[name="delivery"]'),
    deliveryZoneWrap: document.getElementById('delivery-zone-wrap'),
    deliveryZoneInput: document.getElementById('delivery-zone-input'),

    ctaPreviewBtn: document.getElementById('cta-preview-btn'),
    modal: document.getElementById('quote-modal'),
    modalTitle: document.getElementById('modal-title'),
    modalBody: document.getElementById('modal-body'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalOkBtn: document.getElementById('modal-ok-btn'),
    toast: document.getElementById('toast')
  };

  let lastTriggerEl = null;
  let toastTimer = null;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const formatSoles = (value) => `S/ ${Number(value).toFixed(2)}`;

  const normalizeText = (str) =>
    String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // 1. Control de fotos faltantes (sin icono roto ni alt flotante)
  function initPhotoSlots() {
    const photos = document.querySelectorAll('.slot-photo');
    photos.forEach((img) => {
      const markMissing = () => img.classList.add('is-missing');
      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          img.classList.remove('is-missing');
        } else {
          markMissing();
        }
      };

      img.addEventListener('error', markMissing);
      img.addEventListener('load', markLoaded);

      if (img.complete) {
        if (img.naturalWidth === 0) {
          markMissing();
        } else {
          markLoaded();
        }
      }
    });
  }

  // 2. Parallax 2.5D suave en el Hero (solo GPU transform, desactivado en reduced motion)
  function initHeroParallax() {
    if (prefersReducedMotion()) return;
    const frame = document.querySelector('[data-parallax-frame]');
    const layer = document.querySelector('[data-parallax-layer]');
    if (!frame || !layer) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const rotY = currentX * 2.4;
      const rotX = -currentY * 2.4;
      const moveX = currentX * 6;
      const moveY = currentY * 6;

      layer.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0) scale(1.04)`;

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    frame.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = frame.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      schedule();
    });

    frame.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      schedule();
    });
  }

  // 3. Feedback táctil (toast + pulso en contadores)
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function pulseCounters() {
    if (prefersReducedMotion()) return;
    [els.headerQuoteCount, els.quoteBadge].forEach((node) => {
      if (!node) return;
      node.classList.remove('is-pulsing');
      void node.offsetWidth;
      node.classList.add('is-pulsing');
    });
  }

  // 4. Renderizado del catálogo
  function getFilteredProducts() {
    const q = normalizeText(state.searchQuery);
    return PRODUCTS.filter((item) => {
      const matchesTrade = state.activeTrade === 'todos' || item.trade === state.activeTrade;
      if (!matchesTrade) return false;
      if (!q) return true;
      const haystack = normalizeText(`${item.name} ${item.unit} ${item.id} ${TRADE_LABELS[item.trade]}`);
      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const qtyById = new Map(state.quoteItems.map((q) => [q.id, q.qty]));

    els.clearSearchBtn.hidden = state.searchQuery.trim().length === 0;

    if (items.length === 0) {
      els.productGrid.innerHTML = '';
      els.emptyCatalog.hidden = false;
      const queryLabel = state.searchQuery.trim();
      els.emptyCatalogText.textContent = queryLabel
        ? `No encontramos "${queryLabel}" en la vista rápida. Puedes agregarlo directo como material libre en tu hoja de cotización.`
        : 'No hay materiales para este filtro. Prueba ver todos los productos.';
      els.catalogCount.textContent = '0 materiales encontrados';
      return;
    }

    els.emptyCatalog.hidden = true;
    const tradeName = state.activeTrade === 'todos' ? 'todos los oficios' : TRADE_LABELS[state.activeTrade];
    els.catalogCount.textContent = `Mostrando ${items.length} material${items.length === 1 ? '' : 'es'} en ${tradeName}`;

    els.productGrid.innerHTML = items
      .map((item) => {
        const inListQty = qtyById.get(item.id) || 0;
        const isAdded = inListQty > 0;
        return `
          <article class="product-card ${isAdded ? 'is-in-list' : ''}">
            <div>
              <div class="product-card__meta">
                <span class="product-card__trade">${escapeHtml(TRADE_LABELS[item.trade])}</span>
                <span class="product-card__sku">${escapeHtml(item.id)}</span>
              </div>
              <h3 class="product-card__name">${escapeHtml(item.name)}</h3>
              <span class="unit-tag">${escapeHtml(item.unit)}</span>
            </div>
            <div class="product-card__foot">
              <div class="product-card__price">
                <span class="product-card__price-label">Precio ref.</span>
                <span class="product-card__price-num">${formatSoles(item.price)}</span>
              </div>
              <button
                type="button"
                class="add-btn ${isAdded ? 'is-added' : ''}"
                data-add-id="${escapeHtml(item.id)}"
              >
                ${isAdded ? `+1 (En lista: ${inListQty})` : '+ Agregar a lista'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // 5. Renderizado de la hoja de cotización
  function renderQuote() {
    const totalUnits = state.quoteItems.reduce((sum, item) => sum + item.qty, 0);
    const catalogSubtotal = state.quoteItems.reduce(
      (sum, item) => sum + (item.isCustom ? 0 : item.price * item.qty),
      0
    );
    const customCount = state.quoteItems.filter((item) => item.isCustom).length;

    els.headerQuoteCount.textContent = String(totalUnits);
    els.quoteTotalUnits.textContent = String(totalUnits);
    els.quoteSubtotal.textContent = formatSoles(catalogSubtotal);

    if (customCount > 0) {
      els.quoteCustomNote.hidden = false;
      els.quoteCustomNote.textContent = `+ ${customCount} material${customCount === 1 ? '' : 'es'} libre${customCount === 1 ? '' : 's'} por cotizar en mostrador`;
    } else {
      els.quoteCustomNote.hidden = true;
      els.quoteCustomNote.textContent = '';
    }

    if (state.quoteItems.length === 0) {
      els.quoteEmpty.hidden = false;
      els.quoteList.innerHTML = '';
      return;
    }

    els.quoteEmpty.hidden = true;
    els.quoteSubmitError.hidden = true;

    els.quoteList.innerHTML = state.quoteItems
      .map((item) => {
        const highlightClass = item.id === state.lastChangedId ? 'is-highlighted' : '';
        const linePriceHtml = item.isCustom
          ? '<span class="quote-row__line-total--pending">A cotizar</span>'
          : `<span class="quote-row__line-total">${formatSoles(item.price * item.qty)}</span>`;

        return `
          <li class="quote-row ${highlightClass}" data-quote-id="${escapeHtml(item.id)}">
            <div class="quote-row__top">
              <div>
                <p class="quote-row__name">${escapeHtml(item.name)}</p>
                <div class="quote-row__sub">
                  <span>${escapeHtml(item.unit)}</span>
                  ${
                    item.isCustom
                      ? '<span class="quote-row__custom-tag">Material libre</span>'
                      : `<span>· ${formatSoles(item.price)} c/u</span>`
                  }
                </div>
              </div>
              <button
                type="button"
                class="quote-row__remove"
                data-remove-id="${escapeHtml(item.id)}"
                aria-label="Quitar ${escapeHtml(item.name)} de la lista"
              >Quitar</button>
            </div>
            <div class="quote-row__bottom">
              <div class="qty-control" role="group" aria-label="Cantidad de ${escapeHtml(item.name)}">
                <button type="button" class="qty-control__btn" data-dec-id="${escapeHtml(item.id)}" aria-label="Disminuir cantidad">−</button>
                <span class="qty-control__val">${item.qty}</span>
                <button type="button" class="qty-control__btn" data-inc-id="${escapeHtml(item.id)}" aria-label="Aumentar cantidad">+</button>
              </div>
              ${linePriceHtml}
            </div>
          </li>
        `;
      })
      .join('');

    state.lastChangedId = null;
  }

  // 6. Operaciones de la lista de cotización
  function addProductToQuote(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.quoteItems.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.quoteItems.push({
        id: product.id,
        name: product.name,
        unit: product.unit,
        price: product.price,
        qty: 1,
        isCustom: false
      });
    }

    state.lastChangedId = product.id;
    renderQuote();
    renderCatalog();
    pulseCounters();
    showToast(`Agregado: ${product.name}`);
  }

  function addCustomItem(name, qty, unit) {
    const cleanName = name.trim();
    const numQty = parseInt(qty, 10);

    if (cleanName.length < 3) {
      els.customFormError.textContent = 'Escribe el nombre o medida del material (mínimo 3 caracteres).';
      els.customFormError.hidden = false;
      els.customName.focus();
      return false;
    }

    if (Number.isNaN(numQty) || numQty < 1 || numQty > 999) {
      els.customFormError.textContent = 'Ingresa una cantidad válida entre 1 y 999.';
      els.customFormError.hidden = false;
      els.customQty.focus();
      return false;
    }

    els.customFormError.hidden = true;
    const customId = `LIBRE-${Date.now()}`;
    state.quoteItems.push({
      id: customId,
      name: cleanName,
      unit,
      price: 0,
      qty: numQty,
      isCustom: true
    });

    state.lastChangedId = customId;
    renderQuote();
    pulseCounters();
    showToast(`Material libre sumado: ${cleanName}`);
    return true;
  }

  function updateItemQty(id, delta) {
    const idx = state.quoteItems.findIndex((item) => item.id === id);
    if (idx === -1) return;

    state.quoteItems[idx].qty += delta;
    if (state.quoteItems[idx].qty <= 0) {
      state.quoteItems.splice(idx, 1);
    } else {
      state.lastChangedId = id;
    }

    renderQuote();
    renderCatalog();
    pulseCounters();
  }

  function removeItem(id) {
    state.quoteItems = state.quoteItems.filter((item) => item.id !== id);
    renderQuote();
    renderCatalog();
  }

  // 7. Modal accesible de resumen / aviso de ejemplo
  function openModal(title, htmlContent, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = htmlContent;
    els.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function openQuoteSummaryModal(triggerEl) {
    if (state.quoteItems.length === 0) {
      els.quoteSubmitError.textContent = 'Agrega al menos un material del catálogo o un material libre antes de solicitar la cotización.';
      els.quoteSubmitError.hidden = false;
      document.getElementById('hoja-cotizacion').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      return;
    }

    els.quoteSubmitError.hidden = true;

    const totalUnits = state.quoteItems.reduce((sum, item) => sum + item.qty, 0);
    const catalogSubtotal = state.quoteItems.reduce(
      (sum, item) => sum + (item.isCustom ? 0 : item.price * item.qty),
      0
    );
    const customCount = state.quoteItems.filter((item) => item.isCustom).length;

    const deliveryLabel =
      state.deliveryMode === 'obra'
        ? `Envío a obra${state.deliveryZone.trim() ? ` (${escapeHtml(state.deliveryZone.trim())})` : ' (Ate y distritos cercanos)'}`
        : 'Recojo en tienda (Av. Nicolás Ayllón 4820, Ate)';

    const listHtml = state.quoteItems
      .map(
        (item, index) => `
          <li>
            <span><strong>${index + 1}.</strong> ${escapeHtml(item.name)} — ${item.qty} × ${escapeHtml(item.unit)}</span>
            <strong>${item.isCustom ? 'A cotizar' : formatSoles(item.price * item.qty)}</strong>
          </li>
        `
      )
      .join('');

    const html = `
      <ul class="modal-summary-list">${listHtml}</ul>
      <div class="modal-summary-meta">
        <p><strong>Total de unidades:</strong> ${totalUnits}</p>
        <p><strong>Modalidad elegida:</strong> ${deliveryLabel}</p>
        <p><strong>Subtotal referencial de catálogo:</strong> ${formatSoles(catalogSubtotal)}</p>
        ${
          customCount > 0
            ? `<p><strong>Materiales libres incluidos:</strong> ${customCount} ítem(s) para cotizar precio exacto en mostrador.</p>`
            : ''
        }
      </div>
    `;

    openModal('Resumen de tu cotización', html, triggerEl);
  }

  function openVolumeInquiryModal(triggerEl) {
    const html = `
      <div class="modal-summary-meta">
        <p><strong>Atención referencial para maestros de obra y contratistas</strong></p>
        <p>En una tienda activa, aquí podrías enviar tu requerimiento por volumen (cemento, tuberías por paquete, rollos de cable o baldes de pintura) para recibir precio mayorista y programación de envío.</p>
        <p>Mientras tanto, puedes probar la <strong>hoja de cotización</strong> del catálogo y sumar tanto productos fijos como materiales libres.</p>
      </div>
    `;
    openModal('Consulta por volumen (ejemplo)', html, triggerEl);
  }

  // 8. Eventos
  function setTrade(tradeKey) {
    state.activeTrade = tradeKey;
    els.tradeTabs.forEach((tab) => {
      const active = tab.dataset.trade === tradeKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    renderCatalog();
  }

  function bindEvents() {
    // Búsqueda rápida en Hero
    els.heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = els.heroSearchInput.value.trim();
      els.catalogSearch.value = state.searchQuery;
      setTrade('todos');
      document.getElementById('catalogo').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      els.catalogSearch.focus({ preventScroll: true });
    });

    // Accesos rápidos por oficio en Hero
    els.quickTradeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const trade = btn.dataset.quickTrade;
        state.searchQuery = '';
        els.catalogSearch.value = '';
        els.heroSearchInput.value = '';
        setTrade(trade);
        document.getElementById('catalogo').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    });

    // Consulta por volumen en Hero (modal de ejemplo)
    els.heroSampleInquiry.addEventListener('click', (e) => {
      openVolumeInquiryModal(e.currentTarget);
    });

    // Pestañas del catálogo
    els.tradeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setTrade(tab.dataset.trade);
      });
    });

    // Buscador del catálogo
    els.catalogSearch.addEventListener('input', () => {
      state.searchQuery = els.catalogSearch.value;
      renderCatalog();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.catalogSearch.value = '';
      renderCatalog();
      els.catalogSearch.focus();
    });

    // Estado vacío del catálogo
    els.emptyResetBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.catalogSearch.value = '';
      setTrade('todos');
    });

    els.emptyAddCustomBtn.addEventListener('click', () => {
      if (state.searchQuery.trim()) {
        els.customName.value = state.searchQuery.trim();
      }
      document.getElementById('hoja-cotizacion').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      els.customName.focus({ preventScroll: true });
    });

    // Delegación en grid de productos
    els.productGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      addProductToQuote(btn.dataset.addId);
    });

    // Delegación en lista de cotización
    els.quoteList.addEventListener('click', (e) => {
      const decBtn = e.target.closest('[data-dec-id]');
      if (decBtn) {
        updateItemQty(decBtn.dataset.decId, -1);
        return;
      }
      const incBtn = e.target.closest('[data-inc-id]');
      if (incBtn) {
        updateItemQty(incBtn.dataset.incId, 1);
        return;
      }
      const removeBtn = e.target.closest('[data-remove-id]');
      if (removeBtn) {
        removeItem(removeBtn.dataset.removeId);
      }
    });

    // Formulario de material libre
    els.customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const added = addCustomItem(els.customName.value, els.customQty.value, els.customUnit.value);
      if (added) {
        els.customName.value = '';
        els.customQty.value = '1';
        els.customName.focus();
      }
    });

    // Modalidad de entrega
    els.deliveryRadios.forEach((radio) => {
      radio.addEventListener('change', () => {
        state.deliveryMode = radio.value;
        els.deliveryZoneWrap.hidden = state.deliveryMode !== 'obra';
      });
    });

    els.deliveryZoneInput.addEventListener('input', () => {
      state.deliveryZone = els.deliveryZoneInput.value;
    });

    // Botones de cotización
    els.submitQuoteBtn.addEventListener('click', (e) => {
      openQuoteSummaryModal(e.currentTarget);
    });

    els.clearQuoteBtn.addEventListener('click', () => {
      if (state.quoteItems.length === 0) return;
      state.quoteItems = [];
      els.quoteSubmitError.hidden = true;
      renderQuote();
      renderCatalog();
      showToast('Lista de materiales vaciada');
    });

    // Botón del CTA final
    els.ctaPreviewBtn.addEventListener('click', (e) => {
      if (state.quoteItems.length === 0) {
        openVolumeInquiryModal(e.currentTarget);
      } else {
        openQuoteSummaryModal(e.currentTarget);
      }
    });

    // Cierre de modal
    els.modalCloseBtn.addEventListener('click', closeModal);
    els.modalOkBtn.addEventListener('click', closeModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.hidden) {
        closeModal();
      }
    });
  }

  // Inicialización
  initPhotoSlots();
  initHeroParallax();
  bindEvents();
  renderCatalog();
  renderQuote();
})();
