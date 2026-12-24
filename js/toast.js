window.CipherBench = window.CipherBench || {};

CipherBench.toast = function (message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(CipherBench._toastTimer);
  CipherBench._toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
};
