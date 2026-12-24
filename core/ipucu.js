// İpucu: en iyi 6 hamleyi kısa deneme oyunlarıyla ileri oynatıp en sağlamını seçer (sim/sec.mjs "planci" ile aynı mantık)
// uygun: verilirse yalnız bu hamleler önerilir (elin gösterebildikleri); hiçbiri uymazsa hepsi
export function ipucu(M, S, r = Math.random, uygun) {
  const H = M.moves(S), U = uygun ? H.filter(uygun) : H, L = (U.length ? U : H).map(a => { const c = M.clone(S); M.play(c, a); return { a, c, v: M.score(c) }; }).sort((a, b) => b.v - a.v).slice(0, 6);
  for (const e of L) { if (e.c.lost) { e.t = -1e4; continue; } let t = 0; for (let k = 0; k < 6; k++) { const c = M.clone(e.c); for (let d = 0; d < 9 && !c.lost && !M.won(c); d++) { const q = M.moves(c); let b = null; for (let z = 0; z < 3; z++) { const a = q[(r() * q.length) | 0], w = M.clone(c); M.play(w, a); const v = M.score(w); if (!b || v > b.v) b = { a, v }; } M.play(c, b.a); } t += M.won(c) ? 60 : M.score(c); } e.t = t / 6 + e.v * 0.3; }
  return L.sort((a, b) => b.t - a.t)[0]?.a;
}
