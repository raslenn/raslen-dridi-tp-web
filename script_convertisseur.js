document.addEventListener("DOMContentLoaded", () => {
  const UNITS = {
    length: {
      m: { label: "Mètre (m)", factor: 1 },
      km: { label: "Kilomètre (km)", factor: 1000 },
      cm: { label: "Centimètre (cm)", factor: 0.01 },
      mile: { label: "Mile (mi)", factor: 1609.344 },
    },
    mass: {
      g: { label: "Gramme (g)", factor: 0.001 },
      kg: { label: "Kilogramme (kg)", factor: 1 },
      t: { label: "Tonne (t)", factor: 1000 },
      lb: { label: "Livre (lb)", factor: 0.45359237 },
    },
    temperature: {
      C: { label: "Celsius (°C)" },
      F: { label: "Fahrenheit (°F)" },
      K: { label: "Kelvin (K)" },
    },
    currency: {
      TND: { label: "Dinar tunisien (TND)", rateFromTND: 1 },
      EUR: { label: "Euro (EUR)", rateFromTND: 0.295 },
      USD: { label: "Dollar US (USD)", rateFromTND: 0.318 },
      GBP: { label: "Livre sterling (GBP)", rateFromTND: 0.251 },
    },
  };

  const categoryEl = document.getElementById("category");
  const amountEl = document.getElementById("amount");
  const fromEl = document.getElementById("from-unit");
  const toEl = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const errorEl = document.getElementById("amount-error");
  const resultEl = document.getElementById("result-output");

  const populateUnits = (category) => {
    const options = Object.entries(UNITS[category]);
    fromEl.innerHTML = "";
    toEl.innerHTML = "";

    options.forEach(([key, info]) => {
      const opt1 = new Option(info.label, key);
      const opt2 = new Option(info.label, key);
      fromEl.add(opt1);
      toEl.add(opt2);
    });

    if (options.length > 1) {
      toEl.selectedIndex = 1;
    }
  };

  const convertTemperature = (val, from, to) => {
    let celsius = val;
    if (from === "F") celsius = (val - 32) * (5 / 9);
    if (from === "K") celsius = val - 273.15;

    if (to === "C") return celsius;
    if (to === "F") return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  };

  const compute = () => {
    const raw = amountEl.value.trim().replace(",", ".");
    if (raw === "") {
      errorEl.textContent = "Veuillez saisir une valeur à convertir.";
      resultEl.textContent = "—";
      return;
    }

    const num = Number(raw);
    if (Number.isNaN(num)) {
      errorEl.textContent = "Entrée invalide : veuillez saisir un nombre.";
      resultEl.textContent = "—";
      return;
    }

    errorEl.textContent = "";
    const cat = categoryEl.value;
    const from = fromEl.value;
    const to = toEl.value;
    let output;

    if (cat === "temperature") {
      output = convertTemperature(num, from, to);
    } else if (cat === "currency") {
      const inTnd = num / UNITS.currency[from].rateFromTND;
      output = inTnd * UNITS.currency[to].rateFromTND;
    } else {
      const base = num * UNITS[cat][from].factor;
      output = base / UNITS[cat][to].factor;
    }

    const formatted = Number(output.toFixed(4)).toLocaleString("fr-FR", {
      maximumFractionDigits: 4,
    });
    resultEl.textContent = `${num.toLocaleString("fr-FR")} ${from} = ${formatted} ${to}`;
  };

  categoryEl.addEventListener("change", () => {
    populateUnits(categoryEl.value);
    compute();
  });

  amountEl.addEventListener("input", compute);
  fromEl.addEventListener("change", compute);
  toEl.addEventListener("change", compute);

  swapBtn.addEventListener("click", () => {
    const temp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = temp;
    compute();
  });

  populateUnits(categoryEl.value);
  compute();
});
