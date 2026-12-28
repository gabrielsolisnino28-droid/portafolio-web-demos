(() => {
  'use strict';

  const CATCH_DATA = {
    lenguado: {
      id: 'ceviche-lenguado',
      title: 'Ceviche de Lenguado',
      price: 48,
      badge: 'Pesca de anzuelo · 240 g',
      desc: 'Filete blanco y delicado de lenguado fresco, cortado en cubos medianos con leche de tigre clásica de ají limo, cebolla crujiente y limón piurano.',
      sides: 'Camote glaseado en naranja, choclo serrano desgranado y cancha chulpi recién tostada.'
    },
    chita: {
      id: 'chita-plancha',
      title: 'Chita a la Plancha',
      price: 56,
      badge: 'Pieza entera fresca · 550 g',
      desc: 'Sellada en plancha de hierro bien caliente con ajo dorado, ají amarillo suave y toque de vino blanco para piel crocante y carne jugosa.',
      sides: 'Yucas doradas, arroz con choclo, ensalada fresca y crema de rocoto casero.'
    },
    corvina: {
      id: 'ceviche-corvina',
      title: 'Ceviche de Corvina',
      price: 44,
      badge: 'Corte firme · 240 g',
      desc: 'Lomo de corvina de la mañana marinado al instante con limón recién exprimido, apio fino, culantro picado y cebolla morada en pluma.',
      sides: 'Camote amarillo, choclo tierno, yuyo fresco y porción de cancha chulpi.'
    },
    conchas: {
      id: 'tiradito-conchas',
      title: 'Tiradito de Conchas',
      price: 46,
      badge: 'Conchas de abanico · 10 unid.',
      desc: 'Conchas limpias y dulces en baño frío de crema de ají amarillo con gotas de limón verde, chalaquita fina y aceite aromático de culantro.',
      sides: 'Choclo serrano, dados de palta madura y crocante de camote.'
    }
  };

  /* 1. Interactive "Pesca del día" chalkboard */
  const catchTabs = Array.from(document.querySelectorAll('[data-catch]'));
  const catchDetail = document.getElementById('catch-detail');
  const catchBadge = document.getElementById('catch-badge');
  const catchTitle = document.getElementById('catch-title');
  const catchPrice = document.getElementById('catch-price');
  const catchDesc = document.getElementById('catch-desc');
  const catchSides = document.getElementById('catch-sides');
  const catchAddBtn = document.getElementById('catch-add-btn');

  catchTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.catch;
      const info = CATCH_DATA[key];
      if (!info) return;

      catchTabs.forEach((other) => {
        const active = other === tab;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      });

      catchBadge.textContent = info.badge;
      catchTitle.textContent = info.title;
      catchPrice.textContent = `S/ ${info.price}`;
      catchDesc.textContent = info.desc;
      catchSides.textContent = info.sides;

      catchAddBtn.dataset.addItem = info.id;
      catchAddBtn.dataset.itemName = info.title;
      catchAddBtn.dataset.itemPrice = String(info.price);

      catchDetail.classList.remove('is-switching');
      void catchDetail.offsetWidth;
      catchDetail.classList.add('is-switching');
    });
  });

  /* 2. Dual-photo tilt cards (touch / click toggle for mobile & keyboard) */
  document.querySelectorAll('[data-tilt-card]').forEach((card) => {
    const swapBtn = card.querySelector('[data-swap-btn]');
    if (!swapBtn) return;
    const defaultLabel = swapBtn.textContent;

    swapBtn.addEventListener('click', () => {
      const swapped = card.classList.toggle('is-swapped');
      swapBtn.setAttribute('aria-pressed', String(swapped));
      swapBtn.textContent = swapped ? 'Volver a foto' : defaultLabel;
    });
  });

  /* 3. Interactive Order Panel */
  const orderMap = new Map();
  const navCount = document.getElementById('nav-order-count');
  const orderEmpty = document.getElementById('order-empty');
  const orderList = document.getElementById('order-list');
  const orderTotal = document.getElementById('order-total');
  const clearOrderBtn = document.getElementById('btn-vaciar-pedido');

  const form = document.getElementById('caleta-form');
  const modalidadEl = document.getElementById('cs-modalidad');
  const horaEl = document.getElementById('cs-hora');
  const picanteEl = document.getElementById('cs-picante');
  const nombreEl = document.getElementById('cs-nombre');
  const errorEl = document.getElementById('cs-error');
  const submitBtn = document.getElementById('cs-submit-btn');

  const confirmBox = document.getElementById('cs-confirm');
  const codeEl = document.getElementById('cs-code');
  const summaryText = document.getElementById('cs-summary-text');
  const msgPreview = document.getElementById('cs-msg-preview');
  const copyBtn = document.getElementById('cs-copy-btn');
  const resetBtn = document.getElementById('cs-reset-btn');
  const copyStatus = document.getElementById('cs-copy-status');

  function addItem(id, name, price) {
    const current = orderMap.get(id);
    if (current) {
      current.qty += 1;
    } else {
      orderMap.set(id, { id, name, price: Number(price), qty: 1 });
    }
    if (errorEl) errorEl.hidden = true;
    renderOrder();
  }

  function updateQty(id, delta) {
    const item = orderMap.get(id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      orderMap.delete(id);
    }
    renderOrder();
  }

  function getTotals() {
    let count = 0;
    let total = 0;
    orderMap.forEach((item) => {
      count += item.qty;
      total += item.qty * item.price;
    });
    return { count, total };
  }

  function renderOrder() {
    const { count, total } = getTotals();
    if (navCount) navCount.textContent = String(count);
    if (orderTotal) orderTotal.textContent = `S/ ${total}`;
    if (clearOrderBtn) clearOrderBtn.hidden = count === 0;

    if (orderList && orderEmpty) {
      orderList.innerHTML = '';
      if (count === 0) {
        orderEmpty.hidden = false;
        orderList.hidden = true;
      } else {
        orderEmpty.hidden = true;
        orderList.hidden = false;

        orderMap.forEach((item) => {
          const li = document.createElement('li');

          const info = document.createElement('span');
          info.textContent = `${item.name} · S/ ${item.price * item.qty}`;

          const box = document.createElement('div');
          box.className = 'qty-box';

          const minus = document.createElement('button');
          minus.type = 'button';
          minus.textContent = '−';
          minus.setAttribute('aria-label', `Quitar uno de ${item.name}`);
          minus.addEventListener('click', () => updateQty(item.id, -1));

          const qty = document.createElement('span');
          qty.textContent = String(item.qty);

          const plus = document.createElement('button');
          plus.type = 'button';
          plus.textContent = '+';
          plus.setAttribute('aria-label', `Sumar uno de ${item.name}`);
          plus.addEventListener('click', () => updateQty(item.id, 1));

          box.append(minus, qty, plus);
          li.append(info, box);
          orderList.appendChild(li);
        });
      }
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-add-item]');
    if (!trigger) return;
    const id = trigger.dataset.addItem;
    const name = trigger.dataset.itemName || 'Plato marino';
    const price = trigger.dataset.itemPrice || '0';
    addItem(id, name, price);

    const original = trigger.textContent;
    if (!trigger.dataset.flashing) {
      trigger.dataset.flashing = '1';
      trigger.textContent = '¡Sumado!';
      window.setTimeout(() => {
        trigger.textContent = original;
        delete trigger.dataset.flashing;
      }, 750);
    }
  });

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      orderMap.clear();
      renderOrder();
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const { count, total } = getTotals();
      const nombre = nombreEl.value.trim();

      if (count === 0) {
        errorEl.textContent = 'Suma al menos un plato o combo familiar antes de confirmar.';
        errorEl.hidden = false;
        return;
      }

      if (nombre.length < 2) {
        errorEl.textContent = 'Escribe tu nombre para registrar el pedido.';
        errorEl.hidden = false;
        nombreEl.focus();
        return;
      }

      errorEl.hidden = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.textContent = 'Preparando comprobante...';

      window.setTimeout(() => {
        const code = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
        const modalidad = modalidadEl.value;
        const hora = horaEl.value;
        const picante = picanteEl.value;

        const lines = [];
        orderMap.forEach((item) => {
          lines.push(`- ${item.qty}x ${item.name} (S/ ${item.price * item.qty})`);
        });

        const msg = [
          `Hola Caleta Sur, envío mi pedido ${code}.`,
          `Nombre: ${nombre}`,
          `Modalidad: ${modalidad} · Hora: ${hora}`,
          `Nivel de ají: ${picante}`,
          'Detalle:',
          ...lines,
          `Total estimado: S/ ${total}`
        ].join('\n');

        codeEl.textContent = code;
        summaryText.textContent = `${nombre} · ${modalidad} (${hora}) · ${count} ítem(s) · Total S/ ${total}.`;
        msgPreview.value = msg;
        copyStatus.textContent = '';

        form.hidden = true;
        confirmBox.hidden = false;

        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        submitBtn.textContent = 'Confirmar pedido de ejemplo';
      }, 420);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(msgPreview.value);
        } else {
          msgPreview.select();
          document.execCommand('copy');
        }
        copyStatus.textContent = 'Mensaje copiado al portapapeles.';
      } catch {
        msgPreview.select();
        copyStatus.textContent = 'Selecciona y copia el mensaje desde el recuadro.';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      confirmBox.hidden = true;
      form.hidden = false;
      copyStatus.textContent = '';
    });
  }

  renderOrder();
})();
