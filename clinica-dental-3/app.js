(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     Datos referenciales de planes dentales (Soles - S/)
     -------------------------------------------------------------------------- */
  const PLANS = {
    evaluacion: {
      name: 'Evaluación integral',
      total: 180,
      duration: '1 cita (45 min)',
      includes: 'Examen clínico, escaneo intraoral 3D e informe escrito'
    },
    implante: {
      name: 'Implante unitario',
      total: 3600,
      duration: '3 a 4 meses (en fases)',
      includes: 'Implante de titanio, pilar protésico y corona de zirconio'
    },
    carillas: {
      name: 'Carillas estéticas (x6)',
      total: 4800,
      duration: '2 a 3 semanas (3 citas)',
      includes: 'Diseño digital, prueba estética en boca y 6 láminas cerámicas'
    },
    ortodoncia: {
      name: 'Ortodoncia cerámica',
      total: 5400,
      duration: '14 a 18 meses',
      includes: 'Estudio 3D, brackets estéticos, controles y contención'
    }
  };

  const PHASE_NAMES = ['Diagnóstico', 'Planificación', 'Procedimiento', 'Control'];

  const state = {
    plan: 'implante',
    term: 6,
    activePhase: 0
  };

  const formatSoles = (value, decimals = 2) => {
    return `S/ ${value.toLocaleString('es-PE', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  };

  /* --------------------------------------------------------------------------
     Navegación móvil accesible
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('navegacion-principal');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     Sincronización de calculadora rápida (Hero) y calculadora principal
     -------------------------------------------------------------------------- */
  const quickPlanSelect = document.getElementById('quick-plan');
  const quickTermButtons = document.querySelectorAll('[data-quick-term]');
  const quickMonthlyEl = document.getElementById('quick-monthly');
  const quickTotalEl = document.getElementById('quick-total');

  const planButtons = document.querySelectorAll('[data-plan]');
  const termButtons = document.querySelectorAll('[data-term]');
  const calcMonthlyEl = document.getElementById('calc-monthly');
  const calcTermBadgeEl = document.getElementById('calc-term-badge');
  const calcPlanNameEl = document.getElementById('calc-plan-name');
  const calcTotalEl = document.getElementById('calc-total');
  const calcDurationEl = document.getElementById('calc-duration');
  const calcIncludesEl = document.getElementById('calc-includes');
  const formPlanSummaryEl = document.getElementById('form-plan-summary');

  function renderCalculator() {
    const planData = PLANS[state.plan] || PLANS.implante;
    const monthly = planData.total / state.term;
    const quickDecimals = Number.isInteger(monthly) ? 0 : 2;

    if (quickPlanSelect && quickPlanSelect.value !== state.plan) {
      quickPlanSelect.value = state.plan;
    }

    quickTermButtons.forEach((btn) => {
      const active = Number(btn.dataset.quickTerm) === state.term;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    if (quickMonthlyEl) quickMonthlyEl.textContent = formatSoles(monthly, quickDecimals);
    if (quickTotalEl) quickTotalEl.textContent = formatSoles(planData.total, 0);

    planButtons.forEach((btn) => {
      const selected = btn.dataset.plan === state.plan;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
    });

    termButtons.forEach((btn) => {
      const active = Number(btn.dataset.term) === state.term;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    if (calcMonthlyEl) calcMonthlyEl.textContent = formatSoles(monthly, 2);
    if (calcTermBadgeEl) calcTermBadgeEl.textContent = `${state.term} cuotas sin interés`;
    if (calcPlanNameEl) calcPlanNameEl.textContent = planData.name;
    if (calcTotalEl) calcTotalEl.textContent = formatSoles(planData.total, 2);
    if (calcDurationEl) calcDurationEl.textContent = planData.duration;
    if (calcIncludesEl) calcIncludesEl.textContent = planData.includes;
    if (formPlanSummaryEl) {
      formPlanSummaryEl.textContent = `${planData.name} · ${state.term} cuotas de ${formatSoles(monthly, 2)}`;
    }
  }

  if (quickPlanSelect) {
    quickPlanSelect.addEventListener('change', (e) => {
      state.plan = e.target.value;
      renderCalculator();
    });
  }

  quickTermButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.term = Number(btn.dataset.quickTerm);
      renderCalculator();
    });
  });

  planButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plan = btn.dataset.plan;
      renderCalculator();
    });
  });

  termButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.term = Number(btn.dataset.term);
      renderCalculator();
    });
  });

  // Botones de tarjetas de especialidades que preseleccionan el plan
  document.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPlan = btn.dataset.selectPlan;
      if (PLANS[targetPlan]) {
        state.plan = targetPlan;
        renderCalculator();
        const calcSection = document.getElementById('calculadora');
        if (calcSection) {
          calcSection.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     Selector interactivo de fases con indicador animado por transform
     -------------------------------------------------------------------------- */
  const tablist = document.getElementById('phase-tablist');
  const indicator = document.getElementById('phase-indicator');
  const phaseTabs = Array.from(document.querySelectorAll('.phase-tab'));
  const phasePanels = Array.from(document.querySelectorAll('.phase-panel'));
  const scanCaptionPhase = document.getElementById('scan-caption-phase');

  function positionPhaseIndicator(index) {
    if (!tablist || !indicator || !phaseTabs[index]) return;
    const activeTab = phaseTabs[index];
    const listRect = tablist.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();

    if (listRect.width === 0 || listRect.height === 0) return;

    const offsetX = tabRect.left - listRect.left;
    const offsetY = tabRect.top - listRect.top;
    const scaleX = tabRect.width / listRect.width;
    const scaleY = tabRect.height / listRect.height;

    indicator.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scaleX}, ${scaleY})`;
  }

  function setActivePhase(index, moveFocus = false) {
    state.activePhase = index;

    phaseTabs.forEach((tab, idx) => {
      const isSelected = idx === index;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      if (isSelected && moveFocus) {
        tab.focus();
      }
    });

    phasePanels.forEach((panel, idx) => {
      const isActive = idx === index;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    if (scanCaptionPhase) {
      scanCaptionPhase.textContent = `Fase activa: ${PHASE_NAMES[index] || ''}`;
    }

    positionPhaseIndicator(index);
  }

  phaseTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setActivePhase(idx));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        setActivePhase((idx + 1) % phaseTabs.length, true);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActivePhase((idx - 1 + phaseTabs.length) % phaseTabs.length, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setActivePhase(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        setActivePhase(phaseTabs.length - 1, true);
      }
    });
  });

  window.addEventListener('resize', () => {
    positionPhaseIndicator(state.activePhase);
  });

  /* --------------------------------------------------------------------------
     Solicitud de evaluación demostrativa (estados: vacío, validación, carga, éxito)
     -------------------------------------------------------------------------- */
  const form = document.getElementById('eval-form');
  const submitBtn = document.getElementById('submit-btn');
  const resetBtn = document.getElementById('reset-btn');
  const formAlert = document.getElementById('form-alert');
  const emptyCard = document.getElementById('booking-empty');
  const successCard = document.getElementById('booking-success');
  const confirmCode = document.getElementById('confirm-code');
  const confirmMessage = document.getElementById('confirm-message');
  const confirmPlan = document.getElementById('confirm-plan');
  const confirmShift = document.getElementById('confirm-shift');
  const newRequestBtn = document.getElementById('new-request-btn');

  const fields = {
    name: {
      input: document.getElementById('patient-name'),
      error: document.getElementById('error-name'),
      validate: (val) => val.trim().length >= 3 ? '' : 'Ingresa tu nombre completo (mínimo 3 caracteres).'
    },
    phone: {
      input: document.getElementById('patient-phone'),
      error: document.getElementById('error-phone'),
      validate: (val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length >= 7 && digits.length <= 12 ? '' : 'Ingresa un teléfono de referencia válido (7 a 12 dígitos).';
      }
    },
    email: {
      input: document.getElementById('patient-email'),
      error: document.getElementById('error-email'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Ingresa un correo electrónico válido.'
    },
    shift: {
      input: document.getElementById('patient-shift'),
      error: document.getElementById('error-shift'),
      validate: (val) => val ? '' : 'Selecciona una franja horaria preferida.'
    }
  };

  function clearFieldErrors() {
    Object.values(fields).forEach(({ input, error }) => {
      if (input) input.removeAttribute('aria-invalid');
      if (error) error.textContent = '';
    });
    if (formAlert) {
      formAlert.hidden = true;
      formAlert.textContent = '';
    }
  }

  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        const msg = validate(input.value);
        if (!msg) {
          input.removeAttribute('aria-invalid');
          if (error) error.textContent = '';
        }
      }
    });
  });

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle('is-loading', isLoading);
    const label = submitBtn.querySelector('.btn__label');
    if (label) {
      label.textContent = isLoading ? 'Registrando solicitud...' : 'Solicitar evaluación de muestra';
    }
  }

  function resetBookingView() {
    if (form) form.reset();
    clearFieldErrors();
    if (successCard) successCard.hidden = true;
    if (emptyCard) emptyCard.hidden = false;
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetBookingView);
  }

  if (newRequestBtn) {
    newRequestBtn.addEventListener('click', () => {
      resetBookingView();
      if (fields.name.input) fields.name.input.focus();
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFieldErrors();

      let firstInvalid = null;
      let errorCount = 0;

      Object.values(fields).forEach(({ input, error, validate }) => {
        if (!input) return;
        const msg = validate(input.value);
        if (msg) {
          errorCount += 1;
          input.setAttribute('aria-invalid', 'true');
          if (error) error.textContent = msg;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (errorCount > 0) {
        if (formAlert) {
          formAlert.textContent = `Revisa los ${errorCount} campos marcados antes de enviar tu solicitud demostrativa.`;
          formAlert.hidden = false;
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      setLoading(true);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = reducedMotion ? 150 : 600;

      window.setTimeout(() => {
        const planData = PLANS[state.plan] || PLANS.implante;
        const monthly = planData.total / state.term;
        const randomCode = `#ON-${Math.floor(1000 + Math.random() * 8999)}`;

        if (confirmCode) confirmCode.textContent = randomCode;
        if (confirmMessage) {
          confirmMessage.textContent = `Gracias, ${fields.name.input.value.trim()}. Hemos generado una constancia demostrativa para tu evaluación en San Borja.`;
        }
        if (confirmPlan) {
          confirmPlan.textContent = `${planData.name} · ${state.term} cuotas de ${formatSoles(monthly, 2)}`;
        }
        if (confirmShift) {
          confirmShift.textContent = fields.shift.input.value;
        }

        setLoading(false);
        if (emptyCard) emptyCard.hidden = true;
        if (successCard) {
          successCard.hidden = false;
          successCard.focus();
        }
      }, delay);
    });
  }

  /* Inicialización */
  renderCalculator();
  setActivePhase(0);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionPhaseIndicator(state.activePhase));
  }
})();
