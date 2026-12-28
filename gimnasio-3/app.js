(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Horario semanal de ejemplo — Estudio Aire & Centro (Miraflores)
  const sessions = [
    // MAÑANA
    {
      id: 'm-1',
      shift: 'Mañana',
      day: 'Lunes y Miércoles',
      time: '07:15',
      duration: '55 min',
      discipline: 'Pilates Reformer',
      teacher: 'Andrea Salcedo',
      room: 'Sala Norte · Camas',
      price: 62,
      spots: 2,
      capacity: 8
    },
    {
      id: 'm-2',
      shift: 'Mañana',
      day: 'Martes y Jueves',
      time: '08:30',
      duration: '55 min',
      discipline: 'Yoga Flow',
      teacher: 'Mariana Paredes',
      room: 'Sala Sur · Mats',
      price: 52,
      spots: 4,
      capacity: 8
    },
    {
      id: 'm-3',
      shift: 'Mañana',
      day: 'Lunes, Miércoles y Viernes',
      time: '09:45',
      duration: '55 min',
      discipline: 'Barre',
      teacher: 'Sofía León',
      room: 'Sala Sur · Barra',
      price: 54,
      spots: 3,
      capacity: 8
    },
    {
      id: 'm-4',
      shift: 'Mañana',
      day: 'Sábados',
      time: '10:30',
      duration: '50 min',
      discipline: 'Movilidad',
      teacher: 'Diego Alarcón',
      room: 'Sala Sur · Mats',
      price: 48,
      spots: 5,
      capacity: 8
    },
    // TARDE
    {
      id: 't-1',
      shift: 'Tarde',
      day: 'Lunes y Miércoles',
      time: '13:15',
      duration: '50 min',
      discipline: 'Movilidad',
      teacher: 'Diego Alarcón',
      room: 'Sala Sur · Mats',
      price: 48,
      spots: 4,
      capacity: 8
    },
    {
      id: 't-2',
      shift: 'Tarde',
      day: 'Martes y Jueves',
      time: '15:30',
      duration: '55 min',
      discipline: 'Pilates Reformer',
      teacher: 'Andrea Salcedo',
      room: 'Sala Norte · Camas',
      price: 62,
      spots: 3,
      capacity: 8
    },
    {
      id: 't-3',
      shift: 'Tarde',
      day: 'Lunes y Viernes',
      time: '16:45',
      duration: '55 min',
      discipline: 'Yoga Flow',
      teacher: 'Mariana Paredes',
      room: 'Sala Sur · Mats',
      price: 52,
      spots: 1,
      capacity: 8
    },
    {
      id: 't-4',
      shift: 'Tarde',
      day: 'Miércoles',
      time: '17:00',
      duration: '55 min',
      discipline: 'Barre',
      teacher: 'Sofía León',
      room: 'Sala Sur · Barra',
      price: 54,
      spots: 0,
      capacity: 8
    },
    // NOCHE (sin Barre en este turno para permitir estado vacío real y útil)
    {
      id: 'n-1',
      shift: 'Noche',
      day: 'Lunes y Miércoles',
      time: '18:30',
      duration: '55 min',
      discipline: 'Pilates Reformer',
      teacher: 'Andrea Salcedo',
      room: 'Sala Norte · Camas',
      price: 62,
      spots: 2,
      capacity: 8
    },
    {
      id: 'n-2',
      shift: 'Noche',
      day: 'Martes y Jueves',
      time: '19:15',
      duration: '55 min',
      discipline: 'Yoga Flow',
      teacher: 'Mariana Paredes',
      room: 'Sala Sur · Mats',
      price: 52,
      spots: 3,
      capacity: 8
    },
    {
      id: 'n-3',
      shift: 'Noche',
      day: 'Lunes a Jueves',
      time: '20:15',
      duration: '50 min',
      discipline: 'Movilidad',
      teacher: 'Diego Alarcón',
      room: 'Sala Sur · Mats',
      price: 48,
      spots: 5,
      capacity: 8
    }
  ];

  const state = {
    shift: 'Mañana',
    discipline: 'Todas',
    selectedSessionId: 'm-1'
  };

  // Referencias DOM
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.getElementById('nav-principal');
  const shiftTabs = Array.from(document.querySelectorAll('.shift-tab'));
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const schedulePanel = document.getElementById('panel-horario');
  const scheduleSummary = document.getElementById('schedule-summary');
  const scheduleList = document.getElementById('schedule-list');
  const scheduleEmpty = document.getElementById('schedule-empty');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  const bookingSelection = document.getElementById('booking-selection');
  const bookingForm = document.getElementById('booking-form');
  const bookingLoading = document.getElementById('booking-loading');
  const bookingConfirmed = document.getElementById('booking-confirmed');
  const confirmedTitle = document.getElementById('confirmed-title');
  const confirmedDetails = document.getElementById('confirmed-details');
  const newBookingBtn = document.getElementById('new-booking-btn');
  const formAlert = document.getElementById('form-alert');

  const inputNombre = document.getElementById('input-nombre');
  const inputCorreo = document.getElementById('input-correo');
  const inputTelefono = document.getElementById('input-telefono');
  const selectModalidad = document.getElementById('select-modalidad');
  const inputNota = document.getElementById('input-nota');

  const errorNombre = document.getElementById('error-nombre');
  const errorCorreo = document.getElementById('error-correo');
  const errorTelefono = document.getElementById('error-telefono');

  // Menú móvil accesible
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú de navegación' : 'Cerrar menú de navegación');
      siteNav.classList.toggle('is-open', !isOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  function getSessionById(id) {
    return sessions.find((item) => item.id === id) || null;
  }

  function getFilteredSessions() {
    return sessions.filter((item) => {
      const matchShift = item.shift === state.shift;
      const matchDiscipline = state.discipline === 'Todas' || item.discipline === state.discipline;
      return matchShift && matchDiscipline;
    });
  }

  function spotLabel(spots) {
    if (spots <= 0) return 'Sin cupos · Completo';
    if (spots === 1) return 'Último mat libre';
    return `${spots} cupos disponibles`;
  }

  function renderBookingSelection() {
    const selected = getSessionById(state.selectedSessionId);
    if (!selected) {
      bookingSelection.innerHTML =
        '<p class="booking-empty-hint">Selecciona una clase del horario para separar tu mat o cama aquí mismo.</p>';
      return;
    }

    bookingSelection.innerHTML = `
      <div class="selected-class-summary">
        <strong>${selected.discipline} · ${selected.time}</strong>
        <span>${selected.day} (${selected.shift}) · ${selected.teacher}</span>
        <span>${selected.room} · Tarifa suelta S/ ${selected.price}</span>
      </div>
    `;
  }

  function renderSchedule(animate = false) {
    const filtered = getFilteredSessions();

    const applyDOM = () => {
      scheduleList.innerHTML = '';

      if (filtered.length === 0) {
        scheduleEmpty.hidden = false;
        scheduleSummary.textContent = `Turno ${state.shift} · ${state.discipline}: 0 sesiones`;
        return;
      }

      scheduleEmpty.hidden = true;
      const labelDisc = state.discipline === 'Todas' ? 'todas las disciplinas' : state.discipline;
      scheduleSummary.textContent = `Turno ${state.shift} · ${filtered.length} ${
        filtered.length === 1 ? 'sesión' : 'sesiones'
      } en ${labelDisc}`;

      const fragment = document.createDocumentFragment();

      filtered.forEach((item) => {
        const card = document.createElement('article');
        const isSelected = item.id === state.selectedSessionId;
        const isFull = item.spots <= 0;

        card.className = `session-card${isSelected ? ' is-selected' : ''}`;

        const spotClass = isFull
          ? 'spot-pill spot-pill--full'
          : item.spots <= 2
            ? 'spot-pill spot-pill--low'
            : 'spot-pill';

        card.innerHTML = `
          <div class="session-main">
            <div class="session-time-row">
              <span class="session-day">${item.day}</span>
              <span>${item.time} · ${item.duration}</span>
              <span>${item.room}</span>
            </div>
            <h3 class="session-title">${item.discipline}</h3>
            <p class="session-teacher">Con ${item.teacher}</p>
          </div>
          <div class="session-side">
            <div class="session-pricing">
              <span class="session-price">S/ ${item.price}</span>
              <span class="${spotClass}">${spotLabel(item.spots)}</span>
            </div>
            <button
              type="button"
              class="btn-select-session"
              data-session-id="${item.id}"
              ${isFull ? 'disabled' : ''}
            >
              ${isFull ? 'Completo' : isSelected ? 'Seleccionada' : 'Elegir horario'}
            </button>
          </div>
        `;

        fragment.appendChild(card);
      });

      scheduleList.appendChild(fragment);
    };

    if (!animate || prefersReducedMotion.matches) {
      applyDOM();
      return;
    }

    scheduleList.classList.add('is-transitioning');
    window.setTimeout(() => {
      applyDOM();
      requestAnimationFrame(() => {
        scheduleList.classList.remove('is-transitioning');
      });
    }, 150);
  }

  // Cambio de turno (Mañana / Tarde / Noche)
  shiftTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextShift = tab.dataset.shift;
      if (!nextShift || nextShift === state.shift) return;

      state.shift = nextShift;
      shiftTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (schedulePanel) {
        schedulePanel.setAttribute('aria-labelledby', tab.id);
      }

      renderSchedule(true);
    });
  });

  // Filtro por disciplina
  function setDisciplineFilter(discipline, animate = true) {
    state.discipline = discipline;
    filterChips.forEach((chip) => {
      const active = chip.dataset.discipline === discipline;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    renderSchedule(animate);
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      setDisciplineFilter(chip.dataset.discipline || 'Todas', true);
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      setDisciplineFilter('Todas', true);
    });
  }

  // Selección de sesión en la lista
  scheduleList.addEventListener('click', (event) => {
    const btn = event.target.closest('.btn-select-session');
    if (!btn || btn.disabled) return;

    const sessionId = btn.dataset.sessionId;
    if (!sessionId) return;

    state.selectedSessionId = sessionId;
    renderSchedule(false);
    renderBookingSelection();

    // Si estaba en vista de confirmación, volver al formulario para la nueva selección
    bookingConfirmed.hidden = true;
    bookingLoading.hidden = true;
    bookingForm.hidden = false;
    formAlert.hidden = true;

    if (window.innerWidth < 920) {
      document.getElementById('reserva-mat')?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  });

  // Botones "Ver horarios" desde tarjetas de disciplinas
  document.querySelectorAll('[data-jump-discipline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetDisc = btn.dataset.jumpDiscipline;
      if (!targetDisc) return;

      // Asegurar que el turno actual tenga al menos una clase de esa disciplina
      const hasInCurrentShift = sessions.some(
        (s) => s.shift === state.shift && s.discipline === targetDisc
      );

      if (!hasInCurrentShift) {
        const firstMatch = sessions.find((s) => s.discipline === targetDisc);
        if (firstMatch) {
          state.shift = firstMatch.shift;
          shiftTabs.forEach((t) => {
            const active = t.dataset.shift === state.shift;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
          });
        }
      }

      setDisciplineFilter(targetDisc, true);
      document.getElementById('horarios')?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });

  // Botones de paquetes y clase de prueba
  document.querySelectorAll('[data-choose-pack]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const packValue = btn.dataset.choosePack;
      if (packValue && selectModalidad) {
        selectModalidad.value = packValue;
      }
      bookingConfirmed.hidden = true;
      bookingForm.hidden = false;
      document.getElementById('reserva-mat')?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      inputNombre?.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll('[data-select-trial]').forEach((link) => {
    link.addEventListener('click', () => {
      if (selectModalidad) {
        selectModalidad.value = 'Clase de prueba · S/ 45';
      }
      bookingConfirmed.hidden = true;
      bookingForm.hidden = false;
    });
  });

  // Validación del formulario de reserva
  function setFieldError(input, errorEl, message) {
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateForm() {
    let valid = true;
    formAlert.hidden = true;

    const selected = getSessionById(state.selectedSessionId);
    if (!selected || selected.spots <= 0) {
      formAlert.textContent = 'Elige primero una sesión con cupos disponibles en el horario.';
      formAlert.hidden = false;
      valid = false;
    }

    const nombre = inputNombre.value.trim();
    if (nombre.length < 3) {
      setFieldError(inputNombre, errorNombre, 'Escribe tu nombre completo (mínimo 3 letras).');
      valid = false;
    } else {
      setFieldError(inputNombre, errorNombre, '');
    }

    const correo = inputCorreo.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(correo)) {
      setFieldError(inputCorreo, errorCorreo, 'Ingresa un correo con formato válido.');
      valid = false;
    } else {
      setFieldError(inputCorreo, errorCorreo, '');
    }

    const digits = inputTelefono.value.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 11) {
      setFieldError(inputTelefono, errorTelefono, 'Ingresa un teléfono de 7 a 11 dígitos.');
      valid = false;
    } else {
      setFieldError(inputTelefono, errorTelefono, '');
    }

    return valid;
  }

  [inputNombre, inputCorreo, inputTelefono].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        validateForm();
      }
    });
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const selected = getSessionById(state.selectedSessionId);
    if (!selected) return;

    bookingForm.hidden = true;
    bookingConfirmed.hidden = true;
    bookingLoading.hidden = false;

    const delay = prefersReducedMotion.matches ? 120 : 480;

    window.setTimeout(() => {
      // Descontar un cupo demostrativo en memoria
      selected.spots = Math.max(0, selected.spots - 1);
      renderSchedule(false);
      renderBookingSelection();

      const code = `AC-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const nombre = inputNombre.value.trim();
      const modalidad = selectModalidad.value;
      const nota = inputNota.value.trim();

      confirmedTitle.textContent = `${nombre}, tu mat quedó separado`;
      confirmedDetails.innerHTML = '';
      const rows = [
        ['Código', code],
        ['Clase', selected.discipline],
        ['Horario', `${selected.day} · ${selected.time}`],
        ['Sala', selected.room],
        ['Modalidad', modalidad]
      ];
      if (nota) rows.push(['Nota', nota]);

      rows.forEach(([label, value]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        confirmedDetails.appendChild(row);
      });

      bookingLoading.hidden = true;
      bookingConfirmed.hidden = false;
    }, delay);
  });

  if (newBookingBtn) {
    newBookingBtn.addEventListener('click', () => {
      bookingForm.reset();
      bookingConfirmed.hidden = true;
      bookingForm.hidden = false;
      formAlert.hidden = true;
      inputNombre.focus();
    });
  }

  // Inicialización
  renderSchedule(false);
  renderBookingSelection();
})();
