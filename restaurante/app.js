(() => {
  'use strict';

  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const dishCards = Array.from(document.querySelectorAll('.dish-card'));
  const searchInput = document.getElementById('buscador-carta');
  const clearSearchBtn = document.getElementById('limpiar-busqueda');
  const statusCounter = document.getElementById('carta-contador');
  const emptyState = document.getElementById('empty-carta');
  const resetFiltersBtn = document.getElementById('reset-filtros');

  const quickCountEl = document.getElementById('quick-count');
  const quickTotalEl = document.getElementById('quick-total');

  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxAvif = document.getElementById('lightbox-avif');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxTitle = document.getElementById('lightbox-titulo');
  const lightboxPrice = document.getElementById('lightbox-precio');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxAdd = document.getElementById('lightbox-add');
  const closeLightboxBtn = document.getElementById('cerrar-lightbox');

  const reservaDialog = document.getElementById('reserva-dialog');
  const openReservaBtns = Array.from(document.querySelectorAll('[data-open-reserva]'));
  const closeReservaBtn = document.getElementById('cerrar-reserva');
  const preorderEmpty = document.getElementById('preorder-empty');
  const preorderList = document.getElementById('preorder-list');
  const modalSubtotal = document.getElementById('modal-subtotal');

  const reservaForm = document.getElementById('reserva-form');
  const modalidadInput = document.getElementById('res-modalidad');
  const horaInput = document.getElementById('res-hora');
  const nombreInput = document.getElementById('res-nombre');
  const notasInput = document.getElementById('res-notas');
  const nombreError = document.getElementById('res-error');
  const submitBtn = document.getElementById('btn-confirmar-res');

  const receiptBox = document.getElementById('reserva-comprobante');
  const receiptCode = document.getElementById('receipt-code');
  const receiptSummary = document.getElementById('receipt-summary');
  const whatsappPreview = document.getElementById('whatsapp-preview');
  const copyMsgBtn = document.getElementById('btn-copiar-msg');
  const newResBtn = document.getElementById('btn-nueva-res');
  const copyFeedback = document.getElementById('copy-feedback');

  let activeCategory = 'todos';
  let searchQuery = '';
  let activeLightboxIndex = 0;
  const basket = new Map();

  const normalizeText = (value) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  function getVisibleDishes() {
    return dishCards.filter((card) => !card.hidden);
  }

  function applyFilters() {
    const query = normalizeText(searchQuery);
    let visibleCount = 0;

    dishCards.forEach((card, idx) => {
      const cat = card.dataset.category || '';
      const haystack = normalizeText(`${card.dataset.title || ''} ${card.dataset.desc || ''}`);
      const matchesCat = activeCategory === 'todos' || cat === activeCategory;
      const matchesSearch = !query || haystack.includes(query);
      const show = matchesCat && matchesSearch;

      card.hidden = !show;
      card.classList.remove('is-reflow');

      if (show) {
        visibleCount += 1;
        card.style.animationDelay = `${Math.min(idx * 25, 180)}ms`;
        void card.offsetWidth;
        card.classList.add('is-reflow');
      }
    });

    if (clearSearchBtn) {
      clearSearchBtn.hidden = searchQuery.length === 0;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (statusCounter) {
      statusCounter.textContent =
        visibleCount === 1
          ? 'Mostrando 1 plato disponible hoy'
          : `Mostrando ${visibleCount} platos disponibles hoy`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'todos';
      filterButtons.forEach((other) => {
        const selected = other === btn;
        other.classList.toggle('is-active', selected);
        other.setAttribute('aria-selected', String(selected));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      applyFilters();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      applyFilters();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'todos';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((btn) => {
        const isAll = btn.dataset.filter === 'todos';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-selected', String(isAll));
      });
      applyFilters();
    });
  }

  /* Lightbox logic */
  function openLightboxByCard(card) {
    const visible = getVisibleDishes();
    const list = visible.includes(card) ? visible : dishCards;
    activeLightboxIndex = list.indexOf(card);
    renderLightbox(list[activeLightboxIndex]);
    if (lightboxDialog && !lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  function renderLightbox(card) {
    if (!card) return;
    const catLabel = card.querySelector('.dish-cat')?.textContent || 'Carta';
    lightboxCat.textContent = catLabel;
    lightboxTitle.textContent = card.dataset.title || '';
    lightboxPrice.textContent = `S/ ${card.dataset.price || '0'}`;
    lightboxDesc.textContent = card.dataset.desc || '';
    lightboxAvif.srcset = card.dataset.imgAvif || '';
    lightboxImg.src = card.dataset.imgJpg || '';
    lightboxImg.alt = card.dataset.title || 'Plato de Brasa Marina';
    lightboxAdd.dataset.dishId = card.dataset.dishId || '';
    updateLightboxAddButton(card.dataset.dishId || '');
  }

  function updateLightboxAddButton(dishId) {
    const entry = basket.get(dishId);
    lightboxAdd.textContent = entry
      ? `+ Agregar otro (${entry.qty} en reserva)`
      : '+ Pre-ordenar plato';
  }

  function stepLightbox(delta) {
    const visible = getVisibleDishes();
    const list = visible.length ? visible : dishCards;
    activeLightboxIndex = (activeLightboxIndex + delta + list.length) % list.length;
    renderLightbox(list[activeLightboxIndex]);
  }

  dishCards.forEach((card) => {
    const zoomBtn = card.querySelector('[data-zoom-dish]');
    const addBtn = card.querySelector('[data-add-dish]');

    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => openLightboxByCard(card));
    }

    if (addBtn) {
      addBtn.addEventListener('click', () => addToBasket(card.dataset.dishId));
    }
  });

  // Hero 3 star cards open enlarged photo immediately
  document.querySelectorAll('[data-star-dish]').forEach((starBtn) => {
    starBtn.addEventListener('click', () => {
      const targetId = starBtn.dataset.starDish;
      const card = dishCards.find((item) => item.dataset.dishId === targetId);
      if (card) {
        openLightboxByCard(card);
      }
    });
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', () => lightboxDialog.close());

  if (lightboxDialog) {
    lightboxDialog.addEventListener('click', (event) => {
      if (event.target === lightboxDialog) lightboxDialog.close();
    });
  }

  if (lightboxAdd) {
    lightboxAdd.addEventListener('click', () => {
      const id = lightboxAdd.dataset.dishId;
      if (id) {
        addToBasket(id);
        updateLightboxAddButton(id);
      }
    });
  }

  /* Basket & Pre-order */
  function addToBasket(dishId) {
    const card = dishCards.find((item) => item.dataset.dishId === dishId);
    if (!card) return;
    const current = basket.get(dishId);
    if (current) {
      current.qty += 1;
    } else {
      basket.set(dishId, {
        id: dishId,
        title: card.dataset.title || 'Plato',
        price: Number(card.dataset.price || 0),
        qty: 1
      });
    }
    syncBasketUI();
  }

  function changeBasketQty(dishId, delta) {
    const item = basket.get(dishId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      basket.delete(dishId);
    }
    syncBasketUI();
  }

  function getBasketTotals() {
    let count = 0;
    let total = 0;
    basket.forEach((item) => {
      count += item.qty;
      total += item.qty * item.price;
    });
    return { count, total };
  }

  function syncBasketUI() {
    const { count, total } = getBasketTotals();

    if (quickCountEl) {
      quickCountEl.textContent =
        count === 1 ? '1 plato elegido' : `${count} platos elegidos`;
    }
    if (quickTotalEl) {
      quickTotalEl.textContent = `S/ ${total}`;
    }
    if (modalSubtotal) {
      modalSubtotal.textContent = `S/ ${total}`;
    }

    dishCards.forEach((card) => {
      const addBtn = card.querySelector('[data-add-dish]');
      if (!addBtn) return;
      const entry = basket.get(card.dataset.dishId);
      if (entry) {
        addBtn.textContent = `En reserva (${entry.qty})`;
        addBtn.classList.add('is-added');
      } else {
        addBtn.textContent = '+ Pre-ordenar';
        addBtn.classList.remove('is-added');
      }
    });

    if (preorderList && preorderEmpty) {
      preorderList.innerHTML = '';
      if (count === 0) {
        preorderEmpty.hidden = false;
        preorderList.hidden = true;
      } else {
        preorderEmpty.hidden = true;
        preorderList.hidden = false;

        basket.forEach((item) => {
          const li = document.createElement('li');
          li.className = 'preorder-item';

          const label = document.createElement('span');
          label.textContent = `${item.title} · S/ ${item.price * item.qty}`;

          const controls = document.createElement('div');
          controls.className = 'qty-controls';

          const minus = document.createElement('button');
          minus.type = 'button';
          minus.className = 'qty-btn';
          minus.setAttribute('aria-label', `Quitar una unidad de ${item.title}`);
          minus.textContent = '−';
          minus.addEventListener('click', () => changeBasketQty(item.id, -1));

          const qtyText = document.createElement('span');
          qtyText.textContent = String(item.qty);

          const plus = document.createElement('button');
          plus.type = 'button';
          plus.className = 'qty-btn';
          plus.setAttribute('aria-label', `Sumar una unidad de ${item.title}`);
          plus.textContent = '+';
          plus.addEventListener('click', () => changeBasketQty(item.id, 1));

          controls.append(minus, qtyText, plus);
          li.append(label, controls);
          preorderList.appendChild(li);
        });
      }
    }
  }

  /* Reservation dialog */
  openReservaBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncBasketUI();
      if (reservaDialog && !reservaDialog.open) {
        reservaDialog.showModal();
      }
    });
  });

  if (closeReservaBtn) {
    closeReservaBtn.addEventListener('click', () => reservaDialog.close());
  }

  if (reservaDialog) {
    reservaDialog.addEventListener('click', (event) => {
      if (event.target === reservaDialog) reservaDialog.close();
    });
  }

  if (nombreInput) {
    nombreInput.addEventListener('input', () => {
      if (nombreInput.value.trim().length >= 2) {
        nombreError.hidden = true;
        nombreInput.setAttribute('aria-invalid', 'false');
      }
    });
  }

  if (reservaForm) {
    reservaForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nombre = nombreInput.value.trim();

      if (nombre.length < 2) {
        nombreError.textContent = 'Ingresa tu nombre para registrar la reserva.';
        nombreError.hidden = false;
        nombreInput.setAttribute('aria-invalid', 'true');
        nombreInput.focus();
        return;
      }

      nombreError.hidden = true;
      nombreInput.setAttribute('aria-invalid', 'false');

      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = 'Generando comprobante...';

      window.setTimeout(() => {
        const code = `BM-${Math.floor(1000 + Math.random() * 9000)}`;
        const modalidad = modalidadInput.value;
        const hora = horaInput.value;
        const notas = notasInput.value.trim();
        const { count, total } = getBasketTotals();

        const dishesLines = [];
        basket.forEach((item) => {
          dishesLines.push(`- ${item.qty}x ${item.title} (S/ ${item.price * item.qty})`);
        });

        const messageParts = [
          `Hola Brasa Marina, confirmo mi reserva ${code}.`,
          `Nombre: ${nombre}`,
          `Modalidad: ${modalidad}`,
          `Hora de almuerzo: ${hora}`
        ];

        if (count > 0) {
          messageParts.push('Platos pre-ordenados:');
          messageParts.push(...dishesLines);
          messageParts.push(`Subtotal referencial: S/ ${total}`);
        } else {
          messageParts.push('Reserva solo de mesa (elegiremos en salón).');
        }

        if (notas) {
          messageParts.push(`Nota: ${notas}`);
        }

        receiptCode.textContent = code;
        receiptSummary.textContent = `${nombre} · ${modalidad} a las ${hora}${count > 0 ? ` · ${count} plato(s) (S/ ${total})` : ''}.`;
        whatsappPreview.value = messageParts.join('\n');
        copyFeedback.textContent = '';

        reservaForm.hidden = true;
        receiptBox.hidden = false;

        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = 'Generar reserva';
      }, 420);
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener('click', async () => {
      const text = whatsappPreview.value;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          whatsappPreview.select();
          document.execCommand('copy');
        }
        copyFeedback.textContent = 'Mensaje copiado al portapapeles.';
      } catch {
        whatsappPreview.select();
        copyFeedback.textContent = 'Selecciona y copia el texto del recuadro.';
      }
    });
  }

  if (newResBtn) {
    newResBtn.addEventListener('click', () => {
      receiptBox.hidden = true;
      reservaForm.hidden = false;
      copyFeedback.textContent = '';
      nombreInput.focus();
    });
  }

  syncBasketUI();
})();
