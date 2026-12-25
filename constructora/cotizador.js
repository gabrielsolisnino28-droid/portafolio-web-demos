/* ==========================================================================
   cotizador.js — Estimador Referencial de Obra (Frontend Demo)
   - Calcula rango de inversión, plazo y desglose por partidas en USD o PEN
   - Validación accesible, estado de carga y confirmación sin backend
   ========================================================================== */

(() => {
  const modal = document.getElementById("modal-cotizador");
  const form = document.getElementById("quote-form");
  if (!modal || !form) return;

  const typeSelect = document.getElementById("quote-type");
  const areaInput = document.getElementById("quote-area");
  const areaOutput = document.getElementById("quote-area-output");
  const finishInputs = Array.from(form.querySelectorAll('input[name="finish"]'));
  const currencyBtns = Array.from(modal.querySelectorAll(".currency-btn"));
  const feedbackEl = document.getElementById("quote-feedback");
  const submitBtn = document.getElementById("quote-submit-btn");

  const summaryRange = document.getElementById("summary-range");
  const summaryRate = document.getElementById("summary-rate");
  const summaryMonths = document.getElementById("summary-months");
  const bdStructure = document.getElementById("bd-structure");
  const bdMep = document.getElementById("bd-mep");
  const bdFinish = document.getElementById("bd-finish");

  // Tarifas referenciales de ejemplo por m² en USD
  const BASE_RATES_USD = {
    residencial: { estandar: [850, 960], premium: [1050, 1200], alta: [1350, 1550], baseMonths: 7 },
    edificio: { estandar: [780, 890], premium: [960, 1120], alta: [1220, 1400], baseMonths: 12 },
    comercial: { estandar: [720, 840], premium: [920, 1080], alta: [1180, 1380], baseMonths: 4 },
    industrial: { estandar: [520, 620], premium: [660, 780], alta: [820, 960], baseMonths: 5 },
  };

  const EXCHANGE_PEN = 3.75;
  let currency = "USD";
  let lastTriggerEl = null;

  function formatMoney(amountUsd) {
    const value = currency === "PEN" ? Math.round(amountUsd * EXCHANGE_PEN) : Math.round(amountUsd);
    const prefix = currency === "PEN" ? "S/ " : "$ ";
    return prefix + value.toLocaleString("en-US");
  }

  function getSelectedFinish() {
    const checked = finishInputs.find((i) => i.checked);
    return checked ? checked.value : "premium";
  }

  function updateEstimate() {
    const type = typeSelect.value;
    const area = Number(areaInput.value) || 350;
    const finish = getSelectedFinish();
    const config = BASE_RATES_USD[type] || BASE_RATES_USD.residencial;
    const [minRate, maxRate] = config[finish] || config.premium;

    areaOutput.textContent = `${area.toLocaleString("en-US")} m²`;

    const minTotal = area * minRate;
    const maxTotal = area * maxRate;
    const midTotal = (minTotal + maxTotal) / 2;

    const extraMonths = Math.floor(area / 350);
    const minMonths = config.baseMonths + extraMonths;
    const maxMonths = minMonths + 2;

    summaryRange.textContent = `${formatMoney(minTotal)} – ${formatMoney(maxTotal)}`;
    summaryRate.textContent = `Referencia: ${formatMoney(minRate)} – ${formatMoney(maxRate)} / m²`;
    summaryMonths.textContent = `${minMonths} – ${maxMonths} meses`;

    bdStructure.textContent = formatMoney(midTotal * 0.45);
    bdMep.textContent = formatMoney(midTotal * 0.2);
    bdFinish.textContent = formatMoney(midTotal * 0.35);
  }

  function openModal(presetType, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    if (presetType && BASE_RATES_USD[presetType]) {
      typeSelect.value = presetType;
    }
    feedbackEl.hidden = true;
    feedbackEl.className = "form-feedback";
    updateEstimate();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    typeSelect.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openQuote, btn));
  });

  window.addEventListener("vertice:open-quote", (e) => {
    openModal(e.detail?.type || "residencial");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  typeSelect.addEventListener("change", updateEstimate);
  areaInput.addEventListener("input", updateEstimate);
  finishInputs.forEach((input) => input.addEventListener("change", updateEstimate));

  currencyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currency = btn.dataset.currency;
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateEstimate();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const district = form.district.value.trim();

    if (name.length < 3 || phone.length < 6 || district.length < 2) {
      feedbackEl.textContent = "Por favor completa tu nombre, teléfono y distrito para simular el envío.";
      feedbackEl.className = "form-feedback is-error";
      feedbackEl.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Generando resumen...";
    feedbackEl.hidden = true;

    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Solicitar visita técnica (demo)";
      feedbackEl.textContent = `¡Solicitud registrada en modo demo para ${name}! Rango estimado: ${summaryRange.textContent} (${areaOutput.textContent} en ${district}).`;
      feedbackEl.className = "form-feedback is-success";
      feedbackEl.hidden = false;
    }, 450);
  });

  updateEstimate();
})();
