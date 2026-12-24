// Tohumlu rastgele sayı: aynı tohum = aynı bölüm (bot ve oyuncu aynı tahtayı görür)
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(a, r) {
  for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Birbirine değen aynı renk taşları grupla; 3 ve üstünü döndür
export function groups(n, color, touch, alive) {
  const seen = new Uint8Array(n), out = [];
  for (let i = 0; i < n; i++) {
    if (seen[i] || !alive(i)) continue;
    const st = [i], g = []; seen[i] = 1;
    while (st.length) {
      const a = st.pop(); g.push(a);
      for (let b = 0; b < n; b++) if (!seen[b] && alive(b) && color(b) === color(i) && touch(a, b)) { seen[b] = 1; st.push(b); }
    }
    if (g.length >= 3) out.push(g);
  }
  return out;
}
