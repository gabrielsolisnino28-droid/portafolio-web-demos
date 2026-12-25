/* ==========================================================================
   horneada.js — Vitrina por pestañas, pedido en soles y aviso al mostrador
   ========================================================================== */

(() => {
  const ITEMS = [
    { id: "redondo", name: "Pan Redondo", cat: "panes", mode: "soles" },
    { id: "italiano", name: "Pan Italiano", cat: "panes", mode: "soles" },
    { id: "chabata", name: "Pan Chabata", cat: "panes", mode: "soles" },
    { id: "cruasan", name: "Cruasán", cat: "horneados", mode: "unit", price: 2.5 },
    { id: "galleta", name: "Galleta Grande", cat: "horneados", mode: "unit", price: 2.0 },
    { id: "cachanga", name: "Cachanga", cat: "empanadas", mode: "unit", price: 2.5 },
    { id: "emp-dulce", name: "Empanada Dulce", cat: "empanadas", mode: "unit", price: 3.0 },
    { id: "emp-carne", name: "Empanada de Carne", cat: "empanadas", mode: "unit", price: 4.0 },
    { id: "alfajor", name: "Alfajor", cat: "postres", mode: "unit", price: 2.5 },
    { id: "pastel", name: "Pastel", cat: "postres", mode: "unit", price: 4.5 },
    { id: "budin", name: "Budín (porción)", cat: "postres", mode: "unit", price: 3.5 },
    { id: "tarta", name: "Trozo de Tarta", cat: "postres", mode: "unit", price: 5.5 },
  ];

  const DEMO_WA_NUMBER = "51900000000";

  const catalog = document.getElementById("catalog");
  const preview = document.getElementById("bar-preview");
  const totalEl = document.getElementById("bar-total");
  const openBtn = document.getElementById("open-send");
  const dlg = document.getElementById("send-dialog");
  const dlgMsg = document.getElementById("dialog-msg");
  const waBtn = document.getElementById("wa-btn");
  const copyBtn = document.getElementById("copy-btn");
  const closeBtn = document.getElementById("close-send");
  const closeX = document.getElementById("close-x");
  const cName = document.getElementById("c-name");
  const cTime = document.getElementById("c-time");
  const cPay = document.getElementById("c-pay");

  if (!catalog || !dlg) return;

  const bag = {};
  let activeTab = "panes";
  let lastMessage = "";

  function getSummary() {
    const parts = [];
    let total = 0;

    ITEMS.forEach((it) => {
      const v = bag[it.id] || 0;
      if (!v) return;
      if (it.mode === "soles") {
        parts.push(`S/ ${v} de ${it.name}`);
        total += v;
      } else {
        parts.push(`${v} ${it.name}`);
        total += v * it.price;
      }
    });

    return { parts, total };
  }

  function render() {
    catalog.innerHTML = ITEMS.map((it) => {
      const v = bag[it.id] || 0;
      const hidden = it.cat !== activeTab ? "hidden" : "";
      const hasQty = v > 0 ? "has-qty" : "";

      const controls =
        it.mode === "soles"
          ? `<button type="button" class="pill" data-id="${it.id}" data-d="1">+S/1</button>
             <button type="button" class="pill" data-id="${it.id}" data-d="2">+S/2</button>
             <button type="button" class="pill" data-id="${it.id}" data-d="3">+S/3</button>
             ${v ? `<button type="button" class="pill pill-clear" data-id="${it.id}" data-clear="1" aria-label="Quitar ${it.name}">× S/${v}</button>` : ""}`
          : `<button type="button" class="pill" data-id="${it.id}" data-d="-1" aria-label="Quitar ${it.name}">−</button>
             <span class="qty-num">${v}</span>
             <button type="button" class="pill" data-id="${it.id}" data-d="1" aria-label="Agregar ${it.name}">+</button>`;

      const sub =
        it.mode === "soles"
          ? v
            ? `Llevas S/ ${v}.00`
            : "Pide en soles (desde S/ 1)"
          : `S/ ${it.price.toFixed(2)} c/u (ejemplo)`;

      return `
        <div class="row-item ${hidden} ${hasQty}">
          <div>
            <span class="row-title">${it.name}</span>
            <span class="row-sub">${sub}</span>
          </div>
          <div class="controls">${controls}</div>
        </div>
      `;
    }).join("");

    const { parts, total } = getSummary();
    totalEl.textContent = `S/ ${total.toFixed(2)}`;
    openBtn.disabled = parts.length === 0;
    preview.textContent = parts.length
      ? parts.join(" + ")
      : "Tu bolsa está vacía · Agrega panes o dulces";
  }

  function refreshDialog() {
    const { parts, total } = getSummary();
    const who = (cName.value || "").trim() || "Cliente";
    const pay = cPay ? cPay.value : "Yape / Plin";
    lastMessage = `Hola Horno de Trigo, soy ${who}. Quiero recoger (${cTime.value}): ${parts.join(" + ")}. Total aprox: S/ ${total.toFixed(2)}. Pago con ${pay}.`;
    dlgMsg.textContent = lastMessage;
    waBtn.href = `https://wa.me/${DEMO_WA_NUMBER}?text=${encodeURIComponent(lastMessage)}`;
    if (copyBtn) copyBtn.textContent = "Copiar texto del pedido";
  }

  catalog.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-id]");
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.clear) {
      bag[id] = 0;
    } else {
      bag[id] = Math.max(0, Math.min(50, (bag[id] || 0) + Number(btn.dataset.d)));
    }
    render();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.tab;
      document.querySelectorAll(".tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      render();
    });
  });

  openBtn.addEventListener("click", () => {
    refreshDialog();
    dlg.showModal();
  });

  if (closeBtn) closeBtn.addEventListener("click", () => dlg.close());
  if (closeX) closeX.addEventListener("click", () => dlg.close());

  dlg.addEventListener("click", (event) => {
    if (event.target === dlg) dlg.close();
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastMessage) return;
      try {
        await navigator.clipboard.writeText(lastMessage);
        copyBtn.textContent = "¡Pedido copiado!";
      } catch {
        copyBtn.textContent = "Texto listo arriba";
      }
    });
  }

  cName.addEventListener("input", refreshDialog);
  cTime.addEventListener("change", refreshDialog);
  if (cPay) cPay.addEventListener("change", refreshDialog);

  render();
})();
