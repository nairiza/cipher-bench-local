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
