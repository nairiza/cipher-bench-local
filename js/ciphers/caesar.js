window.CipherBench = window.CipherBench || {};
CipherBench.ciphers = CipherBench.ciphers || {};

CipherBench.ciphers.caesar = function (text, rawShift, mode) {
  const shift = CipherBench.validators.parseShift(rawShift);
  const effective = mode === "decrypt" ? (26 - shift) % 26 : shift;

  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + effective) % 26) + base);
  });
};
