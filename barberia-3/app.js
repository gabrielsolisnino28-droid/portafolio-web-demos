(function () {
  "use strict";

  const CATALOG = [
    {
      name: "Skin Fade Urbano",
      category: "corte",
      categoryLabel: "Corte",
      price: 38,
      duration: "35 min",
      desc: "Degradado rasurado limpio, conexión superior a tijera y acabado con polvo texturizador."
    },
    {
      name: "Tijera Texturizada",
      category: "corte",
      categoryLabel: "Corte",
      price: 42,
      duration: "45 min",
      desc: "Corte trabajado principalmente a tijera para conservar volumen controlado y caída natural."
    },
    {
      name: "Barba Precisión",
      category: "barba",
      categoryLabel: "Barba",
      price: 28,
      duration: "25 min",
      desc: "Alineado de líneas laterales, rebaje parejo, vapor tibio y loción calmante sin alcohol."
    },
    {
      name: "Combo Filo Completo",
      category: "combos",
      categoryLabel: "Combos",
      price: 60,
      duration: "60 min",
      desc: "Skin Fade o Tijera Texturizada junto con Barba Precisión, lavado y perfilado final."
    },
    {
      name: "Cejas y Contorno",
      category: "barba",
      categoryLabel: "Barba",
      price: 18,
      duration: "15 min",
      desc: "Limpieza puntual de cejas a navaja, patillas y contorno de nuca entre cortes."
    }
  ];

  // Cinta pausable de servicios
  const ribbonViewport = document.getElementById("service-ribbon");
  const ribbonToggleBtn = document.getElementById("ribbon-toggle-btn");
  let ribbonManuallyPaused = false;

  ribbonToggleBtn.addEventListener("click", function () {
    ribbonManuallyPaused = !ribbonManuallyPaused;
    ribbonViewport.classList.toggle("is-paused", ribbonManuallyPaused);
    ribbonToggleBtn.setAttribute("aria-pressed", ribbonManuallyPaused ? "true" : "false");
    ribbonToggleBtn.textContent = ribbonManuallyPaused ? "Reanudar cinta" : "Pausar cinta";
  });

  // Filtros + búsqueda + estado vacío en tarifas
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("service-search");
  const priceList = document.getElementById("price-strips-list");
  const emptyBox = document.getElementById("price-empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const expService = document.getElementById("exp-service");
  const expBarber = document.getElementById("exp-barber");
  const expName = document.getElementById("exp-name");
  const expNameError = document.getElementById("exp-name-error");
  const expForm = document.getElementById("express-form");
  const expSubmit = document.getElementById("exp-submit");

  const heroSlotBtns = document.querySelectorAll(".hero-slot-btn");
  const expSlotBtns = document.querySelectorAll(".exp-slot-btn");
  const crewPickBtns = document.querySelectorAll(".btn-pick-crew");

  const liveSvc = document.getElementById("live-svc");
  const liveBarber = document.getElementById("live-barber");
  const liveTime = document.getElementById("live-time");

  const expEmpty = document.getElementById("exp-empty");
  const expConfirmed = document.getElementById("exp-confirmed");
  const doneCode = document.getElementById("done-code");
  const doneClient = document.getElementById("done-client");
  const doneService = document.getElementById("done-service");
  const doneBarber = document.getElementById("done-barber");
  const doneTime = document.getElementById("done-time");
  const donePrice = document.getElementById("done-price");
  const doneWaText = document.getElementById("done-wa-text");
  const expCopyBtn = document.getElementById("exp-copy-btn");
  const expResetBtn = document.getElementById("exp-reset-btn");
  const expCopyStatus = document.getElementById("exp-copy-status");

  let activeFilter = "todos";
  let selectedTime = "12:00";

  function findItem(name) {
    return CATALOG.find(function (item) { return item.name === name; }) || CATALOG[0];
  }

  function updateLiveSummary() {
    const item = findItem(expService.value);
    liveSvc.textContent = item.name + " · S/ " + item.price;
    liveBarber.textContent = expBarber.value;
    liveTime.textContent = selectedTime;
  }

  function setSelectedTime(timeVal) {
    selectedTime = timeVal;

    expSlotBtns.forEach(function (btn) {
      const match = btn.getAttribute("data-time") === timeVal;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });

    heroSlotBtns.forEach(function (btn) {
      const match = btn.getAttribute("data-quick-time") === timeVal;
      btn.classList.toggle("is-picked", match);
    });

    updateLiveSummary();
  }

  function renderPrices() {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = CATALOG.filter(function (item) {
      const catOk = activeFilter === "todos" || item.category === activeFilter;
      const textOk = !query ||
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return catOk && textOk;
    });

    priceList.innerHTML = "";

    if (filtered.length === 0) {
      priceList.hidden = true;
      emptyBox.hidden = false;
      return;
    }

    priceList.hidden = false;
    emptyBox.hidden = true;

    filtered.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "price-strip";
      li.innerHTML =
        '<div class="strip-main">' +
          '<span class="strip-cat"></span>' +
          '<h3></h3>' +
          '<p></p>' +
        '</div>' +
        '<div class="strip-meta">' +
          '<span class="strip-time"></span>' +
          '<span class="strip-cost"></span>' +
          '<button type="button" class="btn btn-cobalt strip-choose">Elegir</button>' +
        '</div>';

      li.querySelector(".strip-cat").textContent = item.categoryLabel;
      li.querySelector("h3").textContent = item.name;
      li.querySelector("p").textContent = item.desc;
      li.querySelector(".strip-time").textContent = item.duration;
      li.querySelector(".strip-cost").textContent = "S/ " + item.price;

      li.querySelector(".strip-choose").addEventListener("click", function () {
        expService.value = item.name;
        updateLiveSummary();
        document.getElementById("reserva-express").scrollIntoView({ behavior: "smooth" });
        expName.focus({ preventScroll: true });
      });

      priceList.appendChild(li);
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "todos";
      filterBtns.forEach(function (other) {
        const isCurrent = other === btn;
        other.classList.toggle("is-active", isCurrent);
        other.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });
      renderPrices();
    });
  });

  searchInput.addEventListener("input", renderPrices);

  resetFiltersBtn.addEventListener("click", function () {
    activeFilter = "todos";
    searchInput.value = "";
    filterBtns.forEach(function (btn) {
      const isAll = btn.getAttribute("data-filter") === "todos";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-pressed", isAll ? "true" : "false");
    });
    renderPrices();
    searchInput.focus();
  });

  // Galería horizontal deslizable con botones Anterior / Siguiente
  const galleryTrack = document.getElementById("gallery-track");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");
  const counterEl = document.getElementById("gallery-counter");
  const slides = galleryTrack.querySelectorAll(".snap-slide");

  function getSlideStep() {
    if (!slides.length) return 320;
    const style = window.getComputedStyle(galleryTrack);
    const gap = parseFloat(style.columnGap || style.gap) || 16;
    return slides[0].getBoundingClientRect().width + gap;
  }

  function updateGalleryState() {
    const step = getSlideStep();
    const maxScroll = Math.max(0, galleryTrack.scrollWidth - galleryTrack.clientWidth);
    const currentIndex = Math.min(slides.length, Math.max(1, Math.round(galleryTrack.scrollLeft / step) + 1));

    counterEl.textContent = currentIndex + " / " + slides.length;
    prevBtn.disabled = galleryTrack.scrollLeft <= 6;
    nextBtn.disabled = galleryTrack.scrollLeft >= maxScroll - 6;
  }

  prevBtn.addEventListener("click", function () {
    galleryTrack.scrollBy({ left: -getSlideStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", function () {
    galleryTrack.scrollBy({ left: getSlideStep(), behavior: "smooth" });
  });

  galleryTrack.addEventListener("scroll", updateGalleryState, { passive: true });
  window.addEventListener("resize", updateGalleryState);

  // Horarios rápidos en portada y reserva express
  heroSlotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const t = btn.getAttribute("data-quick-time");
      if (t) {
        setSelectedTime(t);
        document.getElementById("reserva-express").scrollIntoView({ behavior: "smooth" });
        expName.focus({ preventScroll: true });
      }
    });
  });

  expSlotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const t = btn.getAttribute("data-time");
      if (t) setSelectedTime(t);
    });
  });

  crewPickBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const barber = btn.getAttribute("data-barber");
      if (barber) {
        expBarber.value = barber;
        updateLiveSummary();
        document.getElementById("reserva-express").scrollIntoView({ behavior: "smooth" });
        expName.focus({ preventScroll: true });
      }
    });
  });

  expService.addEventListener("change", updateLiveSummary);
  expBarber.addEventListener("change", updateLiveSummary);

  expName.addEventListener("input", function () {
    if (expName.value.trim().length >= 2) {
      expName.removeAttribute("aria-invalid");
      expNameError.hidden = true;
      expNameError.textContent = "";
    }
  });

  expForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const cleanName = expName.value.trim();
    if (cleanName.length < 2) {
      expName.setAttribute("aria-invalid", "true");
      expNameError.textContent = "Escribe tu nombre para generar el turno express.";
      expNameError.hidden = false;
      expName.focus();
      return;
    }

    expName.removeAttribute("aria-invalid");
    expNameError.hidden = true;
    expNameError.textContent = "";

    expSubmit.disabled = true;
    expSubmit.setAttribute("aria-busy", "true");
    expSubmit.textContent = "Registrando turno...";

    const item = findItem(expService.value);
    const chosenBarber = expBarber.value;

    window.setTimeout(function () {
      const code = "FU-" + Math.floor(1000 + Math.random() * 9000);
      doneCode.textContent = code;
      doneClient.textContent = cleanName;
      doneService.textContent = item.name + " (" + item.duration + ")";
      doneBarber.textContent = chosenBarber;
      doneTime.textContent = "Hoy · " + selectedTime;
      donePrice.textContent = "S/ " + item.price;

      const msg = [
        "Hola Filo Urbano, confirmo mi turno express de ejemplo:",
        "Código: " + code,
        "Cliente: " + cleanName,
        "Servicio: " + item.name + " (S/ " + item.price + ")",
        "Barbero: " + chosenBarber,
        "Horario: Hoy " + selectedTime,
        "Estudio: Av. Primavera 812, Surco"
      ].join("\n");

      doneWaText.textContent = msg;
      expCopyStatus.textContent = "";

      expEmpty.hidden = true;
      expConfirmed.hidden = false;

      expSubmit.disabled = false;
      expSubmit.removeAttribute("aria-busy");
      expSubmit.textContent = "Confirmar turno express";
    }, 400);
  });

  expCopyBtn.addEventListener("click", function () {
    const text = doneWaText.textContent;
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        expCopyStatus.textContent = "Mensaje copiado al portapapeles.";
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
      expCopyStatus.textContent = "Mensaje copiado al portapapeles.";
    } catch (_err) {
      expCopyStatus.textContent = "Copia el texto manualmente desde el recuadro.";
    }
    document.body.removeChild(helper);
  }

  expResetBtn.addEventListener("click", function () {
    expConfirmed.hidden = true;
    expEmpty.hidden = false;
    expCopyStatus.textContent = "";
    expName.value = "";
    expName.focus();
  });

  renderPrices();
  updateLiveSummary();
  updateGalleryState();
})();
