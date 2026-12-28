(() => {
  "use strict";

  const TAB_CONFIG = {
    consulta: {
      desc: "Consulta preventiva de 30 minutos con revisión física completa y plan de cuidado.",
      options: [
        { label: "Consulta preventiva (S/ 55)", value: "Consulta preventiva|55" },
        { label: "Desparasitación (S/ 35)", value: "Desparasitación|35" },
      ],
    },
    bano: {
      desc: "Baño con agua templada y secado silencioso por bloque individual, sin jaulas largas.",
      options: [
        { label: "Baño completo (S/ 48)", value: "Baño completo|48" },
        { label: "Corte de raza (S/ 68)", value: "Corte de raza|68" },
      ],
    },
    vacunas: {
      desc: "Incluye revisión clínica previa, aplicación de vacuna según edad y carnet actualizado.",
      options: [
        { label: "Paquete vacunas (S/ 75)", value: "Paquete vacunas|75" },
        { label: "Paquete vacunas + Desparasitación (S/ 105)", value: "Paquete vacunas + Desparasitación|105" },
      ],
    },
  };

  let bookingState = {
    tab: "consulta",
    day: "Hoy",
    shift: "Mañana (09:00 – 13:00)",
  };

  // Reserva rápida
  const tabBtns = document.querySelectorAll(".b-tab");
  const tabDesc = document.getElementById("sb-tab-desc");
  const serviceSelect = document.getElementById("sb-service-detail");
  const priceBadge = document.getElementById("sb-price");
  const dayBtns = document.querySelectorAll("#sb-days .pill");
  const shiftBtns = document.querySelectorAll("#sb-shifts .pill");
  const form = document.getElementById("sb-form");
  const petInput = document.getElementById("sb-pet");
  const petError = document.getElementById("sb-pet-error");
  const submitBtn = document.getElementById("sb-submit");

  const idleBox = document.getElementById("sb-idle");
  const doneBox = document.getElementById("sb-done");
  const codeEl = document.getElementById("sb-code");
  const summaryEl = document.getElementById("sb-summary");
  const waText = document.getElementById("sb-wa");
  const copyBtn = document.getElementById("sb-copy");
  const newBtn = document.getElementById("sb-new");
  const copyMsg = document.getElementById("sb-copy-msg");

  function parseSelectedService() {
    const [name, priceStr] = (serviceSelect.value || "Consulta preventiva|55").split("|");
    return { name, price: Number(priceStr || 55) };
  }

  function syncPrice() {
    const { price } = parseSelectedService();
    priceBadge.textContent = `S/ ${price}`;
  }

  function setTab(tabKey, preferredValue) {
    const cfg = TAB_CONFIG[tabKey];
    if (!cfg) return;
    bookingState.tab = tabKey;

    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    tabDesc.textContent = cfg.desc;
    serviceSelect.innerHTML = cfg.options
      .map((opt) => `<option value="${opt.value}">${opt.label}</option>`)
      .join("");

    if (preferredValue) {
      serviceSelect.value = preferredValue;
    }
    syncPrice();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.tab));
  });

  serviceSelect.addEventListener("change", syncPrice);

  dayBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      bookingState.day = btn.dataset.day;
      dayBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  shiftBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      bookingState.shift = btn.dataset.shift;
      shiftBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // Botones del tarifario que pre-cargan la reserva rápida
  document.querySelectorAll(".service-pick").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTab(btn.dataset.pickTab, btn.dataset.pickVal);
      document.getElementById("reserva-rapida").scrollIntoView({ behavior: "smooth" });
      petInput.focus({ preventScroll: true });
    });
  });

  function clearPetError() {
    petInput.removeAttribute("aria-invalid");
    petError.textContent = "";
    petError.hidden = true;
  }

  petInput.addEventListener("input", () => {
    if (petInput.value.trim().length >= 2) clearPetError();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const petName = petInput.value.trim();
    if (petName.length < 2) {
      petInput.setAttribute("aria-invalid", "true");
      petError.textContent = "Escribe el nombre de tu mascota para confirmar el turno.";
      petError.hidden = false;
      petInput.focus();
      return;
    }

    clearPetError();
    const { name, price } = parseSelectedService();
    const label = submitBtn.querySelector(".btn-label");
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    label.textContent = "Confirmando turno...";

    window.setTimeout(() => {
      const code = `SB-${Math.floor(1000 + Math.random() * 9000)}`;
      codeEl.textContent = code;
      summaryEl.textContent = `${petName} · ${name} (S/ ${price}) · ${bookingState.day}, ${bookingState.shift}`;
      waText.value =
        `Hola Clínica Sol y Bigote, confirmo reserva (${code}) para ${petName}: ` +
        `${name} (S/ ${price}). Día: ${bookingState.day}. Turno: ${bookingState.shift}.`;
      copyMsg.textContent = "";

      idleBox.hidden = true;
      doneBox.hidden = false;

      submitBtn.disabled = false;
      submitBtn.removeAttribute("aria-busy");
      label.textContent = "Confirmar reserva inmediata";
    }, 340);
  });

  newBtn.addEventListener("click", () => {
    petInput.value = "";
    clearPetError();
    doneBox.hidden = true;
    idleBox.hidden = false;
    copyMsg.textContent = "";
    petInput.focus();
  });

  copyBtn.addEventListener("click", async () => {
    const text = waText.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        waText.select();
        document.execCommand("copy");
      }
      copyMsg.textContent = "Mensaje copiado.";
    } catch {
      waText.select();
      copyMsg.textContent = "Copia el mensaje seleccionado.";
    }
  });

  // Comparador visual interactivo "Antes y Después" (clip-path + transform GPU)
  const baStage = document.getElementById("ba-stage");
  const baRange = document.getElementById("ba-range");
  const presetBtns = document.querySelectorAll("[data-preset]");

  function updateComparison(percent) {
    const clamped = Math.max(0, Math.min(100, Number(percent)));
    baStage.style.setProperty("--pos", `${clamped}%`);
    const width = baStage.getBoundingClientRect().width;
    baStage.style.setProperty("--pos-px", `${(width * clamped) / 100}px`);
    baRange.value = String(clamped);
    baRange.setAttribute("aria-valuetext", `${clamped}% antes del baño y ${100 - clamped}% después del grooming`);

    presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.preset) === clamped);
    });
  }

  baRange.addEventListener("input", (e) => updateComparison(e.target.value));
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => updateComparison(btn.dataset.preset));
  });
  window.addEventListener("resize", () => updateComparison(baRange.value), { passive: true });
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => updateComparison(baRange.value)).observe(baStage);
  }
  updateComparison(50);

  // Carrusel interactivo de opiniones (translate3d GPU)
  const track = document.getElementById("rev-track");
  const slides = track ? track.querySelectorAll(".slide-card") : [];
  const prevBtn = document.getElementById("rev-prev");
  const nextBtn = document.getElementById("rev-next");
  const dots = document.querySelectorAll("#rev-dots .dot");
  let slideIdx = 0;

  function goToSlide(index) {
    if (!slides.length) return;
    slideIdx = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${slideIdx * 100}%, 0, 0)`;
    dots.forEach((dot, i) => {
      const active = i === slideIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", String(active));
    });
  }

  prevBtn.addEventListener("click", () => goToSlide(slideIdx - 1));
  nextBtn.addEventListener("click", () => goToSlide(slideIdx + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.slide)));
  });

  // Inicializar estado
  syncPrice();
})();
