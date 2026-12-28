(() => {
  'use strict';

  /* ========================================================================
     1. Datos del portafolio de obras (ejemplos de muestra en Lima)
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'casa-malecon',
      title: 'Casa Malecón',
      category: 'Residencial',
      location: 'Barranco, Lima',
      year: '2025',
      area: '340 m²',
      duration: '11 meses',
      budget: 'S/ 1,420,000',
      summary: 'Vivienda entre medianeras con patio interior de travertino, doble altura y celosías de bronce para filtrar el sol de tarde.',
      description: 'Proyectada para una familia de cuatro integrantes a tres cuadras del acantilado. La casa organiza las áreas sociales alrededor de un patio central que garantiza ventilación cruzada y privacidad respecto a la calle.',
      highlights: [
        'Muros en piedra travertino peruano formato gran escala y concreto expuesto.',
        'Carpintería de piso a techo en madera cachimbo sellada para clima marino.',
        'Sistema de iluminación cálida dimeable e instalaciones ocultas en losa.'
      ],
      palette: { bg: '#F5F2EB', blockA: '#141413', blockB: '#8C6A43', blockC: '#CFC8BC', accent: '#FDFBF7' },
      code: 'OBRA 01 · BARRANCO'
    },
    {
      id: 'departamento-grau',
      title: 'Departamento Grau',
      category: 'Reforma',
      location: 'Barranco, Lima',
      year: '2025',
      area: '185 m²',
      duration: '4.5 meses',
      budget: 'S/ 310,000',
      summary: 'Redistribución integral de departamento clásico con cocina integrable, carpintería continua y renovación total de redes.',
      description: 'Intervención completa en un edificio de 1978. Eliminamos tabiques secundarios para abrir la vista hacia las copas de los árboles e integramos una cocina con puertas corredizas en bronce anodizado y vidrio acanalado.',
      highlights: [
        'Renovación integral de red sanitaria, tablero eléctrico trifásico y data.',
        'Piso de ingeniería en roble ahumado y mesadas en cuarcita mate.',
        'Expediente aprobado por junta de propietarios y municipalidad.'
      ],
      palette: { bg: '#FDFBF7', blockA: '#CFC8BC', blockB: '#141413', blockC: '#8C6A43', accent: '#F5F2EB' },
      code: 'OBRA 02 · REFORMA'
    },
    {
      id: 'estudio-camino-real',
      title: 'Estudio Camino Real',
      category: 'Oficinas',
      location: 'San Isidro, Lima',
      year: '2024',
      area: '260 m²',
      duration: '3.5 meses',
      budget: 'S/ 465,000',
      summary: 'Oficina de asesoría financiera con salas de directorio insonorizadas, biblioteca de recepción y mobiliario fijo a medida.',
      description: 'Diseñada para transmitir sobriedad y privacidad acústica. Se combinaron paneles fonoabsorbentes revestidos en lino crudo, divisores de vidrio laminado doble y perfiles metálicos en bronce oscuro.',
      highlights: [
        'Aislamiento acústico certificado en tres salas de directorio y cabinas.',
        'Mobiliario de recepción tallado en piedra natural y roble nacional.',
        'Ejecución en horarios coordinados con administración del edificio.'
      ],
      palette: { bg: '#ECE6DA', blockA: '#141413', blockB: '#CFC8BC', blockC: '#8C6A43', accent: '#FDFBF7' },
      code: 'OBRA 03 · SAN ISIDRO'
    },
    {
      id: 'casa-casuarinas-baja',
      title: 'Casa Los Cedros',
      category: 'Residencial',
      location: 'Surco, Lima',
      year: '2024',
      area: '310 m²',
      duration: '10 meses',
      budget: 'S/ 1,280,000',
      summary: 'Residencia de dos niveles en torno a un jardín interior, con galería techada, estudio independiente y terraza familiar.',
      description: 'Pensada para resolver la vida cotidiana en un solo eje visual hacia el jardín. La estructura mixta de concreto y acero permitió grandes luces sin columnas intermedias en la zona social.',
      highlights: [
        'Voladizo estructural de 4.2 metros hacia la terraza y parrilla.',
        'Revestimiento exterior mineral libre de repintado frecuente.',
        'Cisterna, bombeo silencioso y preinstalación fotovoltaica.'
      ],
      palette: { bg: '#F5F2EB', blockA: '#8C6A43', blockB: '#141413', blockC: '#FDFBF7', accent: '#CFC8BC' },
      code: 'OBRA 04 · SURCO'
    },
    {
      id: 'loft-alcanfores',
      title: 'Loft Alcanfores',
      category: 'Reforma',
      location: 'Miraflores, Lima',
      year: '2025',
      area: '124 m²',
      duration: '3 meses',
      budget: 'S/ 215,000',
      summary: 'Actualización de dúplex urbano con escalera escultórica en plancha metálica, baño principal en travertino y estudio en altillo.',
      description: 'Reconfiguramos la circulación vertical para liberar el ingreso de luz natural al primer nivel. Todos los almacenamientos quedaron enrasados en muros para mantener una lectura limpia del espacio.',
      highlights: [
        'Escalera liviana de acero negro y pasos macizos de madera pumaquiro.',
        'Baño principal monolítico con grifería empotrada en bronce cepillado.',
        'Entrega llave en mano con control semanal de partidas.'
      ],
      palette: { bg: '#FDFBF7', blockA: '#141413', blockB: '#8C6A43', blockC: '#ECE6DA', accent: '#CFC8BC' },
      code: 'OBRA 05 · MIRAFLORES'
    },
    {
      id: 'oficina-galeria-bolognesi',
      title: 'Galería & Oficina Bolognesi',
      category: 'Oficinas',
      location: 'Barranco, Lima',
      year: '2024',
      area: '195 m²',
      duration: '4 meses',
      budget: 'S/ 355,000',
      summary: 'Puesta en valor de casona adaptada como oficina creativa y sala de muestras con luz cenital y mesas de trabajo en piedra.',
      description: 'Respetamos la altura original de 4.10 metros y las vigas de madera existentes, incorporando infraestructura moderna de climatización oculta, iluminación museográfica y áreas colaborativas.',
      highlights: [
        'Restauración de carpintería patrimonial y refuerzo estructural discreto.',
        'Rieles de iluminación con alto índice de reproducción cromática (CRI 95).',
        'Sala de reuniones divisible hacia el patio posterior.'
      ],
      palette: { bg: '#E6DFD3', blockA: '#8C6A43', blockB: '#CFC8BC', blockC: '#141413', accent: '#FDFBF7' },
      code: 'OBRA 06 · BARRANCO'
    }
  ];

  /* ========================================================================
     2. Navegación móvil
     ======================================================================== */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-open', !expanded);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  /* ========================================================================
     3. Parallax 2.5D limpio por GPU sobre data-photo-slot="hero"
        - Máx ±2.5° en rotateX / rotateY + scale(1.03)
        - Suavizado lerp y pausa automática en reposo
        - Respeta prefers-reduced-motion
     ======================================================================== */
  const heroPlate = document.querySelector('[data-photo-slot="hero"]');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (heroPlate && !reducedMotionQuery.matches) {
    const MAX_DEG = 2.5;
    const SCALE_ACTIVE = 1.03;
    const LERP = 0.09;

    let targetRx = 0;
    let targetRy = 0;
    let targetScale = 1;
    let currentRx = 0;
    let currentRy = 0;
    let currentScale = 1;
    let rafId = null;

    const tick = () => {
      currentRx += (targetRx - currentRx) * LERP;
      currentRy += (targetRy - currentRy) * LERP;
      currentScale += (targetScale - currentScale) * LERP;

      const settled =
        Math.abs(targetRx - currentRx) < 0.01 &&
        Math.abs(targetRy - currentRy) < 0.01 &&
        Math.abs(targetScale - currentScale) < 0.0005;

      if (settled) {
        currentRx = targetRx;
        currentRy = targetRy;
        currentScale = targetScale;
      }

      heroPlate.style.transform =
        `perspective(900px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg) scale(${currentScale.toFixed(4)})`;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const viewport = heroPlate.closest('.gallery-frame__viewport') || heroPlate;

    viewport.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || reducedMotionQuery.matches) return;
      const rect = viewport.getBoundingClientRect();
      const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      targetRy = Math.max(-MAX_DEG, Math.min(MAX_DEG, normX * MAX_DEG));
      targetRx = Math.max(-MAX_DEG, Math.min(MAX_DEG, -normY * MAX_DEG));
      targetScale = SCALE_ACTIVE;
      startLoop();
    });

    viewport.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      startLoop();
    });

    reducedMotionQuery.addEventListener('change', (e) => {
      if (e.matches) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = null;
        heroPlate.style.transform = 'none';
      }
    });
  }

  /* ========================================================================
     4. Composición SVG arquitectónica por proyecto (sin imágenes rotas)
     ======================================================================== */
  function createProjectSvg(project, index) {
    const p = project.palette;
    const variant = index % 3;

    if (variant === 0) {
      return `
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="${p.bg}"/>
          <rect x="34" y="34" width="186" height="232" fill="${p.blockA}"/>
          <rect x="64" y="64" width="84" height="148" fill="${p.accent}"/>
          <rect x="220" y="72" width="66" height="194" fill="${p.blockB}"/>
          <rect x="286" y="122" width="80" height="144" fill="${p.blockC}"/>
          <g stroke="${p.blockB}" stroke-width="0.9" opacity="0.55" fill="none">
            <line x1="20" y1="34" x2="380" y2="34"/>
            <line x1="20" y1="266" x2="380" y2="266"/>
            <line x1="220" y1="20" x2="220" y2="280"/>
            <path d="M 220 122 A 66 66 0 0 1 286 56"/>
          </g>
        </svg>
      `;
    }

    if (variant === 1) {
      return `
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="${p.bg}"/>
          <rect x="34" y="42" width="332" height="216" fill="${p.accent}"/>
          <rect x="34" y="42" width="128" height="216" fill="${p.blockB}"/>
          <rect x="162" y="42" width="84" height="132" fill="${p.blockA}"/>
          <rect x="246" y="96" width="120" height="162" fill="${p.blockC}"/>
          <rect x="156" y="42" width="10" height="216" fill="${p.blockC}"/>
          <g stroke="#141413" stroke-width="0.9" opacity="0.35" fill="none">
            <line x1="20" y1="96" x2="380" y2="96"/>
            <circle cx="204" cy="214" r="24"/>
            <line x1="204" y1="182" x2="204" y2="246"/>
          </g>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill="${p.bg}"/>
        <rect x="44" y="36" width="312" height="106" fill="${p.blockA}"/>
        <rect x="44" y="142" width="146" height="122" fill="${p.blockB}"/>
        <rect x="190" y="142" width="166" height="122" fill="${p.accent}"/>
        <rect x="228" y="170" width="90" height="94" fill="${p.blockC}"/>
        <g stroke="${p.accent}" stroke-width="0.9" opacity="0.45" fill="none">
          <line x1="76" y1="36" x2="76" y2="142"/>
          <line x1="156" y1="36" x2="156" y2="142"/>
          <line x1="236" y1="36" x2="236" y2="142"/>
          <line x1="316" y1="36" x2="316" y2="142"/>
        </g>
        <line x1="24" y1="142" x2="376" y2="142" stroke="#8C6A43" stroke-width="1.2"/>
      </svg>
    `;
  }

  /* ========================================================================
     5. Renderizado y filtrado suave de galería + Modal de obra
     ======================================================================== */
  const projectsGrid = document.getElementById('projects-grid');
  const portfolioStatus = document.getElementById('portfolio-status');
  const projectsEmpty = document.getElementById('projects-empty');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

  let activeFilter = 'todos';

  function renderProjects(filter) {
    if (!projectsGrid) return;

    const filtered =
      filter === 'todos'
        ? PROJECTS
        : PROJECTS.filter((item) => item.category === filter);

    projectsGrid.innerHTML = '';

    if (filtered.length === 0) {
      if (projectsEmpty) projectsEmpty.hidden = false;
      if (portfolioStatus) portfolioStatus.textContent = 'No hay obras visibles con este filtro.';
      return;
    }

    if (projectsEmpty) projectsEmpty.hidden = true;
    if (portfolioStatus) {
      const label = filter === 'todos' ? 'todas las tipologías' : `tipología ${filter}`;
      portfolioStatus.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'obra' : 'obras'} de ejemplo (${label}).`;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = 'project-card is-entering';
      card.innerHTML = `
        <div class="project-card__art">
          ${createProjectSvg(project, idx)}
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span>${project.category}</span>
            <span>${project.year}</span>
          </div>
          <h4 class="project-card__title">${project.title}</h4>
          <p class="project-card__summary">${project.summary}</p>
          <dl class="project-card__specs">
            <div>
              <dt>Área</dt>
              <dd>${project.area}</dd>
            </div>
            <div>
              <dt>Plazo</dt>
              <dd>${project.duration}</dd>
            </div>
            <div>
              <dt>Ref.</dt>
              <dd>${project.budget}</dd>
            </div>
          </dl>
          <button type="button" class="project-card__btn" data-project-id="${project.id}">
            Ver ficha de obra
          </button>
        </div>
      `;
      fragment.appendChild(card);
    });

    projectsGrid.appendChild(fragment);

    window.requestAnimationFrame(() => {
      projectsGrid.querySelectorAll('.project-card.is-entering').forEach((card) => {
        card.classList.remove('is-entering');
      });
    });
  }

  function setFilter(nextFilter) {
    activeFilter = nextFilter;
    filterButtons.forEach((btn) => {
      const isCurrent = btn.dataset.filter === activeFilter;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    renderProjects(activeFilter);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter || 'todos');
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => setFilter('todos'));
  }

  renderProjects('todos');

  /* Modal accesible de detalle */
  const modalBackdrop = document.getElementById('project-modal');
  const modalDialog = modalBackdrop ? modalBackdrop.querySelector('.modal-dialog') : null;
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalVisual = document.getElementById('modal-visual');
  const modalLocation = document.getElementById('modal-location');
  const modalArea = document.getElementById('modal-area');
  const modalDuration = document.getElementById('modal-duration');
  const modalBudget = document.getElementById('modal-budget');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalInquireBtn = document.getElementById('modal-inquire-btn');

  let currentModalProject = null;
  let lastTriggerEl = null;

  function openProjectModal(projectId, triggerEl) {
    const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
    if (projectIndex === -1 || !modalBackdrop || !modalDialog) return;

    const project = PROJECTS[projectIndex];
    currentModalProject = project;
    lastTriggerEl = triggerEl || null;

    modalCategory.textContent = `${project.category} · ${project.year}`;
    modalTitle.textContent = project.title;
    modalVisual.innerHTML = createProjectSvg(project, projectIndex);
    modalLocation.textContent = project.location;
    modalArea.textContent = project.area;
    modalDuration.textContent = project.duration;
    modalBudget.textContent = project.budget;
    modalDescription.textContent = project.description;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalDialog.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-project-id]');
      if (!btn) return;
      openProjectModal(btn.dataset.projectId, btn);
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeProjectModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', () => {
      const tipologiaInput = document.getElementById('tipologia');
      const detalleInput = document.getElementById('detalle');
      const reunionSection = document.getElementById('reunion');

      if (currentModalProject) {
        if (tipologiaInput) tipologiaInput.value = currentModalProject.category;
        if (detalleInput) {
          detalleInput.value = `Me interesa una reunión técnica tomando como referencia la obra "${currentModalProject.title}" (${currentModalProject.area}, ${currentModalProject.category}).`;
        }
      }

      closeProjectModal();
      if (reunionSection) {
        reunionSection.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
      }
      const nombreInput = document.getElementById('nombre');
      if (nombreInput) {
        window.setTimeout(() => nombreInput.focus(), 250);
      }
    });
  }

  /* ========================================================================
     6. Formulario de reunión técnica demostrativa
        Estados: vacío, validación, cargando breve y confirmación
     ======================================================================== */
  const meetingForm = document.getElementById('meeting-form');
  const formErrorSummary = document.getElementById('form-error-summary');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnLabel = submitBtn ? submitBtn.querySelector('.btn__label') : null;
  const formSuccess = document.getElementById('form-success');
  const successName = document.getElementById('success-name');
  const successSummary = document.getElementById('success-summary');
  const successRef = document.getElementById('success-ref');
  const newRequestBtn = document.getElementById('new-request-btn');

  const fieldRules = [
    {
      id: 'nombre',
      errorId: 'error-nombre',
      validate: (val) => val.trim().length >= 3,
      message: 'Ingresa tu nombre y apellido (mínimo 3 caracteres).'
    },
    {
      id: 'correo',
      errorId: 'error-correo',
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()),
      message: 'Ingresa un correo electrónico válido.'
    },
    {
      id: 'tipologia',
      errorId: 'error-tipologia',
      validate: (val) => val.trim() !== '',
      message: 'Selecciona la tipología de tu proyecto.'
    },
    {
      id: 'distrito',
      errorId: 'error-distrito',
      validate: (val) => val.trim().length >= 3,
      message: 'Indica al menos el distrito y el área aproximada.'
    },
    {
      id: 'detalle',
      errorId: 'error-detalle',
      validate: (val) => val.trim().length >= 15,
      message: 'Cuéntanos brevemente tu proyecto (mínimo 15 caracteres).'
    }
  ];

  function clearFieldError(rule) {
    const input = document.getElementById(rule.id);
    const errorEl = document.getElementById(rule.errorId);
    if (input) input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }

  function validateForm() {
    let firstInvalid = null;
    let errorCount = 0;

    fieldRules.forEach((rule) => {
      const input = document.getElementById(rule.id);
      const errorEl = document.getElementById(rule.errorId);
      if (!input || !errorEl) return;

      const isValid = rule.validate(input.value);
      if (!isValid) {
        errorCount += 1;
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = rule.message;
        if (!firstInvalid) firstInvalid = input;
      } else {
        clearFieldError(rule);
      }
    });

    if (formErrorSummary) {
      if (errorCount > 0) {
        formErrorSummary.hidden = false;
        formErrorSummary.textContent = `Revisa ${errorCount} ${errorCount === 1 ? 'campo pendiente' : 'campos pendientes'} antes de continuar.`;
      } else {
        formErrorSummary.hidden = true;
        formErrorSummary.textContent = '';
      }
    }

    if (firstInvalid) firstInvalid.focus();
    return errorCount === 0;
  }

  if (meetingForm) {
    fieldRules.forEach((rule) => {
      const input = document.getElementById(rule.id);
      if (!input) return;
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true' && rule.validate(input.value)) {
          clearFieldError(rule);
        }
      });
    });

    meetingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) return;

      const nombre = document.getElementById('nombre').value.trim();
      const tipologia = document.getElementById('tipologia').value;
      const distrito = document.getElementById('distrito').value.trim();

      if (submitBtn && submitBtnLabel) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        submitBtnLabel.textContent = 'Registrando solicitud…';
      }

      window.setTimeout(() => {
        const refCode = `APL-${String(Math.floor(1000 + Math.random() * 9000))}`;

        if (submitBtn && submitBtnLabel) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
          submitBtnLabel.textContent = 'Enviar solicitud de reunión';
        }

        meetingForm.hidden = true;
        if (formSuccess) {
          successName.textContent = nombre;
          successSummary.textContent = `Recibimos tu solicitud de ejemplo para un proyecto de ${tipologia.toLowerCase()} en ${distrito}. En una implementación real, el equipo de Barranco te respondería en menos de 24 horas hábiles para confirmar fecha y hora.`;
          successRef.textContent = refCode;
          formSuccess.hidden = false;
        }
      }, 650);
    });
  }

  if (newRequestBtn && meetingForm && formSuccess) {
    newRequestBtn.addEventListener('click', () => {
      meetingForm.reset();
      fieldRules.forEach(clearFieldError);
      if (formErrorSummary) {
        formErrorSummary.hidden = true;
        formErrorSummary.textContent = '';
      }
      formSuccess.hidden = true;
      meetingForm.hidden = false;
      const nombreInput = document.getElementById('nombre');
      if (nombreInput) nombreInput.focus();
    });
  }
})();
