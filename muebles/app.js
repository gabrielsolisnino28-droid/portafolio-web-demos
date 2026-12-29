(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const ROOMS = {
    sala: {
      code: "01 Sala",
      summary: "Piezas pensadas para circulaciones de 75 a 90 cm y muros con salida de cableado oculta.",
      items: [
        {
          code: "SL-01",
          name: "Sofá modular Barranco 3 cuerpos",
          desc: "Base desmontable para subir por ascensor estándar. Cojines de espuma alta densidad con funda removible.",
          largo: 215,
          fondo: 88,
          alto: 78,
          wood: "Roble natural (patas y zócalo)",
          woodKey: "roble",
          finish: "Tapiz Bouclé arena antimanchas",
          finishKey: "boucle",
          weeks: "4 semanas",
          price: 3690,
          quoteType: "sofa"
        },
        {
          code: "SL-02",
          name: "Rack de TV Surco con puertas ranuradas",
          desc: "Pasa-cables posterior, ventilación para consolas y bisagras europeas de cierre lento.",
          largo: 210,
          fondo: 40,
          alto: 54,
          wood: "Cedro tostado macizo",
          woodKey: "cedro",
          finish: "Laca poliuretano mate",
          finishKey: "laca",
          weeks: "3 semanas",
          price: 2180,
          quoteType: "rack"
        },
        {
          code: "SL-03",
          name: "Credenza baja Alamedas",
          desc: "Cuatro compartimentos regulables para vajilla, libros o vinilos con tiradores fresados en madera.",
          largo: 170,
          fondo: 42,
          alto: 76,
          wood: "Nogal oscuro",
          woodKey: "nogal",
          finish: "Aceite natural mate",
          finishKey: "aceite",
          weeks: "4 semanas",
          price: 2740,
          quoteType: "credenza"
        }
      ]
    },
    comedor: {
      code: "02 Comedor",
      summary: "Tableros estabilizados de 4 cm con sellado resistente a derrames diarios y esquinas suaves.",
      items: [
        {
          code: "CM-01",
          name: "Mesa de comedor Chacarilla (6 puestos)",
          desc: "Patas remetidas para aprovechar las cabeceras sin chocar las rodillas al sentarse.",
          largo: 180,
          fondo: 95,
          alto: 76,
          wood: "Roble natural macizo",
          woodKey: "roble",
          finish: "Aceite natural mate",
          finishKey: "aceite",
          weeks: "4 semanas",
          price: 3150,
          quoteType: "mesa"
        },
        {
          code: "CM-02",
          name: "Mesa familiar Monterrico (8 puestos)",
          desc: "Estructura con tensores metálicos ocultos bajo el tablero para mantener la rectitud todo el año.",
          largo: 230,
          fondo: 100,
          alto: 76,
          wood: "Cedro tostado macizo",
          woodKey: "cedro",
          finish: "Laca poliuretano satinada",
          finishKey: "laca",
          weeks: "5 semanas",
          price: 3980,
          quoteType: "mesa"
        },
        {
          code: "CM-03",
          name: "Credenza bar San Borja",
          desc: "Cajonera superior para cubiertos con fieltro y espacio inferior para copas y botellas.",
          largo: 160,
          fondo: 45,
          alto: 82,
          wood: "Roble natural macizo",
          woodKey: "roble",
          finish: "Laca poliuretano satinada",
          finishKey: "laca",
          weeks: "4 semanas",
          price: 2890,
          quoteType: "credenza"
        }
      ]
    },
    dormitorio: {
      code: "03 Dormitorio",
      summary: "Volúmenes serenos que respetan el espacio de veladores, cortinas y circulación al pie de cama.",
      items: [
        {
          code: "DM-01",
          name: "Cómoda credenza Higuereta (6 cajones)",
          desc: "Correderas telescópicas pesadas con apertura total y frentes alineados en veta continua.",
          largo: 145,
          fondo: 46,
          alto: 82,
          wood: "Roble natural macizo",
          woodKey: "roble",
          finish: "Aceite natural mate",
          finishKey: "aceite",
          weeks: "4 semanas",
          price: 2590,
          quoteType: "credenza"
        },
        {
          code: "DM-02",
          name: "Banqueta pie de cama Miraflores",
          desc: "Asiento tapizado firme con repisa inferior en listones para mantas o calzado de casa.",
          largo: 140,
          fondo: 44,
          alto: 46,
          wood: "Cedro tostado macizo",
          woodKey: "cedro",
          finish: "Tapiz Lino crudo",
          finishKey: "lino",
          weeks: "3 semanas",
          price: 1290,
          quoteType: "sofa"
        },
        {
          code: "DM-03",
          name: "Mueble TV dormitorio Polo",
          desc: "Fondo reducido de 35 cm para dormitorios principales sin restar paso frente a la cama.",
          largo: 155,
          fondo: 35,
          alto: 58,
          wood: "Melamina texturizada RH 18 mm",
          woodKey: "melamina",
          finish: "Laca poliuretano satinada",
          finishKey: "laca",
          weeks: "3 semanas",
          price: 1420,
          quoteType: "rack"
        }
      ]
    },
    estudio: {
      code: "04 Estudio",
      summary: "Superficies firmes para trabajar a diario con canaleta oculta para cargadores y monitores.",
      items: [
        {
          code: "ES-01",
          name: "Escritorio Taller 150 con canaleta",
          desc: "Bandeja trasera abatible para regleta de corriente y dos cajones delgados para cuadernos.",
          largo: 150,
          fondo: 70,
          alto: 75,
          wood: "Roble natural macizo",
          woodKey: "roble",
          finish: "Aceite natural mate",
          finishKey: "aceite",
          weeks: "3 semanas",
          price: 1890,
          quoteType: "escritorio"
        },
        {
          code: "ES-02",
          name: "Escritorio doble estudio Camacho",
          desc: "Pensado para dos puestos de trabajo en casa con divisor de cables independiente.",
          largo: 210,
          fondo: 68,
          alto: 75,
          wood: "Nogal oscuro",
          woodKey: "nogal",
          finish: "Laca poliuretano satinada",
          finishKey: "laca",
          weeks: "4 semanas",
          price: 2680,
          quoteType: "escritorio"
        },
        {
          code: "ES-03",
          name: "Credenza archivador Valle Hermoso",
          desc: "Combina puerta cerrada para impresora y repisas abiertas para carpetas A4.",
          largo: 135,
          fondo: 42,
          alto: 78,
          wood: "Melamina texturizada RH 18 mm",
          woodKey: "melamina",
          finish: "Laca poliuretano satinada",
          finishKey: "laca",
          weeks: "3 semanas",
          price: 1540,
          quoteType: "credenza"
        }
      ]
    }
  };

  const WOODS = [
    {
      id: "roble",
      name: "Roble natural",
      swatch: "linear-gradient(125deg, #C7A27A 0%, #B78E62 52%, #C9A680 100%)",
      durability: "Alta densidad para uso diario intenso en mesas y escritorios.",
      care: "Paño ligeramente húmedo y aceite nutritivo cada 12 a 18 meses."
    },
    {
      id: "cedro",
      name: "Cedro tostado",
      swatch: "linear-gradient(125deg, #9C6644 0%, #835032 55%, #A36C49 100%)",
      durability: "Estable frente a la humedad limeña y muy noble en ensambles.",
      care: "Limpieza en seco con microfibra; evitar alcohol o cloro directo."
    },
    {
      id: "nogal",
      name: "Nogal oscuro",
      swatch: "linear-gradient(125deg, #564032 0%, #3E2C22 55%, #60493A 100%)",
      durability: "Excelente firmeza para credenzas, racks y piezas protagonistas.",
      care: "Usar posavasos con bebidas calientes y paño suave sin abrasivos."
    },
    {
      id: "melamina",
      name: "Melamina texturizada",
      swatch: "linear-gradient(125deg, #D2C8BC 0%, #C2B6A7 55%, #D6CEC3 100%)",
      durability: "Tablero RH 18 mm con canto PVC grueso, práctico para almacenamiento.",
      care: "Paño húmedo con jabón neutro; cero mantenimiento periódico."
    }
  ];

  const FABRICS = [
    {
      id: "lino",
      name: "Lino crudo",
      swatch: "repeating-linear-gradient(90deg, #E7E0D3 0 3px, #DDD5C5 3px 6px)",
      durability: "Trama fresca y respirable ideal para salas con sol de tarde.",
      care: "Aspirado semanal y limpieza localizada con espuma seca."
    },
    {
      id: "boucle",
      name: "Bouclé arena",
      swatch: "radial-gradient(circle at 3px 3px, #C9BFA9 1px, #DFD6C7 1.2px)",
      durability: "Alto tránsito con tratamiento repelente a líquidos y manchas leves.",
      care: "Secar derrames con papel absorbente sin frotar; funda lavable en frío."
    },
    {
      id: "terciopelo",
      name: "Terciopelo salvia",
      swatch: "linear-gradient(135deg, #5A7063 0%, #485B50 55%, #62786B 100%)",
      durability: "Tejido tupido y resistente a uñas de mascotas sin deshilacharse.",
      care: "Cepillo de cerdas suaves a favor del pelo y paño húmedo."
    }
  ];

  const PAIR_NOTES = {
    "roble-lino": "Dúo luminoso muy pedido en salas pequeñas y comedores con poca luz natural: amplía visualmente el espacio.",
    "roble-boucle": "Equilibrio cálido y acogedor. Funciona muy bien en sofás familiares y sillas de comedor de uso diario.",
    "roble-terciopelo": "El verde salvia aporta contraste sobrio frente al tono miel del roble; ideal para una sala con piso claro.",
    "cedro-lino": "El lino crudo baja la intensidad cálida del cedro tostado y deja un ambiente sereno y natural.",
    "cedro-boucle": "Combinación con mucha textura táctil, recomendada para salas de TV o rincones de lectura.",
    "cedro-terciopelo": "Paleta profunda y elegante para comedores formales o sillones de acento junto a bibliotecas.",
    "nogal-lino": "Contraste arquitectónico limpio: el lino ilumina la fuerza del nogal oscuro sin recargar la sala.",
    "nogal-boucle": "Clásico contemporáneo ideal para departamentos con pisos de madera clara o porcelanato gris piedra.",
    "nogal-terciopelo": "Combinación de carácter sobrio para estudios, bares en casa o dormitorios principales.",
    "melamina-lino": "Alternativa práctica y ligera para dormitorios juveniles o estudios con presupuesto optimizado.",
    "melamina-boucle": "Muy funcional en muebles auxiliares y banquetas donde se busca fácil limpieza diaria.",
    "melamina-terciopelo": "El tapiz salvia eleva el acabado neutro de la melamina texturizada en estudios y recibidores."
  };

  const QUOTE_TYPES = {
    mesa: {
      label: "Mesa de comedor",
      hint: "Calcula 60 cm de largo por persona y 90 cm libres detrás de cada silla.",
      defaults: { largo: 180, fondo: 95, alto: 76 },
      ranges: { largo: [120, 280], fondo: [80, 120], alto: [72, 80] },
      basePrice: 1750,
      areaRate: 620,
      baseWeeks: 4
    },
    sofa: {
      label: "Sofá",
      hint: "Verificamos el ancho de ascensor y puertas; podemos hacer la base desmontable.",
      defaults: { largo: 210, fondo: 88, alto: 78 },
      ranges: { largo: [140, 290], fondo: [78, 105], alto: [72, 92] },
      basePrice: 2100,
      areaRate: 680,
      baseWeeks: 4
    },
    rack: {
      label: "Rack de TV",
      hint: "Recomendamos que el rack sea al menos 30 cm más ancho que tu televisor.",
      defaults: { largo: 200, fondo: 40, alto: 55 },
      ranges: { largo: [120, 300], fondo: [32, 52], alto: [42, 72] },
      basePrice: 1180,
      areaRate: 540,
      baseWeeks: 3
    },
    escritorio: {
      label: "Escritorio",
      hint: "Para monitor y teclado cómodos sugerimos al menos 65 cm de fondo.",
      defaults: { largo: 150, fondo: 70, alto: 75 },
      ranges: { largo: [100, 240], fondo: [55, 85], alto: [72, 78] },
      basePrice: 1120,
      areaRate: 560,
      baseWeeks: 3
    },
    credenza: {
      label: "Credenza",
      hint: "Incluye repisas interiores regulables y herrajes de cierre suave.",
      defaults: { largo: 165, fondo: 44, alto: 78 },
      ranges: { largo: [110, 240], fondo: [36, 55], alto: [68, 92] },
      basePrice: 1480,
      areaRate: 610,
      baseWeeks: 4
    }
  };

  const WOOD_MULTIPLIER = {
    roble: { factor: 1.18, label: "Roble natural (macizo)", extraWeeks: 0 },
    cedro: { factor: 1.12, label: "Cedro tostado (macizo)", extraWeeks: 0 },
    nogal: { factor: 1.24, label: "Nogal oscuro (enchapado + macizo)", extraWeeks: 1 },
    melamina: { factor: 0.84, label: "Melamina texturizada RH 18 mm", extraWeeks: -1 }
  };

  const FINISH_MULTIPLIER = {
    aceite: { factor: 1.0, label: "Aceite natural mate" },
    laca: { factor: 1.04, label: "Laca poliuretano satinada" },
    lino: { factor: 1.05, label: "Tapiz Lino crudo" },
    boucle: { factor: 1.09, label: "Tapiz Bouclé arena antimanchas" },
    terciopelo: { factor: 1.08, label: "Tapiz Terciopelo salvia" }
  };

  const state = {
    activeRoom: "sala",
    searchQuery: "",
    selectedWood: "roble",
    selectedFabric: "lino",
    lastFocusedElement: null
  };

  function formatSoles(amount) {
    return "S/ " + Math.round(amount).toLocaleString("es-PE");
  }

  function showToast(message) {
    const toast = document.getElementById("toast-aviso");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* 1. MANEJO LIMPIO DE FOTOS FALTANTES */
  function initPhotoSlots() {
    const photos = document.querySelectorAll(".slot-photo");
    photos.forEach((img) => {
      const markMissing = () => img.classList.add("is-missing");
      const markReady = () => {
        if (img.naturalWidth > 0) {
          img.classList.remove("is-missing");
        } else {
          markMissing();
        }
      };

      img.addEventListener("error", markMissing);
      img.addEventListener("load", markReady);

      if (img.complete) {
        if (img.naturalWidth === 0) {
          markMissing();
        } else {
          markReady();
        }
      }
    });
  }

  /* 2. PARALLAX 2.5D SUTIL EN HERO */
  function initHeroParallax() {
    if (reducedMotionQuery.matches) return;
    const frame = document.querySelector("[data-parallax-hero]");
    if (!frame) return;
    const photo = frame.querySelector(".slot-photo");
    if (!photo) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      const rx = (-currentY * 2.2).toFixed(2);
      const ry = (currentX * 2.2).toFixed(2);
      const tx = (currentX * 6).toFixed(2);
      const ty = (currentY * 6).toFixed(2);

      if (!photo.classList.contains("is-missing")) {
        photo.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0) scale(1.04)`;
      }

      if (Math.abs(targetX - currentX) > 0.005 || Math.abs(targetY - currentY) > 0.005) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    frame.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || reducedMotionQuery.matches || photo.classList.contains("is-missing")) return;
      const rect = frame.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    });

    frame.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    });
  }

  /* 3. MENÚ MÓVIL */
  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("navegacion-principal");
    if (!toggle || !nav) return;

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú de navegación");
    };

    toggle.addEventListener("click", () => {
      const willOpen = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* 4. CATÁLOGO POR AMBIENTES */
  function renderCatalog(animate = false) {
    const panel = document.getElementById("panel-catalogo");
    const grid = document.getElementById("grid-muebles");
    const emptyState = document.getElementById("estado-vacio-catalogo");
    const summaryEl = document.getElementById("resumen-ambiente");
    if (!panel || !grid || !emptyState || !summaryEl) return;

    const room = ROOMS[state.activeRoom];
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = room.items.filter((item) => {
      if (!q) return true;
      const hay = `${item.name} ${item.desc} ${item.wood} ${item.finish} ${item.code}`.toLowerCase();
      return hay.includes(q);
    });

    const paint = () => {
      panel.setAttribute("aria-labelledby", `tab-${state.activeRoom}`);
      summaryEl.innerHTML = `<span><strong>${room.code}</strong> — ${room.summary}</span><span>${filtered.length} de ${room.items.length} piezas</span>`;

      if (filtered.length === 0) {
        grid.innerHTML = "";
        emptyState.hidden = false;
        return;
      }

      emptyState.hidden = true;
      grid.innerHTML = filtered
        .map(
          (item) => `
          <article class="furniture-card">
            <div class="furniture-card__top">
              <div class="furniture-card__meta">
                <span class="furniture-card__code">${item.code}</span>
                <span class="furniture-card__lead">Fabricación: ${item.weeks}</span>
              </div>
              <h3 class="furniture-card__title">${item.name}</h3>
              <p class="furniture-card__desc">${item.desc}</p>
            </div>
            <dl class="furniture-specs">
              <div class="furniture-specs__row">
                <dt>Medidas (L×F×A)</dt>
                <dd>${item.largo} × ${item.fondo} × ${item.alto} cm</dd>
              </div>
              <div class="furniture-specs__row">
                <dt>Madera</dt>
                <dd>${item.wood}</dd>
              </div>
              <div class="furniture-specs__row">
                <dt>Acabado / Tapiz</dt>
                <dd>${item.finish}</dd>
              </div>
            </dl>
            <div class="furniture-card__foot">
              <div class="furniture-card__price-wrap">
                <span class="furniture-card__price-label">Referencial</span>
                <span class="furniture-card__price">${formatSoles(item.price)}</span>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-load-piece="${item.code}"
              >
                Usar como base
              </button>
            </div>
          </article>
        `
        )
        .join("");

      grid.querySelectorAll("[data-load-piece]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const code = btn.getAttribute("data-load-piece");
          const piece = room.items.find((i) => i.code === code);
          if (piece) {
            preloadPieceInQuote(piece);
          }
        });
      });
    };

    if (animate && !reducedMotionQuery.matches) {
      panel.classList.add("is-switching");
      window.setTimeout(() => {
        paint();
        panel.classList.remove("is-switching");
      }, 140);
    } else {
      paint();
    }
  }

  function setActiveRoom(roomKey, shouldAnimate = true) {
    if (!ROOMS[roomKey]) return;
    state.activeRoom = roomKey;

    document.querySelectorAll(".room-tab").forEach((tab) => {
      const isCurrent = tab.getAttribute("data-room") === roomKey;
      tab.classList.toggle("is-active", isCurrent);
      tab.setAttribute("aria-selected", String(isCurrent));
    });

    renderCatalog(shouldAnimate);
  }

  function initCatalog() {
    const tabs = document.querySelectorAll(".room-tab");
    const searchInput = document.getElementById("buscador-catalogo");
    const clearBtn = document.getElementById("btn-limpiar-busqueda");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-room");
        if (key && key !== state.activeRoom) {
          setActiveRoom(key, true);
        }
      });
    });

    document.querySelectorAll("[data-jump-room]").forEach((link) => {
      link.addEventListener("click", () => {
        const key = link.getAttribute("data-jump-room");
        if (key) setActiveRoom(key, false);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        renderCatalog(false);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.searchQuery = "";
        renderCatalog(false);
        searchInput.focus();
      });
    }

    document.querySelectorAll("[data-preset-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const typeKey = btn.getAttribute("data-preset-quote");
        if (typeKey && QUOTE_TYPES[typeKey]) {
          applyQuoteType(typeKey, true);
          document.getElementById("a-medida")?.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
          showToast("Medidas base cargadas en el cotizador.");
        }
      });
    });

    renderCatalog(false);
  }

  /* 5. MUESTRARIO INTERACTIVO DE MATERIALES */
  function updateMaterialDossier(animate = false) {
    const dossier = document.getElementById("ficha-materiales");
    const wood = WOODS.find((w) => w.id === state.selectedWood) || WOODS[0];
    const fabric = FABRICS.find((f) => f.id === state.selectedFabric) || FABRICS[0];
    const pairKey = `${wood.id}-${fabric.id}`;

    const paint = () => {
      const previewWood = document.getElementById("preview-madera");
      const previewFabric = document.getElementById("preview-tela");
      const titleEl = document.getElementById("dossier-titulo");
      const durEl = document.getElementById("dossier-durabilidad");
      const careEl = document.getElementById("dossier-cuidado");
      const recEl = document.getElementById("dossier-recomendacion");

      if (previewWood) previewWood.style.background = wood.swatch;
      if (previewFabric) previewFabric.style.background = fabric.swatch;
      if (titleEl) titleEl.textContent = `${wood.name} + ${fabric.name}`;
      if (durEl) durEl.textContent = `${wood.durability} ${fabric.durability}`;
      if (careEl) careEl.textContent = `${wood.care} En tapiz: ${fabric.care}`;
      if (recEl) recEl.textContent = PAIR_NOTES[pairKey] || "Combinación equilibrada para sala o comedor.";
    };

    if (dossier && animate && !reducedMotionQuery.matches) {
      dossier.classList.add("is-updating");
      window.setTimeout(() => {
        paint();
        dossier.classList.remove("is-updating");
      }, 130);
    } else {
      paint();
    }
  }

  function initMaterialStudio() {
    const woodContainer = document.getElementById("selector-maderas");
    const fabricContainer = document.getElementById("selector-telas");
    const applyBtn = document.getElementById("btn-aplicar-material");
    if (!woodContainer || !fabricContainer) return;

    woodContainer.innerHTML = WOODS.map(
      (w) => `
      <button
        type="button"
        class="swatch-btn"
        role="radio"
        aria-checked="${w.id === state.selectedWood}"
        data-wood="${w.id}"
      >
        <span class="swatch-chip" style="background: ${w.swatch}" aria-hidden="true"></span>
        <span class="swatch-btn__name">${w.name}</span>
      </button>
    `
    ).join("");

    fabricContainer.innerHTML = FABRICS.map(
      (f) => `
      <button
        type="button"
        class="swatch-btn"
        role="radio"
        aria-checked="${f.id === state.selectedFabric}"
        data-fabric="${f.id}"
      >
        <span class="swatch-chip" style="background: ${f.swatch}" aria-hidden="true"></span>
        <span class="swatch-btn__name">${f.name}</span>
      </button>
    `
    ).join("");

    woodContainer.querySelectorAll("[data-wood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-wood");
        if (!id || id === state.selectedWood) return;
        state.selectedWood = id;
        woodContainer.querySelectorAll("[data-wood]").forEach((b) => {
          b.setAttribute("aria-checked", String(b.getAttribute("data-wood") === id));
        });
        updateMaterialDossier(true);
      });
    });

    fabricContainer.querySelectorAll("[data-fabric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-fabric");
        if (!id || id === state.selectedFabric) return;
        state.selectedFabric = id;
        fabricContainer.querySelectorAll("[data-fabric]").forEach((b) => {
          b.setAttribute("aria-checked", String(b.getAttribute("data-fabric") === id));
        });
        updateMaterialDossier(true);
      });
    });

    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const woodSelect = document.getElementById("madera-pedido");
        const finishSelect = document.getElementById("acabado-pedido");
        if (woodSelect) woodSelect.value = state.selectedWood;
        if (finishSelect && FINISH_MULTIPLIER[state.selectedFabric]) {
          finishSelect.value = state.selectedFabric;
        }
        updateQuoteEstimate();
        document.getElementById("a-medida")?.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
        showToast("Material aplicado al cotizador a medida.");
      });
    }

    updateMaterialDossier(false);
  }

  /* 6. PEDIDO A MEDIDA / COTIZADOR */
  function applyQuoteType(typeKey, resetDims = true) {
    const config = QUOTE_TYPES[typeKey] || QUOTE_TYPES.mesa;
    const typeSelect = document.getElementById("tipo-mueble");
    const hintEl = document.getElementById("hint-tipo");
    const largoInput = document.getElementById("medida-largo");
    const fondoInput = document.getElementById("medida-fondo");
    const altoInput = document.getElementById("medida-alto");

    if (typeSelect) typeSelect.value = typeKey;
    if (hintEl) hintEl.textContent = config.hint;

    const setRange = (input, rangeId, [min, max], defVal) => {
      if (!input) return;
      input.min = String(min);
      input.max = String(max);
      if (resetDims) input.value = String(defVal);
      const rangeEl = document.getElementById(rangeId);
      if (rangeEl) rangeEl.textContent = `${min} – ${max} cm`;
    };

    setRange(largoInput, "rango-largo", config.ranges.largo, config.defaults.largo);
    setRange(fondoInput, "rango-fondo", config.ranges.fondo, config.defaults.fondo);
    setRange(altoInput, "rango-alto", config.ranges.alto, config.defaults.alto);

    clearFieldErrors();
    updateQuoteEstimate();
  }

  function preloadPieceInQuote(piece) {
    applyQuoteType(piece.quoteType, false);
    const largoInput = document.getElementById("medida-largo");
    const fondoInput = document.getElementById("medida-fondo");
    const altoInput = document.getElementById("medida-alto");
    const woodSelect = document.getElementById("madera-pedido");
    const finishSelect = document.getElementById("acabado-pedido");

    if (largoInput) largoInput.value = String(piece.largo);
    if (fondoInput) fondoInput.value = String(piece.fondo);
    if (altoInput) altoInput.value = String(piece.alto);
    if (woodSelect && WOOD_MULTIPLIER[piece.woodKey]) woodSelect.value = piece.woodKey;
    if (finishSelect && FINISH_MULTIPLIER[piece.finishKey]) finishSelect.value = piece.finishKey;

    clearFieldErrors();
    updateQuoteEstimate();
    document.getElementById("a-medida")?.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
    showToast(`Cargamos "${piece.name}" como punto de partida.`);
  }

  function clearFieldErrors() {
    ["largo", "fondo", "alto", "nombre", "distrito"].forEach((key) => {
      const errEl = document.getElementById(`error-${key}`);
      if (errEl) errEl.textContent = "";
    });
    document.querySelectorAll("#form-cotizador [aria-invalid='true']").forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.setAttribute("aria-invalid", "true");
    if (err) err.textContent = message;
  }

  function getQuoteData() {
    const typeKey = document.getElementById("tipo-mueble")?.value || "mesa";
    const woodKey = document.getElementById("madera-pedido")?.value || "roble";
    const finishKey = document.getElementById("acabado-pedido")?.value || "aceite";
    const largo = Number(document.getElementById("medida-largo")?.value);
    const fondo = Number(document.getElementById("medida-fondo")?.value);
    const alto = Number(document.getElementById("medida-alto")?.value);

    const config = QUOTE_TYPES[typeKey] || QUOTE_TYPES.mesa;
    const wood = WOOD_MULTIPLIER[woodKey] || WOOD_MULTIPLIER.roble;
    const finish = FINISH_MULTIPLIER[finishKey] || FINISH_MULTIPLIER.aceite;

    const validLargo = Number.isFinite(largo) && largo > 0 ? largo : config.defaults.largo;
    const validFondo = Number.isFinite(fondo) && fondo > 0 ? fondo : config.defaults.fondo;
    const validAlto = Number.isFinite(alto) && alto > 0 ? alto : config.defaults.alto;

    const footprintM2 = (validLargo / 100) * (validFondo / 100);
    const heightRatio = Math.max(0.85, validAlto / config.defaults.alto);
    const raw = (config.basePrice + footprintM2 * config.areaRate * heightRatio) * wood.factor * finish.factor;

    const low = Math.round((raw * 0.94) / 10) * 10;
    const high = Math.round((raw * 1.06) / 10) * 10;

    const sizeExtraWeek = validLargo >= config.ranges.largo[1] - 35 ? 1 : 0;
    const weeksMin = Math.max(2, config.baseWeeks + wood.extraWeeks + sizeExtraWeek);
    const weeksMax = weeksMin + 1;

    return {
      typeKey,
      typeLabel: config.label,
      config,
      largo,
      fondo,
      alto,
      woodLabel: wood.label,
      finishLabel: finish.label,
      low,
      high,
      plazo: `${weeksMin} a ${weeksMax} semanas`
    };
  }

  function updateQuoteEstimate() {
    const data = getQuoteData();
    const priceEl = document.getElementById("estimado-precio");
    const plazoEl = document.getElementById("estimado-plazo");
    const piezaEl = document.getElementById("resumen-pieza");
    const cotasEl = document.getElementById("resumen-cotas");
    const maderaEl = document.getElementById("resumen-madera");
    const acabadoEl = document.getElementById("resumen-acabado");

    if (priceEl) priceEl.textContent = `${formatSoles(data.low)} – ${formatSoles(data.high)}`;
    if (plazoEl) plazoEl.textContent = data.plazo;
    if (piezaEl) piezaEl.textContent = data.typeLabel;
    if (cotasEl) {
      const l = Number.isFinite(data.largo) && data.largo > 0 ? data.largo : "—";
      const f = Number.isFinite(data.fondo) && data.fondo > 0 ? data.fondo : "—";
      const a = Number.isFinite(data.alto) && data.alto > 0 ? data.alto : "—";
      cotasEl.textContent = `${l} × ${f} × ${a} cm`;
    }
    if (maderaEl) maderaEl.textContent = data.woodLabel;
    if (acabadoEl) acabadoEl.textContent = data.finishLabel;
  }

  function validateQuoteForm() {
    clearFieldErrors();
    const data = getQuoteData();
    const { ranges } = data.config;
    let firstInvalidId = null;

    const checkDim = (val, [min, max], inputId, errId, label) => {
      if (!Number.isFinite(val) || val <= 0) {
        setFieldError(inputId, errId, `Ingresa el ${label} en cm.`);
        if (!firstInvalidId) firstInvalidId = inputId;
      } else if (val < min || val > max) {
        setFieldError(inputId, errId, `Debe estar entre ${min} y ${max} cm.`);
        if (!firstInvalidId) firstInvalidId = inputId;
      }
    };

    checkDim(data.largo, ranges.largo, "medida-largo", "error-largo", "largo");
    checkDim(data.fondo, ranges.fondo, "medida-fondo", "error-fondo", "fondo");
    checkDim(data.alto, ranges.alto, "medida-alto", "error-alto", "alto");

    const nombre = (document.getElementById("cliente-nombre")?.value || "").trim();
    const distrito = (document.getElementById("cliente-distrito")?.value || "").trim();

    if (nombre.length < 2) {
      setFieldError("cliente-nombre", "error-nombre", "Indica tu nombre para el resumen.");
      if (!firstInvalidId) firstInvalidId = "cliente-nombre";
    }

    if (distrito.length < 3) {
      setFieldError("cliente-distrito", "error-distrito", "Indica tu distrito en Lima.");
      if (!firstInvalidId) firstInvalidId = "cliente-distrito";
    }

    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return null;
    }

    return {
      ...data,
      nombre,
      distrito,
      notas: (document.getElementById("cliente-notas")?.value || "").trim()
    };
  }

  /* 7. MODAL ACCESIBLE DE MUESTRA */
  function openSampleModal({ label, title, notice, bodyHtml }) {
    const modal = document.getElementById("modal-ejemplo");
    if (!modal) return;

    state.lastFocusedElement = document.activeElement;
    document.getElementById("modal-etiqueta").textContent = label;
    document.getElementById("modal-titulo").textContent = title;
    document.getElementById("modal-aviso").textContent = notice;
    document.getElementById("modal-cuerpo").innerHTML = bodyHtml;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("btn-cerrar-modal")?.focus();
  }

  function closeSampleModal() {
    const modal = document.getElementById("modal-ejemplo");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initQuoteForm() {
    const form = document.getElementById("form-cotizador");
    const typeSelect = document.getElementById("tipo-mueble");
    const resetBtn = document.getElementById("btn-reiniciar-cotizador");
    const inlineBox = document.getElementById("confirmacion-inline");
    if (!form) return;

    if (typeSelect) {
      typeSelect.addEventListener("change", () => {
        applyQuoteType(typeSelect.value, true);
      });
    }

    ["medida-largo", "medida-fondo", "medida-alto", "madera-pedido", "acabado-pedido"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateQuoteEstimate);
        el.addEventListener("change", updateQuoteEstimate);
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        applyQuoteType(typeSelect?.value || "mesa", true);
        if (inlineBox) inlineBox.hidden = true;
        showToast("Medidas restablecidas al formato sugerido.");
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const validated = validateQuoteForm();
      if (!validated) return;

      const summaryHtml = `
        <dl class="modal-summary-list">
          <div><dt>Cliente</dt><dd>${escapeHtml(validated.nombre)} (${escapeHtml(validated.distrito)})</dd></div>
          <div><dt>Mueble</dt><dd>${escapeHtml(validated.typeLabel)}</dd></div>
          <div><dt>Medidas</dt><dd>${validated.largo} × ${validated.fondo} × ${validated.alto} cm</dd></div>
          <div><dt>Madera</dt><dd>${escapeHtml(validated.woodLabel)}</dd></div>
          <div><dt>Acabado / Tapiz</dt><dd>${escapeHtml(validated.finishLabel)}</dd></div>
          <div><dt>Estimado referencial</dt><dd>${formatSoles(validated.low)} – ${formatSoles(validated.high)}</dd></div>
          <div><dt>Plazo aproximado</dt><dd>${escapeHtml(validated.plazo)}</dd></div>
          ${validated.notas ? `<div><dt>Notas del espacio</dt><dd>${escapeHtml(validated.notas)}</dd></div>` : ""}
        </dl>
      `;

      if (inlineBox) {
        inlineBox.innerHTML = `
          <p class="inline-confirmation__title">Resumen armado (página de ejemplo)</p>
          <p><strong>${escapeHtml(validated.typeLabel)}</strong> de ${validated.largo} × ${validated.fondo} × ${validated.alto} cm en ${escapeHtml(validated.woodLabel)}.</p>
          <p>Estimado: <strong>${formatSoles(validated.low)} – ${formatSoles(validated.high)}</strong> · Plazo: ${escapeHtml(validated.plazo)}.</p>
        `;
        inlineBox.hidden = false;
      }

      openSampleModal({
        label: "RESUMEN DE PEDIDO A MEDIDA",
        title: "Tu cotización referencial está lista",
        notice: "Esta es una página de ejemplo: no se ha enviado ningún mensaje real ni se abrirán enlaces de WhatsApp, llamadas o correo.",
        bodyHtml: summaryHtml
      });
    });

    applyQuoteType("mesa", true);
  }

  function initModalEvents() {
    const modal = document.getElementById("modal-ejemplo");
    const closeBtn = document.getElementById("btn-cerrar-modal");
    const okBtn = document.getElementById("btn-aceptar-modal");
    const visitBtn = document.getElementById("btn-agendar-visita");

    closeBtn?.addEventListener("click", closeSampleModal);
    okBtn?.addEventListener("click", closeSampleModal);

    modal?.addEventListener("click", (event) => {
      if (event.target === modal) closeSampleModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSampleModal();
    });

    visitBtn?.addEventListener("click", () => {
      openSampleModal({
        label: "VISITA DE MEDIDAS · MUESTRA",
        title: "Así funcionaría la agenda de visita",
        notice: "Esta es una página de ejemplo sin canales reales de contacto. En un negocio activo, este botón enviaría tu solicitud al equipo del taller.",
        bodyHtml: `
          <dl class="modal-summary-list">
            <div><dt>Taller referencial</dt><dd>Santiago de Surco, Lima</dd></div>
            <div><dt>Qué incluye la visita</dt><dd>Medición láser, revisión de ascensor y caja de muestras</dd></div>
            <div><dt>Horario ilustrativo</dt><dd>Lunes a sábado, 9:30 a 18:30</dd></div>
          </dl>
        `
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPhotoSlots();
    initHeroParallax();
    initMobileNav();
    initCatalog();
    initMaterialStudio();
    initQuoteForm();
    initModalEvents();
  });
})();
