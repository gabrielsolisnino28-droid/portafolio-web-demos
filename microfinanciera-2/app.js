(() => {
  "use strict";

  const FREQ_CONFIG = {
    diaria: {
      label: "Cuota diaria referencial",
      unitSingular: "día hábil",
      unitPlural: "días hábiles",
      min: 30,
      max: 90,
      step: 15,
      defaultTerm: 45,
      periodsPerMonth: 26,
      monthlyRate: 0.036
    },
    semanal: {
      label: "Cuota semanal referencial",
      unitSingular: "semana",
      unitPlural: "semanas",
      min: 6,
      max: 24,
      step: 2,
      defaultTerm: 12,
      periodsPerMonth: 4.33,
      monthlyRate: 0.033
    },
    mensual: {
      label: "Cuota mensual referencial",
      unitSingular: "mes",
      unitPlural: "meses",
      min: 2,
      max: 12,
      step: 1,
      defaultTerm: 6,
      periodsPerMonth: 1,
      monthlyRate: 0.031
    }
  };

  const state = {
    amount: 4500,
    freq: "semanal",
    term: 12
  };

  // Referencias del simulador
  const amountInput = document.getElementById("sim-amount");
  const amountOutput = document.getElementById("sim-amount-output");
  const termInput = document.getElementById("sim-term");
  const termOutput = document.getElementById("sim-term-output");
  const termProgress = document.getElementById("sim-term-progress");
  const termMinEl = document.getElementById("sim-term-min");
  const termMidEl = document.getElementById("sim-term-mid");
  const termMaxEl = document.getElementById("sim-term-max");

  const quotaLabelEl = document.getElementById("sim-quota-label");
  const quotaValueEl = document.getElementById("sim-quota-value");
  const capitalValueEl = document.getElementById("sim-capital-value");
  const totalValueEl = document.getElementById("sim-total-value");
  const interestValueEl = document.getElementById("sim-interest-value");
  const rateValueEl = document.getElementById("sim-rate-value");
  const formPlanSummaryEl = document.getElementById("form-plan-summary");

  const chipButtons = Array.from(document.querySelectorAll(".chip-btn"));
  const freqButtons = Array.from(document.querySelectorAll(".freq-btn"));
  const productButtons = Array.from(document.querySelectorAll(".js-select-product"));
  const useSimButton = document.getElementById("btn-usar-simulacion");

  // Referencias del formulario de pre-evaluación
  const form = document.getElementById("preeval-form");
  const emptyHint = document.getElementById("form-empty-hint");
  const errorBanner = document.getElementById("form-error-banner");
  const successBox = document.getElementById("form-success");
  const successMessage = document.getElementById("success-message");
  const successDetails = document.getElementById("success-details");
  const submitBtn = document.getElementById("btn-submit-preeval");
  const submitLabel = submitBtn.querySelector(".btn-label");
  const submitSpinner = submitBtn.querySelector(".btn-spinner");
  const newQueryBtn = document.getElementById("btn-nueva-consulta");

  const formatSoles = (value, decimals = 2) => {
    return `S/ ${value.toLocaleString("es-PE", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  };

  const calculateLoan = () => {
    const cfg = FREQ_CONFIG[state.freq];
    const monthsApprox = state.term / cfg.periodsPerMonth;
    // Tasa efectiva referencial por período (sistema francés simple para cuota fija)
    const periodRate = Math.pow(1 + cfg.monthlyRate, 1 / cfg.periodsPerMonth) - 1;
    const factor = Math.pow(1 + periodRate, state.term);
    const quota = (state.amount * periodRate * factor) / (factor - 1);
    const total = quota * state.term;
    const interest = total - state.amount;

    return {
      quota,
      total,
      interest,
      monthlyRatePct: (cfg.monthlyRate * 100).toFixed(1),
      monthsApprox
    };
  };

  const updateTermBounds = () => {
    const cfg = FREQ_CONFIG[state.freq];
    termInput.min = String(cfg.min);
    termInput.max = String(cfg.max);
    termInput.step = String(cfg.step);
    termInput.value = String(state.term);

    const mid = Math.round((cfg.min + cfg.max) / 2);
    termMinEl.textContent = `${cfg.min} ${cfg.unitPlural}`;
    termMidEl.textContent = `${mid} ${cfg.unitPlural}`;
    termMaxEl.textContent = `${cfg.max} ${cfg.unitPlural}`;
  };

  const renderSimulator = () => {
    const cfg = FREQ_CONFIG[state.freq];
    const { quota, total, interest, monthlyRatePct } = calculateLoan();

    amountInput.value = String(state.amount);
    amountOutput.textContent = formatSoles(state.amount, 0);

    const unit = state.term === 1 ? cfg.unitSingular : cfg.unitPlural;
    termOutput.textContent = `${state.term} ${unit}`;

    // Progreso de plazo acelerado por GPU (scaleX entre 0.08 y 1)
    const ratio = (state.term - cfg.min) / (cfg.max - cfg.min);
    const clampedScale = Math.max(0.08, Math.min(1, ratio));
    termProgress.style.transform = `scaleX(${clampedScale.toFixed(4)})`;

    quotaLabelEl.textContent = cfg.label;
    quotaValueEl.textContent = formatSoles(quota, 2);
    capitalValueEl.textContent = formatSoles(state.amount, 2);
    totalValueEl.textContent = formatSoles(total, 2);
    interestValueEl.textContent = formatSoles(interest, 2);
    rateValueEl.textContent = `${monthlyRatePct}% mensual aprox.`;

    // Sincronizar resumen en el formulario de pre-evaluación
    const freqWord = state.freq === "diaria"
      ? "cuotas diarias"
      : state.freq === "semanal"
        ? "cuotas semanales"
        : "cuotas mensuales";

    formPlanSummaryEl.textContent = `${formatSoles(state.amount, 0)} · ${state.term} ${freqWord} de ${formatSoles(quota, 2)}`;

    // Actualizar estados visuales de chips y botones de frecuencia
    chipButtons.forEach((btn) => {
      const isMatch = Number(btn.dataset.amount) === state.amount;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    freqButtons.forEach((btn) => {
      const isMatch = btn.dataset.freq === state.freq;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-checked", String(isMatch));
    });
  };

  // Eventos del simulador
  amountInput.addEventListener("input", (event) => {
    state.amount = Number(event.target.value);
    renderSimulator();
  });

  termInput.addEventListener("input", (event) => {
    state.term = Number(event.target.value);
    renderSimulator();
  });

  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.amount = Number(btn.dataset.amount);
      renderSimulator();
    });
  });

  freqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFreq = btn.dataset.freq;
      if (!FREQ_CONFIG[nextFreq] || nextFreq === state.freq) return;
      state.freq = nextFreq;
      state.term = FREQ_CONFIG[nextFreq].defaultTerm;
      updateTermBounds();
      renderSimulator();
    });
  });

  productButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const amount = Number(btn.dataset.amount);
      const freq = btn.dataset.freq;
      if (amount) state.amount = amount;
      if (freq && FREQ_CONFIG[freq]) {
        state.freq = freq;
        state.term = FREQ_CONFIG[freq].defaultTerm;
        updateTermBounds();
      }
      renderSimulator();
      document.getElementById("inicio").scrollIntoView({ behavior: "smooth" });
      amountInput.focus({ preventScroll: true });
    });
  });

  useSimButton.addEventListener("click", () => {
    const targetSection = document.getElementById("pre-evaluacion");
    targetSection.scrollIntoView({ behavior: "smooth" });
    const firstInput = document.getElementById("f-nombre");
    if (firstInput && !form.hidden) {
      window.setTimeout(() => firstInput.focus({ preventScroll: true }), 320);
    }
  });

  // ==========================================================================
  // FORMULARIO DE PRE-EVALUACIÓN DEMOSTRATIVA (vacío, error, carga y éxito)
  // ==========================================================================
  const fields = {
    nombre: {
      el: document.getElementById("f-nombre"),
      err: document.getElementById("err-nombre"),
      validate: (val) => val.trim().length >= 3 ? "" : "Ingresa tu nombre y apellido."
    },
    telefono: {
      el: document.getElementById("f-telefono"),
      err: document.getElementById("err-telefono"),
      validate: (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 11
          ? ""
          : "Ingresa un número de contacto de ejemplo (7 a 11 dígitos).";
      }
    },
    rubro: {
      el: document.getElementById("f-rubro"),
      err: document.getElementById("err-rubro"),
      validate: (val) => val ? "" : "Selecciona el giro de tu negocio."
    },
    antiguedad: {
      el: document.getElementById("f-antiguedad"),
      err: document.getElementById("err-antiguedad"),
      validate: (val) => val ? "" : "Indica la antigüedad de tu negocio."
    },
    zona: {
      el: document.getElementById("f-zona"),
      err: document.getElementById("err-zona"),
      validate: (val) => val.trim().length >= 4 ? "" : "Indica una zona o referencia en Los Olivos."
    },
    consent: {
      el: document.getElementById("f-consent"),
      err: document.getElementById("err-consent"),
      validate: (_val, el) => el.checked ? "" : "Confirma que comprendes el modo demostrativo."
    }
  };

  const validateField = (key) => {
    const field = fields[key];
    const message = field.validate(field.el.value, field.el);
    field.err.textContent = message;
    field.el.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const eventName = key === "rubro" || key === "antiguedad" || key === "consent" ? "change" : "input";
    fields[key].el.addEventListener(eventName, () => {
      if (fields[key].el.getAttribute("aria-invalid") === "true") {
        validateField(key);
      }
      emptyHint.hidden = true;
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    let isValid = true;

    Object.keys(fields).forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = fields[key].el;
      }
    });

    if (!isValid) {
      emptyHint.hidden = true;
      errorBanner.hidden = false;
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    errorBanner.hidden = true;
    emptyHint.hidden = true;
    submitBtn.disabled = true;
    submitLabel.textContent = "Procesando pre-evaluación...";
    submitSpinner.hidden = false;

    const { quota, total } = calculateLoan();
    const cfg = FREQ_CONFIG[state.freq];
    const unit = state.term === 1 ? cfg.unitSingular : cfg.unitPlural;

    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitLabel.textContent = "Enviar pre-evaluación demostrativa";
      submitSpinner.hidden = true;

      form.hidden = true;
      successBox.hidden = false;

      const nombre = fields.nombre.el.value.trim();
      successMessage.textContent = `Gracias, ${nombre}. Esta es una simulación de muestra: en un flujo real, un asesor comercial de Los Olivos coordinaría la visita a tu local.`;

      const rows = [
        ["Capital simulado", formatSoles(state.amount, 2)],
        ["Plan elegido", `${state.term} ${unit} (${state.freq})`],
        ["Cuota referencial", formatSoles(quota, 2)],
        ["Total referencial", formatSoles(total, 2)],
        ["Giro y zona", `${fields.rubro.el.value} · ${fields.zona.el.value.trim()}`]
      ];

      successDetails.replaceChildren(
        ...rows.map(([label, value]) => {
          const rowEl = document.createElement("div");
          const dt = document.createElement("dt");
          const dd = document.createElement("dd");
          dt.textContent = label;
          dd.textContent = value;
          rowEl.append(dt, dd);
          return rowEl;
        })
      );

      newQueryBtn.focus();
    }, 650);
  });

  newQueryBtn.addEventListener("click", () => {
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].err.textContent = "";
      fields[key].el.setAttribute("aria-invalid", "false");
    });
    successBox.hidden = true;
    errorBanner.hidden = true;
    emptyHint.hidden = false;
    form.hidden = false;
    fields.nombre.el.focus();
  });

  // Inicialización
  updateTermBounds();
  renderSimulator();
})();
