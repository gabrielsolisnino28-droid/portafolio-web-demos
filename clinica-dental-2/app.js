(() => {
  "use strict";

  const NEEDS = {
    limpieza: {
      label: "Limpieza dental (S/ 140)",
      shortTitle: "Limpieza dental con ultrasonido",
      shortMeta: "Desde S/ 140 · Duración aproximada 45 min",
      tag: "Prevención · Adultos y jóvenes",
      title: "Limpieza dental con ultrasonido y pulido",
      price: "S/ 140",
      duration: "Sesión única · 45 min",
      desc: "Ideal si pasaron más de seis meses desde tu último control, notas sarro en la base de los dientes o quieres empezar un plan preventivo sin molestias.",
      includes: [
        "Evaluación clínica completa con fotos intraorales.",
        "Destartraje ultrasónico suave para retirar sarro y placa.",
        "Pulido con pasta profiláctica y aplicación de flúor según necesidad."
      ],
      advice: "Si sientes sensibilidad al agua fría, avísanos al llegar para regular la temperatura y potencia del ultrasonido."
    },
    ortodoncia: {
      label: "Ortodoncia (desde S/ 190/mes)",
      shortTitle: "Evaluación de ortodoncia invisible o estética",
      shortMeta: "Cuotas desde S/ 190/mes · Evaluación inicial S/ 80",
      tag: "Alineación · Adolescentes y adultos",
      title: "Ortodoncia invisible y brackets estéticos",
      price: "Desde S/ 190/mes",
      duration: "Evaluación inicial · 40 min",
      desc: "Para corregir apiñamiento, espacios o mordida cruzada con un cronograma realista y cuotas claras desde el primer control.",
      includes: [
        "Revisión de mordida y fotografías diagnósticas.",
        "Comparativa entre alineadores transparentes y brackets cerámicos.",
        "Cronograma estimado y presupuesto por etapas sin costos ocultos."
      ],
      advice: "Si ya cuentas con una radiografía panorámica reciente (menos de 6 meses), tráela para aprovechar mejor la primera cita."
    },
    blanqueamiento: {
      label: "Blanqueamiento (S/ 380)",
      shortTitle: "Blanqueamiento dental controlado en consultorio",
      shortMeta: "S/ 380 sesión clínica · Duración aproximada 60 min",
      tag: "Estética conservadora · Adultos",
      title: "Blanqueamiento dental seguro y natural",
      price: "S/ 380",
      duration: "Sesión clínica · 60 min",
      desc: "Pensado para aclarar tonos oscurecidos por café, té o el paso del tiempo, cuidando el esmalte y evitando sensibilidad innecesaria.",
      includes: [
        "Registro de tono inicial y revisión de esmalte y encías.",
        "Protección gingival completa y aplicación controlada de gel aclarador.",
        "Tratamiento desensibilizante al finalizar y guía de cuidados."
      ],
      advice: "Para un resultado parejo, conviene haber realizado una limpieza dental en los últimos 3 meses."
    },
    odontopediatria: {
      label: "Odontopediatría (S/ 110)",
      shortTitle: "Primera visita y control de odontopediatría",
      shortMeta: "Consulta S/ 110 · Niños de 1 a 14 años",
      tag: "Infancia · Trato respetuoso",
      title: "Odontopediatría sin apuros ni sobresaltos",
      price: "S/ 110",
      duration: "Sesión amigable · 35 min",
      desc: "Diseñada para que niñas y niños conozcan el consultorio con calma, pierdan el miedo y mantengan sus dientes sanos durante el crecimiento.",
      includes: [
        "Adaptación gradual mostrando cada instrumento de forma sencilla.",
        "Revisión de caries tempranas, encías y erupción dental.",
        "Guía práctica de cepillado y flúor barniz preventivo si aplica."
      ],
      advice: "Evita anticipar palabras como 'no te va a doler'; cuéntale que vamos a contar sus dientes y verlos en pantalla."
    },
    urgencia: {
      label: "Urgencia dental (S/ 90)",
      shortTitle: "Atención prioritaria de urgencia en el día",
      shortMeta: "Evaluación S/ 90 · Cupos diarios reservados",
      tag: "Prioridad · Mismo día",
      title: "Alivio de dolor o fractura dental",
      price: "S/ 90",
      duration: "Atención prioritaria · 30 a 45 min",
      desc: "Para dolor agudo de muela, sensibilidad intensa, fractura por golpe o curación que se salió y molesta al comer.",
      includes: [
        "Diagnóstico enfocado en la pieza afectada y radiografía periapical.",
        "Manejo inmediato del dolor o restauración temporal/definitiva.",
        "Plan escrito si requiere una segunda cita con especialista."
      ],
      advice: "Si se fracturó un fragmento del diente, guárdalo en un recipiente limpio con suero fisiológico o leche fría y tráelo."
    }
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeNeed = "limpieza";
  let orientTimer = null;

  // Elementos Hero
  const heroChips = document.querySelectorAll("[data-need-trigger]");
  const heroTitle = document.getElementById("hero-preview-title");
  const heroMeta = document.getElementById("hero-preview-meta");

  // Elementos Orientador
  const tabButtons = document.querySelectorAll(".tab-btn[data-need]");
  const orientPanel = document.getElementById("orientador-panel");
  const orientLoading = document.getElementById("orientador-loading");
  const orientEmpty = document.getElementById("orientador-empty");
  const orientContent = document.getElementById("orientador-content");
  const needTag = document.getElementById("need-tag");
  const needTitle = document.getElementById("need-title");
  const needPrice = document.getElementById("need-price");
  const needDuration = document.getElementById("need-duration");
  const needDesc = document.getElementById("need-desc");
  const needIncludes = document.getElementById("need-includes");
  const needAdvice = document.getElementById("need-advice");
  const needSelectBooking = document.getElementById("need-select-booking");
  const needClearBtn = document.getElementById("need-clear-btn");
  const orientResetBtn = document.getElementById("orientador-reset-btn");

  // Elementos Booking
  const bookingForm = document.getElementById("booking-form");
  const bookingSuccess = document.getElementById("booking-success");
  const bookingSubmit = document.getElementById("booking-submit");
  const bookingSubmitLabel = bookingSubmit?.querySelector(".btn__label");
  const bookingClear = document.getElementById("booking-clear");
  const bookingNew = document.getElementById("booking-new");
  const bookingStatus = document.getElementById("booking-status");
  const inputName = document.getElementById("patient-name");
  const inputNeed = document.getElementById("patient-need");
  const inputSlot = document.getElementById("patient-slot");
  const inputPhone = document.getElementById("patient-phone");
  const inputNote = document.getElementById("patient-note");

  const summaryEmpty = document.getElementById("booking-summary-empty");
  const summaryFilled = document.getElementById("booking-summary-filled");
  const summaryName = document.getElementById("summary-name");
  const summaryNeed = document.getElementById("summary-need");
  const summarySlot = document.getElementById("summary-slot");

  const successCode = document.getElementById("success-code");
  const successText = document.getElementById("success-text");
  const successDetails = document.getElementById("success-details");

  function renderNeedContent(key) {
    const data = NEEDS[key];
    if (!data) return;

    needTag.textContent = data.tag;
    needTitle.textContent = data.title;
    needPrice.textContent = data.price;
    needDuration.textContent = data.duration;
    needDesc.textContent = data.desc;
    needAdvice.textContent = data.advice;

    needIncludes.innerHTML = "";
    data.includes.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      needIncludes.appendChild(li);
    });

    heroTitle.textContent = data.shortTitle;
    heroMeta.textContent = data.shortMeta;
  }

  function syncActiveControls(key) {
    heroChips.forEach((chip) => {
      const isMatch = chip.dataset.needTrigger === key;
      chip.classList.toggle("is-active", isMatch);
      chip.setAttribute("aria-pressed", String(isMatch));
    });

    tabButtons.forEach((tab) => {
      const isMatch = tab.dataset.need === key;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    if (key && orientPanel) {
      orientPanel.setAttribute("aria-labelledby", `tab-${key}`);
    }
  }

  function selectNeed(key, { showBriefLoading = false } = {}) {
    if (!NEEDS[key]) return;
    activeNeed = key;
    syncActiveControls(key);

    if (orientTimer) {
      window.clearTimeout(orientTimer);
      orientTimer = null;
    }

    orientEmpty.hidden = true;

    if (showBriefLoading && !prefersReducedMotion) {
      orientContent.hidden = true;
      orientLoading.hidden = false;
      orientTimer = window.setTimeout(() => {
        renderNeedContent(key);
        orientLoading.hidden = true;
        orientContent.hidden = false;
      }, 220);
    } else {
      orientLoading.hidden = true;
      renderNeedContent(key);
      orientContent.hidden = false;
    }
  }

  function clearNeedSelection() {
    if (orientTimer) {
      window.clearTimeout(orientTimer);
      orientTimer = null;
    }
    activeNeed = "";
    syncActiveControls("");
    orientLoading.hidden = true;
    orientContent.hidden = true;
    orientEmpty.hidden = false;
  }

  heroChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      selectNeed(chip.dataset.needTrigger, { showBriefLoading: false });
    });
  });

  tabButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectNeed(tab.dataset.need, { showBriefLoading: true });
    });
  });

  needClearBtn?.addEventListener("click", clearNeedSelection);
  orientResetBtn?.addEventListener("click", () => selectNeed("limpieza", { showBriefLoading: false }));

  needSelectBooking?.addEventListener("click", () => {
    if (activeNeed && inputNeed) {
      inputNeed.value = activeNeed;
      updateLiveSummary();
    }
    const bookingSection = document.getElementById("agendar");
    bookingSection?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    window.setTimeout(() => inputName?.focus(), prefersReducedMotion ? 0 : 350);
  });

  // Acordeón fluido de tratamientos
  const accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    const items = accordion.querySelectorAll(".accordion-item");
    items.forEach((item) => {
      const btn = item.querySelector(".accordion-trigger");
      btn?.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".accordion-trigger")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // Resumen en vivo y validación del formulario de agenda
  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;
    errEl.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function updateLiveSummary() {
    const nameVal = inputName.value.trim();
    const needKey = inputNeed.value;
    const slotVal = inputSlot.value;

    if (!nameVal && !needKey) {
      summaryEmpty.hidden = false;
      summaryFilled.hidden = true;
      return;
    }

    summaryEmpty.hidden = true;
    summaryFilled.hidden = false;
    summaryName.textContent = nameVal || "Por completar";
    summaryNeed.textContent = NEEDS[needKey]?.label || "Por elegir";
    summarySlot.textContent = slotVal;
  }

  function validateForm() {
    let valid = true;
    const nameVal = inputName.value.trim();
    const needVal = inputNeed.value;
    const phoneDigits = inputPhone.value.replace(/\D/g, "");

    if (nameVal.length < 3) {
      setFieldError(inputName, "error-name", "Escribe tu nombre y apellido (mínimo 3 letras).");
      valid = false;
    } else {
      setFieldError(inputName, "error-name", "");
    }

    if (!needVal || !NEEDS[needVal]) {
      setFieldError(inputNeed, "error-need", "Selecciona el motivo de tu consulta.");
      valid = false;
    } else {
      setFieldError(inputNeed, "error-need", "");
    }

    if (phoneDigits.length < 7) {
      setFieldError(inputPhone, "error-phone", "Ingresa un número de ejemplo de al menos 7 dígitos.");
      valid = false;
    } else {
      setFieldError(inputPhone, "error-phone", "");
    }

    return valid;
  }

  [inputName, inputNeed, inputSlot].forEach((field) => {
    field?.addEventListener("input", updateLiveSummary);
    field?.addEventListener("change", updateLiveSummary);
  });

  inputName?.addEventListener("blur", () => {
    if (inputName.value.trim().length >= 3) setFieldError(inputName, "error-name", "");
  });

  inputPhone?.addEventListener("blur", () => {
    if (inputPhone.value.replace(/\D/g, "").length >= 7) setFieldError(inputPhone, "error-phone", "");
  });

  function resetBookingToEmpty() {
    bookingForm.reset();
    inputNeed.value = "";
    setFieldError(inputName, "error-name", "");
    setFieldError(inputNeed, "error-need", "");
    setFieldError(inputPhone, "error-phone", "");
    bookingStatus.hidden = true;
    bookingStatus.textContent = "";
    bookingSuccess.hidden = true;
    bookingForm.hidden = false;
    updateLiveSummary();
  }

  bookingClear?.addEventListener("click", () => {
    resetBookingToEmpty();
    inputName?.focus();
  });

  bookingNew?.addEventListener("click", () => {
    resetBookingToEmpty();
    inputNeed.value = activeNeed || "limpieza";
    updateLiveSummary();
    inputName?.focus();
  });

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingStatus.hidden = true;
    bookingStatus.textContent = "";

    if (!validateForm()) {
      bookingStatus.textContent = "Revisa los campos marcados para continuar con tu reserva de ejemplo.";
      bookingStatus.hidden = false;
      const firstInvalid = bookingForm.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    bookingSubmit.disabled = true;
    bookingSubmit.classList.add("is-loading");
    if (bookingSubmitLabel) {
      bookingSubmitLabel.textContent = "Preparando tu evaluación...";
    }

    const waitMs = prefersReducedMotion ? 120 : 620;
    window.setTimeout(() => {
      const nameVal = inputName.value.trim();
      const needData = NEEDS[inputNeed.value];
      const slotVal = inputSlot.value;
      const noteVal = inputNote.value.trim();
      const codeNum = 200 + Math.floor(Math.random() * 799);

      successCode.textContent = `Solicitud de ejemplo #ALBA-${codeNum}`;
      successText.textContent = `Gracias, ${nameVal}. Esta es una demostración interactiva: no se ha enviado ningún mensaje externo ni registrado un teléfono real.`;

      successDetails.innerHTML = "";
      const rows = [
        `Motivo: ${needData.label}`,
        `Turno preferido: ${slotVal}`,
        `Sede de ejemplo: Jr. Leoncio Prado 418, Magdalena del Mar`
      ];
      if (noteVal) {
        rows.push(`Nota: ${noteVal}`);
      }
      rows.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        successDetails.appendChild(p);
      });

      bookingSubmit.disabled = false;
      bookingSubmit.classList.remove("is-loading");
      if (bookingSubmitLabel) {
        bookingSubmitLabel.textContent = "Confirmar evaluación de ejemplo";
      }

      bookingForm.hidden = true;
      bookingSuccess.hidden = false;
      bookingSuccess.focus();
    }, waitMs);
  });

  // Inicialización
  renderNeedContent(activeNeed);
  updateLiveSummary();
})();
