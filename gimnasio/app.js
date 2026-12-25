/* ==========================================================================
   app.js — PULSO Club de Barrio
   - Sitio público: máquinas, horarios, vista previa de planes (Básico, Pro, Guía)
   - Portal de socio (demo frontend con localStorage): login por usuario,
     rutina y dieta personalizada por coach según plan, y control de asistencias
     conectado al aforo máximo de 20 personas.
   ========================================================================== */

(() => {
  const MAX_CAPACITY = 20;
  const STORAGE_KEY = "pulso_club_state_v2";

  // 1. Menú móvil
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("nav-principal");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      siteNav.classList.toggle("is-open", !open);
    });
    siteNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // 2. Reveal GPU-only (con margen amplio y soporte de saltos por ancla)
  const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function revealVisibleOrAbove() {
    const vh = window.innerHeight || 900;
    reveals.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) {
        el.classList.add("is-visible");
      }
    });
  }
  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("hashchange", () => window.setTimeout(revealVisibleOrAbove, 80));
    window.addEventListener("scroll", revealVisibleOrAbove, { passive: true });
    revealVisibleOrAbove();
  }

  // 3. Inventario de Máquinas
  const MACHINES = [
    { name: "Prensa de Piernas 45°", cat: "piernas", qty: "2 UNID.", muscles: "Cuádriceps, glúteos y femorales" },
    { name: "Extensión de Cuádriceps", cat: "piernas", qty: "2 UNID.", muscles: "Cuádriceps (aislamiento controlado)" },
    { name: "Curl Femoral Sentado", cat: "piernas", qty: "1 UNID.", muscles: "Isquiotibiales y zona posterior" },
    { name: "Press de Pecho Convergente", cat: "pecho", qty: "2 UNID.", muscles: "Pectoral mayor, deltoides y tríceps" },
    { name: "Pec Deck / Aperturas", cat: "pecho", qty: "1 UNID.", muscles: "Pectoral medio e interno" },
    { name: "Bancos Plano e Inclinado", cat: "pecho", qty: "3 BANCOS", muscles: "Pecho superior, medio y peso libre" },
    { name: "Rack Completo de Mancuernas", cat: "mancuernas", qty: "2–35 KG", muscles: "Brazos, hombros, pecho, espalda y piernas" },
    { name: "Bancos Regulables de Fuerza", cat: "mancuernas", qty: "3 BANCOS", muscles: "Remo, press hombro y zancadas" },
    { name: "Caminadoras Eléctricas", cat: "cardio", qty: "3 UNID.", muscles: "Inclinación hasta 15% y programas cardio" },
    { name: "Bicicletas Estáticas / Spinning", cat: "cardio", qty: "4 UNID.", muscles: "Cardio bajo impacto y resistencia" },
  ];

  const machinesEl = document.getElementById("machines-list");
  const machineTabs = Array.from(document.querySelectorAll("[data-machine-filter]"));

  function renderMachines(filter = "todas") {
    machineTabs.forEach((b) => {
      const active = b.dataset.machineFilter === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    const list = filter === "todas" ? MACHINES : MACHINES.filter((m) => m.cat === filter);
    if (!machinesEl) return;
    machinesEl.innerHTML = list
      .map(
        (m) => `
        <div class="eq-row">
          <div>
            <strong>${m.name}</strong>
            <small>${m.muscles}</small>
          </div>
          <span class="eq-qty">${m.qty}</span>
        </div>`
      )
      .join("");
  }
  machineTabs.forEach((b) => b.addEventListener("click", () => renderMachines(b.dataset.machineFilter)));
  renderMachines("todas");

  // 4. Horarios Semanales
  const SCHEDULE = {
    lunes: [
      { time: "06:00 – 13:00", title: "Sala de Máquinas (Piernas, Pecho, Mancuernas, Cardio)", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "08:00 – 08:50", title: "Clase de Baile: Zumba Energía", coach: "Camila Vega", spots: "4 cupos libres / 12", dance: true },
      { time: "15:00 – 22:00", title: "Sala de Máquinas y Peso Libre", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
      { time: "19:00 – 19:50", title: "Clase de Baile: Ritmos Latinos", coach: "Camila Vega", spots: "3 cupos libres / 12", dance: true },
    ],
    martes: [
      { time: "06:00 – 13:00", title: "Sala de Máquinas + Técnica de Piernas", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "15:00 – 22:00", title: "Sala de Máquinas y Mancuernas", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
      { time: "19:30 – 20:20", title: "Clase de Baile: Baile Fitness", coach: "Camila Vega", spots: "5 cupos libres / 12", dance: true },
    ],
    miercoles: [
      { time: "06:00 – 13:00", title: "Sala de Máquinas (Pecho y Cardio)", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "08:00 – 08:50", title: "Clase de Baile: Ritmos Latinos", coach: "Camila Vega", spots: "6 cupos libres / 12", dance: true },
      { time: "15:00 – 22:00", title: "Sala de Máquinas Completa", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
      { time: "19:00 – 19:50", title: "Clase de Baile: Full Dance Cardio", coach: "Camila Vega", spots: "2 cupos libres / 12", dance: true },
    ],
    jueves: [
      { time: "06:00 – 13:00", title: "Sala de Máquinas + Revisión Plan Guía", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "15:00 – 22:00", title: "Sala de Máquinas y Progresiones", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
      { time: "19:30 – 20:20", title: "Clase de Baile: Zumba & Tono", coach: "Camila Vega", spots: "5 cupos libres / 12", dance: true },
    ],
    viernes: [
      { time: "06:00 – 13:00", title: "Sala de Máquinas Completa", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "08:00 – 08:50", title: "Clase de Baile: Mañana Activa", coach: "Camila Vega", spots: "4 cupos libres / 12", dance: true },
      { time: "15:00 – 22:00", title: "Sala de Máquinas + Cierre Semanal", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
      { time: "19:00 – 19:50", title: "Clase de Baile: Fiesta Latina", coach: "Camila Vega", spots: "3 cupos libres / 12", dance: true },
    ],
    sabado: [
      { time: "07:00 – 13:00", title: "Sala de Máquinas (Turno Mañana)", coach: "Jorge Ramírez", spots: "Aforo máx. 20", dance: false },
      { time: "09:30 – 10:30", title: "Especial Sábado: Maratón de Baile (60 min)", coach: "Camila Vega", spots: "5 cupos libres / 12", dance: true },
      { time: "13:00 – 19:00", title: "Sala Libre: Piernas, Pecho y Cardio", coach: "Diego Salazar", spots: "Aforo máx. 20", dance: false },
    ],
  };

  const dayTabs = Array.from(document.querySelectorAll("[data-day]"));
  const scheduleEl = document.getElementById("schedule-list");

  function renderSchedule(day = "lunes") {
    dayTabs.forEach((t) => {
      const active = t.dataset.day === day;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (!scheduleEl) return;
    scheduleEl.innerHTML = (SCHEDULE[day] || [])
      .map(
        (s) => `
        <div class="sched-row ${s.dance ? "is-dance" : ""}">
          <span class="sched-time">${s.time}</span>
          <div>
            <p class="sched-title">${s.title}</p>
            <p class="sched-meta">Coach: ${s.coach}</p>
          </div>
          <span class="sched-spots">${s.spots}</span>
        </div>`
      )
      .join("");
  }
  dayTabs.forEach((t) => t.addEventListener("click", () => renderSchedule(t.dataset.day)));
  renderSchedule("lunes");

  // 5. Datos de los 3 Planes y sus 3 Usuarios Demo (Ejercicios + Dietas reales diferenciadas)
  const USERS = {
    andrea: {
      username: "andrea",
      name: "Andrea Morales",
      planKey: "basico",
      planLabel: "PLAN BÁSICO",
      coach: "Jorge Ramírez (Referencia de sala)",
      coachNote:
        "Andrea, esta semana concéntrate en dominar la postura en la prensa 45° y el press de pecho antes de subir peso. Cumple tus 3 días Full Body y toma mínimo 2 L de agua.",
      routineDays: [
        {
          label: "Día 1 · Full Body A",
          exercises: [
            { name: "Caminadora (calentamiento suave)", detail: "8 min · Inclinación 2%" },
            { name: "Prensa de Piernas 45°", detail: "3 × 12 reps · Descanso 75 s · Peso moderado" },
            { name: "Press de Pecho Convergente", detail: "3 × 12 reps · Descanso 75 s" },
            { name: "Remo con Mancuerna a 1 mano", detail: "3 × 10 c/lado · Mancuerna 6–8 kg" },
            { name: "Bicicleta estática suave", detail: "10 min ritmo cómodo" },
          ],
        },
        {
          label: "Día 2 · Full Body B",
          exercises: [
            { name: "Bicicleta (activación)", detail: "6 min · Resistencia baja" },
            { name: "Extensión de Cuádriceps", detail: "3 × 12 reps · Controlado" },
            { name: "Curl Femoral Sentado", detail: "3 × 12 reps · Descanso 60 s" },
            { name: "Press de Hombro con Mancuernas", detail: "3 × 12 reps · Mancuernas 4–6 kg" },
            { name: "Caminadora en inclinación", detail: "12 min · Inclinación 5%" },
          ],
        },
      ],
      dietSummary: "Guía Alimentaria Base · Enfoque: hábitos sostenibles y método del plato (50% vegetales, 25% proteína, 25% carbohidrato complejo).",
      meals: [
        { title: "DESAYUNO", text: "Avena cocida con fruta de estación + 2 huevos revueltos o queso fresco + café/infusión sin azúcar." },
        { title: "ALMUERZO", text: "1 palma de pollo, pescado o pavita + 1 puño de arroz o papa + medio plato de ensalada fresca." },
        { title: "CENA", text: "Tortilla de verduras o filete a la plancha + ensalada tibia o camote pequeño." },
        { title: "HIDRATACIÓN", text: "2 litros de agua diarios y evitar bebidas azucaradas después de entrenar." },
      ],
      defaultVisits: [2, 5, 8, 12, 15, 19, 22],
    },

    mateo: {
      username: "mateo",
      name: "Mateo Quispe",
      planKey: "pro",
      planLabel: "PLAN PRO",
      coach: "Diego Salazar (Fuerza) & Camila Vega (Baile)",
      coachNote:
        "Mateo, ya subiste 10 kg en prensa. Esta semana prioriza 4 días: 2 de piernas/torso con mancuernas y 2 sesiones combinando baile cardio para definición sin perder músculo.",
      routineDays: [
        {
          label: "Día 1 · Piernas & Glúteos",
          exercises: [
            { name: "Prensa de Piernas 45°", detail: "4 × 10 reps · Descanso 90 s · Carga progresiva" },
            { name: "Extensión de Cuádriceps", detail: "4 × 12 reps · Pausa 1 s arriba" },
            { name: "Curl Femoral Sentado", detail: "4 × 12 reps · Descanso 75 s" },
            { name: "Zancadas con Mancuernas", detail: "3 × 10 c/pierna · Mancuernas 12 kg" },
          ],
        },
        {
          label: "Día 2 · Pecho & Mancuernas",
          exercises: [
            { name: "Press de Pecho Convergente", detail: "4 × 10 reps · Descanso 90 s" },
            { name: "Press Inclinado con Mancuernas", detail: "4 × 10 reps · Banco inclinado 30°" },
            { name: "Aperturas en Pec Deck", detail: "3 × 14 reps · Estiramiento controlado" },
            { name: "Elevaciones Laterales + Curl Bíceps", detail: "3 × 12 reps en superserie" },
          ],
        },
        {
          label: "Día 3 · Baile + Cardio",
          exercises: [
            { name: "Clase Grupal de Baile (Ritmos Latinos)", detail: "50 min · Salón grupal con Camila" },
            { name: "Intervalos en Caminadora", detail: "10 min (1 min rápido / 1 min suave)" },
          ],
        },
      ],
      dietSummary: "Dieta Pro · Recomposición corporal (4 comidas estructuradas, ~2,200 kcal referenciales, proteína alta en cada comida).",
      meals: [
        { title: "DESAYUNO (07:30)", text: "3 huevos enteros + 2 claras con espinaca + 2 tostadas integrales + 1 plátano pequeño." },
        { title: "ALMUERZO (13:30)", text: "180 g pechuga de pollo o atún + 150 g arroz integral o quinua + ensalada con palta." },
        { title: "MERIENDA PRE-ENTRENO (17:30)", text: "Yogurt griego natural + 30 g avena + puñado de frutos secos." },
        { title: "CENA POST-ENTRENO (21:00)", text: "160 g pescado o carne magra a la plancha + 150 g papa sancochada + brócoli al vapor." },
      ],
      defaultVisits: [1, 3, 4, 6, 8, 10, 11, 13, 15, 17, 19, 21],
    },

    lucia: {
      username: "lucia",
      name: "Lucía Herrera",
      planKey: "guia",
      planLabel: "PLAN GUÍA · 1 A 1",
      coach: "Camila Vega (Coach asignada 1 a 1)",
      coachNote:
        "¡Excelente semana, Lucía! Bajaste 1.5 cm de cintura y mejoraste tu estabilidad en zancadas. Para esta semana te ajusté el pre-entreno los días de pierna y subimos 2 kg en press inclinado.",
      routineDays: [
        {
          label: "Día 1 · Pierna Enfoque Glúteo",
          exercises: [
            { name: "Activación en Bicicleta", detail: "6 min · Cadencia 80 rpm" },
            { name: "Prensa 45° (pies altos)", detail: "4 × 10 reps · 60 kg · Bajada en 3 segundos" },
            { name: "Peso Muerto Rumano con Mancuernas", detail: "4 × 10 reps · Mancuernas 12 kg c/u" },
            { name: "Extensión de Cuádriceps unilateral", detail: "3 × 12 c/pierna · Descanso 60 s" },
            { name: "Curl Femoral Sentado", detail: "3 × 12 reps · 25 kg" },
          ],
        },
        {
          label: "Día 2 · Pecho, Hombro & Baile",
          exercises: [
            { name: "Press Inclinado con Mancuernas", detail: "4 × 10 reps · Subir a 8 kg c/u" },
            { name: "Pec Deck (aperturas)", detail: "3 × 12 reps · Control escapular" },
            { name: "Remo con Mancuerna apoyada en banco", detail: "4 × 10 c/lado · 10 kg" },
            { name: "Clase de Baile: Zumba Energía", detail: "50 min · Reserva prioritaria confirmada" },
          ],
        },
        {
          label: "Día 3 · Cardio Metabólico",
          exercises: [
            { name: "Caminadora inclinación 10%", detail: "20 min ritmo constante (5.0 km/h)" },
            { name: "Bicicleta Spinning por bloques", detail: "15 min (3 min moderado / 1 min fuerte)" },
          ],
        },
      ],
      dietSummary: "Dieta Personalizada Plan Guía · 5 tiempos con porciones exactas, pre-entreno y post-entreno ajustados semanalmente por tu coach.",
      meals: [
        { title: "07:00 · DESAYUNO", text: "Omelette de 2 huevos + 2 claras con tomate y champiñones + 40 g avena con canela y 1/2 taza de arándanos." },
        { title: "10:30 · MEDIA MAÑANA", text: "150 g yogurt griego sin azúcar + 15 g almendras tostadas." },
        { title: "13:30 · ALMUERZO", text: "150 g salmón o pollo a la plancha + 120 g camote al horno + ensalada verde con 1 cda aceite de oliva." },
        { title: "17:45 · PRE-ENTRENO", text: "1 plátano mediano + café pasado (30 min antes de entrenar o clase de baile)." },
        { title: "20:45 · CENA POST-ENTRENO", text: "140 g pavita o atún + 100 g quinua cocida + verduras salteadas + 2.5 L agua total en el día." },
      ],
      defaultVisits: [1, 2, 4, 5, 7, 9, 10, 12, 14, 15, 17, 18, 20, 22, 23],
    },
  };

  const PLAN_TO_USER = { basico: "andrea", pro: "mateo", guia: "lucia" };

  // Estado persistente (aforo + usuario activo + checks de rutina)
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved.baseCount === "number") return saved;
    } catch {
      // ignore
    }
    return {
      baseCount: 11,
      checkedInUsers: [],
      currentUser: null,
      visits: {
        andrea: [...USERS.andrea.defaultVisits],
        mateo: [...USERS.mateo.defaultVisits],
        lucia: [...USERS.lucia.defaultVisits],
      },
      checkedExercises: {},
    };
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function getAforo() {
    return Math.min(MAX_CAPACITY, state.baseCount + state.checkedInUsers.length);
  }

  const topAforoText = document.getElementById("top-aforo-text");
  const heroAforoPill = document.getElementById("hero-aforo-pill");
  const headerPortalBtn = document.getElementById("header-portal-btn");

  function syncGlobalUI() {
    const count = getAforo();
    if (topAforoText) topAforoText.textContent = `AFORO EN VIVO: ${count} / ${MAX_CAPACITY}`;
    if (heroAforoPill) {
      heroAforoPill.textContent =
        count >= MAX_CAPACITY
          ? `20 / 20 EN SALA · AFORO COMPLETO`
          : `${count} / ${MAX_CAPACITY} EN SALA · DISPONIBLE`;
    }
    if (headerPortalBtn) {
      headerPortalBtn.textContent = state.currentUser ? `HOLA, ${USERS[state.currentUser].username.toUpperCase()}` : "MI CUENTA";
    }
  }

  // 6. Modal A: Previsualización pública de plan
  const previewModal = document.getElementById("modal-preview");
  const previewTierEl = document.getElementById("preview-tier");
  const previewTitleEl = document.getElementById("preview-title");
  const previewBodyEl = document.getElementById("preview-body");
  const previewEnterBtn = document.getElementById("preview-enter-btn");
  let previewUserKey = "andrea";

  function openPlanPreview(planKey) {
    const uKey = PLAN_TO_USER[planKey] || "andrea";
    const u = USERS[uKey];
    previewUserKey = uKey;
    previewTierEl.textContent = `${u.planLabel} · EJEMPLO REAL`;
    previewTitleEl.textContent = `EJERCICIOS Y DIETA DEL ${u.planLabel}`;
    const firstDay = u.routineDays[0];
    previewBodyEl.innerHTML = `
      <div class="preview-col">
        <h3>EJEMPLO DE EJERCICIOS (${firstDay.label})</h3>
        <ul>
          ${firstDay.exercises.map((ex) => `<li><strong>${ex.name}:</strong> ${ex.detail}</li>`).join("")}
        </ul>
      </div>
      <div class="preview-col">
        <h3>EJEMPLO DE DIETA</h3>
        <p style="font-size:0.84rem;margin-bottom:10px;color:#4A4D52;">${u.dietSummary}</p>
        <ul>
          ${u.meals.map((m) => `<li><strong>${m.title}:</strong> ${m.text}</li>`).join("")}
        </ul>
      </div>
    `;
    previewModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  // 7. Modal B: Portal del Socio (Login + Dashboard)
  const portalModal = document.getElementById("modal-portal");
  const portalEyebrow = document.getElementById("portal-eyebrow");
  const portalTitle = document.getElementById("portal-title");
  const loginView = document.getElementById("portal-login-view");
  const dashView = document.getElementById("portal-dashboard-view");
  const loginForm = document.getElementById("login-form");
  const loginFeedback = document.getElementById("login-feedback");
  const logoutBtn = document.getElementById("logout-btn");

  const dashPlanBadge = document.getElementById("dash-plan-badge");
  const dashMemberName = document.getElementById("dash-member-name");
  const dashCoachLine = document.getElementById("dash-coach-line");
  const dashCoachNote = document.getElementById("dash-coach-note");
  const dashRoutineDays = document.getElementById("dash-routine-days");
  const dashWorkoutList = document.getElementById("dash-workout-list");
  const dashDietSummary = document.getElementById("dash-diet-summary");
  const dashMealsList = document.getElementById("dash-meals-list");
  const dashAforoCount = document.getElementById("dash-aforo-count");
  const dashCheckinBtn = document.getElementById("dash-checkin-btn");
  const dashAttFeedback = document.getElementById("dash-attendance-feedback");
  const dashVisitsCount = document.getElementById("dash-visits-count");
  const dashCalendar = document.getElementById("dash-calendar");

  const portalTabs = Array.from(document.querySelectorAll("[data-portal-tab]"));
  let activeRoutineDayIdx = 0;

  function switchPortalTab(tabKey) {
    portalTabs.forEach((t) => {
      const active = t.dataset.portalTab === tabKey;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    ["rutina", "dieta", "asistencia"].forEach((k) => {
      const panel = document.getElementById(`panel-${k}`);
      if (panel) panel.hidden = k !== tabKey;
    });
  }

  portalTabs.forEach((t) => t.addEventListener("click", () => switchPortalTab(t.dataset.portalTab)));

  function renderDashboard() {
    const uKey = state.currentUser;
    const u = USERS[uKey];
    if (!u) return;

    portalEyebrow.textContent = `PANEL PERSONAL · ${u.planLabel}`;
    portalTitle.textContent = `MI ENTRENAMIENTO Y DIETA`;
    loginView.hidden = true;
    dashView.hidden = false;

    dashPlanBadge.textContent = u.planLabel;
    dashMemberName.textContent = u.name;
    dashCoachLine.textContent = `Coach: ${u.coach}`;
    dashCoachNote.innerHTML = `<strong>Indicación de tu coach:</strong> ${u.coachNote}`;

    // Días de rutina
    if (activeRoutineDayIdx >= u.routineDays.length) activeRoutineDayIdx = 0;
    dashRoutineDays.innerHTML = u.routineDays
      .map(
        (d, idx) =>
          `<button type="button" class="day-pill ${idx === activeRoutineDayIdx ? "is-active" : ""}" data-rday="${idx}">${d.label}</button>`
      )
      .join("");

    const dayData = u.routineDays[activeRoutineDayIdx];
    const checkKey = `${uKey}_${activeRoutineDayIdx}`;
    const doneList = state.checkedExercises[checkKey] || [];

    dashWorkoutList.innerHTML = dayData.exercises
      .map((ex, i) => {
        const done = doneList.includes(i);
        return `
        <li class="workout-item ${done ? "is-done" : ""}">
          <input type="checkbox" id="wk-${i}" data-wk-idx="${i}" ${done ? "checked" : ""}>
          <label for="wk-${i}">
            <strong>${ex.name}</strong>
            <small>${ex.detail}</small>
          </label>
        </li>`;
      })
      .join("");

    // Dieta
    dashDietSummary.textContent = u.dietSummary;
    dashMealsList.innerHTML = u.meals
      .map(
        (m) => `
        <article class="meal-card">
          <strong>${m.title}</strong>
          <p>${m.text}</p>
        </article>`
      )
      .join("");

    // Asistencia y Aforo
    const inGym = state.checkedInUsers.includes(uKey);
    dashAforoCount.textContent = String(getAforo());
    dashCheckinBtn.textContent = inGym ? "MARCAR SALIDA (LIBERAR CUPO)" : "MARCAR ENTRADA AHORA";

    const visits = state.visits[uKey] || [];
    dashVisitsCount.textContent = String(visits.length);
    dashCalendar.innerHTML = Array.from({ length: 28 }, (_, i) => {
      const d = i + 1;
      const att = visits.includes(d);
      return `<span class="cal-cell ${att ? "is-attended" : ""} ${d === 24 ? "is-today" : ""}">${d}</span>`;
    }).join("");

    syncGlobalUI();
  }

  function openPortal(autoLoginKey = null) {
    if (previewModal) previewModal.hidden = true;
    loginFeedback.hidden = true;
    dashAttFeedback.hidden = true;

    if (autoLoginKey && USERS[autoLoginKey]) {
      state.currentUser = autoLoginKey;
      activeRoutineDayIdx = 0;
      saveState();
    }

    if (state.currentUser && USERS[state.currentUser]) {
      switchPortalTab("rutina");
      renderDashboard();
    } else {
      portalEyebrow.textContent = "ACCESO DE SOCIOS · MODO DEMO";
      portalTitle.textContent = "INGRESA CON TU USUARIO";
      loginView.hidden = false;
      dashView.hidden = true;
    }

    portalModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    if (previewModal) previewModal.hidden = true;
    if (portalModal) portalModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const demoBtn = e.target.closest("[data-demo-login]");
    if (demoBtn) {
      openPortal(demoBtn.dataset.demoLogin);
      return;
    }
    const previewBtn = e.target.closest("[data-preview-plan]");
    if (previewBtn) {
      openPlanPreview(previewBtn.dataset.previewPlan);
      return;
    }
    if (e.target.closest("[data-open-portal]")) {
      openPortal(null);
      return;
    }
    const rdayBtn = e.target.closest("[data-rday]");
    if (rdayBtn) {
      activeRoutineDayIdx = Number(rdayBtn.dataset.rday);
      renderDashboard();
      return;
    }
    if (e.target.closest("[data-close-modal]") || e.target === previewModal || e.target === portalModal) {
      closeModals();
    }
  });

  if (previewEnterBtn) {
    previewEnterBtn.addEventListener("click", () => openPortal(previewUserKey));
  }

  if (dashWorkoutList) {
    dashWorkoutList.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-wk-idx]");
      if (!cb || !state.currentUser) return;
      const checkKey = `${state.currentUser}_${activeRoutineDayIdx}`;
      const checked = Array.from(dashWorkoutList.querySelectorAll("input:checked")).map((el) => Number(el.dataset.wkIdx));
      state.checkedExercises[checkKey] = checked;
      saveState();
      renderDashboard();
    });
  }

  if (dashCheckinBtn) {
    dashCheckinBtn.addEventListener("click", () => {
      const uKey = state.currentUser;
      if (!uKey) return;
      const inGym = state.checkedInUsers.includes(uKey);
      if (inGym) {
        state.checkedInUsers = state.checkedInUsers.filter((k) => k !== uKey);
        dashAttFeedback.textContent = `Salida registrada. Cupo liberado (${getAforo()} / ${MAX_CAPACITY}).`;
        dashAttFeedback.className = "form-feedback is-success";
        dashAttFeedback.hidden = false;
      } else {
        if (getAforo() >= MAX_CAPACITY) {
          dashAttFeedback.textContent = "Aforo completo (20 / 20). Intenta en unos minutos.";
          dashAttFeedback.className = "form-feedback is-error";
          dashAttFeedback.hidden = false;
          return;
        }
        state.checkedInUsers.push(uKey);
        if (!state.visits[uKey].includes(24)) state.visits[uKey].push(24);
        dashAttFeedback.textContent = `¡Entrada registrada hoy! Aforo actual: ${getAforo()} / ${MAX_CAPACITY}.`;
        dashAttFeedback.className = "form-feedback is-success";
        dashAttFeedback.hidden = false;
      }
      saveState();
      renderDashboard();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawUser = loginForm.username.value.trim().toLowerCase();
      const pass = loginForm.password.value.trim();
      if (!USERS[rawUser]) {
        loginFeedback.textContent = "Usuario demo no encontrado. Prueba con: andrea (Básico), mateo (Pro) o lucia (Guía).";
        loginFeedback.className = "form-feedback is-error";
        loginFeedback.hidden = false;
        return;
      }
      if (pass.length < 2) {
        loginFeedback.textContent = "Ingresa cualquier clave de ejemplo (ej. 1234).";
        loginFeedback.className = "form-feedback is-error";
        loginFeedback.hidden = false;
        return;
      }
      loginForm.reset();
      openPortal(rawUser);
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      state.currentUser = null;
      saveState();
      syncGlobalUI();
      openPortal(null);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  syncGlobalUI();
})();
