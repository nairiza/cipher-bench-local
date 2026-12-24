window.CipherBench = window.CipherBench || {};

CipherBench.io = {
  exportHistory() {
    const data = CipherBench.storage.load();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cipher-bench-session.json";
    a.click();
    URL.revokeObjectURL(url);
  },

  async copyText(text) {
    if (!text) throw new Error("No hay texto para copiar.");
    await navigator.clipboard.writeText(text);
  }
};
