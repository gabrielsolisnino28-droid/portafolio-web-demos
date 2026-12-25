/* ==========================================================================
   displacement.js — Parallax 2.5D con Shader WebGL y Mapa de Profundidad
   - Seguro en file:// (deja visible <picture> nativo sin bloquear imágenes)
   - preserveDrawingBuffer: true (evita lienzos negros en reposo en Windows/GPU)
   - Espera photoEl.decode() y verifica gl.getError() antes de montar el canvas
   - Fallback automático ante webglcontextlost
   ========================================================================== */

(() => {
  const MAX_SHIFT_PX = 24;
  const SMOOTHING = 0.1;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // En file:// WebGL bloquea texturas locales por CORS; mantener <picture> nativo visible
  if (window.location.protocol === "file:") return;

  const stages = Array.from(document.querySelectorAll("[data-displacement-depth]"));
  if (stages.length === 0 || prefersReducedMotion) return;

  const VERTEX_SHADER = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision mediump float;
    uniform sampler2D u_image;
    uniform sampler2D u_depth;
    uniform vec2 u_pointer;
    uniform vec2 u_resolution;
    uniform float u_maxShift;
    varying vec2 v_uv;

    void main() {
      vec2 pad = (u_maxShift * 1.15) / max(u_resolution, vec2(1.0));
      vec2 baseUv = (v_uv - 0.5) * (1.0 - pad * 2.0) + 0.5;

      float depth = texture2D(u_depth, baseUv).r;
      float signedDepth = (depth - 0.5) * 2.0;

      vec2 pxOffset = u_pointer * signedDepth * u_maxShift;
      vec2 displacedUv = clamp(baseUv + (pxOffset / max(u_resolution, vec2(1.0))), 0.001, 0.999);

      gl_FragColor = texture2D(u_image, displacedUv);
    }
  `;

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return null;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  function createTexture(gl, source) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    return tex;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = async () => {
        if (typeof img.decode === "function") {
          try { await img.decode(); } catch {}
        }
        resolve(img);
      };
      img.onerror = reject;
      img.src = src;
    });
  }

  async function waitForImgElement(imgEl) {
    if (!(imgEl.complete && imgEl.naturalWidth > 0)) {
      await new Promise((resolve, reject) => {
        imgEl.addEventListener("load", resolve, { once: true });
        imgEl.addEventListener("error", reject, { once: true });
      });
    }
    if (typeof imgEl.decode === "function") {
      try { await imgEl.decode(); } catch {}
    }
    if (!imgEl.naturalWidth) throw new Error("Empty image");
    return imgEl;
  }

  const instances = [];
  let gyroEnabled = false;
  let gyroTarget = { x: 0, y: 0 };

  class DisplacementStage {
    constructor(stageEl) {
      this.stageEl = stageEl;
      this.imgEl = stageEl.querySelector("img");
      this.depthSrc = stageEl.dataset.displacementDepth;
      this.maxShift = Math.min(Number(stageEl.dataset.displacementMax) || MAX_SHIFT_PX, MAX_SHIFT_PX);

      this.canvas = null;
      this.gl = null;
      this.uniforms = null;
      this.ready = false;
      this.initialized = false;
      this.visible = false;
      this.rafId = null;

      this.target = { x: 0, y: 0 };
      this.current = { x: 0, y: 0 };
      this.pointerActive = false;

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

    async init() {
      if (this.initialized || !this.imgEl || !this.depthSrc) return;
      this.initialized = true;

      try {
        if (this.imgEl.loading === "lazy") {
          this.imgEl.loading = "eager";
        }
        const [photoEl, depthImg] = await Promise.all([
          waitForImgElement(this.imgEl),
          loadImage(this.depthSrc),
        ]);

        const canvas = document.createElement("canvas");
        canvas.className = "displacement-canvas";
        canvas.setAttribute("aria-hidden", "true");

        const gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          powerPreference: "high-performance",
          preserveDrawingBuffer: true,
        });
        if (!gl) return;

        const program = createProgram(gl);
        if (!program) return;

        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );

        const posLoc = gl.getAttribLocation(program, "a_position");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const imageTex = createTexture(gl, photoEl);
        const depthTex = createTexture(gl, depthImg);
        if (gl.getError() !== gl.NO_ERROR) return;

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, imageTex);
        gl.uniform1i(gl.getUniformLocation(program, "u_image"), 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, depthTex);
        gl.uniform1i(gl.getUniformLocation(program, "u_depth"), 1);

        canvas.addEventListener("webglcontextlost", () => {
          this.ready = false;
          this.stageEl.classList.remove("is-displacement-ready");
          canvas.remove();
        });

        this.canvas = canvas;
        this.gl = gl;
        this.uniforms = {
          pointer: gl.getUniformLocation(program, "u_pointer"),
          resolution: gl.getUniformLocation(program, "u_resolution"),
          maxShift: gl.getUniformLocation(program, "u_maxShift"),
        };

        this.stageEl.appendChild(canvas);
        this.resize();
        this.renderFrame();
        this.ready = true;
        this.stageEl.classList.add("is-displacement-ready");
      } catch {
        // Fallback silencioso: queda visible el <picture> AVIF/JPG original
      }
    }

    resize() {
      if (!this.canvas || !this.gl) return;
      const rect = this.stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * dpr);
      const height = Math.round(rect.height * dpr);

      if (this.canvas.width !== width || this.canvas.height !== height) {
        this.canvas.width = width;
        this.canvas.height = height;
      }

      this.gl.viewport(0, 0, width, height);
      this.gl.uniform2f(this.uniforms.resolution, rect.width, rect.height);
      this.gl.uniform1f(this.uniforms.maxShift, this.maxShift);
    }

    setGyroTarget(x, y) {
      if (this.pointerActive) return;
      this.target.x = x;
      this.target.y = y;
      if (this.visible && this.ready) {
        this.requestTick();
      }
    }

    requestTick() {
      if (!this.ready || !this.visible || this.rafId !== null) return;
      this.rafId = requestAnimationFrame(() => this.tick());
    }

    tick() {
      this.rafId = null;
      const dx = this.target.x - this.current.x;
      const dy = this.target.y - this.current.y;

      this.current.x += dx * SMOOTHING;
      this.current.y += dy * SMOOTHING;

      this.renderFrame();

      if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
        this.requestTick();
      } else {
        this.current.x = this.target.x;
        this.current.y = this.target.y;
        this.renderFrame();
      }
    }

    renderFrame() {
      if (!this.gl || !this.uniforms) return;
      this.gl.uniform2f(this.uniforms.pointer, this.current.x, this.current.y);
      this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
    }
  }

  const stageObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const instance = entry.target._displacementInstance;
              if (!instance) return;
              instance.visible = entry.isIntersecting;
              if (entry.isIntersecting) {
                instance.init();
                instance.requestTick();
              }
            });
          },
          { rootMargin: "160px 0px" }
        )
      : null;

  stages.forEach((stageEl) => {
    const instance = new DisplacementStage(stageEl);
    stageEl._displacementInstance = instance;
    instances.push(instance);

    if (stageObserver) {
      stageObserver.observe(stageEl);
    } else {
      instance.visible = true;
      instance.init();
    }
  });

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        const instance = entry.target._displacementInstance;
        if (instance && instance.ready) {
          instance.resize();
          instance.renderFrame();
        }
      });
    });
    stages.forEach((el) => ro.observe(el));
  }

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
        const permission = await window.DeviceOrientationEvent.requestPermission();
        if (permission === "granted") {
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
