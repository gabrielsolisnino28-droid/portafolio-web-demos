/* ==========================================================================
   displacement.js — Parallax 2.5D Limpio sin Distorsión (GPU transform-only)
   - Reemplaza el warping de píxeles WebGL (que deformaba líneas arquitectónicas)
     por paneo suave acotado (translate3d + scale) + inclinación 3D sutil (perspective)
   - Suavizado (lerp) con pausa automática en reposo (0% CPU cuando no se mueve)
   - Cursor en escritorio + giroscopio móvil (DeviceOrientation) + permiso iOS
   - Respeta @media (prefers-reduced-motion: reduce) y mantiene AVIF/JPG nativo nítido
   ========================================================================== */

(() => {
  const MAX_PAN_PX = 10;
  const MAX_TILT_DEG = 3.2;
  const SCALE = 1.06;
  const SMOOTHING = 0.1;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stages = Array.from(document.querySelectorAll("[data-displacement-depth]"));
  if (stages.length === 0 || prefersReducedMotion) return;

  const instances = [];
  let gyroEnabled = false;
  let gyroTarget = { x: 0, y: 0 };

  class ParallaxStage {
    constructor(stageEl) {
      this.stageEl = stageEl;
      this.mediaEl = stageEl.querySelector("picture") || stageEl.querySelector("img");
      this.visible = false;
      this.rafId = null;
      this.pointerActive = false;

      this.target = { x: 0, y: 0 };
      this.current = { x: 0, y: 0 };

      if (!this.mediaEl) return;

      this.stageEl.classList.add("is-parallax-ready");
      this.mediaEl.style.willChange = "transform";
      this.mediaEl.style.transform = `translate3d(0px, 0px, 0px) scale(${SCALE})`;

      this.bindPointerEvents();
    }

    bindPointerEvents() {
      this.stageEl.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = this.stageEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        this.pointerActive = true;
        this.target.x = Math.max(-1, Math.min(1, nx));
        this.target.y = Math.max(-1, Math.min(1, ny));
        this.requestTick();
      });

      this.stageEl.addEventListener("pointerleave", () => {
        this.pointerActive = false;
        this.target.x = gyroEnabled ? gyroTarget.x : 0;
        this.target.y = gyroEnabled ? gyroTarget.y : 0;
        this.requestTick();
      });
    }

    setGyroTarget(x, y) {
      if (this.pointerActive) return;
      this.target.x = x;
      this.target.y = y;
      if (this.visible) this.requestTick();
    }

    requestTick() {
      if (!this.visible || !this.mediaEl || this.rafId !== null) return;
      this.rafId = requestAnimationFrame(() => this.tick());
    }

    tick() {
      this.rafId = null;
      const dx = this.target.x - this.current.x;
      const dy = this.target.y - this.current.y;

      this.current.x += dx * SMOOTHING;
      this.current.y += dy * SMOOTHING;

      this.render();

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        this.requestTick();
      } else {
        this.current.x = this.target.x;
        this.current.y = this.target.y;
        this.render();
      }
    }

    render() {
      const tx = (-this.current.x * MAX_PAN_PX).toFixed(2);
      const ty = (-this.current.y * MAX_PAN_PX).toFixed(2);
      const rx = (-this.current.y * MAX_TILT_DEG).toFixed(2);
      const ry = (this.current.x * MAX_TILT_DEG).toFixed(2);

      this.mediaEl.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0px) scale(${SCALE})`;
    }
  }

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const inst = entry.target._parallaxInstance;
              if (!inst) return;
              inst.visible = entry.isIntersecting;
              if (entry.isIntersecting) inst.requestTick();
            });
          },
          { rootMargin: "120px 0px" }
        )
      : null;

  stages.forEach((el) => {
    const inst = new ParallaxStage(el);
    el._parallaxInstance = inst;
    instances.push(inst);
    if (observer) {
      observer.observe(el);
    } else {
      inst.visible = true;
    }
  });

  // Giroscopio móvil + permiso iOS
  const gyroBtn = document.getElementById("gyro-permission-btn");

  function handleOrientation(event) {
    if (event.gamma === null || event.beta === null) return;
    const nx = Math.max(-1, Math.min(1, event.gamma / 25));
    const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 25));
    gyroTarget.x = nx;
    gyroTarget.y = ny;
    instances.forEach((inst) => inst.setGyroTarget(nx, ny));
  }

  function startGyroscope() {
    if (gyroEnabled) return;
    gyroEnabled = true;
    window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    if (gyroBtn) {
      gyroBtn.textContent = "Giroscopio activo";
      gyroBtn.classList.add("is-active");
      gyroBtn.setAttribute("aria-pressed", "true");
    }
  }

  const supportsOrientation = typeof window.DeviceOrientationEvent !== "undefined";
  const needsIosPermission =
    supportsOrientation && typeof window.DeviceOrientationEvent.requestPermission === "function";

  if (needsIosPermission && gyroBtn) {
    gyroBtn.hidden = false;
    gyroBtn.addEventListener("click", async () => {
      try {
        const perm = await window.DeviceOrientationEvent.requestPermission();
        if (perm === "granted") {
          startGyroscope();
        } else {
          gyroBtn.textContent = "Permiso denegado";
          gyroBtn.disabled = true;
        }
      } catch {
        gyroBtn.textContent = "Giroscopio no disponible";
        gyroBtn.disabled = true;
      }
    });
  } else if (supportsOrientation && window.matchMedia("(pointer: coarse)").matches) {
    startGyroscope();
  }
})();
