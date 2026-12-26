/* ==========================================================================
   displacement.js — Movimiento continuo suave + parallax al scroll (GPU)
   - Funciona sin depender del mouse (bucle ambiental lento + scroll parallax)
   - Compatible con escritorio y celular (incluye giroscopio opcional en móvil)
   - Cero distorsión de líneas rectas; respeta prefers-reduced-motion: reduce
   ========================================================================== */

(() => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotionQuery.matches) return;

  const stages = Array.from(document.querySelectorAll(".displacement-stage"));
  if (!stages.length) return;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  const items = stages
    .map((stage, index) => {
      const target = stage.querySelector("picture") || stage.querySelector("img");
      if (!target) return null;

      target.style.willChange = "transform";
      target.style.transformOrigin = "center center";

      return {
        stage,
        target,
        phase: index * 1.35,
        visible: true,
        px: 0,
        py: 0,
        targetPx: 0,
        targetPy: 0,
        scrollY: 0,
      };
    })
    .filter(Boolean);

  if (!items.length) return;

  // Pausar animación cuando un contenedor sale del viewport (ahorro de batería/GPU)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const item = items.find((i) => i.stage === entry.target);
          if (item) item.visible = entry.isIntersecting;
        });
      },
      { rootMargin: "120px 0px" }
    );
    items.forEach((item) => io.observe(item.stage));
  }

  // Realce sutil opcional con cursor (solo en dispositivos con hover)
  if (window.matchMedia("(hover: hover)").matches) {
    items.forEach((item) => {
      item.stage.addEventListener(
        "pointermove",
        (e) => {
          const rect = item.stage.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          item.targetPx = clamp(nx, -1, 1);
          item.targetPy = clamp(ny, -1, 1);
        },
        { passive: true }
      );
      item.stage.addEventListener(
        "pointerleave",
        () => {
          item.targetPx = 0;
          item.targetPy = 0;
        },
        { passive: true }
      );
    });
  }

  // Realce sutil opcional con giroscopio en móvil
  let gyroX = 0;
  let gyroY = 0;
  const onOrientation = (e) => {
    if (e.gamma == null || e.beta == null) return;
    gyroX = clamp(e.gamma / 35, -1, 1);
    gyroY = clamp((e.beta - 45) / 35, -1, 1);
  };

  const gyroBtn = document.getElementById("gyro-permission-btn");
  const needsIosPermission =
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function";

  if (needsIosPermission && gyroBtn) {
    gyroBtn.hidden = false;
    gyroBtn.addEventListener("click", async () => {
      try {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res === "granted") {
          window.addEventListener("deviceorientation", onOrientation, { passive: true });
          gyroBtn.classList.add("is-active");
          gyroBtn.setAttribute("aria-pressed", "true");
          gyroBtn.textContent = "Giroscopio activo";
        }
      } catch (_) {
        // Permiso cancelado; el movimiento ambiental y al scroll sigue activo
      }
    });
  } else if (typeof DeviceOrientationEvent !== "undefined") {
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
  }

  let rafId = 0;
  const startTime = performance.now();

  const tick = (now) => {
    const t = (now - startTime) * 0.001;
    const vh = window.innerHeight || 800;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.visible) continue;

      // 1. Bucle ambiental lento (siempre visible sin mover el mouse)
      const ambX = Math.sin(t * 0.55 + item.phase) * 7.5;
      const ambY = Math.cos(t * 0.42 + item.phase) * 5.0;
      const ambScale = 1.075 + Math.sin(t * 0.36 + item.phase) * 0.014;

      // 2. Parallax suave al hacer scroll (escritorio y celular)
      const rect = item.stage.getBoundingClientRect();
      const centerRatio = clamp(((rect.top + rect.height * 0.5) / vh) * 2 - 1, -1, 1);
      item.scrollY = lerp(item.scrollY, centerRatio * -12, 0.08);

      // 3. Realce suave con puntero o giroscopio
      item.px = lerp(item.px, item.targetPx || gyroX, 0.07);
      item.py = lerp(item.py, item.targetPy || gyroY, 0.07);

      const tx = ambX + item.px * 8;
      const ty = ambY + item.scrollY + item.py * 6;
      const rotY = (Math.sin(t * 0.45 + item.phase) * 0.9 + item.px * 1.8).toFixed(2);
      const rotX = (Math.cos(t * 0.38 + item.phase) * 0.7 - item.py * 1.4).toFixed(2);

      item.target.style.transform =
        `perspective(950px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) ` +
        `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${ambScale.toFixed(4)})`;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  rafId = window.requestAnimationFrame(tick);

  // Si el usuario activa prefers-reduced-motion en tiempo real, detener todo
  const handleReducedChange = (e) => {
    if (e.matches) {
      window.cancelAnimationFrame(rafId);
      items.forEach((item) => {
        item.target.style.transform = "";
        item.target.style.willChange = "";
      });
    }
  };
  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", handleReducedChange);
  }
})();
