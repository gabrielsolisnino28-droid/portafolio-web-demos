(() => {
  'use strict';

  const GARMENTS = [
    {
      id: 'vestido-almendra',
      code: 'N.º 01',
      name: 'Vestido Almendra en Lino Lavado',
      category: 'Vestidos',
      price: 285,
      fabric: '100% lino belga prelavado · Sin forro sintético',
      colors: [
        { name: 'Arena', hex: '#D7CBB8' },
        { name: 'Oliva', hex: '#4D5A48' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      fitNote: 'Calce relajado en cintura con bolsillos laterales ocultos.',
      isNew: true
    },
    {
      id: 'vestido-barranco',
      code: 'N.º 02',
      name: 'Vestido Midi Barranco Cruzado',
      category: 'Vestidos',
      price: 310,
      fabric: 'Lino y viscosa de bambú · Caída fluida',
      colors: [
        { name: 'Arcilla', hex: '#B85A43' },
        { name: 'Carbón', hex: '#282624' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      fitNote: 'Cintura regulable con lazo interior para ajustar el cruce.',
      isNew: false
    },
    {
      id: 'vestido-domeyer',
      code: 'N.º 03',
      name: 'Vestido Camisero Domeyer',
      category: 'Vestidos',
      price: 265,
      fabric: 'Popelina de algodón pima peruano · Botones de corozo',
      colors: [
        { name: 'Crudo', hex: '#EFE9DD' },
        { name: 'Cacao', hex: '#6A5344' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      fitNote: 'Corte recto con pinzas suaves en espalda; largo bajo la rodilla.',
      isNew: true
    },
    {
      id: 'blusa-pima-mao',
      code: 'N.º 04',
      name: 'Blusa Pima Cuello Mao',
      category: 'Blusas',
      price: 165,
      fabric: '100% algodón pima peruano · Gramaje medio no traslúcido',
      colors: [
        { name: 'Marfil', hex: '#F7F3EA' },
        { name: 'Arena', hex: '#D8CCBA' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      fitNote: 'Hombro limpio y manga 3/4 con puño abotonado.',
      isNew: false
    },
    {
      id: 'blusa-trama-lino',
      code: 'N.º 05',
      name: 'Blusa Trama Manga Raglán',
      category: 'Blusas',
      price: 185,
      fabric: 'Lino lavado ligero · Botones de nácar natural',
      colors: [
        { name: 'Terracota', hex: '#B85A43' },
        { name: 'Crudo', hex: '#EDE6D9' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      fitNote: 'Manga amplia y fresca, ideal para usar por dentro o suelta.',
      isNew: true
    },
    {
      id: 'blusa-seda-algodon',
      code: 'N.º 06',
      name: 'Camisa Holgada Malecón',
      category: 'Blusas',
      price: 195,
      fabric: 'Mezcla algodón pima y seda lavada',
      colors: [
        { name: 'Oliva', hex: '#3D4A3A' },
        { name: 'Marfil', hex: '#F5EFE4' }
      ],
      sizes: ['S', 'M', 'L'],
      fitNote: 'Talle ligeramente amplio; si prefieres más al cuerpo, baja una talla.',
      isNew: false
    },
    {
      id: 'pantalon-pinza-crudo',
      code: 'N.º 07',
      name: 'Pantalón Pinza Tiro Alto',
      category: 'Pantalones',
      price: 245,
      fabric: 'Gabardina liviana de algodón y lino',
      colors: [
        { name: 'Crudo', hex: '#E8DFCF' },
        { name: 'Carbón', hex: '#2B2927' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      fitNote: 'Tiro alto con pinza frontal y pierna recta que estiliza sin ajustar.',
      isNew: true
    },
    {
      id: 'pantalon-palazzo-oliva',
      code: 'N.º 08',
      name: 'Pantalón Fluido Oliva',
      category: 'Pantalones',
      price: 230,
      fabric: 'Lino lavado con caída pesada · Cintura elástica posterior',
      colors: [
        { name: 'Oliva', hex: '#3D4A3A' },
        { name: 'Piedra', hex: '#9D9589' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      fitNote: 'Pretina plana adelante y elástico discreto atrás para mayor comodidad.',
      isNew: false
    },
    {
      id: 'abrigo-cruzado-lima',
      code: 'N.º 09',
      name: 'Abrigo Cruzado de Entretiempo',
      category: 'Abrigos',
      price: 440,
      fabric: 'Paño liviano de lana merino y algodón · Forro respirable',
      colors: [
        { name: 'Avena', hex: '#CFC2AE' },
        { name: 'Carbón', hex: '#22201E' }
      ],
      sizes: ['S', 'M', 'L'],
      fitNote: 'Largo a media pantorrilla, pensado para usar sobre chompa liviana.',
      isNew: true
    },
    {
      id: 'abrigo-chaqueta-sastre',
      code: 'N.º 10',
      name: 'Saco Sastre Desestructurado',
      category: 'Abrigos',
      price: 360,
      fabric: 'Lino de peso medio · Solapa angosta y bolsillo interior',
      colors: [
        { name: 'Tostado', hex: '#8F6B54' },
        { name: 'Oliva', hex: '#3D4A3A' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      fitNote: 'Sin hombreras rígidas; cae natural desde el hombro.',
      isNew: false
    }
  ];

  const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

  const state = {
    category: 'Todos',
    size: 'Todas',
    onlyNew: false
  };

  let lastFocusedElement = null;
  let activeGarmentId = null;

  function formatSoles(amount) {
    return `S/ ${amount}`;
  }

  /* 1. Asegurar ocultamiento limpio de fotos ausentes */
  function initPhotoFallbacks() {
    const photos = document.querySelectorAll('.slot-photo');
    photos.forEach((img) => {
      const markMissing = () => img.classList.add('is-missing');
      img.addEventListener('error', markMissing);
      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  /* 2. Parallax 2.5D limpio y suave en la foto hero */
  function initHeroParallax() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    if (reducedMotion.matches || !finePointer.matches) return;

    const frame = document.getElementById('hero-parallax-frame');
    const picture = document.getElementById('hero-parallax-picture');
    if (!frame || !picture) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetScale = 1;
    let currentScale = 1;
    let rafId = null;

    const maxRotate = 2.6;
    const maxShift = 7;

    function animate() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      currentScale += (targetScale - currentScale) * 0.1;

      const rotY = currentX * maxRotate;
      const rotX = -currentY * maxRotate;
      const shiftX = currentX * maxShift;
      const shiftY = currentY * maxShift;

      picture.style.transform =
        `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ` +
        `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(${currentScale.toFixed(3)})`;

      const settled =
        Math.abs(targetX - currentX) < 0.002 &&
        Math.abs(targetY - currentY) < 0.002 &&
        Math.abs(targetScale - currentScale) < 0.001;

      if (settled) {
        if (targetScale === 1) {
          picture.style.transform = '';
        }
        rafId = null;
      } else {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    function ensureRunning() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    frame.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches) return;
      const rect = frame.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      targetScale = 1.04;
      ensureRunning();
    });

    frame.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      targetScale = 1;
      ensureRunning();
    });
  }

  /* 3. Menú móvil */
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (!toggle || !mobileNav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      mobileNav.hidden = !open;
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });
  }

  /* 4. Catálogo interactivo por prenda, talla y novedades */
  function getFilteredGarments() {
    return GARMENTS.filter((item) => {
      const matchCategory = state.category === 'Todos' || item.category === state.category;
      const matchSize = state.size === 'Todas' || item.sizes.includes(state.size);
      const matchNew = !state.onlyNew || item.isNew;
      return matchCategory && matchSize && matchNew;
    });
  }

  function hasActiveFilters() {
    return state.category !== 'Todos' || state.size !== 'Todas' || state.onlyNew;
  }

  function createGarmentCard(item, index) {
    const card = document.createElement('article');
    card.className = 'garment-card';
    card.style.animationDelay = `${Math.min(index * 35, 210)}ms`;

    const topWrap = document.createElement('div');

    const topBar = document.createElement('div');
    topBar.className = 'garment-top';

    const metaLeft = document.createElement('div');
    metaLeft.className = 'garment-meta-left';
    metaLeft.textContent = `${item.code} · ${item.category}`;
    topBar.appendChild(metaLeft);

    if (item.isNew) {
      const badge = document.createElement('span');
      badge.className = 'badge-nuevo';
      badge.textContent = 'Nuevo';
      topBar.appendChild(badge);
    }

    const header = document.createElement('div');
    header.className = 'garment-header';

    const title = document.createElement('h3');
    title.className = 'garment-name';
    title.textContent = item.name;

    const price = document.createElement('span');
    price.className = 'garment-price';
    price.textContent = formatSoles(item.price);

    header.append(title, price);

    const fabric = document.createElement('p');
    fabric.className = 'garment-fabric';
    fabric.textContent = item.fabric;

    const specs = document.createElement('div');
    specs.className = 'garment-specs';

    // Colores
    const colorRow = document.createElement('div');
    colorRow.className = 'spec-row';
    const colorLabel = document.createElement('span');
    colorLabel.className = 'spec-label';
    colorLabel.textContent = 'Colores';

    const colorList = document.createElement('div');
    colorList.className = 'color-list';
    item.colors.forEach((color) => {
      const chip = document.createElement('span');
      chip.className = 'color-chip';
      const dot = document.createElement('span');
      dot.className = 'color-dot';
      dot.style.backgroundColor = color.hex;
      dot.setAttribute('aria-hidden', 'true');
      const text = document.createTextNode(color.name);
      chip.append(dot, text);
      colorList.appendChild(chip);
    });
    colorRow.append(colorLabel, colorList);

    // Tallas
    const sizeRow = document.createElement('div');
    sizeRow.className = 'spec-row';
    const sizeLabel = document.createElement('span');
    sizeLabel.className = 'spec-label';
    sizeLabel.textContent = 'Tallas';

    const sizeTags = document.createElement('div');
    sizeTags.className = 'size-tags';
    item.sizes.forEach((size) => {
      const tag = document.createElement('span');
      tag.className = 'size-tag';
      if (state.size === size) {
        tag.classList.add('is-matched');
      }
      tag.textContent = size;
      sizeTags.appendChild(tag);
    });
    sizeRow.append(sizeLabel, sizeTags);

    specs.append(colorRow, sizeRow);

    const fitNote = document.createElement('p');
    fitNote.className = 'garment-fit-note';
    fitNote.textContent = item.fitNote;

    topWrap.append(topBar, header, fabric, specs, fitNote);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'garment-cta';
    cta.textContent = 'Consultar por esta prenda';
    cta.addEventListener('click', () => openDrawer(item.id, cta));

    card.append(topWrap, cta);
    return card;
  }

  function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    const emptyState = document.getElementById('catalog-empty');
    const emptyDesc = document.getElementById('empty-description');
    const summary = document.getElementById('results-summary');
    const resetBarBtn = document.getElementById('reset-filters-bar');
    if (!grid || !emptyState || !summary || !resetBarBtn) return;

    const filtered = getFilteredGarments();
    grid.innerHTML = '';

    const active = hasActiveFilters();
    resetBarBtn.hidden = !active;

    if (filtered.length === 0) {
      grid.hidden = true;
      emptyState.hidden = false;
      summary.textContent = '0 prendas encontradas con los filtros actuales.';

      const parts = [];
      if (state.category !== 'Todos') parts.push(`categoría ${state.category}`);
      if (state.size !== 'Todas') parts.push(`talla ${state.size}`);
      if (state.onlyNew) parts.push('solo novedades de temporada');
      emptyDesc.textContent =
        `No encontramos stock para ${parts.join(', ')}. Limpia los filtros para ver todo el perchero o consúltanos por reposición.`;
      return;
    }

    grid.hidden = false;
    emptyState.hidden = true;

    const labelPrenda = filtered.length === 1 ? 'prenda disponible' : 'prendas disponibles';
    const context = [];
    if (state.category !== 'Todos') context.push(state.category.toLowerCase());
    if (state.size !== 'Todas') context.push(`en talla ${state.size}`);
    if (state.onlyNew) context.push('de novedades');
    summary.textContent =
      context.length > 0
        ? `Mostrando ${filtered.length} ${labelPrenda} (${context.join(' · ')}).`
        : `Mostrando ${filtered.length} ${labelPrenda}.`;

    filtered.forEach((item, idx) => {
      grid.appendChild(createGarmentCard(item, idx));
    });
  }

  function syncFilterButtons() {
    document.querySelectorAll('#category-filters .filter-btn').forEach((btn) => {
      const isSelected = btn.dataset.category === state.category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    document.querySelectorAll('#size-filters .filter-btn').forEach((btn) => {
      const isSelected = btn.dataset.size === state.size;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    const novToggle = document.getElementById('novedades-toggle');
    if (novToggle) {
      novToggle.setAttribute('aria-pressed', String(state.onlyNew));
    }
  }

  function resetFilters() {
    state.category = 'Todos';
    state.size = 'Todas';
    state.onlyNew = false;
    syncFilterButtons();
    renderCatalog();
  }

  function initCatalogFilters() {
    const novCount = document.getElementById('novedades-count');
    if (novCount) {
      novCount.textContent = String(GARMENTS.filter((g) => g.isNew).length);
    }

    document.querySelectorAll('#category-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category || 'Todos';
        syncFilterButtons();
        renderCatalog();
      });
    });

    document.querySelectorAll('#size-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.size = btn.dataset.size || 'Todas';
        syncFilterButtons();
        renderCatalog();
      });
    });

    const novToggle = document.getElementById('novedades-toggle');
    if (novToggle) {
      novToggle.addEventListener('click', () => {
        state.onlyNew = !state.onlyNew;
        syncFilterButtons();
        renderCatalog();
      });
    }

    const resetBar = document.getElementById('reset-filters-bar');
    if (resetBar) resetBar.addEventListener('click', resetFilters);

    const clearEmpty = document.getElementById('clear-empty-filters');
    if (clearEmpty) clearEmpty.addEventListener('click', resetFilters);

    document.querySelectorAll('[data-open-novedades]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = 'Todos';
        state.size = 'Todas';
        state.onlyNew = true;
        syncFilterButtons();
        renderCatalog();
      });
    });

    renderCatalog();
  }

  /* 5. Drawer accesible de consulta por prenda */
  function populateGarmentSelect() {
    const select = document.getElementById('inquiry-garment-select');
    if (!select) return;
    select.innerHTML = '';

    const generalOpt = document.createElement('option');
    generalOpt.value = 'general';
    generalOpt.textContent = 'Consulta general de tallas / probador';
    select.appendChild(generalOpt);

    GARMENTS.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${item.name} (${formatSoles(item.price)})`;
      select.appendChild(opt);
    });
  }

  function renderDrawerSizeOptions(sizes, preferredSize) {
    const container = document.getElementById('drawer-size-options');
    if (!container) return;
    container.innerHTML = '';

    sizes.forEach((size) => {
      const label = document.createElement('label');
      label.className = 'drawer-size-choice';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'size';
      input.value = size;
      if (preferredSize && preferredSize === size) {
        input.checked = true;
      }

      const span = document.createElement('span');
      span.textContent = size;

      label.append(input, span);
      container.appendChild(label);
    });
  }

  function updateDrawerGarmentView(garmentId) {
    const garmentBox = document.getElementById('drawer-garment-box');
    const codeEl = document.getElementById('drawer-garment-code');
    const priceEl = document.getElementById('drawer-garment-price');
    const nameEl = document.getElementById('drawer-garment-name');
    const fabricEl = document.getElementById('drawer-garment-fabric');
    const titleEl = document.getElementById('drawer-title');

    const garment = GARMENTS.find((g) => g.id === garmentId) || null;
    activeGarmentId = garment ? garment.id : null;

    if (garment) {
      garmentBox.hidden = false;
      codeEl.textContent = `${garment.code} · ${garment.category}`;
      priceEl.textContent = formatSoles(garment.price);
      nameEl.textContent = garment.name;
      fabricEl.textContent = `${garment.fabric}`;
      titleEl.textContent = 'Consultar por esta prenda';

      const preselect =
        state.size !== 'Todas' && garment.sizes.includes(state.size)
          ? state.size
          : garment.sizes[0];
      renderDrawerSizeOptions(garment.sizes, preselect);
    } else {
      garmentBox.hidden = true;
      titleEl.textContent = 'Consultar talla o probador';
      const preselect = state.size !== 'Todas' ? state.size : 'M';
      renderDrawerSizeOptions(ALL_SIZES, preselect);
    }
  }

  function clearFormErrors() {
    const errSize = document.getElementById('error-size');
    const errName = document.getElementById('error-name');
    const nameInput = document.getElementById('inquiry-name');
    if (errSize) {
      errSize.textContent = '';
      errSize.hidden = true;
    }
    if (errName) {
      errName.textContent = '';
      errName.hidden = true;
    }
    if (nameInput) {
      nameInput.classList.remove('is-invalid');
      nameInput.removeAttribute('aria-invalid');
    }
  }

  function openDrawer(garmentId, triggerEl) {
    const drawer = document.getElementById('inquiry-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const form = document.getElementById('inquiry-form');
    const confirmation = document.getElementById('drawer-confirmation');
    const selectWrap = document.getElementById('garment-select-wrap');
    const select = document.getElementById('inquiry-garment-select');
    const closeBtn = document.getElementById('drawer-close');
    if (!drawer || !backdrop || !form || !confirmation) return;

    lastFocusedElement = triggerEl || document.activeElement;

    form.reset();
    clearFormErrors();
    form.hidden = false;
    confirmation.hidden = true;

    const isGeneral = !garmentId || garmentId === 'general';
    if (selectWrap && select) {
      selectWrap.hidden = !isGeneral;
      select.value = isGeneral ? 'general' : garmentId;
    }

    updateDrawerGarmentView(isGeneral ? null : garmentId);

    backdrop.hidden = false;
    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');

    window.requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeDrawer() {
    const drawer = document.getElementById('inquiry-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop || drawer.hidden) return;

    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');

    window.setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }, 240);
  }

  function renderConfirmationSummary(data) {
    const list = document.getElementById('confirmation-summary-list');
    if (!list) return;
    list.innerHTML = '';

    const rows = [
      ['Prenda', data.garmentLabel],
      ['Precio ref.', data.priceLabel],
      ['Talla', data.size],
      ['Modalidad', data.modality],
      ['Nombre', data.name],
      ['Comentario', data.comment || 'Sin comentario adicional']
    ];

    rows.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'summary-row';
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      row.append(dt, dd);
      list.appendChild(row);
    });
  }

  function initDrawer() {
    populateGarmentSelect();

    document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDrawer(btn.dataset.openDrawer || 'general', btn);
      });
    });

    const select = document.getElementById('inquiry-garment-select');
    if (select) {
      select.addEventListener('change', () => {
        updateDrawerGarmentView(select.value === 'general' ? null : select.value);
        clearFormErrors();
      });
    }

    const closeBtn = document.getElementById('drawer-close');
    const doneCloseBtn = document.getElementById('drawer-done-close');
    const backdrop = document.getElementById('drawer-backdrop');
    const newInquiryBtn = document.getElementById('drawer-new-inquiry');
    const form = document.getElementById('inquiry-form');
    const confirmation = document.getElementById('drawer-confirmation');

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (doneCloseBtn) doneCloseBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (newInquiryBtn && form && confirmation) {
      newInquiryBtn.addEventListener('click', () => {
        form.reset();
        clearFormErrors();
        updateDrawerGarmentView(activeGarmentId);
        confirmation.hidden = true;
        form.hidden = false;
        const nameInput = document.getElementById('inquiry-name');
        if (nameInput) nameInput.focus();
      });
    }

    document.addEventListener('keydown', (event) => {
      const drawer = document.getElementById('inquiry-drawer');
      if (event.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
      }
    });

    if (form && confirmation) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        clearFormErrors();

        const selectedSizeInput = form.querySelector('input[name="size"]:checked');
        const modalityInput = form.querySelector('input[name="modality"]:checked');
        const nameInput = document.getElementById('inquiry-name');
        const commentInput = document.getElementById('inquiry-comment');

        const errSize = document.getElementById('error-size');
        const errName = document.getElementById('error-name');

        let firstInvalid = null;

        if (!selectedSizeInput) {
          errSize.textContent = 'Elige una talla disponible para continuar.';
          errSize.hidden = false;
          firstInvalid = form.querySelector('input[name="size"]');
        }

        const nameVal = nameInput ? nameInput.value.trim() : '';
        if (nameVal.length < 2) {
          errName.textContent = 'Ingresa tu nombre (al menos 2 caracteres).';
          errName.hidden = false;
          nameInput.classList.add('is-invalid');
          nameInput.setAttribute('aria-invalid', 'true');
          if (!firstInvalid) firstInvalid = nameInput;
        }

        if (firstInvalid) {
          firstInvalid.focus();
          return;
        }

        const garment = GARMENTS.find((g) => g.id === activeGarmentId) || null;
        renderConfirmationSummary({
          garmentLabel: garment ? `${garment.name} (${garment.code})` : 'Consulta general de tallas / probador',
          priceLabel: garment ? formatSoles(garment.price) : 'Por confirmar según prenda',
          size: selectedSizeInput.value,
          modality: modalityInput ? modalityInput.value : 'Probarme en Barranco',
          name: nameVal,
          comment: commentInput ? commentInput.value.trim() : ''
        });

        form.hidden = true;
        confirmation.hidden = false;
        if (newInquiryBtn) newInquiryBtn.focus();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPhotoFallbacks();
    initHeroParallax();
    initMobileMenu();
    initCatalogFilters();
    initDrawer();
  });
})();
