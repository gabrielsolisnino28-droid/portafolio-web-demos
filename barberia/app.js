(function () {
  "use strict";

  const SERVICES = [
    {
      name: "Corte Clásico o Fade",
      price: 35,
      duration: "40 min",
      categories: ["cortes"],
      desc: "Diagnóstico rápido, corte a tijera o degradado a máquina, perfilado a navaja y lavado ligero."
    },
    {
      name: "Barba & Toalla Caliente",
      price: 25,
      duration: "25 min",
      categories: ["barba"],
      desc: "Vapor aromático, espuma densa, perfilado geométrico a navaja y bálsamo hidratante frío."
    },
    {
      name: "Ritual Completo (Corte + Barba)",
      price: 55,
      duration: "65 min",
      categories: ["cortes", "barba"],
      desc: "Sesión integral de corte clásico o fade junto con barba a toalla caliente, lavado y peinado."
    },
    {
      name: "Perfilado Express",
      price: 20,
      duration: "15 min",
      categories: ["barba"],
      desc: "Limpieza de patillas, nuca y línea superior de mejillas para mantener tu corte entre visitas."
    }
  ];

  const tabButtons = document.querySelectorAll("[data-tab]");
  const boardPanel = document.getElementById("pizarra-panel");
  const boardList = document.getElementById("service-board-list");
  const barberShortcuts = document.querySelectorAll(".btn-select-barber");

  const bookingForm = document.getElementById("booking-form");
  const serviceSelect = document.getElementById("service-select");
  const barberSelect = document.getElementById("barber-select");
  const clientNameInput = document.getElementById("client-name");
  const clientNoteInput = document.getElementById("client-note");
  const nameError = document.getElementById("name-error");
  const submitBtn = document.getElementById("booking-submit");
  const slotButtons = document.querySelectorAll(".slot-btn");

  const previewService = document.getElementById("preview-service");
  const previewBarber = document.getElementById("preview-barber");
  const previewTime = document.getElementById("preview-time");

  const ticketEmpty = document.getElementById("ticket-empty");
  const ticketConfirmed = document.getElementById("ticket-confirmed");
  const ticketCodeEl = document.getElementById("ticket-code");
  const ticketClientEl = document.getElementById("ticket-client");
  const ticketServiceEl = document.getElementById("ticket-service");
  const ticketBarberEl = document.getElementById("ticket-barber");
  const ticketTimeEl = document.getElementById("ticket-time");
  const ticketPriceEl = document.getElementById("ticket-price");
  const waMessageText = document.getElementById("wa-message-text");
  const copyBtn = document.getElementById("copy-message-btn");
  const resetBtn = document.getElementById("reset-booking-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  let selectedTime = "11:00";

  function findService(name) {
    return SERVICES.find((item) => item.name === name) || SERVICES[0];
  }

  function updatePreview() {
    const svc = findService(serviceSelect.value);
    previewService.textContent = svc.name + " · S/ " + svc.price;
    previewBarber.textContent = barberSelect.value;
    previewTime.textContent = selectedTime;
  }

  function renderBoard(tabKey) {
    const filtered = tabKey === "todos"
      ? SERVICES
      : SERVICES.filter((item) => item.categories.includes(tabKey));

    boardList.innerHTML = "";

    filtered.forEach((item) => {
      const li = document.createElement("li");
      li.className = "service-row";
      li.innerHTML =
        '<div class="service-info">' +
          '<div class="service-top">' +
            '<h3></h3>' +
            '<span class="service-duration"></span>' +
          '</div>' +
          '<p></p>' +
        '</div>' +
        '<div class="service-action">' +
          '<span class="service-price"></span>' +
          '<button type="button" class="btn btn-leather btn-select-service">Elegir</button>' +
        '</div>';

      li.querySelector("h3").textContent = item.name;
      li.querySelector(".service-duration").textContent = item.duration;
      li.querySelector("p").textContent = item.desc;
      li.querySelector(".service-price").textContent = "S/ " + item.price;

      const selectBtn = li.querySelector(".btn-select-service");
      selectBtn.addEventListener("click", function () {
        serviceSelect.value = item.name;
        updatePreview();
        document.getElementById("agenda").scrollIntoView({ behavior: "smooth" });
        clientNameInput.focus({ preventScroll: true });
      });

      boardList.appendChild(li);
    });

    boardPanel.classList.remove("is-switching");
    void boardPanel.offsetWidth;
    boardPanel.classList.add("is-switching");
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const targetTab = btn.getAttribute("data-tab");
      tabButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderBoard(targetTab);
    });
  });

  barberShortcuts.forEach((btn) => {
    btn.addEventListener("click", function () {
      const barberName = btn.getAttribute("data-barber");
      if (barberName) {
        barberSelect.value = barberName;
        updatePreview();
        document.getElementById("agenda").scrollIntoView({ behavior: "smooth" });
        clientNameInput.focus({ preventScroll: true });
      }
    });
  });

  slotButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      selectedTime = btn.getAttribute("data-time") || "11:00";
      slotButtons.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle("is-selected", isCurrent);
        other.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });
      updatePreview();
    });
  });

  serviceSelect.addEventListener("change", updatePreview);
  barberSelect.addEventListener("change", updatePreview);

  clientNameInput.addEventListener("input", function () {
    if (clientNameInput.value.trim().length >= 2) {
      clientNameInput.removeAttribute("aria-invalid");
      nameError.hidden = true;
      nameError.textContent = "";
    }
  });

  function generateTicketCode() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return "MO-" + num;
  }

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const cleanName = clientNameInput.value.trim();
    if (cleanName.length < 2) {
      clientNameInput.setAttribute("aria-invalid", "true");
      nameError.textContent = "Ingresa tu nombre para emitir el ticket de reserva.";
      nameError.hidden = false;
      clientNameInput.focus();
      return;
    }

    clientNameInput.removeAttribute("aria-invalid");
    nameError.hidden = true;
    nameError.textContent = "";

    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.textContent = "Generando comprobante...";

    const chosenService = findService(serviceSelect.value);
    const chosenBarber = barberSelect.value;
    const chosenNote = clientNoteInput.value.trim();

    window.setTimeout(function () {
      const code = generateTicketCode();
      ticketCodeEl.textContent = code;
      ticketClientEl.textContent = cleanName;
      ticketServiceEl.textContent = chosenService.name + " (" + chosenService.duration + ")";
      ticketBarberEl.textContent = chosenBarber;
      ticketTimeEl.textContent = "Hoy · " + selectedTime;
      ticketPriceEl.textContent = "S/ " + chosenService.price;

      const lines = [
        "Hola Barbería Monteoro, confirmo mi turno de ejemplo:",
        "Código: " + code,
        "Cliente: " + cleanName,
        "Servicio: " + chosenService.name + " (S/ " + chosenService.price + ")",
        "Barbero: " + chosenBarber,
        "Horario: Hoy " + selectedTime,
        "Local: Av. Larco 420, Miraflores"
      ];
      if (chosenNote) {
        lines.push("Nota: " + chosenNote);
      }

      waMessageText.textContent = lines.join("\n");
      copyFeedback.textContent = "";

      ticketEmpty.hidden = true;
      ticketConfirmed.hidden = false;

      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      submitBtn.textContent = "Confirmar reserva de turno";
    }, 420);
  });

  copyBtn.addEventListener("click", function () {
    const text = waMessageText.textContent;
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyFeedback.textContent = "Mensaje copiado al portapapeles.";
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
      copyFeedback.textContent = "Mensaje copiado al portapapeles.";
    } catch (_err) {
      copyFeedback.textContent = "Selecciona y copia el texto manualmente desde el recuadro.";
    }
    document.body.removeChild(helper);
  }

  resetBtn.addEventListener("click", function () {
    ticketConfirmed.hidden = true;
    ticketEmpty.hidden = false;
    copyFeedback.textContent = "";
    clientNameInput.value = "";
    clientNoteInput.value = "";
    clientNameInput.focus();
  });

  // Inicializa interactividad de botones renderizados
  renderBoard("todos");
  updatePreview();
})();
