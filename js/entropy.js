window.CipherBench = window.CipherBench || {};

CipherBench.calculateEntropy = function (str) {
  if (!str) return { bits: 0, pool: 0, length: 0, level: "Sin datos", color: "#64748b", pct: 0 };

  let pool = 0;
  if (/[a-z]/.test(str)) pool += 26;
  if (/[A-Z]/.test(str)) pool += 26;
  if (/[0-9]/.test(str)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(str)) pool += 32;

  const freq = {};
  for (const ch of str) freq[ch] = (freq[ch] || 0) + 1;
  let shannonPerChar = 0;
  for (const count of Object.values(freq)) {
    const p = count / str.length;
    shannonPerChar -= p * Math.log2(p);
  }

  const bits = Number((shannonPerChar * str.length).toFixed(2));
  let level = "Débil", color = "#f87171";
  if (bits >= 80) { level = "Muy fuerte"; color = "#34d399"; }
  else if (bits >= 55) { level = "Fuerte"; color = "#818cf8"; }
  else if (bits >= 35) { level = "Media"; color = "#fbbf24"; }

  return {
    bits,
    pool,
    length: str.length,
    level,
    color,
    pct: Math.min(100, Math.round((bits / 100) * 100))
  };
};
