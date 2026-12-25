/* ==========================================================================
   reservas.js — Plano interactivo del local y agendamiento de mesas (Ejemplo)
   - 8 mesas con ubicación exacta en plano SVG y capacidad real
   - Disponibilidad dinámica por fecha y horario + filtro por tamaño de grupo
   - Persistencia demostrativa en localStorage (sin backend ni envío externo)
   ========================================================================== */

(() => {
  const STORAGE_KEY = "bruma_grano_reservas_ejemplo_v1";

  const TABLES = [
    { id: "M1", name: "Ventanal Norte", zone: "Zona Ventanal", capacity: 2, vibe: "Luz natural directa · Ideal para 1–2" },
    { id: "M2", name: "Ventanal Centro", zone: "Zona Ventanal", capacity: 2, vibe: "Vista a la calle · Sol de mañana" },
    { id: "M3", name: "Esquina Soleada", zone: "Zona Ventanal", capacity: 4, vibe: "Mesa cuadrada amplia · Muy luminosa" },
    { id: "M4", name: "Mesa Nogal", zone: "Salón Central", capacity: 4, vibe: "Madera cálida · Cerca del aroma de barra" },
    { id: "M5", name: "Mesa Compartida", zone: "Salón Central", capacity: 6, vibe: "Mesa larga · Grupos, lectura o portátil" },
    { id: "M6", name: "Rincón Terracota", zone: "Salón Central", capacity: 2, vibe: "Rincón tranquilo · Privado y sereno" },
    { id: "M7", name: "Barra de Filtrados", zone: "Barra Barista", capacity: 2, vibe: "Frente a la extracción V60 en vivo" },
    { id: "M8", name: "Rincón Botánico", zone: "Patio Interior", capacity: 4, vibe: "Rodeada de plantas · Ambiente relajado" },
  ];

  // Ocupación demostrativa base por franja horaria (datos de ejemplo)
  const DEMO_OCCUPIED = {
    "08:30": ["M2", "M7"],
    "10:00": ["M1", "M4", "M6"],
    "12:00": ["M3", "M5"],
    "15:30": ["M2", "M8"],
    "17:30": ["M1", "M4", "M7"],
  };

  const modal = document.getElementById("booking-modal");
  const modalCloseBtn = document.getElementById("booking-modal-close");
  const openTriggers = Array.from(document.querySelectorAll("[data-open-booking]"));
  const floorplan = document.getElementById("local-floorplan");
  const dateInput = document.getElementById("reserva-fecha");
  const timeButtons = Array.from(document.querySelectorAll("[data-reserva-hora]"));
  const guestButtons = Array.from(document.querySelectorAll("[data-reserva-personas]"));
  const selectedBox = document.getElementById("mesa-seleccionada-info");
  const form = document.getElementById("reserva-form");
  const nameInput = document.getElementById("reserva-nombre");
  const noteInput = document.getElementById("reserva-nota");
  const submitBtn = document.getElementById("reserva-submit");
  const statusLive = document.getElementById("reserva-status");
  const confirmationCard = document.getElementById("reserva-confirmacion");
  const confirmationDetails = document.getElementById("reserva-confirmacion-detalles");
  const cancelBtn = document.getElementById("reserva-cancelar");
  const newBookingBtn = document.getElementById("reserva-nueva");

  if (!floorplan || !dateInput || !form) return;

  const tableButtons = Array.from(floorplan.querySelectorAll("[data-table-id]"));

  // Fecha por defecto: hoy en formato YYYY-MM-DD local
  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Silencioso si localStorage no está disponible
    }
  }

  const state = {
    date: getTodayIso(),
    time: "10:00",
    guests: 2,
    selectedTableId: null,
    bookings: loadBookings(),
    lastBookingCode: null,
  };

  dateInput.value = state.date;
  dateInput.min = state.date;

  function getSlotOccupiedIds(date, time) {
    const base = new Set(DEMO_OCCUPIED[time] || []);
    state.bookings.forEach((b) => {
      if (b.date === date && b.time === time) {
        base.add(b.tableId);
      }
    });
    return base;
  }

  function getUserBookedIds(date, time) {
    const mine = new Set();
    state.bookings.forEach((b) => {
      if (b.date === date && b.time === time) {
        mine.add(b.tableId);
      }
    });
    return mine;
  }

  function getTableById(id) {
    return TABLES.find((t) => t.id === id) || null;
  }

  function formatDateHuman(isoDate) {
    const parts = isoDate.split("-").map(Number);
    if (parts.length !== 3) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString("es-ES", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  }

  function renderFloorplan() {
    const occupied = getSlotOccupiedIds(state.date, state.time);
    const mine = getUserBookedIds(state.date, state.time);

    // Si la mesa seleccionada quedó ocupada o ya no alcanza para el grupo, deseleccionar
    if (state.selectedTableId) {
      const currentTable = getTableById(state.selectedTableId);
      if (!currentTable || occupied.has(currentTable.id) || currentTable.capacity < state.guests) {
        state.selectedTableId = null;
      }
    }

    let availableCount = 0;

    tableButtons.forEach((btn) => {
      const id = btn.dataset.tableId;
      const table = getTableById(id);
      if (!table) return;

      const isMine = mine.has(id);
      const isOccupied = occupied.has(id);
      const isTooSmall = !isOccupied && table.capacity < state.guests;
      const isSelected = state.selectedTableId === id;

      btn.classList.toggle("is-occupied", isOccupied && !isMine);
      btn.classList.toggle("is-mine", isMine);
      btn.classList.toggle("is-too-small", isTooSmall);
      btn.classList.toggle("is-selected", isSelected);

      const disabled = isOccupied || isTooSmall;
      btn.setAttribute("aria-disabled", String(disabled));
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.setAttribute("tabindex", disabled ? "-1" : "0");

      let statusLabel = "disponible";
      if (isMine) statusLabel = "reservada por ti en esta demostración";
      else if (isOccupied) statusLabel = "ocupada en este horario";
      else if (isTooSmall) statusLabel = `capacidad insuficiente para ${state.guests} personas`;
      else if (isSelected) statusLabel = "seleccionada";

      if (!disabled) availableCount += 1;

      btn.setAttribute(
        "aria-label",
        `Mesa ${table.id}, ${table.name} (${table.zone}), capacidad ${table.capacity} personas, ${statusLabel}`
      );
    });

    if (statusLive) {
      statusLive.textContent = `${availableCount} ${availableCount === 1 ? "mesa disponible" : "mesas disponibles"} para ${state.guests} personas el ${formatDateHuman(state.date)} a las ${state.time}.`;
    }

    renderSelectedSummary();
  }

  function renderSelectedSummary() {
    if (!selectedBox || !submitBtn) return;

    const table = state.selectedTableId ? getTableById(state.selectedTableId) : null;
    if (!table) {
      selectedBox.classList.remove("has-selection");
      selectedBox.innerHTML = `
        <p class="selected-empty-title">Ninguna mesa seleccionada</p>
        <p class="selected-empty-hint">Toca una mesa disponible (crema) en el plano del local para elegir tu lugar.</p>
      `;
      submitBtn.disabled = true;
      return;
    }

    selectedBox.classList.add("has-selection");
    selectedBox.innerHTML = `
      <div class="selected-badge-row">
        <span class="selected-table-code">Mesa ${table.id}</span>
        <span class="selected-table-cap">Hasta ${table.capacity} personas</span>
      </div>
      <p class="selected-table-name">${table.name} · <span>${table.zone}</span></p>
      <p class="selected-table-vibe">${table.vibe}</p>
    `;
    submitBtn.disabled = false;
  }

  const escapeHtml = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));

  function showConfirmation(booking) {
    if (!confirmationCard || !confirmationDetails) return;
    state.lastBookingCode = booking.code;

    confirmationDetails.innerHTML = `
      <div class="confirm-row"><span>Código (ejemplo)</span><strong>${escapeHtml(booking.code)}</strong></div>
      <div class="confirm-row"><span>Mesa</span><strong>${escapeHtml(booking.tableId)} · ${escapeHtml(booking.tableName)} (${escapeHtml(booking.capacity)} pers.)</strong></div>
      <div class="confirm-row"><span>Fecha y hora</span><strong>${escapeHtml(formatDateHuman(booking.date))} · ${escapeHtml(booking.time)}</strong></div>
      <div class="confirm-row"><span>Grupo</span><strong>${escapeHtml(booking.guests)} personas</strong></div>
      <div class="confirm-row"><span>A nombre de</span><strong>${escapeHtml(booking.name)}</strong></div>
    `;

    form.hidden = true;
    confirmationCard.hidden = false;
    confirmationCard.focus();
  }

  function hideConfirmation() {
    if (!confirmationCard) return;
    confirmationCard.hidden = true;
    form.hidden = false;
  }

  // Selección de mesa en el plano SVG (clic + teclado Enter/Espacio)
  tableButtons.forEach((btn) => {
    const activateTable = () => {
      if (btn.getAttribute("aria-disabled") === "true") return;
      const id = btn.dataset.tableId;
      state.selectedTableId = state.selectedTableId === id ? null : id;
      hideConfirmation();
      renderFloorplan();
    };

    btn.addEventListener("click", activateTable);
    btn.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateTable();
      }
    });
  });

  // Cambio de fecha
  dateInput.addEventListener("change", () => {
    state.date = dateInput.value || getTodayIso();
    hideConfirmation();
    renderFloorplan();
  });

  // Cambio de horario
  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.time = btn.dataset.reservaHora;
      timeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      hideConfirmation();
      renderFloorplan();
    });
  });

  // Cambio de cantidad de personas
  guestButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.guests = Number(btn.dataset.reservaPersonas) || 2;
      guestButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      hideConfirmation();
      renderFloorplan();
    });
  });

  // Envío del formulario de reserva (demostración local)
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const table = state.selectedTableId ? getTableById(state.selectedTableId) : null;
    if (!table) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }

    const guestName = (nameInput.value || "").trim() || "Invitado de ejemplo";
    const booking = {
      code: `BG-${Math.floor(1000 + Math.random() * 9000)}`,
      tableId: table.id,
      tableName: table.name,
      capacity: table.capacity,
      date: state.date,
      time: state.time,
      guests: state.guests,
      name: guestName,
      note: (noteInput.value || "").trim(),
    };

    state.bookings.push(booking);
    saveBookings(state.bookings);
    state.selectedTableId = null;
    nameInput.value = "";
    noteInput.value = "";

    renderFloorplan();
    showConfirmation(booking);
    if (submitBtn) {
      submitBtn.removeAttribute("aria-busy");
    }
  });

  // Cancelar última reserva creada en la demo
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (state.lastBookingCode) {
        state.bookings = state.bookings.filter((b) => b.code !== state.lastBookingCode);
        saveBookings(state.bookings);
        state.lastBookingCode = null;
      }
      hideConfirmation();
      renderFloorplan();
    });
  }

  // Agendar otra mesa
  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", () => {
      hideConfirmation();
      renderFloorplan();
    });
  }

  // Apertura y cierre del modal de horario y reserva de mesas
  if (modal && typeof modal.showModal === "function") {
    let lastOpener = null;

    openTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lastOpener = trigger;
        // Cerrar menú móvil si estaba abierto
        const nav = document.querySelector(".site-nav");
        const navToggle = document.querySelector(".nav-toggle");
        if (nav && nav.classList.contains("is-open") && navToggle) {
          nav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Abrir menú de navegación");
        }
        renderFloorplan();
        modal.showModal();
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", () => modal.close());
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

  // Inicializar plano
  renderFloorplan();
})();
