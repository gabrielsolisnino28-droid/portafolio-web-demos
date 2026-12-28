(() => {
  'use strict';

  /* --- Navegación móvil --- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('nav-principal');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- Estimador de presupuesto de obra --- */
  const PROJECT_CONFIG = {
    'casa-nueva': {
      label: 'Casa nueva',
      baseMin: 2150,
      baseMax: 2450,
      baseWeeks: 10,
      weeksPer25Sqm: 2.2,
      parts: { prelim: '14%', structure: '50%', finishes: '36%' }
    },
    ampliacion: {
      label: 'Ampliación segundo piso',
      baseMin: 1750,
      baseMax: 2020,
      baseWeeks: 7,
      weeksPer25Sqm: 1.8,
      parts: { prelim: '12%', structure: '48%', finishes: '40%' }
    },
    remodelacion: {
      label: 'Remodelación integral',
      baseMin: 1250,
      baseMax: 1520,
      baseWeeks: 5,
      weeksPer25Sqm: 1.4,
      parts: { prelim: '10%', structure: '36%', finishes: '54%' }
    },
    local: {
      label: 'Local comercial',
      baseMin: 1480,
      baseMax: 1780,
      baseWeeks: 4,
      weeksPer25Sqm: 1.3,
      parts: { prelim: '15%', structure: '38%', finishes: '47%' }
    }
  };

  const FINISH_CONFIG = {
    estandar: { label: 'Acabado estándar', factor: 0.88, weekDelta: 0 },
    intermedio: { label: 'Acabado intermedio', factor: 1.03, weekDelta: 1 },
    superior: { label: 'Acabado superior', factor: 1.24, weekDelta: 3 }
  };

  const areaSlider = document.getElementById('area-slider');
  const areaInput = document.getElementById('area-input');
  const areaError = document.getElementById('area-error');
  const emptyState = document.getElementById('estimator-empty');
  const resultsBox = document.getElementById('estimator-results');

  const resultRange = document.getElementById('result-range');
  const resultMeta = document.getElementById('result-meta');
  const resultWeeks = document.getElementById('result-weeks');
  const resultPerSqm = document.getElementById('result-per-sqm');
  const partPrelim = document.getElementById('part-prelim');
  const partStructure = document.getElementById('part-structure');
  const partFinishes = document.getElementById('part-finishes');

  const formatSoles = (value) => {
    const rounded = Math.round(value / 500) * 500;
    return `S/ ${rounded.toLocaleString('es-PE')}`;
  };

  const formatSqmSoles = (value) => {
    const rounded = Math.round(value / 10) * 10;
    return `S/ ${rounded.toLocaleString('es-PE')}`;
  };

  const getSelectedValue = (name) => {
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : null;
  };

  const renderEstimate = () => {
    if (!areaInput || !areaSlider || !emptyState || !resultsBox) return;

    const raw = areaInput.value.trim();
    const area = Number(raw);

    if (raw === '' || Number.isNaN(area) || area < 20 || area > 450) {
      areaError.textContent =
        raw === ''
          ? 'Ingresa un metraje para calcular el presupuesto.'
          : 'El área estimable va desde 20 m² hasta 450 m².';
      areaInput.setAttribute('aria-invalid', 'true');
      emptyState.hidden = false;
      resultsBox.hidden = true;
      return;
    }

    areaError.textContent = '';
    areaInput.removeAttribute('aria-invalid');
    emptyState.hidden = true;
    resultsBox.hidden = false;

    const projectKey = getSelectedValue('projectType') || 'ampliacion';
    const finishKey = getSelectedValue('finishLevel') || 'intermedio';
    const project = PROJECT_CONFIG[projectKey];
    const finish = FINISH_CONFIG[finishKey];

    const sqmMin = project.baseMin * finish.factor;
    const sqmMax = project.baseMax * finish.factor;
    const totalMin = area * sqmMin;
    const totalMax = area * sqmMax;

    const weeksMin = Math.max(
      4,
      Math.round(project.baseWeeks + (area / 25) * project.weeksPer25Sqm + finish.weekDelta)
    );
    const weeksMax = weeksMin + Math.max(2, Math.round(weeksMin * 0.2));

    resultRange.textContent = `${formatSoles(totalMin)} – ${formatSoles(totalMax)}`;
    resultMeta.textContent = `${project.label} · ${area} m² · ${finish.label}`;
    resultWeeks.textContent = `${weeksMin} a ${weeksMax} semanas`;
    resultPerSqm.textContent = `${formatSqmSoles(sqmMin)} – ${formatSqmSoles(sqmMax)}`;

    partPrelim.textContent = project.parts.prelim;
    partStructure.textContent = project.parts.structure;
    partFinishes.textContent = project.parts.finishes;
  };

  if (areaSlider && areaInput) {
    areaSlider.addEventListener('input', () => {
      areaInput.value = areaSlider.value;
      renderEstimate();
    });

    areaInput.addEventListener('input', () => {
      const parsed = Number(areaInput.value);
      if (!Number.isNaN(parsed) && parsed >= 20 && parsed <= 450) {
        areaSlider.value = String(parsed);
      }
      renderEstimate();
    });

    document
      .querySelectorAll('input[name="projectType"], input[name="finishLevel"]')
      .forEach((radio) => {
        radio.addEventListener('change', renderEstimate);
      });

    renderEstimate();
  }

  /* --- Formulario de visita técnica (validación + estado de carga) --- */
  const visitForm = document.getElementById('visit-form');
  const visitSubmit = document.getElementById('visit-submit');
  const visitFeedback = document.getElementById('visit-feedback');
  const nameInput = document.getElementById('client-name');
  const districtInput = document.getElementById('client-district');
  const phoneInput = document.getElementById('client-phone');

  const errorName = document.getElementById('error-name');
  const errorDistrict = document.getElementById('error-district');
  const errorPhone = document.getElementById('error-phone');

  if (visitForm && visitSubmit && visitFeedback) {
    visitForm.addEventListener('submit', (event) => {
      event.preventDefault();

      let hasError = false;
      const nameVal = nameInput.value.trim();
      const districtVal = districtInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const digitsOnly = phoneVal.replace(/\D/g, '');

      errorName.textContent = '';
      errorDistrict.textContent = '';
      errorPhone.textContent = '';
      nameInput.removeAttribute('aria-invalid');
      districtInput.removeAttribute('aria-invalid');
      phoneInput.removeAttribute('aria-invalid');

      if (nameVal.length < 3) {
        errorName.textContent = 'Escribe tu nombre completo.';
        nameInput.setAttribute('aria-invalid', 'true');
        hasError = true;
      }

      if (districtVal.length < 3) {
        errorDistrict.textContent = 'Indica el distrito de tu inmueble.';
        districtInput.setAttribute('aria-invalid', 'true');
        hasError = true;
      }

      if (digitsOnly.length < 7) {
        errorPhone.textContent = 'Ingresa un número referencial de al menos 7 dígitos.';
        phoneInput.setAttribute('aria-invalid', 'true');
        hasError = true;
      }

      const areaVal = Number(areaInput.value.trim());
      if (areaInput.value.trim() === '' || Number.isNaN(areaVal) || areaVal < 20 || areaVal > 450) {
        renderEstimate();
        hasError = true;
      }

      if (hasError) {
        visitFeedback.hidden = false;
        visitFeedback.classList.remove('is-success');
        visitFeedback.textContent = 'Revisa los campos marcados antes de enviar la solicitud.';
        return;
      }

      const labelSpan = visitSubmit.querySelector('.btn__label');
      visitSubmit.disabled = true;
      visitSubmit.classList.add('is-loading');
      if (labelSpan) labelSpan.textContent = 'Registrando solicitud...';
      visitFeedback.hidden = true;

      window.setTimeout(() => {
        const projectKey = getSelectedValue('projectType') || 'ampliacion';
        const projectLabel = PROJECT_CONFIG[projectKey].label;

        visitSubmit.disabled = false;
        visitSubmit.classList.remove('is-loading');
        if (labelSpan) labelSpan.textContent = 'Solicitar visita técnica';

        visitFeedback.hidden = false;
        visitFeedback.classList.add('is-success');
        visitFeedback.textContent = `Solicitud de ejemplo registrada para ${nameVal} (${projectLabel}, ${areaVal} m² en ${districtVal}). En un sitio en producción, un ingeniero residente confirmaría horario dentro de 24 horas.`;
        visitForm.reset();
      }, 650);
    });
  }

  /* --- Línea de tiempo interactiva (transform: scaleX) --- */
  const STAGES = [
    {
      kicker: 'Etapa 01 de 05 · Duración típica: 2 a 3 semanas',
      title: 'Anteproyecto y levantamiento en sitio',
      desc: 'Medimos el inmueble existente, verificamos instalaciones y definimos la distribución arquitectónica junto con el presupuesto detallado por partidas antes de mover un solo ladrillo.',
      deliverables: [
        'Levantamiento de medidas y diagnóstico estructural',
        'Planos de distribución y vistas de referencia',
        'Presupuesto cerrado por partidas y cronograma base'
      ],
      check:
        'Reunión de aprobación de planos y firma de especificaciones de materiales para evitar cambios costosos durante la ejecución.'
    },
    {
      kicker: 'Etapa 02 de 05 · Duración típica: 2 a 4 semanas',
      title: 'Licencias municipales y expediente técnico',
      desc: 'Elaboramos planos de arquitectura, estructuras e instalaciones firmados por profesionales colegiados para gestionar la autorización municipal y la póliza CAR de obra.',
      deliverables: [
        'Juego completo de planos de especialidades firmados',
        'Trámite de licencia de obra o remodelación en municipalidad',
        'Cronograma de seguridad y horario vecinal coordinado'
      ],
      check:
        'Verificación documentaria previa al inicio de obra para evitar paralizaciones o observaciones municipales.'
    },
    {
      kicker: 'Etapa 03 de 05 · Duración típica: 4 a 10 semanas',
      title: 'Casco, estructura e instalaciones',
      desc: 'Ejecutamos cimentación o refuerzos, columnas, losa aligerada, tabiquería y tendido completo de redes sanitarias y eléctricas antes de cerrar muros.',
      deliverables: [
        'Ensayos de concreto y control de acero estructural',
        'Pruebas de presión en tuberías de agua y desagüe',
        'Reportes semanales con registro fotográfico de obra'
      ],
      check:
        'Inspección conjunta de redes empotradas antes del tarrajeo para asegurar trazos limpios y cero picados posteriores.'
    },
    {
      kicker: 'Etapa 04 de 05 · Duración típica: 3 a 6 semanas',
      title: 'Acabados, carpintería y luminarias',
      desc: 'Instalamos enchapes, pisos, pintura, muebles de cocina y clósets, aparatos sanitarios, tableros eléctricos finales y carpintería de aluminio o madera.',
      deliverables: [
        'Enchapes y pisos nivelados con fragua sellada',
        'Instalación de griferías, luminarias y tableros rotulados',
        'Limpieza fina integral previa a la inspección'
      ],
      check:
        'Recorrido con lista de observaciones menores para subsanar detalles de pintura, sellados y herrajes antes de la entrega.'
    },
    {
      kicker: 'Etapa 05 de 05 · Entrega formal y postventa',
      title: 'Entrega llave en mano y garantía escrita',
      desc: 'Realizamos la entrega formal del inmueble operativo junto con planos finales de instalaciones, manual de mantenimiento y certificados de garantía.',
      deliverables: [
        'Acta de entrega firmada y dosier de planos finales',
        'Garantía escrita de 5 años en estructura y 1 año en acabados',
        'Visita de revisión preventiva a los 90 días de uso'
      ],
      check:
        'Verificación final de funcionamiento eléctrico, sanitario y cierres junto al propietario el día de entrega.'
    }
  ];

  const progressFill = document.getElementById('timeline-progress');
  const stepButtons = Array.from(document.querySelectorAll('.timeline-step'));
  const stagePanel = document.getElementById('panel-stage');
  const stageKicker = document.getElementById('stage-kicker');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');
  const stageDeliverables = document.getElementById('stage-deliverables');
  const stageCheck = document.getElementById('stage-check');
  const stagePrev = document.getElementById('stage-prev');
  const stageNext = document.getElementById('stage-next');

  let currentStage = 0;

  const setStage = (index) => {
    const safeIndex = Math.max(0, Math.min(STAGES.length - 1, index));
    currentStage = safeIndex;
    const stage = STAGES[safeIndex];

    const scale = (safeIndex + 1) / STAGES.length;
    if (progressFill) {
      progressFill.style.transform = `scaleX(${scale})`;
    }

    stepButtons.forEach((btn, idx) => {
      const isActive = idx === safeIndex;
      btn.classList.toggle('is-active', isActive);
      btn.classList.toggle('is-completed', idx < safeIndex);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (stagePanel) {
      stagePanel.setAttribute('aria-labelledby', `tab-${safeIndex}`);
    }
    if (stageKicker) stageKicker.textContent = stage.kicker;
    if (stageTitle) stageTitle.textContent = stage.title;
    if (stageDesc) stageDesc.textContent = stage.desc;
    if (stageCheck) stageCheck.textContent = stage.check;

    if (stageDeliverables) {
      stageDeliverables.innerHTML = '';
      stage.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        stageDeliverables.appendChild(li);
      });
    }

    if (stagePrev) stagePrev.disabled = safeIndex === 0;
    if (stageNext) stageNext.disabled = safeIndex === STAGES.length - 1;
  };

  if (stepButtons.length === STAGES.length) {
    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stageIndex);
        if (!Number.isNaN(idx)) setStage(idx);
      });
    });

    if (stagePrev) {
      stagePrev.addEventListener('click', () => setStage(currentStage - 1));
    }
    if (stageNext) {
      stageNext.addEventListener('click', () => setStage(currentStage + 1));
    }

    setStage(0);
  }
})();
