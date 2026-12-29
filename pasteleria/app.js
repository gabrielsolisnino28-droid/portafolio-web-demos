/* ==========================================================================
   Dulce Miga Pastelería — Lógica interactiva (Catálogo, Configurador y Agenda)
   ========================================================================== */

(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Manejo silencioso de espacios fotográficos cuando aún no existe archivo
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     2. Navegación móvil accesible
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú de navegación');
    }

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Revelado escalonado suave con IntersectionObserver
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Catálogo de tortas por ocasión y tamaño
     ------------------------------------------------------------------------ */
  const CAKES = [
    {
      id: 'frutos-bosque',
      name: 'Vainilla y Frutos del Bosque',
      occasionKey: 'cumpleanos',
      occasionLabel: 'Cumpleaños',
      leadLabel: '48 horas',
      leadTone: 'pistachio',
      desc: 'Bizcocho húmedo de vainilla natural con doble capa de compota de frambuesa y buttercream suave.',
      sizes: [12, 20, 35],
      priceFrom: 123,
      preset: { ocasion: 'Cumpleaños', porciones: '20', bizcocho: 'Vainilla', relleno: 'Frutos rojos', decoracion: 'Clásica' }
    },
    {
      id: 'cacao-olla',
      name: 'Cacao Amazónico y Manjar de Olla',
      occasionKey: 'cumpleanos',
      occasionLabel: 'Cumpleaños',
      leadLabel: '48 horas',
      leadTone: 'pistachio',
      desc: 'Torta clásica de chocolate 60% con manjar casero ligeramente salado y cobertura semiamarga.',
      sizes: [12, 20, 35],
      priceFrom: 117,
      preset: { ocasion: 'Cumpleaños', porciones: '20', bizcocho: 'Cacao', relleno: 'Manjar', decoracion: 'Clásica' }
    },
    {
      id: 'tematica-atelier',
      name: 'Cumpleaños Temática a Pedido',
      occasionKey: 'cumpleanos',
      occasionLabel: 'Cumpleaños',
      leadLabel: '5 días',
      leadTone: 'peach',
      desc: 'Paleta de colores y detalles modelados a mano sobre buttercream ligero, sin exceso de azúcar.',
      sizes: [20, 35],
      priceFrom: 200,
      preset: { ocasion: 'Cumpleaños', porciones: '20', bizcocho: 'Vainilla', relleno: 'Manjar', decoracion: 'Temática' }
    },
    {
      id: 'red-velvet-flores',
      name: 'Red Velvet con Flores Naturales',
      occasionKey: 'aniversario',
      occasionLabel: 'Aniversario',
      leadLabel: '5 días',
      leadTone: 'peach',
      desc: 'Miga aterciopelada de cacao suave, relleno de frutos rojos y ramillete fresco de estación.',
      sizes: [12, 20],
      priceFrom: 179,
      preset: { ocasion: 'Aniversario', porciones: '12', bizcocho: 'Red Velvet', relleno: 'Frutos rojos', decoracion: 'Flores naturales' }
    },
    {
      id: 'zanahoria-maracuya',
      name: 'Zanahoria con Nueces y Maracuyá',
      occasionKey: 'aniversario',
      occasionLabel: 'Aniversario',
      leadLabel: '48 horas',
      leadTone: 'pistachio',
      desc: 'Bizcocho especiado con nueces tostadas y un relleno fresco de crema de maracuyá natural.',
      sizes: [12, 20, 35],
      priceFrom: 140,
      preset: { ocasion: 'Aniversario', porciones: '20', bizcocho: 'Zanahoria', relleno: 'Crema de maracuyá', decoracion: 'Clásica' }
    },
    {
      id: 'nube-bautizo',
      name: 'Torta Nube en Tonos Pastel',
      occasionKey: 'bautizo',
      occasionLabel: 'Bautizo / Baby shower',
      leadLabel: '5 días',
      leadTone: 'peach',
      desc: 'Textura suave en buttercream crema y pistacho, pensada para mesas dulces de bautizo o bienvenida.',
      sizes: [20, 35],
      priceFrom: 215,
      preset: { ocasion: 'Bautizo / Baby shower', porciones: '35', bizcocho: 'Vainilla', relleno: 'Crema de maracuyá', decoracion: 'Temática' }
    },
    {
      id: 'boda-dos-pisos',
      name: 'Dos Pisos con Flores de Estación',
      occasionKey: 'boda',
      occasionLabel: 'Boda / Evento',
      leadLabel: '10 días',
      leadTone: 'berry',
      desc: 'Estructura interna reforzada para 50 porciones reales, acabado liso y flores frescas aisladas.',
      sizes: [50],
      priceFrom: 416,
      preset: { ocasion: 'Boda / Evento', porciones: '50', bizcocho: 'Vainilla', relleno: 'Frutos rojos', decoracion: 'Flores naturales' }
    },
    {
      id: 'evento-ganache',
      name: 'Dos Pisos Cacao y Ganache 60%',
      occasionKey: 'boda',
      occasionLabel: 'Boda / Evento',
      leadLabel: '10 días',
      leadTone: 'berry',
      desc: 'Para bodas civiles o cenas grandes: bizcocho de cacao amazónico con ganache sedoso y acabado clásico.',
      sizes: [50],
      priceFrom: 388,
      preset: { ocasion: 'Boda / Evento', porciones: '50', bizcocho: 'Cacao', relleno: 'Ganache', decoracion: 'Clásica' }
    }
  ];

  /* ------------------------------------------------------------------------
     5. Utilidades de fecha y moneda
     ------------------------------------------------------------------------ */
  function formatPEN(amount) {
    return 'S/ ' + Math.round(amount).toLocaleString('es-PE');
  }

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function addDays(date, days) {
    const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseISODate(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const parts = value.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function formatFriendlyDate(date) {
    return date.toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function diffInDays(fromDate, toDate) {
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.round((toDate.getTime() - fromDate.getTime()) / msPerDay);
  }

  /* ------------------------------------------------------------------------
     6. Configurador de encargo (precio en vivo + validación de anticipación)
     ------------------------------------------------------------------------ */
  const SIZE_PRICES = {
    '12': 105,
    '20': 155,
    '35': 240,
    '50': 360
  };

  const DECORATION_PRICES = {
    'Clásica': 0,
    'Temática': 45,
    'Flores naturales': 38
  };

  function initOrderExperience() {
    const form = document.getElementById('order-form');
    if (!form) return;

    const bizcochoSelect = document.getElementById('select-bizcocho');
    const rellenoSelect = document.getElementById('select-relleno');
    const dateInput = document.getElementById('event-date');
    const dedicatoriaInput = document.getElementById('dedicatoria');
    const entregaSelect = document.getElementById('entrega');
    const dateFeedback = document.getElementById('date-feedback');
    const btnSuggestDate = document.getElementById('btn-suggest-date');
    const btnResetOrder = document.getElementById('btn-reset-order');
    const formError = document.getElementById('form-error');

    const sumOcasion = document.getElementById('sum-ocasion');
    const sumPorciones = document.getElementById('sum-porciones');
    const sumBizcocho = document.getElementById('sum-bizcocho');
    const sumRelleno = document.getElementById('sum-relleno');
    const sumDecoracion = document.getElementById('sum-decoracion');
    const sumFecha = document.getElementById('sum-fecha');
    const sumLeadtime = document.getElementById('sum-leadtime');
    const sumPrice = document.getElementById('sum-price');
    const sumAvailability = document.getElementById('sum-availability');

    let lastPriceText = sumPrice.textContent;
    let priceAnimTimer = null;

    function getCheckedValue(name) {
      const checked = form.querySelector(`input[name="${name}"]:checked`);
      return checked ? checked.value : '';
    }

    function getOrderState() {
      const ocasion = getCheckedValue('ocasion') || 'Cumpleaños';
      const porciones = getCheckedValue('porciones') || '20';
      const bizcochoOption = bizcochoSelect.options[bizcochoSelect.selectedIndex];
      const rellenoOption = rellenoSelect.options[rellenoSelect.selectedIndex];
      const bizcocho = bizcochoSelect.value;
      const relleno = rellenoSelect.value;
      const decoracion = getCheckedValue('decoracion') || 'Clásica';
      const dedicatoria = dedicatoriaInput.value.trim();
      const entrega = entregaSelect.value;
      const rawDate = dateInput.value;

      const basePrice = SIZE_PRICES[porciones] || 155;
      const bizcochoExtra = Number(bizcochoOption.dataset.extra || 0);
      const rellenoExtra = Number(rellenoOption.dataset.extra || 0);
      const decoracionExtra = DECORATION_PRICES[decoracion] || 0;
      const total = basePrice + bizcochoExtra + rellenoExtra + decoracionExtra;

      let minDays = 2;
      let leadText = '48 horas (2 días)';
      if (porciones === '50' || ocasion === 'Boda / Evento') {
        minDays = 10;
        leadText = '10 días (dos pisos / evento)';
      } else if (decoracion === 'Temática' || decoracion === 'Flores naturales') {
        minDays = 5;
        leadText = '5 días';
      }

      const today = getTodayLocal();
      const minDate = addDays(today, minDays);
      const selectedDate = parseISODate(rawDate);

      let dateStatus = 'idle';
      let dateMessage = `Para esta torta necesitas al menos ${leadText}. Primera fecha disponible: ${formatFriendlyDate(minDate)}.`;

      if (selectedDate) {
        const diff = diffInDays(today, selectedDate);
        if (diff < 0) {
          dateStatus = 'error';
          dateMessage = `La fecha elegida ya pasó. La primera fecha disponible es el ${formatFriendlyDate(minDate)}.`;
        } else if (diff < minDays) {
          const faltan = minDays - diff;
          dateStatus = 'error';
          dateMessage = `Esta torta requiere ${minDays} días de anticipación (te ${faltan === 1 ? 'falta 1 día' : `faltan ${faltan} días`}). Primera fecha disponible: ${formatFriendlyDate(minDate)}.`;
        } else {
          dateStatus = 'ok';
          dateMessage = `Fecha disponible: cumple con la anticipación mínima de ${leadText}.`;
        }
      }

      return {
        ocasion,
        porciones,
        bizcocho,
        relleno,
        decoracion,
        dedicatoria,
        entrega,
        total,
        minDays,
        leadText,
        minDate,
        selectedDate,
        dateStatus,
        dateMessage
      };
    }

    function updatePriceWithMotion(nextText) {
      if (nextText === lastPriceText) return;
      lastPriceText = nextText;

      if (REDUCED_MOTION) {
        sumPrice.textContent = nextText;
        return;
      }

      clearTimeout(priceAnimTimer);
      sumPrice.classList.add('is-updating');
      priceAnimTimer = window.setTimeout(() => {
        sumPrice.textContent = nextText;
        sumPrice.classList.remove('is-updating');
      }, 120);
    }

    function renderOrderSummary() {
      const state = getOrderState();

      // Mantener atributo min informativo en el input date (sin impedir escribir para probar validación en vivo)
      dateInput.dataset.minAvailable = toISODate(state.minDate);

      sumOcasion.textContent = state.ocasion;
      sumPorciones.textContent = `${state.porciones} porciones`;
      sumBizcocho.textContent = state.bizcocho;
      sumRelleno.textContent = state.relleno;
      sumDecoracion.textContent = state.decoracion;
      sumLeadtime.textContent = state.leadText;
      sumFecha.textContent = state.selectedDate ? formatFriendlyDate(state.selectedDate) : 'Por elegir';

      updatePriceWithMotion(formatPEN(state.total));

      dateFeedback.dataset.state = state.dateStatus;
      dateFeedback.textContent = state.dateMessage;

      sumAvailability.dataset.state = state.dateStatus;
      sumAvailability.textContent = state.dateMessage;

      if (state.dateStatus === 'ok') {
        formError.hidden = true;
      }
    }

    function applyPreset(preset) {
      const setRadio = (name, value) => {
        const target = form.querySelector(`input[name="${name}"][value="${value}"]`);
        if (target) target.checked = true;
      };

      setRadio('ocasion', preset.ocasion);
      setRadio('porciones', preset.porciones);
      setRadio('decoracion', preset.decoracion);
      bizcochoSelect.value = preset.bizcocho;
      rellenoSelect.value = preset.relleno;

      renderOrderSummary();

      const encargoSection = document.getElementById('encargo');
      if (encargoSection) {
        encargoSection.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
      }
    }

    form.addEventListener('change', renderOrderSummary);
    dateInput.addEventListener('input', renderOrderSummary);

    btnSuggestDate.addEventListener('click', () => {
      const state = getOrderState();
      dateInput.value = toISODate(state.minDate);
      renderOrderSummary();
      dateInput.focus();
    });

    btnResetOrder.addEventListener('click', () => {
      form.reset();
      dateInput.value = '';
      formError.hidden = true;
      renderOrderSummary();
    });

    /* Modal accesible de confirmación de ejemplo */
    const modalBackdrop = document.getElementById('order-modal');
    const modalSummaryBody = document.getElementById('modal-summary-body');
    const modalCloseX = document.getElementById('modal-close-x');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const btnSampleInquiry = document.getElementById('btn-sample-inquiry');
    let lastFocusedEl = null;

    function openModal(state) {
      lastFocusedEl = document.activeElement;

      const rows = [
        ['Ocasión', state.ocasion],
        ['Tamaño', `${state.porciones} porciones`],
        ['Bizcocho', state.bizcocho],
        ['Relleno', state.relleno],
        ['Decoración', state.decoracion],
        ['Anticipación requerida', state.leadText],
        ['Fecha del evento', state.selectedDate ? formatFriendlyDate(state.selectedDate) : `Sin fecha (sugerida desde ${formatFriendlyDate(state.minDate)})`],
        ['Entrega', state.entrega],
        ['Dedicatoria', state.dedicatoria || 'Sin dedicatoria'],
        ['Precio referencial', `${formatPEN(state.total)} (adelanto 50%: ${formatPEN(state.total / 2)})`]
      ];

      const dl = document.createElement('dl');
      dl.className = 'modal-dl';
      rows.forEach(([label, value]) => {
        const wrap = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        wrap.appendChild(dt);
        wrap.appendChild(dd);
        dl.appendChild(wrap);
      });

      modalSummaryBody.replaceChildren(dl);
      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      modalCloseBtn.focus();
    }

    function closeModal() {
      modalBackdrop.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }

    modalCloseX.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modalBackdrop.hidden) {
        closeModal();
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const state = getOrderState();

      if (!state.selectedDate) {
        formError.textContent = `Selecciona la fecha de tu evento antes de continuar (disponible desde el ${formatFriendlyDate(state.minDate)}).`;
        formError.hidden = false;
        dateInput.focus();
        return;
      }

      if (state.dateStatus === 'error') {
        formError.textContent = state.dateMessage;
        formError.hidden = false;
        dateInput.focus();
        return;
      }

      formError.hidden = true;
      openModal(state);
    });

    if (btnSampleInquiry) {
      btnSampleInquiry.addEventListener('click', () => {
        openModal(getOrderState());
      });
    }

    /* Inicializar fecha por defecto sugerida en blanco para que el usuario pruebe, o mostrar guía inicial */
    renderOrderSummary();

    return { applyPreset };
  }

  /* ------------------------------------------------------------------------
     7. Render y filtrado del catálogo
     ------------------------------------------------------------------------ */
  function initCatalog(orderApi) {
    const grid = document.getElementById('catalog-grid');
    const status = document.getElementById('catalog-status');
    const emptyBox = document.getElementById('catalog-empty');
    const resetBtn = document.getElementById('catalog-reset-btn');
    const chips = document.querySelectorAll('.filter-chip');
    const sizeSelect = document.getElementById('catalog-size-select');

    if (!grid || !chips.length) return;

    let activeOccasion = 'todas';
    let activeSize = 'todas';

    function renderCatalog() {
      const filtered = CAKES.filter((cake) => {
        const matchOccasion = activeOccasion === 'todas' || cake.occasionKey === activeOccasion;
        const matchSize = activeSize === 'todas' || cake.sizes.includes(Number(activeSize));
        return matchOccasion && matchSize;
      });

      grid.replaceChildren();

      if (!filtered.length) {
        emptyBox.hidden = false;
        status.textContent = '0 tortas coinciden con los filtros seleccionados.';
        return;
      }

      emptyBox.hidden = true;
      status.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'torta' : 'tortas'} por encargo.`;

      filtered.forEach((cake) => {
        const card = document.createElement('article');
        card.className = 'cake-card';

        const sizesText = cake.sizes.map((s) => `${s} porciones`).join(' · ');

        card.innerHTML = `
          <div>
            <div class="cake-card__top">
              <span class="cake-card__occasion">${cake.occasionLabel}</span>
              <span class="pill pill--${cake.leadTone}">Anticipación: ${cake.leadLabel}</span>
            </div>
            <h3 class="cake-card__title">${cake.name}</h3>
            <p class="cake-card__desc">${cake.desc}</p>
            <div class="cake-card__specs">
              <span class="spec-tag">${sizesText}</span>
            </div>
          </div>
          <div class="cake-card__footer">
            <div class="cake-card__price">
              <span>Referencial desde</span>
              <strong>${formatPEN(cake.priceFrom)}</strong>
            </div>
            <button type="button" class="btn btn--secondary btn--sm" data-preset-id="${cake.id}">
              Usar como base
            </button>
          </div>
        `;

        const presetBtn = card.querySelector('[data-preset-id]');
        presetBtn.addEventListener('click', () => {
          if (orderApi && typeof orderApi.applyPreset === 'function') {
            orderApi.applyPreset(cake.preset);
          }
        });

        grid.appendChild(card);
      });
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeOccasion = chip.dataset.occasion || 'todas';
        chips.forEach((btn) => {
          const isCurrent = btn === chip;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-pressed', String(isCurrent));
        });
        renderCatalog();
      });
    });

    if (sizeSelect) {
      sizeSelect.addEventListener('change', () => {
        activeSize = sizeSelect.value;
        renderCatalog();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeOccasion = 'todas';
        activeSize = 'todas';
        if (sizeSelect) sizeSelect.value = 'todas';
        chips.forEach((btn) => {
          const isAll = btn.dataset.occasion === 'todas';
          btn.classList.toggle('is-active', isAll);
          btn.setAttribute('aria-pressed', String(isAll));
        });
        renderCatalog();
      });
    }

    renderCatalog();
  }

  /* Inicialización general */
  document.addEventListener('DOMContentLoaded', () => {
    initPhotoSlots();
    initMobileNav();
    initScrollReveal();
    const orderApi = initOrderExperience();
    initCatalog(orderApi);
  });
})();
