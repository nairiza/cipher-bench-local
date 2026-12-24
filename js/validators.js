window.CipherBench = window.CipherBench || {};

CipherBench.validators = {
  requireText(text) {
    if (typeof text !== "string" || text.trim().length === 0) {
      throw new Error("El texto de entrada no puede estar vacío.");
    }
    if (text.length > 10000) {
      throw new Error("El texto supera el límite seguro de 10,000 caracteres.");
    }
    return text;
  },

  parseShift(raw) {
    const n = Number.parseInt(String(raw).trim(), 10);
    if (!Number.isInteger(n)) {
      throw new Error("El desplazamiento debe ser un número entero válido.");
    }
    return ((n % 26) + 26) % 26;
  },

  parseVigenereKey(raw) {
    const clean = String(raw || "").toUpperCase().replace(/[^A-Z]/g, "");
    if (clean.length === 0) {
      throw new Error("La clave Vigenère debe contener al menos una letra (A-Z).");
    }
    return clean;
  },

  parseRails(raw) {
    const n = Number.parseInt(String(raw).trim(), 10);
    if (!Number.isInteger(n) || n < 2 || n > 12) {
      throw new Error("El número de rieles debe ser un entero entre 2 y 12.");
    }
    return n;
  }
};
