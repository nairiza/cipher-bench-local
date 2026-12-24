window.CipherBench = window.CipherBench || {};
CipherBench.ciphers = CipherBench.ciphers || {};

CipherBench.ciphers.vigenere = function (text, rawKey, mode) {
  const key = CipherBench.validators.parseVigenereKey(rawKey);
  let keyIdx = 0;

  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    const k = key.charCodeAt(keyIdx % key.length) - 65;
    keyIdx++;
    const delta = mode === "decrypt" ? (26 - k) % 26 : k;
    return String.fromCharCode(((ch.charCodeAt(0) - base + delta) % 26) + base);
  });
};
