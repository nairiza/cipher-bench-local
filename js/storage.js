window.CipherBench = window.CipherBench || {};

CipherBench.STORAGE_KEY = "cipher_bench_history_v1";

CipherBench.storage = {
  load() {
    try {
      const raw = localStorage.getItem(CipherBench.STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  add(entry) {
    const list = this.load();
    list.unshift({ ...entry, timestamp: new Date().toLocaleTimeString() });
    const trimmed = list.slice(0, 20);
    localStorage.setItem(CipherBench.STORAGE_KEY, JSON.stringify(trimmed));
    return trimmed;
  },

  clear() {
    localStorage.removeItem(CipherBench.STORAGE_KEY);
  }
};
