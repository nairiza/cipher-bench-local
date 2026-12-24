window.CipherBench = window.CipherBench || {};

CipherBench.renderFrequency = function (text) {
  const chart = document.getElementById("freq-chart");
  const summary = document.getElementById("freq-summary");
  chart.innerHTML = "";

  const letters = String(text || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (!letters.length) {
    summary.textContent = "Sin letras A-Z suficientes para analizar.";
    return;
  }

  const counts = {};
  for (let i = 65; i <= 90; i++) counts[String.fromCharCode(i)] = 0;
  for (const ch of letters) counts[ch]++;

  const max = Math.max(...Object.values(counts), 1);
  const topLetter = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  summary.textContent = `Total analizado: ${letters.length} letras | Más frecuente: ${topLetter[0]} (${topLetter[1]})`;

  Object.entries(counts).forEach(([letter, count]) => {
    const col = document.createElement("div");
    col.className = "freq-col";
    const pct = Math.round((count / max) * 100);
    col.innerHTML = `<div class="freq-bar" style="height:${pct}%" title="${letter}: ${count}"></div><span class="freq-lbl">${letter}</span>`;
    chart.appendChild(col);
  });
};
