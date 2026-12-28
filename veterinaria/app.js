(() => {
  "use strict";

  const PRICES = {
    pequeno: { bano: 45, consulta: 50, vacuna: 65, medicado: 55 },
    mediano: { bano: 60, consulta: 50, vacuna: 65, medicado: 70 },
    grande: { bano: 80, consulta: 50, vacuna: 65, medicado: 95 },
    gato: { bano: 55, consulta: 50, vacuna: 70, medicado: 65 },
  };

  const LABELS = {
    pequeno: "Perro pequeño",
    mediano: "Perro mediano",
    grande: "Perro grande",
    gato: "Gato",
    bano: "Baño & corte",
    consulta: "Consulta médica",
    vacuna: "Vacunación",
    medicado: "Baño medicado",
  };

  const SERVICE_NOTES = {
    bano: "Incluye baño tibio hipoalergénico, limpieza de oídos, corte de uñas y cepillado suave.",
    consulta: "Incluye examen físico completo de 30 minutos, peso, revisión dental y plan escrito en soles.",
    vacuna: "Incluye revisión previa, aplicación de vacuna según edad y actualización en carnet digital.",
    medicado: "Incluye evaluación dermatológica breve, baño con champú terapéutico y secado suave controlado.",
  };

  const TRIAGE_DATA = {
    consulta: {
      html: "<strong>Consulta general (30 min):</strong> Revisión de mucosas, peso, corazón, piel y plan preventivo claro antes de aplicar cualquier tratamiento.",
      cta: "Ir al cotizador con consulta médica →",
      service: "consulta",
    },
    vacuna: {
      html: "<strong>Vacunación al día (S/ 65 perros · S/ 70 gatos):</strong> Validamos su carnet actual, confirmamos que esté sano y aplicamos el refuerzo correspondiente.",
      cta: "Cotizar vacunación ahora →",
      service: "vacuna",
    },
    urgencia: {
      html: "<strong>Urgencia de hoy — Línea (01) 555-0142:</strong> Si presenta vómitos seguidos, decaimiento súbito o dificultad para respirar, llámanos para preparar la sala prioritaria antes de llegar.",
      cta: "Dejar aviso rápido de consulta prioritaria →",
      service: "consulta",
    },
  };

  const SPECIES_DATA = {
    perros: {
      tabId: "tab-perros",
      badge: "Consultorio amplio · Feromonas relajantes",
      title: "Perros de todos los tamaños, sin apuros ni ladridos cruzados",
      desc: "Reservamos bloques separados para perros reactivos o nerviosos. Revisamos oídos, dientes, almohadillas y articulaciones sobre una colchoneta antideslizante al nivel del suelo si así se siente más seguro.",
      bullets: [
        "Vacuna quíntuple, séxtuple y antirrábica con recordatorio digital.",
        "Baño dermatológico con agua templada y secado silencioso sin jaulas largas.",
        "Control de peso y desparasitación trimestral adaptada a su rutina de paseos.",
      ],
      room: "Ingreso directo sin esperas junto a otros perros inquietos y premios suaves durante la revisión.",
      rates: [
        ["Consulta médica", "S/ 50"],
        ["Vacunación", "S/ 65"],
        ["Baño & corte", "S/ 45 a S/ 80"],
      ],
      ctaText: "Cotizar para perro →",
      petTarget: "pequeno",
    },
    gatos: {
      tabId: "tab-gatos",
      badge: "Sala felina silenciosa · Cero ladridos",
      title: "Gatos atendidos con tiempo, mantas tibias y manejo respetuoso",
      desc: "Permitimos que tu gato explore la mesa a su propio ritmo desde su transportador. Evitamos sujeciones bruscas y separamos completamente las consultas felinas del área canina.",
      bullets: [
        "Triple felina, leucemia y desparasitación interna con evaluación previa.",
        "Consulta preventiva de salud renal, dental y control de peso en gatos de interior.",
        "Baño higiénico y desenredado suave solo cuando es necesario para su pelaje.",
      ],
      room: "Consultorio felino independiente, iluminación cálida y superficie cubierta con toalla tibia.",
      rates: [
        ["Consulta médica", "S/ 50"],
        ["Vacunación felina", "S/ 70"],
        ["Baño & corte", "S/ 55"],
      ],
      ctaText: "Cotizar para gato →",
      petTarget: "gato",
    },
    mamiferos: {
      tabId: "tab-mamiferos",
      badge: "Conejos, cobayos y hámsteres",
      title: "Pequeños mamíferos con revisión dental y guía de hábitat",
      desc: "Los pequeños mamíferos disimulan molestias hasta que están avanzadas. Hacemos revisiones suaves con equipamiento de precisión y revisamos su alimentación diaria contigo.",
      bullets: [
        "Chequeo de incisivos y molares, control digestivo y pesaje de alta precisión.",
        "Corte seguro de uñas y orientación de heno, verduras frescas y enriquecimiento.",
        "Seguimiento cercano tras cualquier cambio de apetito o comportamiento.",
      ],
      room: "Sala silenciosa de temperatura templada y mesa acolchada lejos de olores de perros o gatos.",
      rates: [
        ["Consulta preventiva", "S/ 50"],
        ["Control dental y uñas", "S/ 40"],
        ["Desparasitación", "S/ 35"],
      ],
      ctaText: "Solicitar consulta preventiva →",
      petTarget: "pequeno",
    },
  };

  let state = {
    pet: "pequeno",
    svc: "bano",
    slot: "Mañana (09:00 – 13:00)",
    species: "perros",
  };

  // Referencias DOM
  const triageBtns = document.querySelectorAll("[data-triage]");
  const triageText = document.getElementById("triage-text");
  const triageGo = document.getElementById("triage-go");

  const speciesTabs = document.querySelectorAll("[data-species]");
  const speciesPanel = document.getElementById("species-panel");
  const spBadge = document.getElementById("sp-badge");
  const spTitle = document.getElementById("sp-title");
  const spDesc = document.getElementById("sp-desc");
  const spList = document.getElementById("sp-list");
  const spRoom = document.getElementById("sp-room");
  const spRates = document.getElementById("sp-rates");
  const spCta = document.getElementById("sp-cta");

  const petChips = document.querySelectorAll("#pet-chips [data-pet]");
  const svcChips = document.querySelectorAll("#svc-chips [data-svc]");
  const slotChips = document.querySelectorAll("#slot-chips [data-slot]");

  const priceEl = document.getElementById("vet-price");
  const summarySelection = document.getElementById("summary-selection");
  const summaryIncludes = document.getElementById("summary-includes");
  const rBano = document.getElementById("r-bano");
  const rConsulta = document.getElementById("r-consulta");
  const rVacuna = document.getElementById("r-vacuna");
  const rMedicado = document.getElementById("r-medicado");

  const form = document.getElementById("quote-form");
  const petNameInput = document.getElementById("pet-name");
  const ownerNameInput = document.getElementById("owner-name");
  const petNameError = document.getElementById("pet-name-error");
  const submitBtn = document.getElementById("quote-submit");
  const resetBtn = document.getElementById("quote-reset");

  const receiptEmpty = document.getElementById("receipt-empty");
  const receiptReady = document.getElementById("receipt-ready");
  const receiptCode = document.getElementById("receipt-code");
  const receiptMeta = document.getElementById("receipt-meta");
  const waPreview = document.getElementById("wa-preview");
  const copyBtn = document.getElementById("copy-msg");
  const copyFeedback = document.getElementById("copy-feedback");

  function setPet(petKey) {
    state.pet = petKey;
    petChips.forEach((btn) => {
      const active = btn.dataset.pet === petKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateCalculator();
  }

  function setService(svcKey) {
    state.svc = svcKey;
    svcChips.forEach((btn) => {
      const active = btn.dataset.svc === svcKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateCalculator();
  }

  function setSlot(slotText) {
    state.slot = slotText;
    slotChips.forEach((btn) => {
      const active = btn.dataset.slot === slotText;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function updateCalculator() {
    const petRates = PRICES[state.pet];
    const amount = petRates[state.svc];
    priceEl.textContent = `S/ ${amount.toFixed(2)}`;
    summarySelection.textContent = `${LABELS[state.pet]} · ${LABELS[state.svc]}`;
    summaryIncludes.textContent = SERVICE_NOTES[state.svc];
    rBano.textContent = `S/ ${petRates.bano}`;
    rConsulta.textContent = `S/ ${petRates.consulta}`;
    rVacuna.textContent = `S/ ${petRates.vacuna}`;
    rMedicado.textContent = `S/ ${petRates.medicado}`;
  }

  // Triaje rápido en portada
  triageBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.triage;
      const item = TRIAGE_DATA[key];
      if (!item) return;
      triageBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      triageText.innerHTML = item.html;
      triageGo.textContent = item.cta;
      triageGo.dataset.serviceTarget = item.service;
    });
  });

  triageGo.addEventListener("click", () => {
    const targetSvc = triageGo.dataset.serviceTarget || "consulta";
    setService(targetSvc);
    document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" });
    petNameInput.focus({ preventScroll: true });
  });

  // Selector instantáneo por especie con transición suave
  let speciesTimer = null;
  function renderSpecies(key) {
    const data = SPECIES_DATA[key];
    if (!data) return;
    state.species = key;
    speciesTabs.forEach((tab) => {
      const active = tab.dataset.species === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    speciesPanel.classList.add("is-switching");
    window.clearTimeout(speciesTimer);
    speciesTimer = window.setTimeout(() => {
      speciesPanel.setAttribute("aria-labelledby", data.tabId);
      spBadge.textContent = data.badge;
      spTitle.textContent = data.title;
      spDesc.textContent = data.desc;
      spList.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
      spRoom.textContent = data.room;
      spRates.innerHTML = data.rates
        .map(([label, val]) => `<div><dt>${label}</dt><dd>${val}</dd></div>`)
        .join("");
      spCta.textContent = data.ctaText;
      speciesPanel.classList.remove("is-switching");
    }, 110);
  }

  speciesTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSpecies(tab.dataset.species));
  });

  spCta.addEventListener("click", () => {
    const data = SPECIES_DATA[state.species];
    if (state.species === "mamiferos") {
      setPet("pequeno");
      setService("consulta");
    } else if (data) {
      setPet(data.petTarget);
    }
    document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" });
    petNameInput.focus({ preventScroll: true });
  });

  // Chips cotizador
  petChips.forEach((btn) => btn.addEventListener("click", () => setPet(btn.dataset.pet)));
  svcChips.forEach((btn) => btn.addEventListener("click", () => setService(btn.dataset.svc)));
  slotChips.forEach((btn) => btn.addEventListener("click", () => setSlot(btn.dataset.slot)));

  function clearNameError() {
    petNameInput.removeAttribute("aria-invalid");
    petNameError.hidden = true;
    petNameError.textContent = "";
  }

  petNameInput.addEventListener("input", () => {
    if (petNameInput.value.trim().length >= 2) clearNameError();
  });

  function generateCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `VA-${num}`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const petName = petNameInput.value.trim();
    if (petName.length < 2) {
      petNameInput.setAttribute("aria-invalid", "true");
      petNameError.textContent = "Escribe el nombre de tu mascota (al menos 2 letras) para generar el comprobante.";
      petNameError.hidden = false;
      petNameInput.focus();
      return;
    }

    clearNameError();
    const owner = ownerNameInput.value.trim();
    const price = PRICES[state.pet][state.svc];
    const btnLabel = submitBtn.querySelector(".btn-label");

    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    btnLabel.textContent = "Generando comprobante...";

    window.setTimeout(() => {
      const code = generateCode();
      const petLabel = LABELS[state.pet];
      const svcLabel = LABELS[state.svc];
      const tutorPart = owner ? ` Soy ${owner}.` : "";
      const message =
        `Hola Veterinaria Alborada, quiero reservar ${svcLabel} para ${petName} (${petLabel}).` +
        `${tutorPart} Horario preferido: ${state.slot}. Tarifa cotizada: S/ ${price.toFixed(2)}. Código: ${code}.`;

      receiptCode.textContent = code;
      receiptMeta.textContent = `${petName} · ${petLabel} · ${svcLabel} · ${state.slot} · S/ ${price.toFixed(2)}`;
      waPreview.value = message;
      copyFeedback.textContent = "";

      receiptEmpty.hidden = true;
      receiptReady.hidden = false;

      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      btnLabel.textContent = "Confirmar solicitud de turno";
    }, 360);
  });

  resetBtn.addEventListener("click", () => {
    form.reset();
    clearNameError();
    setPet("pequeno");
    setService("bano");
    setSlot("Mañana (09:00 – 13:00)");
    receiptReady.hidden = true;
    receiptEmpty.hidden = false;
    copyFeedback.textContent = "";
  });

  copyBtn.addEventListener("click", async () => {
    const text = waPreview.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        waPreview.select();
        document.execCommand("copy");
      }
      copyFeedback.textContent = "Mensaje copiado al portapapeles.";
    } catch {
      waPreview.select();
      copyFeedback.textContent = "Selecciona y copia el mensaje desde el recuadro.";
    }
  });

  updateCalculator();
})();
