(() => {
  'use strict';

  /* 1. Exclusive subtle water ripple effect on hero photo (DESKTOP ONLY, fine pointer, no reduced motion) */
  function initDesktopWaterRipple() {
    const desktopQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const zone = document.getElementById('hero-water-zone');
    const surface = document.getElementById('hero-water-surface');
    const turb = document.getElementById('water-turb');
    const disp = document.getElementById('water-disp');

    if (!zone || !surface || !turb || !disp) return;

    let rafId = null;
    let isInView = true;
    let isPointerInside = false;
    let pointerEnergy = 0;
    let targetEnergy = 0;
    let phase = 0;

    function shouldRun() {
      return desktopQuery.matches && !reducedQuery.matches && !document.hidden && isInView;
    }

    function stopRipple() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      surface.classList.remove('water-active');
      disp.setAttribute('scale', '0');
    }

    function step() {
      if (!shouldRun()) {
        stopRipple();
        return;
      }

      phase += isPointerInside ? 0.022 : 0.012;
      targetEnergy = Math.max(0, targetEnergy * 0.94);
      pointerEnergy += (targetEnergy - pointerEnergy) * 0.1;

      const baseX = 0.011 + Math.sin(phase) * 0.0022;
      const baseY = 0.021 + Math.cos(phase * 0.85) * 0.0026;
      const scale = Math.min(5.4, 1.5 + Math.sin(phase * 0.6) * 0.5 + pointerEnergy * 3.1);

      turb.setAttribute('baseFrequency', `${baseX.toFixed(4)} ${baseY.toFixed(4)}`);
      disp.setAttribute('scale', scale.toFixed(2));

      rafId = window.requestAnimationFrame(step);
    }

    function startRipple() {
      if (!shouldRun()) {
        stopRipple();
        return;
      }
      surface.classList.add('water-active');
      if (rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    zone.addEventListener('pointerenter', () => {
      if (!shouldRun()) return;
      isPointerInside = true;
      targetEnergy = 0.75;
    });

    zone.addEventListener('pointermove', () => {
      if (!shouldRun()) return;
      isPointerInside = true;
      targetEnergy = 1;
    });

    zone.addEventListener('pointerleave', () => {
      isPointerInside = false;
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          isInView = Boolean(entries[0] && entries[0].isIntersecting);
          if (isInView) {
            startRipple();
          } else {
            stopRipple();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(zone);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopRipple();
      } else {
        startRipple();
      }
    });

    const onMediaChange = () => {
      if (shouldRun()) {
        startRipple();
      } else {
        stopRipple();
      }
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', onMediaChange);
      reducedQuery.addEventListener('change', onMediaChange);
    }

    startRipple();
  }

  /* 2. Fluid moment-based menu tabs */
  const tabList = document.getElementById('moment-tablist');
  const tabs = Array.from(document.querySelectorAll('.moment-tab'));
  const indicator = document.getElementById('tab-indicator');
  const panels = Array.from(document.querySelectorAll('.moment-panel'));

  function activateTab(index) {
    const safeIndex = (index + tabs.length) % tabs.length;
    const selectedTab = tabs[safeIndex];
    if (!selectedTab) return;

    tabs.forEach((tab, idx) => {
      const active = idx === safeIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    if (indicator) {
      indicator.style.transform = `translate3d(${safeIndex * 100}%, 0, 0)`;
    }

    const targetId = selectedTab.getAttribute('aria-controls');
    panels.forEach((panel) => {
      const show = panel.id === targetId;
      panel.hidden = !show;
      panel.classList.remove('is-visible');
      if (show) {
        void panel.offsetWidth;
        panel.classList.add('is-visible');
      }
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(idx));
  });

  if (tabList) {
    tabList.addEventListener('keydown', (event) => {
      const current = tabs.findIndex((t) => t.classList.contains('is-active'));
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (current + 1) % tabs.length;
        activateTab(next);
        tabs[next].focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = (current - 1 + tabs.length) % tabs.length;
        activateTab(prev);
        tabs[prev].focus();
      }
    });
  }

  /* 3. Pre-select Tasting Menu shortcut */
  const preselectBtn = document.getElementById('btn-preselect-degustacion');
  const expSelect = document.getElementById('mr-experiencia');
  const bookingSection = document.getElementById('reservar');
  const nombreInput = document.getElementById('mr-nombre');

  if (preselectBtn && expSelect) {
    preselectBtn.addEventListener('click', () => {
      expSelect.selectedIndex = 2;
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
      window.setTimeout(() => {
        if (nombreInput) nombreInput.focus();
      }, 350);
    });
  }

  /* 4. Interactive Reservation Form */
  const form = document.getElementById('marisma-form');
  const turnoSelect = document.getElementById('mr-turno');
  const personasSelect = document.getElementById('mr-personas');
  const notaInput = document.getElementById('mr-nota');
  const errorSpan = document.getElementById('mr-error');
  const submitBtn = document.getElementById('mr-submit');

  const receipt = document.getElementById('mr-receipt');
  const codeEl = document.getElementById('mr-code');
  const summaryEl = document.getElementById('mr-summary');
  const previewEl = document.getElementById('mr-preview');
  const copyBtn = document.getElementById('mr-copy');
  const againBtn = document.getElementById('mr-again');
  const copyMsg = document.getElementById('mr-copy-msg');

  if (nombreInput) {
    nombreInput.addEventListener('input', () => {
      if (nombreInput.value.trim().length >= 2) {
        errorSpan.hidden = true;
        nombreInput.setAttribute('aria-invalid', 'false');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nombre = nombreInput.value.trim();

      if (nombre.length < 2) {
        errorSpan.textContent = 'Ingresa tu nombre completo para continuar.';
        errorSpan.hidden = false;
        nombreInput.setAttribute('aria-invalid', 'true');
        nombreInput.focus();
        return;
      }

      errorSpan.hidden = true;
      nombreInput.setAttribute('aria-invalid', 'false');

      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = 'Registrando reserva...';

      window.setTimeout(() => {
        const code = `MR-${Math.floor(1000 + Math.random() * 9000)}`;
        const exp = expSelect.value;
        const turno = turnoSelect.value;
        const personas = personasSelect.value;
        const nota = notaInput.value.trim();

        const lines = [
          `Hola Marisma, solicito confirmar mi reserva ${code}.`,
          `Nombre: ${nombre}`,
          `Experiencia: ${exp}`,
          `Turno: ${turno} · ${personas}`
        ];

        if (nota) {
          lines.push(`Preferencia / alergia: ${nota}`);
        }

        codeEl.textContent = code;
        summaryEl.textContent = `${nombre} · ${exp} · ${turno} (${personas}).`;
        previewEl.value = lines.join('\n');
        copyMsg.textContent = '';

        form.hidden = true;
        receipt.hidden = false;

        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = 'Confirmar reserva de ejemplo';
      }, 420);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(previewEl.value);
        } else {
          previewEl.select();
          document.execCommand('copy');
        }
        copyMsg.textContent = 'Mensaje copiado al portapapeles.';
      } catch {
        previewEl.select();
        copyMsg.textContent = 'Selecciona y copia el mensaje desde el recuadro.';
      }
    });
  }

  if (againBtn) {
    againBtn.addEventListener('click', () => {
      receipt.hidden = true;
      form.hidden = false;
      copyMsg.textContent = '';
      nombreInput.focus();
    });
  }

  initDesktopWaterRipple();
})();
