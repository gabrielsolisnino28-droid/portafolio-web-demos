(() => {
  'use strict';

  const FRAGRANCES = [
    {
      id: 'cedro-niebla',
      name: 'Cedro de Niebla',
      family: 'Amaderado',
      occasions: ['Oficina', 'Uso diario'],
      concentration: 'Eau de Parfum',
      size: '100 ml',
      price: 295,
      intensity: 'Equilibrada',
      noteGroup: 'maderas',
      notes: {
        salida: 'Cardamomo verde, piel de lima',
        corazon: 'Cedro del Atlas, hoja de violeta',
        fondo: 'Sándalo cremoso, almizcle limpio'
      },
      summary: 'Maderas secas y pulcras que se mantienen serenas durante toda la jornada.'
    },
    {
      id: 'sandalo-nocturno',
      name: 'Sándalo Nocturno',
      family: 'Amaderado',
      occasions: ['Noche', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '100 ml',
      price: 340,
      intensity: 'Intensa',
      noteGroup: 'maderas',
      notes: {
        salida: 'Pimienta negra, ciprés',
        corazon: 'Sándalo ahumado, iris seco',
        fondo: 'Vetiver haitiano, cuero suave'
      },
      summary: 'Sándalo cálido con especias sobrias y una estela firme para cenas y eventos.'
    },
    {
      id: 'jazmin-alborada',
      name: 'Jazmín de Alborada',
      family: 'Floral',
      occasions: ['Uso diario', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '50 ml',
      price: 245,
      intensity: 'Equilibrada',
      noteGroup: 'flores',
      notes: {
        salida: 'Pera blanca, neroli',
        corazon: 'Jazmín sambac, magnolia',
        fondo: 'Vainilla suave, madera de cachemira'
      },
      summary: 'Flores blancas luminosas con un fondo cremoso fácil de llevar y regalar.'
    },
    {
      id: 'rosa-terciopelo',
      name: 'Rosa de Terciopelo',
      family: 'Floral',
      occasions: ['Noche', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '100 ml',
      price: 325,
      intensity: 'Intensa',
      noteGroup: 'flores',
      notes: {
        salida: 'Pimienta rosa, frambuesa seca',
        corazon: 'Rosa damascena, peonía oscura',
        fondo: 'Haba tonka, pachulí limpio, vainilla'
      },
      summary: 'Rosa profunda y especiada con fondo envolvente pensado para la noche.'
    },
    {
      id: 'bergamota-sur',
      name: 'Bergamota del Sur',
      family: 'Cítrico',
      occasions: ['Uso diario', 'Oficina'],
      concentration: 'Eau de Toilette',
      size: '100 ml',
      price: 220,
      intensity: 'Ligera',
      noteGroup: 'citricos',
      notes: {
        salida: 'Bergamota de Calabria, mandarina verde',
        corazon: 'Té blanco, petitgrain',
        fondo: 'Cedro blanco, almizcle ligero'
      },
      summary: 'Salida cítrica nítida que se asienta en té blanco y maderas claras.'
    },
    {
      id: 'azahar-pomelo',
      name: 'Azahar & Pomelo',
      family: 'Cítrico',
      occasions: ['Uso diario', 'Regalo'],
      concentration: 'Eau de Toilette',
      size: '50 ml',
      price: 195,
      intensity: 'Ligera',
      noteGroup: 'citricos',
      notes: {
        salida: 'Pomelo rosado, limón siciliano',
        corazon: 'Flor de azahar, albahaca fresca',
        fondo: 'Vetiver claro, ámbar blanco'
      },
      summary: 'Aroma chispeante y alegre, ideal para tardes soleadas o un detalle seguro.'
    },
    {
      id: 'ambar-medianoche',
      name: 'Ámbar de Medianoche',
      family: 'Oriental',
      occasions: ['Noche', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '100 ml',
      price: 360,
      intensity: 'Intensa',
      noteGroup: 'maderas',
      notes: {
        salida: 'Azafrán, naranja amarga',
        corazon: 'Incienso dulce, mirra, canela',
        fondo: 'Ámbar resinoso, benjuí, sándalo'
      },
      summary: 'Resinas cálidas y especias finas de larga duración para noches frescas.'
    },
    {
      id: 'vainilla-especia',
      name: 'Vainilla & Especia',
      family: 'Oriental',
      occasions: ['Noche', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '50 ml',
      price: 275,
      intensity: 'Equilibrada',
      noteGroup: 'flores',
      notes: {
        salida: 'Nuez moscada, bergamota',
        corazon: 'Orquídea negra, heliotropo',
        fondo: 'Vainilla de Madagascar, haba tonka, cedro'
      },
      summary: 'Vainilla seca y elegante, sin empalagar, equilibrada con especias suaves.'
    },
    {
      id: 'brisa-costa',
      name: 'Brisa de Costa',
      family: 'Fresco',
      occasions: ['Uso diario', 'Oficina'],
      concentration: 'Eau de Toilette',
      size: '100 ml',
      price: 230,
      intensity: 'Ligera',
      noteGroup: 'citricos',
      notes: {
        salida: 'Sal marina, cidra',
        corazon: 'Salvia azul, romero tierno',
        fondo: 'Madera flotante, almizcle mineral'
      },
      summary: 'Sensación limpia de brisa marina y hierbas aromáticas, muy cómoda para diario.'
    },
    {
      id: 'lino-vetiver',
      name: 'Lino & Vetiver',
      family: 'Fresco',
      occasions: ['Oficina', 'Regalo'],
      concentration: 'Eau de Parfum',
      size: '50 ml',
      price: 255,
      intensity: 'Equilibrada',
      noteGroup: 'citricos',
      notes: {
        salida: 'Toronja blanca, enebro',
        corazon: 'Lino fresco, geranio',
        fondo: 'Vetiver limpio, musgo suave'
      },
      summary: 'Frescura pulcra con mejor fijación que un agua fresca tradicional.'
    }
  ];

  const LABELS = {
    momento: {
      diario: 'Uso diario / oficina',
      noche: 'Noche y salidas',
      regalo: 'Para regalo'
    },
    notas: {
      maderas: 'Maderas y especias',
      flores: 'Flores y vainilla',
      citricos: 'Cítricos y brisa'
    }
  };

  const state = {
    family: 'Todos',
    occasion: 'Todas',
    advisorStep: 1,
    advisorAnswers: {
      momento: '',
      intensidad: '',
      notas: ''
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function formatSoles(amount) {
    return `S/ ${amount}`;
  }

  /* =========================================================
     1. MANEJO LIMPIO DE ESPACIOS FOTOGRÁFICOS SIN IMAGEN
  ========================================================= */
  function initPhotoSlots() {
    const photos = document.querySelectorAll('.slot-photo');
    photos.forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        img.classList.add('is-missing');
      }
      img.addEventListener('error', () => {
        img.classList.add('is-missing');
      });
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0) {
          img.classList.remove('is-missing');
        }
      });
    });
  }

  /* =========================================================
     2. PARALLAX 2.5D DELICADO EN HERO (MÁX ±2.5°)
  ========================================================= */
  function initHeroParallax() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const stage = document.querySelector('[data-parallax-stage]');
    const target = document.querySelector('[data-parallax-target]');
    if (!stage || !target) return;

    const MAX_ROT = 2.5; // grados
    const MAX_SHIFT = 7; // px
    const ACTIVE_SCALE = 1.04;

    let targetRx = 0;
    let targetRy = 0;
    let targetTx = 0;
    let targetTy = 0;
    let targetScale = 1;

    let currentRx = 0;
    let currentRy = 0;
    let currentTx = 0;
    let currentTy = 0;
    let currentScale = 1;

    let rafId = null;

    function animate() {
      const ease = 0.09;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentTx += (targetTx - currentTx) * ease;
      currentTy += (targetTy - currentTy) * ease;
      currentScale += (targetScale - currentScale) * ease;

      target.style.transform =
        `rotateX(${currentRx.toFixed(3)}deg) ` +
        `rotateY(${currentRy.toFixed(3)}deg) ` +
        `translate3d(${currentTx.toFixed(2)}px, ${currentTy.toFixed(2)}px, 0) ` +
        `scale(${currentScale.toFixed(4)})`;

      const settled =
        Math.abs(targetRx - currentRx) < 0.01 &&
        Math.abs(targetRy - currentRy) < 0.01 &&
        Math.abs(targetTx - currentTx) < 0.05 &&
        Math.abs(targetTy - currentTy) < 0.05 &&
        Math.abs(targetScale - currentScale) < 0.0005;

      if (settled) {
        if (targetScale === 1) {
          target.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(animate);
    }

    function startLoop() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      targetRy = nx * MAX_ROT;
      targetRx = -ny * MAX_ROT;
      targetTx = nx * MAX_SHIFT;
      targetTy = ny * MAX_SHIFT;
      targetScale = ACTIVE_SCALE;
      startLoop();
    });

    stage.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      targetTx = 0;
      targetTy = 0;
      targetScale = 1;
      startLoop();
    });
  }

  /* =========================================================
     3. MODAL ACCESIBLE DE AVISO DE EJEMPLO
  ========================================================= */
  const modalEl = document.getElementById('inquiry-modal');
  const modalPanel = modalEl ? modalEl.querySelector('.modal__panel') : null;
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  let lastTriggerEl = null;

  function renderSummaryRows(rows) {
    if (!modalSummary) return;
    modalSummary.textContent = '';

    const dl = document.createElement('dl');
    dl.className = 'modal__summary-list';

    rows.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'modal__summary-row';

      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = value;

      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });

    modalSummary.appendChild(dl);
  }

  function openInquiryModal({ title, rows, trigger }) {
    if (!modalEl || !modalPanel) return;
    lastTriggerEl = trigger || document.activeElement;
    if (modalTitle) modalTitle.textContent = title;
    renderSummaryRows(rows);

    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    modalPanel.focus();
  }

  function closeInquiryModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function initModal() {
    if (!modalEl) return;

    modalEl.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) {
        closeInquiryModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modalEl.hidden) {
        closeInquiryModal();
      }
    });

    document.querySelectorAll('.js-open-inquiry').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.inquiryType || 'general';
        const title = btn.dataset.inquiryTitle || 'Consulta de ejemplo';
        const rows =
          type === 'barra'
            ? [
                ['Motivo', 'Asesoría olfativa en barra'],
                ['Tienda', 'Calle Los Libertadores 418, San Isidro'],
                ['Horario', 'Martes a sábado, 11:00 a. m. – 8:00 p. m.'],
                ['Detalle', 'Selección de 2 a 3 fragancias según tu preferencia o regalo']
              ]
            : [
                ['Motivo', 'Consulta de disponibilidad y recomendaciones'],
                ['Tienda', 'Sándalo & Brisa · San Isidro, Lima'],
                ['Presentaciones', 'Frascos de 50 ml y 100 ml con estuche de regalo']
              ];

        openInquiryModal({ title, rows, trigger: btn });
      });
    });
  }

  function openPerfumeInquiry(perfume, trigger, extraContext) {
    const rows = [
      ['Fragancia', perfume.name],
      ['Familia', perfume.family],
      ['Presentación', `${perfume.concentration} · ${perfume.size}`],
      ['Precio', formatSoles(perfume.price)],
      ['Ocasión', perfume.occasions.join(', ')],
      ['Notas clave', `${perfume.notes.salida} · ${perfume.notes.fondo}`]
    ];

    if (extraContext) {
      rows.push(['Tu guía', extraContext]);
    }

    openInquiryModal({
      title: `Consulta por ${perfume.name}`,
      rows,
      trigger
    });
  }

  /* =========================================================
     4. CATÁLOGO POR AROMA Y OCASIÓN (DOBLE FILTRO)
  ========================================================= */
  const catalogGrid = document.getElementById('catalog-grid');
  const catalogCount = document.getElementById('catalog-count');
  const catalogClear = document.getElementById('catalog-clear');
  const catalogEmpty = document.getElementById('catalog-empty');
  const emptyStateDetail = document.getElementById('empty-state-detail');
  const emptyResetBtn = document.getElementById('empty-reset-btn');

  function buildNotesList(notes) {
    const dl = document.createElement('dl');
    dl.className = 'notes-list';

    [
      ['Salida', notes.salida],
      ['Corazón', notes.corazon],
      ['Fondo', notes.fondo]
    ].forEach(([label, text]) => {
      const row = document.createElement('div');
      row.className = 'notes-list__row';

      const dt = document.createElement('dt');
      dt.textContent = label;

      const dd = document.createElement('dd');
      dd.textContent = text;

      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });

    return dl;
  }

  function createPerfumeCard(perfume, index) {
    const article = document.createElement('article');
    article.className = 'perfume-card';
    if (!prefersReducedMotion) {
      article.style.animationDelay = `${Math.min(index * 45, 240)}ms`;
    }

    const topBlock = document.createElement('div');

    const kicker = document.createElement('div');
    kicker.className = 'perfume-card__kicker';

    const familySpan = document.createElement('span');
    familySpan.textContent = perfume.family;

    const occSpan = document.createElement('span');
    occSpan.className = 'perfume-card__occasions';
    occSpan.textContent = perfume.occasions.join(' · ');

    kicker.appendChild(familySpan);
    kicker.appendChild(occSpan);

    const header = document.createElement('div');
    header.className = 'perfume-card__header';

    const h3 = document.createElement('h3');
    h3.className = 'perfume-card__name';
    h3.textContent = perfume.name;

    const price = document.createElement('span');
    price.className = 'perfume-card__price';
    price.textContent = formatSoles(perfume.price);

    header.appendChild(h3);
    header.appendChild(price);

    const spec = document.createElement('p');
    spec.className = 'perfume-card__spec';
    spec.textContent = `${perfume.concentration} · ${perfume.size} · Intensidad ${perfume.intensity.toLowerCase()}`;

    topBlock.appendChild(kicker);
    topBlock.appendChild(header);
    topBlock.appendChild(spec);
    topBlock.appendChild(buildNotesList(perfume.notes));

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'btn btn--outline perfume-card__cta';
    cta.textContent = 'Consultar disponibilidad';
    cta.addEventListener('click', () => openPerfumeInquiry(perfume, cta));

    article.appendChild(topBlock);
    article.appendChild(cta);

    return article;
  }

  function syncFilterButtons() {
    document.querySelectorAll('#family-filters .chip').forEach((btn) => {
      const active = btn.dataset.family === state.family;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('#occasion-filters .chip').forEach((btn) => {
      const active = btn.dataset.occasion === state.occasion;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCatalog() {
    if (!catalogGrid) return;

    const filtered = FRAGRANCES.filter((item) => {
      const matchFamily = state.family === 'Todos' || item.family === state.family;
      const matchOccasion = state.occasion === 'Todas' || item.occasions.includes(state.occasion);
      return matchFamily && matchOccasion;
    });

    catalogGrid.textContent = '';

    const hasActiveFilters = state.family !== 'Todos' || state.occasion !== 'Todas';
    if (catalogClear) {
      catalogClear.hidden = !hasActiveFilters;
    }

    if (catalogCount) {
      const plural = filtered.length === 1 ? 'fragancia' : 'fragancias';
      catalogCount.textContent = `Mostrando ${filtered.length} de ${FRAGRANCES.length} ${plural}`;
    }

    if (filtered.length === 0) {
      if (catalogEmpty) {
        catalogEmpty.hidden = false;
      }
      if (emptyStateDetail) {
        emptyStateDetail.textContent =
          `No encontramos un frasco de familia ${state.family} pensado específicamente para ${state.occasion.toLowerCase()}. ` +
          'Puedes volver a ver todo el catálogo o abrir el asistente de tres pasos.';
      }
      return;
    }

    if (catalogEmpty) {
      catalogEmpty.hidden = true;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((perfume, idx) => {
      fragment.appendChild(createPerfumeCard(perfume, idx));
    });
    catalogGrid.appendChild(fragment);
  }

  function resetCatalogFilters() {
    state.family = 'Todos';
    state.occasion = 'Todas';
    syncFilterButtons();
    renderCatalog();
  }

  function initCatalog() {
    const familyGroup = document.getElementById('family-filters');
    const occasionGroup = document.getElementById('occasion-filters');

    if (familyGroup) {
      familyGroup.addEventListener('click', (event) => {
        const btn = event.target.closest('.chip');
        if (!btn) return;
        state.family = btn.dataset.family || 'Todos';
        syncFilterButtons();
        renderCatalog();
      });
    }

    if (occasionGroup) {
      occasionGroup.addEventListener('click', (event) => {
        const btn = event.target.closest('.chip');
        if (!btn) return;
        state.occasion = btn.dataset.occasion || 'Todas';
        syncFilterButtons();
        renderCatalog();
      });
    }

    if (catalogClear) {
      catalogClear.addEventListener('click', resetCatalogFilters);
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener('click', resetCatalogFilters);
    }

    // Atajos desde la columna vertical de familias olfativas en el hero
    document.querySelectorAll('[data-jump-family]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.jumpFamily;
        if (!chosen) return;
        state.family = chosen;
        state.occasion = 'Todas';
        syncFilterButtons();
        renderCatalog();

        const catalogSection = document.getElementById('catalogo');
        if (catalogSection) {
          catalogSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

    syncFilterButtons();
    renderCatalog();
  }

  /* =========================================================
     5. ASISTENTE OLFATIVO INTERACTIVO (3 PASOS)
  ========================================================= */
  function scoreFragrance(perfume, answers) {
    let score = 0;
    const reasons = [];

    // 1. Notas preferidas (mayor peso)
    if (perfume.noteGroup === answers.notas) {
      score += 5;
      reasons.push(`destaca en ${LABELS.notas[answers.notas].toLowerCase()}`);
    } else if (
      (answers.notas === 'maderas' && perfume.family === 'Oriental') ||
      (answers.notas === 'citricos' && perfume.family === 'Fresco')
    ) {
      score += 2;
    }

    // 2. Momento de uso
    if (answers.momento === 'diario') {
      if (perfume.occasions.includes('Uso diario') || perfume.occasions.includes('Oficina')) {
        score += 4;
        reasons.push('funciona con naturalidad para el día y la oficina');
      }
    } else if (answers.momento === 'noche') {
      if (perfume.occasions.includes('Noche')) {
        score += 4;
        reasons.push('tiene la presencia ideal para salidas y cenas');
      }
    } else if (answers.momento === 'regalo') {
      if (perfume.occasions.includes('Regalo')) {
        score += 4;
        reasons.push('es de los favoritos para regalar por su equilibrio');
      }
    }

    // 3. Intensidad
    if (perfume.intensity === answers.intensidad) {
      score += 3;
      reasons.push(`ofrece una intensidad ${answers.intensidad.toLowerCase()} como pediste`);
    } else if (
      (answers.intensidad === 'Equilibrada') ||
      (perfume.intensity === 'Equilibrada')
    ) {
      score += 1;
    }

    return { perfume, score, reasons };
  }

  function buildRecommendationReason(perfume, reasons) {
    if (reasons.length === 0) {
      return perfume.summary;
    }
    const joined =
      reasons.length === 1
        ? reasons[0]
        : `${reasons.slice(0, -1).join(', ')} y ${reasons[reasons.length - 1]}`;
    return `Te la sugerimos porque ${joined}. ${perfume.summary}`;
  }

  function initAdvisor() {
    const form = document.getElementById('advisor-form');
    const prevBtn = document.getElementById('advisor-prev');
    const nextBtn = document.getElementById('advisor-next');
    const submitBtn = document.getElementById('advisor-submit');
    const errorEl = document.getElementById('advisor-error');
    const stepCountEl = document.getElementById('advisor-step-count');
    const resultsBox = document.getElementById('advisor-results');
    const resultsCards = document.getElementById('advisor-cards');
    const profileSummary = document.getElementById('advisor-profile-summary');
    const resetBtn = document.getElementById('advisor-reset');

    if (!form || !prevBtn || !nextBtn || !submitBtn) return;

    const fieldNames = { 1: 'momento', 2: 'intensidad', 3: 'notas' };

    function clearError() {
      if (!errorEl) return;
      errorEl.hidden = true;
      errorEl.textContent = '';
    }

    function showError(msg) {
      if (!errorEl) return;
      errorEl.textContent = msg;
      errorEl.hidden = false;
    }

    function updateStepView() {
      const step = state.advisorStep;
      form.querySelectorAll('.advisor__step').forEach((fieldset) => {
        const fsStep = Number(fieldset.dataset.step);
        fieldset.hidden = fsStep !== step;
      });

      document.querySelectorAll('[data-step-indicator]').forEach((item) => {
        const indStep = Number(item.dataset.stepIndicator);
        item.classList.toggle('is-active', indStep === step);
        item.classList.toggle('is-done', indStep < step);
      });

      if (stepCountEl) {
        stepCountEl.textContent = `Paso ${step} de 3`;
      }

      prevBtn.hidden = step === 1;
      nextBtn.hidden = step === 3;
      submitBtn.hidden = step !== 3;
      clearError();
    }

    function getStepValue(step) {
      const name = fieldNames[step];
      const checked = form.querySelector(`input[name="${name}"]:checked`);
      return checked ? checked.value : '';
    }

    form.addEventListener('change', (event) => {
      const input = event.target;
      if (input && input.name && Object.prototype.hasOwnProperty.call(state.advisorAnswers, input.name)) {
        state.advisorAnswers[input.name] = input.value;
        clearError();
      }
    });

    nextBtn.addEventListener('click', () => {
      const value = getStepValue(state.advisorStep);
      if (!value) {
        showError('Elige una opción para continuar al siguiente paso.');
        return;
      }
      state.advisorAnswers[fieldNames[state.advisorStep]] = value;
      state.advisorStep += 1;
      updateStepView();
    });

    prevBtn.addEventListener('click', () => {
      if (state.advisorStep > 1) {
        state.advisorStep -= 1;
        updateStepView();
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = getStepValue(3);
      if (!value) {
        showError('Elige el tipo de notas que más te atrae para ver tus recomendaciones.');
        return;
      }
      state.advisorAnswers.notas = value;

      const ranked = FRAGRANCES
        .map((perfume) => scoreFragrance(perfume, state.advisorAnswers))
        .sort((a, b) => b.score - a.score)
        .slice(0, 2);

      const profileText =
        `${LABELS.momento[state.advisorAnswers.momento]} · ` +
        `Intensidad ${state.advisorAnswers.intensidad.toLowerCase()} · ` +
        `${LABELS.notas[state.advisorAnswers.notas]}`;

      if (profileSummary) {
        profileSummary.textContent = `Según tus respuestas: ${profileText}.`;
      }

      if (resultsCards) {
        resultsCards.textContent = '';
        ranked.forEach((entry, idx) => {
          const { perfume, reasons } = entry;
          const card = document.createElement('article');
          card.className = 'rec-card';
          if (!prefersReducedMotion) {
            card.style.animationDelay = `${idx * 80}ms`;
          }

          const content = document.createElement('div');

          const badge = document.createElement('span');
          badge.className = 'rec-card__badge';
          badge.textContent = idx === 0 ? 'Opción principal' : 'Segunda opción afín';

          const top = document.createElement('div');
          top.className = 'rec-card__top';

          const name = document.createElement('h4');
          name.className = 'rec-card__name';
          name.textContent = perfume.name;

          const price = document.createElement('span');
          price.className = 'rec-card__price';
          price.textContent = formatSoles(perfume.price);

          top.appendChild(name);
          top.appendChild(price);

          const meta = document.createElement('p');
          meta.className = 'rec-card__meta';
          meta.textContent = `${perfume.family} · ${perfume.concentration} · ${perfume.size}`;

          const why = document.createElement('p');
          why.className = 'rec-card__why';
          why.textContent = buildRecommendationReason(perfume, reasons);

          content.appendChild(badge);
          content.appendChild(top);
          content.appendChild(meta);
          content.appendChild(why);
          content.appendChild(buildNotesList(perfume.notes));

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn--primary';
          btn.textContent = 'Consultar esta fragancia';
          btn.addEventListener('click', () => openPerfumeInquiry(perfume, btn, profileText));

          card.appendChild(content);
          card.appendChild(btn);
          resultsCards.appendChild(card);
        });
      }

      form.hidden = true;
      if (resultsBox) {
        resultsBox.hidden = false;
      }
      if (stepCountEl) {
        stepCountEl.textContent = 'Selección lista';
      }
      document.querySelectorAll('[data-step-indicator]').forEach((item) => {
        item.classList.remove('is-active');
        item.classList.add('is-done');
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        state.advisorStep = 1;
        state.advisorAnswers = { momento: '', intensidad: '', notas: '' };
        if (resultsBox) resultsBox.hidden = true;
        form.hidden = false;
        updateStepView();
      });
    }

    updateStepView();
  }

  /* =========================================================
     INICIALIZACIÓN
  ========================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    initPhotoSlots();
    initHeroParallax();
    initModal();
    initCatalog();
    initAdvisor();
  });
})();
