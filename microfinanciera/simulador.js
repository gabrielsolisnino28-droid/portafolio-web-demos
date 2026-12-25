/* ==========================================================================
   simulador.js — Simulador Semanal (Tasa máx. 20%) + Selección de Asesor
   - Pagos 100% semanales: 4 o 5 semanas estándar; 6 semanas para montos >= S/ 700
   - Tasa máxima referencial de 20% (ejemplo ilustrativo)
   - Montos desde S/ 700 (700, 800, 1000–1500) y 6 semanas marcados como
     conversados directamente con un asesor asignado
   - Calendario semanal estimado + registro local de folios en localStorage
   ========================================================================== */

(() => {
  const STORAGE_KEY = "solfirme_solicitudes_semanales_v2";
  const LARGE_AMOUNT_MIN = 700;

  // Tasa referencial de ejemplo con tope máximo de 20%
  const RATE_BY_WEEKS = {
    4: 0.16,
    5: 0.2,
    6: 0.2,
  };

  const modal = document.getElementById("simulador-modal");
  const closeBtn = document.getElementById("sim-modal-close");
  const openTriggers = Array.from(document.querySelectorAll("[data-open-simulator]"));

  const rangeInput = document.getElementById("sim-monto-range");
  const amountOutput = document.getElementById("sim-monto-output");
  const presetBtns = Array.from(document.querySelectorAll("[data-sim-preset]"));
  const weekBtns = Array.from(document.querySelectorAll("[data-sim-semanas]"));
  const sixWeeksBtn = document.getElementById("btn-seis-semanas");
  const advisorAlert = document.getElementById("sim-advisor-alert");

  const cuotaValorEl = document.getElementById("sim-cuota-valor");
  const resumenTasaEl = document.getElementById("sim-resumen-tasa");
  const totalValorEl = document.getElementById("sim-total-valor");
  const scheduleListEl = document.getElementById("sim-schedule-list");

  const form = document.getElementById("sim-form");
  const asesorSelect = document.getElementById("sim-asesor");
  const nombreInput = document.getElementById("sim-nombre");
  const celularInput = document.getElementById("sim-celular");
  const rubroSelect = document.getElementById("sim-rubro");

  const confirmBox = document.getElementById("sim-confirmacion");
  const confirmDetails = document.getElementById("sim-confirmacion-detalles");
  const nuevaBtn = document.getElementById("sim-nueva");
  const limpiarBtn = document.getElementById("sim-limpiar");

  const trackerBox = document.getElementById("sim-tracker");
  const trackerList = document.getElementById("sim-tracker-list");

  if (!modal || !rangeInput || !form) return;

  function loadRequests() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveRequests(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Silencioso
    }
  }

  const state = {
    amount: 500,
    weeks: 4,
    requests: loadRequests(),
    lastFolio: null,
  };

  function formatSoles(value, decimals = 2) {
    return `S/ ${value.toLocaleString("es-PE", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  }

  function computeWeeklyLoan() {
    const rate = Math.min(RATE_BY_WEEKS[state.weeks] || 0.2, 0.2);
    const total = state.amount * (1 + rate);
    const weeklyPayment = total / state.weeks;
    return { rate, total, weeklyPayment };
  }

  function renderSchedule(weeklyPayment) {
    if (!scheduleListEl) return;
    const items = [];
    const base = new Date();

    for (let w = 1; w <= state.weeks; w += 1) {
      const due = new Date(base);
      due.setDate(base.getDate() + w * 7);
      const dateStr = due.toLocaleDateString("es-PE", { day: "2-digit", month: "short" });
      items.push(`<li><span>Sem. ${w} (${dateStr})</span><strong>${formatSoles(weeklyPayment, 2)}</strong></li>`);
    }
    scheduleListEl.innerHTML = items.join("");
  }

  function updateCalculatorUI() {
    const allowsSixWeeks = state.amount >= LARGE_AMOUNT_MIN;

    if (!allowsSixWeeks && state.weeks === 6) {
      state.weeks = 5;
    }

    if (sixWeeksBtn) {
      sixWeeksBtn.disabled = !allowsSixWeeks;
      sixWeeksBtn.title = allowsSixWeeks
        ? "Plazo especial de 6 semanas conversado con asesor"
        : "Disponible para montos desde S/ 700 previa evaluación con asesor";
    }

    if (advisorAlert) {
      advisorAlert.hidden = !allowsSixWeeks;
    }

    rangeInput.value = String(state.amount);
    amountOutput.textContent = formatSoles(state.amount, 0);

    presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.simPreset) === state.amount);
    });

    weekBtns.forEach((btn) => {
      const active = Number(btn.dataset.simSemanas) === state.weeks;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const { rate, total, weeklyPayment } = computeWeeklyLoan();
    const ratePct = Math.round(rate * 100);

    cuotaValorEl.textContent = formatSoles(weeklyPayment, 2);
    resumenTasaEl.textContent = `${state.weeks} semanas · ${ratePct}% ref.`;
    totalValorEl.textContent = formatSoles(total, 2);
    renderSchedule(weeklyPayment);
  }

  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  function renderTracker() {
    if (!trackerBox || !trackerList) return;
    if (state.requests.length === 0) {
      trackerBox.hidden = true;
      return;
    }

    trackerBox.hidden = false;
    trackerList.innerHTML = state.requests
      .slice(-3)
      .reverse()
      .map(
        (r) =>
          `<li><span>${escapeHtml(r.folio)} · ${escapeHtml(r.nombre)} (${escapeHtml(r.asesor.split(" ")[0])})</span><strong>${escapeHtml(formatSoles(r.amount, 0))} · ${escapeHtml(r.weeks)} sem.</strong></li>`
      )
      .join("");
  }

  function showFormView() {
    if (confirmBox) confirmBox.hidden = true;
    form.hidden = false;
  }

  function showConfirmation(req) {
    state.lastFolio = req.folio;
    const isLarge = req.amount >= LARGE_AMOUNT_MIN || req.weeks === 6;

    confirmDetails.innerHTML = `
      <div class="confirm-row"><span>Folio (ejemplo)</span><strong>${escapeHtml(req.folio)}</strong></div>
      <div class="confirm-row"><span>Asesor asignado</span><strong>${escapeHtml(req.asesor)}</strong></div>
      <div class="confirm-row"><span>Solicitante</span><strong>${escapeHtml(req.nombre)} (${escapeHtml(req.rubro)})</strong></div>
      <div class="confirm-row"><span>Monto</span><strong>${escapeHtml(formatSoles(req.amount, 0))}${isLarge ? " · Con asesor" : ""}</strong></div>
      <div class="confirm-row"><span>Plan semanal</span><strong>${escapeHtml(req.weeks)} sem. de ${escapeHtml(formatSoles(req.weeklyPayment, 2))} (${escapeHtml(Math.round(req.rate * 100))}% ref.)</strong></div>
    `;

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  }

  rangeInput.addEventListener("input", () => {
    state.amount = Number(rangeInput.value) || 500;
    updateCalculatorUI();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.amount = Number(btn.dataset.simPreset) || 500;
      updateCalculatorUI();
    });
  });

  weekBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      state.weeks = Number(btn.dataset.simSemanas) || 4;
      updateCalculatorUI();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }
    const { rate, total, weeklyPayment } = computeWeeklyLoan();

    const record = {
      folio: `SF-${Math.floor(1000 + Math.random() * 9000)}`,
      asesor: asesorSelect ? asesorSelect.value : "Andrea Salazar",
      nombre: (nombreInput.value || "").trim() || "Cliente de ejemplo",
      celular: (celularInput.value || "").trim(),
      rubro: rubroSelect ? rubroSelect.value : "Bodega / Comercio",
      amount: state.amount,
      weeks: state.weeks,
      rate,
      weeklyPayment,
      total,
    };

    state.requests.push(record);
    saveRequests(state.requests);
    nombreInput.value = "";
    celularInput.value = "";

    renderTracker();
    showConfirmation(record);
    setTimeout(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
    }, 250);
  });

  if (nuevaBtn) {
    nuevaBtn.addEventListener("click", showFormView);
  }

  if (limpiarBtn) {
    limpiarBtn.addEventListener("click", () => {
      if (state.lastFolio) {
        state.requests = state.requests.filter((r) => r.folio !== state.lastFolio);
        saveRequests(state.requests);
        state.lastFolio = null;
      }
      renderTracker();
      showFormView();
    });
  }

  if (typeof modal.showModal === "function") {
    let lastOpener = null;

    openTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lastOpener = trigger;
        const presetAmount = Number(trigger.dataset.openSimulator);
        if (presetAmount >= 500 && presetAmount <= 1500) {
          state.amount = presetAmount;
        }
        const advisorName = trigger.dataset.advisorName;
        if (advisorName && asesorSelect) {
          asesorSelect.value = advisorName;
        }

        const nav = document.querySelector(".site-nav");
        const navToggle = document.querySelector(".nav-toggle");
        if (nav && nav.classList.contains("is-open") && navToggle) {
          nav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Abrir menú de navegación");
        }

        showFormView();
        updateCalculatorUI();
        renderTracker();
        modal.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.close());
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.close();
      }
    });

    modal.addEventListener("close", () => {
      if (lastOpener) {
        lastOpener.focus();
      }
    });
  }

  updateCalculatorUI();
  renderTracker();
})();
