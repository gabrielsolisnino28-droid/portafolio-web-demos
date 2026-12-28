(function () {
  "use strict";

  const PACKAGES = {
    "Corte Sastrería": { price: 48, duration: "50 min" },
    "Barba a Navaja": { price: 32, duration: "30 min" },
    "Sesión Completa Casa Tijera": { price: 74, duration: "80 min" },
    "Mantenimiento de Contorno": { price: 24, duration: "20 min" }
  };

  // Cambio de vistas Paquetes <-> Galería del Salón
  const switchBtns = document.querySelectorAll(".switch-btn");
  const panelPaquetes = document.getElementById("vista-paquetes");
  const panelGaleria = document.getElementById("vista-galeria");

  switchBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-view");

      switchBtns.forEach(function (other) {
        const isCurrent = other === btn;
        other.classList.toggle("is-active", isCurrent);
        other.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });

      const showPanel = target === "galeria" ? panelGaleria : panelPaquetes;
      const hidePanel = target === "galeria" ? panelPaquetes : panelGaleria;

      hidePanel.hidden = true;
      hidePanel.classList.remove("is-animating");

      showPanel.hidden = false;
      showPanel.classList.remove("is-animating");
      void showPanel.offsetWidth;
      showPanel.classList.add("is-animating");
    });
  });

  // Barra rápida + Modal de reserva
  const quickBar = document.getElementById("quick-booking-bar");
  const barService = document.getElementById("bar-service");
  const barBarber = document.getElementById("bar-barber");
  const barTime = document.getElementById("bar-time");

  const modalBackdrop = document.getElementById("booking-modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalForm = document.getElementById("modal-booking-form");
  const modalService = document.getElementById("modal-service");
  const modalBarber = document.getElementById("modal-barber");
  const modalTime = document.getElementById("modal-time");
  const modalNameInput = document.getElementById("modal-client-name");
  const modalNameError = document.getElementById("modal-name-error");
  const modalSubmitBtn = document.getElementById("modal-submit-btn");

  const modalReceipt = document.getElementById("modal-receipt");
  const receiptCode = document.getElementById("receipt-code");
  const receiptClient = document.getElementById("receipt-client");
  const receiptService = document.getElementById("receipt-service");
  const receiptBarber = document.getElementById("receipt-barber");
  const receiptTime = document.getElementById("receipt-time");
  const receiptPrice = document.getElementById("receipt-price");
  const receiptWaText = document.getElementById("receipt-wa-text");
  const receiptCopyBtn = document.getElementById("receipt-copy-btn");
  const receiptEditBtn = document.getElementById("receipt-edit-btn");
  const receiptCopyStatus = document.getElementById("receipt-copy-status");

  const inlineEmpty = document.getElementById("inline-empty");
  const inlineConfirmed = document.getElementById("inline-confirmed");
  const inlineCode = document.getElementById("inline-code");
  const inlineSummaryTitle = document.getElementById("inline-summary-title");
  const inlineSummaryMeta = document.getElementById("inline-summary-meta");
  const openModalInlineBtn = document.getElementById("open-modal-inline");
  const openModalCtaBtn = document.getElementById("open-modal-cta");
  const reopenReceiptBtn = document.getElementById("reopen-receipt-btn");

  let lastTriggerEl = null;

  function syncBarToModal() {
    modalService.value = barService.value;
    modalBarber.value = barBarber.value;
    modalTime.value = barTime.value;
  }

  function openModal(options) {
    const opts = options || {};
    lastTriggerEl = document.activeElement;

    if (!opts.keepReceipt) {
      syncBarToModal();
      modalForm.hidden = false;
      modalReceipt.hidden = true;
      modalNameError.hidden = true;
      modalNameError.textContent = "";
      modalNameInput.removeAttribute("aria-invalid");
    }

    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");

    if (opts.keepReceipt) {
      receiptCopyBtn.focus();
    } else {
      modalNameInput.focus();
    }
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  quickBar.addEventListener("submit", function (event) {
    event.preventDefault();
    openModal({ keepReceipt: false });
  });

  document.querySelectorAll(".btn-pick-package").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const svc = btn.getAttribute("data-service");
      if (svc) {
        barService.value = svc;
      }
      openModal({ keepReceipt: false });
    });
  });

  document.querySelectorAll(".btn-pick-barber").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const barber = btn.getAttribute("data-barber");
      if (barber) {
        barBarber.value = barber;
      }
      openModal({ keepReceipt: false });
    });
  });

  openModalInlineBtn.addEventListener("click", function () {
    openModal({ keepReceipt: false });
  });

  openModalCtaBtn.addEventListener("click", function () {
    openModal({ keepReceipt: false });
  });

  reopenReceiptBtn.addEventListener("click", function () {
    openModal({ keepReceipt: true });
  });

  modalCloseBtn.addEventListener("click", closeModal);

  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  modalNameInput.addEventListener("input", function () {
    if (modalNameInput.value.trim().length >= 2) {
      modalNameInput.removeAttribute("aria-invalid");
      modalNameError.hidden = true;
      modalNameError.textContent = "";
    }
  });

  modalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const cleanName = modalNameInput.value.trim();
    if (cleanName.length < 2) {
      modalNameInput.setAttribute("aria-invalid", "true");
      modalNameError.textContent = "Escribe tu nombre para emitir el comprobante.";
      modalNameError.hidden = false;
      modalNameInput.focus();
      return;
    }

    modalNameInput.removeAttribute("aria-invalid");
    modalNameError.hidden = true;
    modalNameError.textContent = "";

    modalSubmitBtn.disabled = true;
    modalSubmitBtn.setAttribute("aria-busy", "true");
    modalSubmitBtn.textContent = "Confirmando espacio...";

    const chosenService = modalService.value;
    const chosenBarber = modalBarber.value;
    const chosenTime = modalTime.value;
    const info = PACKAGES[chosenService] || { price: 48, duration: "50 min" };

    // Sincroniza selección en la barra principal
    barService.value = chosenService;
    barBarber.value = chosenBarber;
    barTime.value = chosenTime;

    window.setTimeout(function () {
      const code = "CT-" + Math.floor(1000 + Math.random() * 9000);

      receiptCode.textContent = code;
      receiptClient.textContent = cleanName;
      receiptService.textContent = chosenService + " (" + info.duration + ")";
      receiptBarber.textContent = chosenBarber;
      receiptTime.textContent = "Hoy · " + chosenTime;
      receiptPrice.textContent = "S/ " + info.price;

      const message = [
        "Hola Casa Tijera, comparto mi reserva de ejemplo:",
        "Código: " + code,
        "Cliente: " + cleanName,
        "Paquete: " + chosenService + " (S/ " + info.price + ")",
        "Barbero: " + chosenBarber,
        "Horario: Hoy " + chosenTime,
        "Salón: Jr. Domeyer 218, Barranco"
      ].join("\n");

      receiptWaText.textContent = message;
      receiptCopyStatus.textContent = "";

      inlineCode.textContent = code;
      inlineSummaryTitle.textContent = chosenService + " con " + chosenBarber;
      inlineSummaryMeta.textContent = "A nombre de " + cleanName + " · Hoy a las " + chosenTime + " · Tarifa S/ " + info.price;
      inlineEmpty.hidden = true;
      inlineConfirmed.hidden = false;

      modalForm.hidden = true;
      modalReceipt.hidden = false;

      modalSubmitBtn.disabled = false;
      modalSubmitBtn.removeAttribute("aria-busy");
      modalSubmitBtn.textContent = "Generar comprobante de turno";
      receiptCopyBtn.focus();
    }, 420);
  });

  receiptEditBtn.addEventListener("click", function () {
    modalReceipt.hidden = true;
    modalForm.hidden = false;
    receiptCopyStatus.textContent = "";
    modalNameInput.focus();
  });

  receiptCopyBtn.addEventListener("click", function () {
    const text = receiptWaText.textContent;
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        receiptCopyStatus.textContent = "Mensaje copiado al portapapeles.";
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  });

  function fallbackCopy(text) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      receiptCopyStatus.textContent = "Mensaje copiado al portapapeles.";
    } catch (_err) {
      receiptCopyStatus.textContent = "Copia el mensaje directamente desde el recuadro superior.";
    }
    document.body.removeChild(helper);
  }
})();
