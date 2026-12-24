window.CipherBench = window.CipherBench || {};

CipherBench.updateParamUI = function () {
  const algo = document.getElementById("algo-select").value;
  const wrapper = document.getElementById("param-wrapper");
  const label = document.getElementById("param-label");
  const input = document.getElementById("param-input");

  if (algo === "atbash") {
    wrapper.style.visibility = "hidden";
  } else if (algo === "vigenere") {
    wrapper.style.visibility = "visible";
    label.textContent = "Clave alfabética";
    input.value = "CLAVE";
  } else if (algo === "railfence") {
    wrapper.style.visibility = "visible";
    label.textContent = "Rieles (2-12)";
    input.value = "3";
  } else {
    wrapper.style.visibility = "visible";
    label.textContent = "Desplazamiento (1-25)";
    input.value = "3";
  }
};

CipherBench.renderHistory = function () {
  const ul = document.getElementById("history-list");
  const items = CipherBench.storage.load();
  ul.innerHTML = "";

  if (!items.length) {
    ul.innerHTML = `<li class="muted">Sin operaciones registradas aún.</li>`;
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history-item";
    li.innerHTML = `<span><strong>${item.algo.toUpperCase()}</strong> (${item.mode}): ${item.preview}</span><span class="muted">${item.timestamp}</span>`;
    ul.appendChild(li);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const algoEl = document.getElementById("algo-select");
  const modeEl = document.getElementById("mode-select");
  const paramEl = document.getElementById("param-input");
  const inputEl = document.getElementById("input-text");
  const outputEl = document.getElementById("output-text");
  const entropyEl = document.getElementById("entropy-input");

  function execute() {
    try {
      const result = CipherBench.runCipher(algoEl.value, inputEl.value, paramEl.value, modeEl.value);
      outputEl.value = result;
      CipherBench.renderFrequency(result);
      CipherBench.storage.add({
        algo: algoEl.value,
        mode: modeEl.value,
        preview: result.slice(0, 28) + (result.length > 28 ? "..." : "")
      });
      CipherBench.renderHistory();
      CipherBench.toast("Operación completada.");
    } catch (err) {
      CipherBench.toast(err.message);
    }
  }

  algoEl.addEventListener("change", CipherBench.updateParamUI);
  document.getElementById("run-btn").addEventListener("click", execute);

  document.getElementById("swap-btn").addEventListener("click", () => {
    if (!outputEl.value) return;
    inputEl.value = outputEl.value;
    outputEl.value = "";
    CipherBench.toast("Salida movida a entrada.");
  });

  document.getElementById("copy-btn").addEventListener("click", async () => {
    try {
      await CipherBench.io.copyText(outputEl.value);
      CipherBench.toast("Resultado copiado al portapapeles.");
    } catch (err) {
      CipherBench.toast(err.message);
    }
  });

  document.getElementById("export-btn").addEventListener("click", () => {
    CipherBench.io.exportHistory();
    CipherBench.toast("Sesión exportada en JSON.");
  });

  document.getElementById("clear-history-btn").addEventListener("click", () => {
    CipherBench.storage.clear();
    CipherBench.renderHistory();
    CipherBench.toast("Historial limpiado.");
  });

  entropyEl.addEventListener("input", () => {
    const res = CipherBench.calculateEntropy(entropyEl.value);
    document.getElementById("m-bits").textContent = `${res.bits} bits`;
    document.getElementById("m-level").textContent = res.level;
    document.getElementById("m-pool").textContent = `${res.pool} chars`;
    document.getElementById("m-len").textContent = res.length;
    const bar = document.getElementById("entropy-bar");
    bar.style.width = `${res.pct}%`;
    bar.style.background = res.color;
  });

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") execute();
  });

  CipherBench.updateParamUI();
  CipherBench.renderHistory();
});
