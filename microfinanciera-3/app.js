(function () {
  'use strict';

  const LOAN_PRODUCTS = {
    grupal: {
      name: 'Microcrédito Grupal',
      tea: 0.24,
      min: 1000,
      max: 15000,
      step: 500
    },
    comercial: {
      name: 'Crédito Comercial Cercano',
      tea: 0.215,
      min: 2000,
      max: 35000,
      step: 500
    },
    campana: {
      name: 'Capital de Campaña',
      tea: 0.26,
      min: 500,
      max: 12000,
      step: 500
    }
  };

  const SAVINGS_TREA = {
    6: 0.065,
    12: 0.074,
    18: 0.078,
    24: 0.082,
    36: 0.084
  };

  function formatPEN(amount, decimals = 2) {
    return 'S/ ' + amount.toLocaleString('es-PE', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function calculateLoan(principal, months, tea) {
    const tem = Math.pow(1 + tea, 1 / 12) - 1;
    const factor = Math.pow(1 + tem, months);
    const installment = principal * ((tem * factor) / (factor - 1));
    const total = installment * months;
    const interest = total - principal;
    return { installment, total, interest, tea };
  }

  function calculateSavings(principal, months) {
    const trea = SAVINGS_TREA[months] || 0.074;
    const total = principal * Math.pow(1 + trea, months / 12);
    const gain = total - principal;
    return { total, gain, trea };
  }

  function clampScale(ratio) {
    return Math.max(0.08, Math.min(1, ratio)).toFixed(3);
  }

  // --- 1. Hero Quick Simulator ---
  const heroSim = document.querySelector('.quick-sim');
  const heroTabs = document.querySelectorAll('[data-hero-mode]');
  const heroAmount = document.getElementById('hero-amount');
  const heroAmountLabel = document.getElementById('hero-amount-label');
  const heroAmountOutput = document.getElementById('hero-amount-output');
  const heroTerm = document.getElementById('hero-term');
  const heroResultLabel = document.getElementById('hero-result-label');
  const heroResultValue = document.getElementById('hero-result-value');
  const heroRateNote = document.getElementById('hero-rate-note');
  const heroBar1 = document.getElementById('hero-bar-1');
  const heroBar2 = document.getElementById('hero-bar-2');
  const heroBar3 = document.getElementById('hero-bar-3');
  const heroBarLabel1 = document.getElementById('hero-bar-label-1');
  const heroBarLabel2 = document.getElementById('hero-bar-label-2');
  const heroBarLabel3 = document.getElementById('hero-bar-label-3');
  const heroSyncBtn = document.getElementById('hero-sync-btn');

  let heroMode = 'credito';

  function updateHeroSimulator() {
    const amount = Number(heroAmount.value);
    const months = Number(heroTerm.value);
    heroAmountOutput.textContent = formatPEN(amount, 0);

    if (heroMode === 'credito') {
      const res = calculateLoan(amount, months, 0.225);
      heroAmountLabel.textContent = 'Monto a solicitar';
      heroResultLabel.textContent = 'Cuota mensual referencial';
      heroResultValue.textContent = formatPEN(res.installment);
      heroRateNote.textContent = 'Cálculo referencial en soles · TEA de ejemplo 22.5%.';

      heroBarLabel1.textContent = 'Capital';
      heroBarLabel2.textContent = 'Interés';
      heroBarLabel3.textContent = 'Total';

      heroBar1.style.setProperty('--bar-scale', clampScale(amount / res.total));
      heroBar2.style.setProperty('--bar-scale', clampScale(res.interest / res.total));
      heroBar3.style.setProperty('--bar-scale', '1');
    } else {
      const res = calculateSavings(amount, months);
      heroAmountLabel.textContent = 'Depósito a plazo fijo';
      heroResultLabel.textContent = 'Monto final proyectado';
      heroResultValue.textContent = formatPEN(res.total);
      heroRateNote.textContent =
        'Proyección referencial en soles · TREA de ejemplo ' + (res.trea * 100).toFixed(1) + '%.';

      heroBarLabel1.textContent = 'Aporte';
      heroBarLabel2.textContent = 'Ganancia';
      heroBarLabel3.textContent = 'Total';

      heroBar1.style.setProperty('--bar-scale', clampScale(amount / res.total));
      heroBar2.style.setProperty('--bar-scale', clampScale((res.gain / res.total) * 2.2));
      heroBar3.style.setProperty('--bar-scale', '1');
    }
  }

  heroTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      heroMode = tab.dataset.heroMode;
      heroSim.dataset.mode = heroMode;

      heroTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      const panel = document.getElementById('hero-panel');
      if (panel) {
        panel.setAttribute('aria-labelledby', tab.id);
      }

      if (heroMode === 'ahorro') {
        heroAmount.min = '500';
        heroAmount.max = '30000';
      } else {
        heroAmount.min = '1000';
        heroAmount.max = '20000';
        if (Number(heroAmount.value) > 20000) heroAmount.value = '20000';
        if (Number(heroAmount.value) < 1000) heroAmount.value = '1000';
      }

      updateHeroSimulator();
    });
  });

  heroAmount.addEventListener('input', updateHeroSimulator);
  heroTerm.addEventListener('change', updateHeroSimulator);

  // --- 2. Full Dual Calculator ---
  const calcShell = document.getElementById('calc-shell');
  const calcTabs = document.querySelectorAll('[data-calc-mode]');
  const panelCredito = document.getElementById('panel-calc-credito');
  const panelAhorro = document.getElementById('panel-calc-ahorro');

  const loanType = document.getElementById('loan-type');
  const loanAmount = document.getElementById('loan-amount');
  const loanAmountDisplay = document.getElementById('loan-amount-display');
  const loanMinLabel = document.getElementById('loan-min-label');
  const loanMaxLabel = document.getElementById('loan-max-label');
  const loanTerm = document.getElementById('loan-term');

  const saveAmount = document.getElementById('save-amount');
  const saveAmountDisplay = document.getElementById('save-amount-display');
  const saveTerm = document.getElementById('save-term');

  const calcPrimaryLabel = document.getElementById('calc-primary-label');
  const calcPrimaryValue = document.getElementById('calc-primary-value');
  const calcRateSummary = document.getElementById('calc-rate-summary');

  const stat1Label = document.getElementById('calc-stat-1-label');
  const stat1Value = document.getElementById('calc-stat-1-value');
  const stat2Label = document.getElementById('calc-stat-2-label');
  const stat2Value = document.getElementById('calc-stat-2-value');
  const stat3Label = document.getElementById('calc-stat-3-label');
  const stat3Value = document.getElementById('calc-stat-3-value');

  const chartTitle = document.getElementById('chart-title');
  const barVal1 = document.getElementById('bar-val-1');
  const barVal2 = document.getElementById('bar-val-2');
  const barVal3 = document.getElementById('bar-val-3');
  const barCap1 = document.getElementById('bar-cap-1');
  const barCap2 = document.getElementById('bar-cap-2');
  const barCap3 = document.getElementById('bar-cap-3');
  const calcBar1 = document.getElementById('calc-bar-1');
  const calcBar2 = document.getElementById('calc-bar-2');
  const calcBar3 = document.getElementById('calc-bar-3');

  const useSimulationBtn = document.getElementById('use-simulation-btn');

  let calcMode = 'credito';
  let lastSimulation = null;

  function setCalcMode(mode) {
    calcMode = mode;
    calcShell.dataset.mode = mode;

    calcTabs.forEach(function (tab) {
      const active = tab.dataset.calcMode === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    panelCredito.hidden = mode !== 'credito';
    panelAhorro.hidden = mode !== 'ahorro';
    updateFullCalculator();
  }

  function syncLoanBounds() {
    const product = LOAN_PRODUCTS[loanType.value];
    loanAmount.min = String(product.min);
    loanAmount.max = String(product.max);
    loanAmount.step = String(product.step);
    loanMinLabel.textContent = formatPEN(product.min, 0);
    loanMaxLabel.textContent = formatPEN(product.max, 0);

    const current = Number(loanAmount.value);
    if (current < product.min) loanAmount.value = String(product.min);
    if (current > product.max) loanAmount.value = String(product.max);
  }

  function updateFullCalculator() {
    if (calcMode === 'credito') {
      const product = LOAN_PRODUCTS[loanType.value];
      const amount = Number(loanAmount.value);
      const months = Number(loanTerm.value);
      const res = calculateLoan(amount, months, product.tea);

      loanAmountDisplay.textContent = formatPEN(amount, 0);
      calcPrimaryLabel.textContent = 'Cuota mensual estimada';
      calcPrimaryValue.textContent = formatPEN(res.installment);
      calcRateSummary.textContent =
        product.name + ' · TEA ref. ' + (product.tea * 100).toFixed(1) + '% · ' + months + ' meses';

      stat1Label.textContent = 'Capital solicitado';
      stat1Value.textContent = formatPEN(amount);
      stat2Label.textContent = 'Interés referencial';
      stat2Value.textContent = formatPEN(res.interest);
      stat3Label.textContent = 'Total estimado a pagar';
      stat3Value.textContent = formatPEN(res.total);

      chartTitle.textContent = 'Comparativa: capital solicitado frente a costo total';
      barVal1.textContent = formatPEN(amount, 0);
      barVal2.textContent = formatPEN(res.interest, 0);
      barVal3.textContent = formatPEN(res.total, 0);
      barCap1.textContent = 'Capital';
      barCap2.textContent = 'Interés';
      barCap3.textContent = 'Total';

      calcBar1.style.setProperty('--bar-scale', clampScale(amount / res.total));
      calcBar2.style.setProperty('--bar-scale', clampScale(res.interest / res.total));
      calcBar3.style.setProperty('--bar-scale', '1');

      lastSimulation = {
        topic: product.name,
        summary:
          product.name +
          ' por ' +
          formatPEN(amount, 0) +
          ' a ' +
          months +
          ' meses (cuota ref. ' +
          formatPEN(res.installment) +
          ').'
      };
    } else {
      const amount = Number(saveAmount.value);
      const months = Number(saveTerm.value);
      const res = calculateSavings(amount, months);

      saveAmountDisplay.textContent = formatPEN(amount, 0);
      calcPrimaryLabel.textContent = 'Monto final proyectado';
      calcPrimaryValue.textContent = formatPEN(res.total);
      calcRateSummary.textContent =
        'Ahorro a Plazo Fijo · TREA ref. ' + (res.trea * 100).toFixed(1) + '% · ' + months + ' meses';

      stat1Label.textContent = 'Depósito inicial';
      stat1Value.textContent = formatPEN(amount);
      stat2Label.textContent = 'Ganancia referencial';
      stat2Value.textContent = formatPEN(res.gain);
      stat3Label.textContent = 'Promedio mensual ganado';
      stat3Value.textContent = formatPEN(res.gain / months);

      chartTitle.textContent = 'Proyección: aporte inicial y crecimiento del ahorro';
      barVal1.textContent = formatPEN(amount, 0);
      barVal2.textContent = '+' + formatPEN(res.gain, 0);
      barVal3.textContent = formatPEN(res.total, 0);
      barCap1.textContent = 'Aporte';
      barCap2.textContent = 'Ganancia';
      barCap3.textContent = 'Final';

      calcBar1.style.setProperty('--bar-scale', clampScale(amount / res.total));
      calcBar2.style.setProperty('--bar-scale', clampScale((res.gain / res.total) * 2.4));
      calcBar3.style.setProperty('--bar-scale', '1');

      lastSimulation = {
        topic: 'Ahorro a Plazo Fijo',
        summary:
          'Ahorro a Plazo Fijo de ' +
          formatPEN(amount, 0) +
          ' a ' +
          months +
          ' meses (proyección ref. ' +
          formatPEN(res.total) +
          ').'
      };
    }
  }

  calcTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setCalcMode(tab.dataset.calcMode);
    });
  });

  loanType.addEventListener('change', function () {
    syncLoanBounds();
    updateFullCalculator();
  });
  loanAmount.addEventListener('input', updateFullCalculator);
  loanTerm.addEventListener('change', updateFullCalculator);
  saveAmount.addEventListener('input', updateFullCalculator);
  saveTerm.addEventListener('change', updateFullCalculator);

  // Sincronizar botón del Hero hacia la calculadora completa
  if (heroSyncBtn) {
    heroSyncBtn.addEventListener('click', function () {
      const val = Number(heroAmount.value);
      const months = heroTerm.value;
      if (heroMode === 'credito') {
        loanAmount.value = String(Math.min(Number(loanAmount.max), Math.max(Number(loanAmount.min), val)));
        loanTerm.value = months;
        setCalcMode('credito');
      } else {
        saveAmount.value = String(val);
        saveTerm.value = months;
        setCalcMode('ahorro');
      }
    });
  }

  // --- 3. Advisory Request Form (Empty, Validation, Loading, Success) ---
  const advisoryForm = document.getElementById('advisory-form');
  const advName = document.getElementById('adv-name');
  const advPhone = document.getElementById('adv-phone');
  const advDistrict = document.getElementById('adv-district');
  const advTopic = document.getElementById('adv-topic');
  const advNotes = document.getElementById('adv-notes');
  const advSubmit = document.getElementById('adv-submit');
  const formStatus = document.getElementById('form-status');
  const simContextText = document.getElementById('sim-context-text');

  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');
  const errDistrict = document.getElementById('err-district');
  const errTopic = document.getElementById('err-topic');

  if (useSimulationBtn) {
    useSimulationBtn.addEventListener('click', function () {
      if (!lastSimulation) return;
      simContextText.textContent = lastSimulation.summary;
      advTopic.value = lastSimulation.topic;
      advTopic.setAttribute('aria-invalid', 'false');
      errTopic.textContent = '';

      const target = document.getElementById('asesoria');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      advName.focus({ preventScroll: true });
    });
  }

  function clearFieldErrors() {
    [
      [advName, errName],
      [advPhone, errPhone],
      [advDistrict, errDistrict],
      [advTopic, errTopic]
    ].forEach(function (pair) {
      pair[0].setAttribute('aria-invalid', 'false');
      pair[1].textContent = '';
    });
  }

  function setEmptyStatus() {
    formStatus.innerHTML =
      '<p class="form-status__empty">Completa los campos para simular el envío de tu solicitud de asesoría.</p>';
  }

  advisoryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    clearFieldErrors();

    let isValid = true;
    const cleanName = advName.value.trim();
    const digitsPhone = advPhone.value.replace(/\D/g, '');

    if (cleanName.length < 3) {
      advName.setAttribute('aria-invalid', 'true');
      errName.textContent = 'Ingresa tu nombre y apellido.';
      isValid = false;
    }

    if (digitsPhone.length !== 9) {
      advPhone.setAttribute('aria-invalid', 'true');
      errPhone.textContent = 'Ingresa un teléfono de ejemplo de 9 dígitos.';
      isValid = false;
    }

    if (!advDistrict.value) {
      advDistrict.setAttribute('aria-invalid', 'true');
      errDistrict.textContent = 'Selecciona tu distrito en Arequipa.';
      isValid = false;
    }

    if (!advTopic.value) {
      advTopic.setAttribute('aria-invalid', 'true');
      errTopic.textContent = 'Elige el producto que deseas consultar.';
      isValid = false;
    }

    if (!isValid) {
      formStatus.innerHTML =
        '<p class="form-status__error">Revisa los campos marcados antes de enviar tu solicitud de ejemplo.</p>';
      const firstInvalid = advisoryForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Estado cargando breve
    advSubmit.disabled = true;
    advSubmit.textContent = 'Registrando solicitud...';
    formStatus.innerHTML =
      '<p class="form-status__loading">Procesando solicitud de ejemplo en agencia Arequipa...</p>';

    window.setTimeout(function () {
      const code = 'RS-' + String(Math.floor(1000 + Math.random() * 9000));
      const selectedTopic = advTopic.value;
      const selectedDistrict = advDistrict.value;

      advSubmit.disabled = false;
      advSubmit.textContent = 'Solicitar asesoría de ejemplo';

      formStatus.innerHTML =
        '<div class="form-status__success">' +
        '<strong>Solicitud de ejemplo registrada (' + code + ')</strong>' +
        '<p>Gracias, ' +
        cleanName.replace(/[<>&"]/g, '') +
        '. Tu consulta sobre <b>' +
        selectedTopic +
        '</b> en <b>' +
        selectedDistrict +
        '</b> quedó lista para revisión ilustrativa.</p>' +
        '<button type="button" class="btn btn--small btn--ghost" id="reset-form-btn">Hacer otra consulta</button>' +
        '</div>';

      const resetBtn = document.getElementById('reset-form-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          advisoryForm.reset();
          clearFieldErrors();
          setEmptyStatus();
          advName.focus();
        });
      }
    }, 650);
  });

  // Inicialización
  updateHeroSimulator();
  syncLoanBounds();
  updateFullCalculator();
})();
