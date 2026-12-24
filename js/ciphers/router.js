window.CipherBench = window.CipherBench || {};

CipherBench.runCipher = function (algo, text, param, mode) {
  const safeText = CipherBench.validators.requireText(text);
  const safeMode = mode === "decrypt" ? "decrypt" : "encrypt";

  switch (algo) {
    case "caesar":
      return CipherBench.ciphers.caesar(safeText, param, safeMode);
    case "vigenere":
      return CipherBench.ciphers.vigenere(safeText, param, safeMode);
    case "atbash":
      return CipherBench.ciphers.atbash(safeText);
    case "railfence":
      return CipherBench.ciphers.railfence(safeText, param, safeMode);
    default:
      throw new Error("Algoritmo no soportado.");
  }
};
