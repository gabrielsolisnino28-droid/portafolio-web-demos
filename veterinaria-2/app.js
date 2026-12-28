(() => {
  "use strict";

  const STEPS = [
    {
      tag: "Etapa 1 de 4 · 5 a 10 minutos",
      title: "Triaje al ingreso y estabilización inmediata",
      desc: "Al llegar, un médico veterinario evalúa frecuencia cardíaca, respiración, temperatura y nivel de dolor para definir prioridad de atención sin esperas innecesarias.",
      points: [
        "Clasificación inmediata entre consulta regular y urgencia prioritaria.",
        "Pesaje silencioso y separación entre perros y gatos desde recepción.",
        "Si pre-registraste tu llegada, el expediente ya está abierto al entrar.",
      ],
      deliverable: "Ficha de signos vitales y asignación directa al consultorio o sala de estabilización.",
    },
    {
      tag: "Etapa 2 de 4 · 20 a 35 minutos",
      title: "Evaluación médica y laboratorio en la misma sede",
      desc: "Si se requieren análisis de sangre, bioquímica, ecografía o radiografía digital, se toman y procesan en nuestro laboratorio interno para decidir con evidencia real.",
      points: [
        "Hemograma y perfil hepático o renal listos en aproximadamente 30 minutos.",
        "Ecografía y rayos X sin traslados externos ni esperas al día siguiente.",
        "Explicación directa de cada hallazgo en lenguaje comprensible.",
      ],
      deliverable: "Resultados digitales adjuntos al historial compartido de nuestras 3 sedes.",
    },
    {
      tag: "Etapa 3 de 4 · Transparencia total",
      title: "Plan terapéutico y presupuesto claro en soles",
      desc: "Antes de administrar medicación hospitalaria, iniciar fluidoterapia o programar una cirugía, revisamos contigo el presupuesto detallado y las alternativas disponibles.",
      points: [
        "Desglose escrito en soles de procedimientos prioritarios y opcionales.",
        "Aplicación inmediata de descuentos si cuentas con Plan Preventivo.",
        "Medicación fraccionada para continuar el tratamiento en casa sin sobrantes.",
      ],
      deliverable: "Plan médico impreso y digital con horarios exactos de medicación y costos firmados.",
    },
    {
      tag: "Etapa 4 de 4 · Post-consulta",
      title: "Seguimiento en casa y control de evolución",
      desc: "El alta no termina en la puerta. Te indicamos señales de alerta, pautas de alimentación y coordinamos el control de revisión o el reporte diario si estuvo internado.",
      points: [
        "Receta clara con dosis por peso y recomendaciones de reposo o dieta.",
        "Recordatorio de control a las 48 o 72 horas según el diagnóstico.",
        "Acceso continuo a la guardia 24h en Surco si notas cualquier cambio nocturno.",
      ],
      deliverable: "Resumen de alta clínica y fecha sugerida para el control de evolución.",
    },
  ];

  const PLANS = {
    mensual: {
      cachorro: { price: "S/ 69", suffix: "/mes", sub: "Primer año de vacunas y controles" },
      adulto: { price: "S/ 89", suffix: "/mes", sub: "Chequeo anual y prevención completa" },
      senior: { price: "S/ 119", suffix: "/mes", sub: "Monitoreo geriátrico y guardia" },
    },
    anual: {
      cachorro: { price: "S/ 704", suffix: "/año", sub: "Equivale a S/ 58.60/mes · Ahorras S/ 124" },
      adulto: { price: "S/ 908", suffix: "/año", sub: "Equivale a S/ 75.60/mes · Ahorras S/ 160" },
      senior: { price: "S/ 1,214", suffix: "/año", sub: "Equivale a S/ 101.10/mes · Ahorras S/ 214" },
    },
  };

  let currentStep = 0;

  // Stepper + barra de progreso scaleX
  const progressFill = document.getElementById("journey-progress");
  const stepTabs = document.querySelectorAll(".step-tab");
  const journeyPanel = document.getElementById("journey-panel");
  const jTag = document.getElementById("j-tag");
  const jTitle = document.getElementById("j-title");
  const jDesc = document.getElementById("j-desc");
  const jPoints = document.getElementById("j-points");
  const jDeliverable = document.getElementById("j-deliverable");
  const prevBtn = document.getElementById("step-prev");
  const nextBtn = document.getElementById("step-next");

  let stepTimer = null;
  function renderStep(index) {
    const safeIndex = Math.max(0, Math.min(STEPS.length - 1, index));
    currentStep = safeIndex;
    const data = STEPS[safeIndex];

    const fraction = (safeIndex + 1) / STEPS.length;
    progressFill.style.transform = `scaleX(${fraction})`;

    stepTabs.forEach((tab, idx) => {
      const active = idx === safeIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    prevBtn.disabled = safeIndex === 0;
    nextBtn.disabled = safeIndex === STEPS.length - 1;
    nextBtn.textContent = safeIndex === STEPS.length - 1 ? "Última etapa" : "Siguiente etapa →";

    journeyPanel.classList.add("is-updating");
    window.clearTimeout(stepTimer);
    stepTimer = window.setTimeout(() => {
      journeyPanel.setAttribute("aria-labelledby", `step-tab-${safeIndex}`);
      jTag.textContent = data.tag;
      jTitle.textContent = data.title;
      jDesc.textContent = data.desc;
      jPoints.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join("");
      jDeliverable.textContent = data.deliverable;
      journeyPanel.classList.remove("is-updating");
    }, 90);
  }

  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderStep(Number(tab.dataset.step)));
  });
  prevBtn.addEventListener("click", () => renderStep(currentStep - 1));
  nextBtn.addEventListener("click", () => renderStep(currentStep + 1));

  // Alternador Mensual / Anual de planes
  const billingBtns = document.querySelectorAll("[data-billing]");
  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;
      const pricing = PLANS[mode];
      if (!pricing) return;

      billingBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      ["cachorro", "adulto", "senior"].forEach((key) => {
        const priceNode = document.querySelector(`[data-plan-price="${key}"]`);
        const subNode = document.querySelector(`[data-plan-sub="${key}"]`);
        if (priceNode) {
          priceNode.innerHTML = `${pricing[key].price}<small>${pricing[key].suffix}</small>`;
        }
        if (subNode) {
          subNode.textContent = pricing[key].sub;
        }
      });
    });
  });

  // Botones de elegir plan -> pre-llenan pre-registro
  const typeSelect = document.getElementById("nv-type");
  const petInput = document.getElementById("nv-pet");
  document.querySelectorAll(".plan-pick").forEach((btn) => {
    btn.addEventListener("click", () => {
      const planName = btn.dataset.pickPlan;
      if (planName && typeSelect) {
        typeSelect.value = planName;
      }
      document.getElementById("preregistro").scrollIntoView({ behavior: "smooth" });
      petInput.focus({ preventScroll: true });
    });
  });

  // Formulario de pre-registro
  const form = document.getElementById("prereg-form");
  const branchSelect = document.getElementById("nv-branch");
  const speciesSelect = document.getElementById("nv-species");
  const ownerInput = document.getElementById("nv-owner");
  const reasonInput = document.getElementById("nv-reason");
  const petError = document.getElementById("nv-pet-error");
  const ownerError = document.getElementById("nv-owner-error");
  const submitBtn = document.getElementById("nv-submit");
  const resetBtn = document.getElementById("nv-reset");

  const emptyBox = document.getElementById("nv-empty");
  const readyBox = document.getElementById("nv-ready");
  const codeEl = document.getElementById("nv-code");
  const summaryEl = document.getElementById("nv-summary");
  const waBox = document.getElementById("nv-wa-text");
  const copyBtn = document.getElementById("nv-copy");
  const copyStatus = document.getElementById("nv-copy-status");

  function setError(input, errorEl, msg) {
    input.setAttribute("aria-invalid", "true");
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  function clearError(input, errorEl) {
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  petInput.addEventListener("input", () => {
    if (petInput.value.trim().length >= 2) clearError(petInput, petError);
  });

  ownerInput.addEventListener("input", () => {
    if (ownerInput.value.trim().length >= 3) clearError(ownerInput, ownerError);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const petName = petInput.value.trim();
    const ownerName = ownerInput.value.trim();
    let firstInvalid = null;

    if (petName.length < 2) {
      setError(petInput, petError, "Indica el nombre de tu mascota (mínimo 2 letras).");
      firstInvalid = firstInvalid || petInput;
    } else {
      clearError(petInput, petError);
    }

    if (ownerName.length < 3) {
      setError(ownerInput, ownerError, "Escribe tu nombre completo para registrar la ficha.");
      firstInvalid = firstInvalid || ownerInput;
    } else {
      clearError(ownerInput, ownerError);
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const label = submitBtn.querySelector(".btn-label");
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    label.textContent = "Creando ficha...";

    window.setTimeout(() => {
      const code = `NV-${Math.floor(1000 + Math.random() * 9000)}`;
      const type = typeSelect.value;
      const branch = branchSelect.value;
      const species = speciesSelect.value;
      const reason = reasonInput.value.trim() || "Evaluación clínica general";

      codeEl.textContent = code;
      summaryEl.innerHTML = [
        ["Solicitud", type],
        ["Sede", branch],
        ["Paciente", `${petName} (${species})`],
        ["Tutor", ownerName],
        ["Motivo", reason],
      ]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
        .join("");

      waBox.value =
        `Hola Hospital Veterinario Nido Verde, envío mi pre-registro (${code}). ` +
        `Solicitud: ${type}. Sede: ${branch}. Paciente: ${petName} (${species}). ` +
        `Tutor: ${ownerName}. Motivo: ${reason}.`;

      copyStatus.textContent = "";
      emptyBox.hidden = true;
      readyBox.hidden = false;

      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      label.textContent = "Generar ficha de pre-registro";
    }, 360);
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    clearError(petInput, petError);
    clearError(ownerInput, ownerError);
    readyBox.hidden = true;
    emptyBox.hidden = false;
    copyStatus.textContent = "";
  });

  copyBtn.addEventListener("click", async () => {
    const text = waBox.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        waBox.select();
        document.execCommand("copy");
      }
      copyStatus.textContent = "Mensaje copiado.";
    } catch {
      waBox.select();
      copyStatus.textContent = "Copia el texto seleccionado del recuadro.";
    }
  });
})();
