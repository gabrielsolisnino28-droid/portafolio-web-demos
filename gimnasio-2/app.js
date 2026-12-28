(() => {
  'use strict';

  /* 1. Navegación móvil accesible */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('nav-principal');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      });
    });
  }

  /* 2. Animación inicial por GPU de barras de aforo (respetando prefers-reduced-motion) */
  const aforoBars = document.getElementById('aforo-bars');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (aforoBars && !prefersReducedMotion) {
    aforoBars.classList.add('is-pending');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        aforoBars.classList.remove('is-pending');
      });
    });
  }

  /* 3. Selector de objetivo -> destaca plan ideal en S/ */
  const goalConfig = {
    fuerza: {
      plan: 'trimestral',
      planLabel: 'Trimestral (S/ 420 / 3 meses)',
      badge: 'Recomendado para Fuerza',
      summary:
        'Para ganar fuerza en básicos, el Plan Trimestral cubre un ciclo completo de 12 semanas con dos evaluaciones de técnica en rack.'
    },
    masa: {
      plan: 'anual',
      planLabel: 'Anual (S/ 1,440 / 12 meses)',
      badge: 'Recomendado para Masa muscular',
      summary:
        'Ganar masa muscular exige constancia todo el año. El Plan Anual baja tu cuota a S/ 120 al mes e incluye bloques de hipertrofia y control bimestral.'
    },
    recomposicion: {
      plan: 'mensual',
      planLabel: 'Mensual (S/ 165/mes)',
      badge: 'Recomendado para Recomposición',
      summary:
        'Para iniciar recomposición corporal sin amarres, el Plan Mensual te da rutina de 4 días, evaluación de medidas y libertad para renovar mes a mes.'
    }
  };

  const defaultBadges = {
    mensual: 'Ideal para Recomposición',
    trimestral: 'Ideal para Fuerza',
    anual: 'Ideal para Masa muscular'
  };

  const goalButtons = document.querySelectorAll('.goal-btn');
  const planCards = document.querySelectorAll('.plan-card');
  const recommendationText = document.getElementById('goal-recommendation-text');
  const selectedPlanNote = document.getElementById('selected-plan-note');
  const goalSelect = document.getElementById('objetivo-select');

  let activePlanLabel = goalConfig.fuerza.planLabel;

  function applyGoal(goalKey) {
    const config = goalConfig[goalKey];
    if (!config) return;

    goalButtons.forEach((btn) => {
      const active = btn.dataset.goal === goalKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    planCards.forEach((card) => {
      const planKey = card.dataset.plan;
      const isMatch = planKey === config.plan;
      card.classList.toggle('is-recommended', isMatch);

      const badge = card.querySelector('.plan-badge');
      if (badge) {
        badge.textContent = isMatch ? config.badge : defaultBadges[planKey];
      }

      const cta = card.querySelector('.plan-cta');
      if (cta) {
        cta.classList.toggle('btn-primary', isMatch);
        cta.classList.toggle('btn-secondary', !isMatch);
      }
    });

    if (recommendationText) {
      recommendationText.textContent = config.summary;
    }

    activePlanLabel = config.planLabel;
    if (selectedPlanNote) {
      selectedPlanNote.textContent = `Plan de interés: ${activePlanLabel}`;
    }

    if (goalSelect && goalSelect.value !== goalKey) {
      goalSelect.value = goalKey;
    }
  }

  goalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyGoal(btn.dataset.goal);
    });
  });

  /* Selección directa desde tarjeta de plan hacia el formulario */
  document.querySelectorAll('.plan-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.dataset.selectPlan;
      if (label && selectedPlanNote) {
        activePlanLabel = label;
        selectedPlanNote.textContent = `Plan de interés: ${activePlanLabel}`;
      }
      const formSection = document.getElementById('pase-prueba');
      const nameInput = document.getElementById('nombre');
      if (formSection) {
        formSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 350);
      }
    });
  });

  if (goalSelect) {
    goalSelect.addEventListener('change', (event) => {
      applyGoal(event.target.value);
    });
  }

  /* 4. Formulario de pase de prueba gratuito demostrativo */
  const trialForm = document.getElementById('trial-form');
  const formFeedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');
  const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  const resetBtn = document.getElementById('reset-btn');

  const fields = {
    nombre: {
      input: document.getElementById('nombre'),
      error: document.getElementById('error-nombre')
    },
    telefono: {
      input: document.getElementById('telefono'),
      error: document.getElementById('error-telefono')
    },
    correo: {
      input: document.getElementById('correo'),
      error: document.getElementById('error-correo')
    },
    franja: {
      input: document.getElementById('franja-select'),
      error: document.getElementById('error-franja')
    }
  };

  function setFieldError(key, message) {
    const field = fields[key];
    if (!field || !field.input || !field.error) return;
    field.error.textContent = message;
    field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function clearAllErrors() {
    Object.keys(fields).forEach((key) => setFieldError(key, ''));
  }

  function setEmptyState() {
    clearAllErrors();
    if (formFeedback) {
      formFeedback.className = 'form-feedback';
      formFeedback.setAttribute('role', 'status');
      formFeedback.innerHTML =
        '<p class="feedback-empty">Completa tus datos para generar tu pase de prueba de ejemplo al instante.</p>';
    }
  }

  function validateForm() {
    clearAllErrors();
    let firstInvalid = null;
    const errors = [];

    const nombreVal = fields.nombre.input.value.trim();
    if (nombreVal.length < 3) {
      setFieldError('nombre', 'Ingresa tu nombre y apellido (mínimo 3 letras).');
      errors.push('nombre');
      firstInvalid = firstInvalid || fields.nombre.input;
    }

    const phoneDigits = fields.telefono.input.value.replace(/\D/g, '');
    if (phoneDigits.length !== 9) {
      setFieldError('telefono', 'Ingresa un celular de 9 dígitos (ej. 900 123 456).');
      errors.push('celular');
      firstInvalid = firstInvalid || fields.telefono.input;
    }

    const emailVal = fields.correo.input.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError('correo', 'Ingresa un correo electrónico válido.');
      errors.push('correo');
      firstInvalid = firstInvalid || fields.correo.input;
    }

    const franjaVal = fields.franja.input.value;
    if (!franjaVal) {
      setFieldError('franja', 'Elige la franja en la que deseas asistir.');
      errors.push('franja horaria');
      firstInvalid = firstInvalid || fields.franja.input;
    }

    if (errors.length > 0) {
      if (formFeedback) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.setAttribute('role', 'alert');
        formFeedback.innerHTML = `<p>Revisa los campos marcados (${errors.join(', ')}) antes de reservar tu pase.</p>`;
      }
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return false;
    }

    return true;
  }

  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;
    input.addEventListener('input', () => setFieldError(key, ''));
    input.addEventListener('change', () => setFieldError(key, ''));
  });

  if (trialForm && submitBtn && submitLabel && formFeedback) {
    trialForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) return;

      // Estado de carga breve
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      submitLabel.textContent = 'Generando pase...';

      formFeedback.className = 'form-feedback is-loading';
      formFeedback.setAttribute('role', 'status');
      formFeedback.innerHTML = '<p>Verificando disponibilidad en la franja seleccionada...</p>';

      const nombre = fields.nombre.input.value.trim();
      const franja = fields.franja.input.value;
      const goalText = goalSelect ? goalSelect.options[goalSelect.selectedIndex].text : 'Fuerza';
      const delay = prefersReducedMotion ? 120 : 650;

      setTimeout(() => {
        const codeNum = Math.floor(100 + Math.random() * 900);
        const passCode = `CFB-LINCE-${codeNum}`;

        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('aria-busy');
        submitLabel.textContent = 'Reservar pase gratuito';

        formFeedback.className = 'form-feedback is-success';
        formFeedback.setAttribute('role', 'status');
        formFeedback.innerHTML = `
          <p><strong>Pase de muestra listo para ${escapeHtml(nombre)}.</strong></p>
          <p>Franja: ${escapeHtml(franja)} · Objetivo: ${escapeHtml(goalText)} · ${escapeHtml(activePlanLabel)}</p>
          <span class="pass-code">${passCode}</span>
        `;
      }, delay);
    });
  }

  if (resetBtn && trialForm) {
    resetBtn.addEventListener('click', () => {
      trialForm.reset();
      applyGoal('fuerza');
      setEmptyState();
    });
  }

  function escapeHtml(value) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
