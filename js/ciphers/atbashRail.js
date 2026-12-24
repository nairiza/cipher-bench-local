window.CipherBench = window.CipherBench || {};
CipherBench.ciphers = CipherBench.ciphers || {};

CipherBench.ciphers.atbash = function (text) {
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(base + (25 - (ch.charCodeAt(0) - base)));
  });
};

CipherBench.ciphers.railfence = function (text, rawRails, mode) {
  const rails = CipherBench.validators.parseRails(rawRails);
  if (text.length <= 1 || rails >= text.length) return text;

  if (mode === "encrypt") {
    const rows = Array.from({ length: rails }, () => []);
    let r = 0, dir = 1;
    for (const ch of text) {
      rows[r].push(ch);
      if (r === 0) dir = 1;
      else if (r === rails - 1) dir = -1;
      r += dir;
    }
    return rows.flat().join("");
  }

  const pattern = [];
  let r = 0, dir = 1;
  for (let i = 0; i < text.length; i++) {
    pattern.push(r);
    if (r === 0) dir = 1;
    else if (r === rails - 1) dir = -1;
    r += dir;
  }

  const counts = Array(rails).fill(0);
  pattern.forEach((row) => counts[row]++);

  const slices = [];
  let idx = 0;
  for (let row = 0; row < rails; row++) {
    slices.push(text.slice(idx, idx + counts[row]).split(""));
    idx += counts[row];
  }

  return pattern.map((row) => slices[row].shift()).join("");
};
