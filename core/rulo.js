// RULO: üst üste serili halılar. Ucuna dokununca halı o uçtan sarılır, üstünde bir şey olan yerde durur.
// Yarım kalan rulo bekler; üstü açılınca kendiliğinden devam eder (zincir). Biten rulo rafa gider, 3 aynı renk bağlanıp kalkar.
//
// HALI (bölüm verisinde harf + sayı)
//  g   ters: rengi sarılana kadar görünmez            y   yaylı: yarım sarılmaz, ancak üstü tamamen boşsa sarılır
//  kN  kemerli: N anahtarının üstü açılana kadar kilitli   bag kurdeleli ikiz: biri sarılınca öbürü de aynı uçtan başlar
//  c2  iki renkli: iki ucu farklı renktir. Sonuç hep c'dir (bölümü yazan seçer), nereden basıldığı değiştirmez, oyuncu sarana kadar bilmez
//  uE  iki renklide c renginin durduğu uç (0 baş, 1 son)
//  w   ıslak: rulosu rafta 3 dokunuş kurur, kurumadan birleşmez     i   iri: rulosu rafta 2 yer kaplar
//  l   lekeli: rengi yoktur, rafta yer kaplar; bir üçlü birleşince biri temizlenip gider
//  nE  çivili: E ucundan sarılmaz (0 baş, 1 son)        dN  düğümlü: N rulo toplanınca çözülür
//  sN  numaralı: 1, 2, 3 sırasıyla sarılır             mC  mühürlü: C renginin üçlüsü birleşince açılır
//  tN  güveli: N dokunuş içinde toplanmazsa bölüm biter     G/A güneş/ay: yalnız gündüz/gece sarılmaya başlar, her dokunuş günü çevirir
//  q   inatçı: yarım kalırsa 2 dokunuş sonra geri açılır    oE  açılan: rulo halinde başlar, her dokunuşta bir kare açılır (E ucu sabit)
//  xC.. kat kat: sarılınca altından C renginde yeni kat çıkar  pN  örgü: aynı numaralı iki halıdan alttaki, kesiştikleri yerde üsttedir
//  z   sabırsız: ucu açıldığı an kendi sarılır, dokunulmaz    hN  hurçtaki halı: N hurcu açılınca serilir
//  vX.Y uçan: sarılmadan önce üstü boşken dokununca havalanıp X,Y'ye, her şeyin üstüne konar; sonra düz halı olur
//  T   taklalı: toplanınca bütün yığın ters döner, en alttaki en üste çıkar      f  zemin altı: zemin sarılınca ortaya çıkar
// BÜYÜK ANLAR  zemin: üstteki yığın bitince odanın zemini sarılır, altındaki f'li halılar açılır · boya [[x, y, A, B, zemin altında mı]]: kazanın üstü açılınca devrilir, A renkli her şey (raf dahil) B olur
//  pati n: her n dokunuşta dev pati raftaki en sağdaki ruloyu kapar, halı eski yerine serilir; raf boşsa pati boşa gider
// YER (2x2)
//  kedi: her üçlüde sıradaki kalkar · anahtar, eşya, oyuncak: üstü açılınca bulunur · hurc: üstü açılınca içindeki halılar serilir
//  robot: her dokunuştan sonra yolunda ilerler · sehpa: altındaki halı iki uçtan da dayanınca kalkar
//  top (1x1): rulo önüne katıp iter; daha üstteki bir halının kenarına, duvara ya da başka eşyaya dayanırsa rulo durur
// RAF
//  sira (sepet): raftaki üçlü birleşmez; sepet sıradaki rengi ister, 3 rulo alınca gider, yenisi raftan kendi rengini çeker
//  bolme [a, b]: yatay halılar sol göze, dikeyler sağa; biri dolarsa biter · dizi: üçlü yalnız yan yana gelirse birleşir
//  catlak n: her n üçlüde bir göz kırılır (en az 4) · kapak n: her n üçlüde kapalı bir göz açılır · hazir: raf bu renklerle dolu başlar
// BİTİŞ  bul: eşya (ve varsa oyuncakların hepsi) bulununca · siparis [[renk, kaç üçlü]]: istenenler tamamlanınca · yoksa bütün halılar toplanınca
import { shuffle } from './rng.js';
export { LEVELS, ODALAR } from './bolumler.js';
export const LEKE = 8, KURU = 3;
const harf = f => { const o = {}; for (const [, a, n] of (f || '').matchAll(/([a-zA-Z])([\d.]*)/g)) o[a] = n; return o; };
const kes = (a, b) => { const [X, Y, P, Q] = [a, b].flatMap(q => [q.x + (q.d ? q.W : q.L), q.y + (q.d ? q.L : q.W)]); return a.x < P && b.x < X && a.y < Q && b.y < Y; };
// Bölüm verisi: r: [x, y, boy, en, yön(0 yatay, 1 dikey), renk, 2. renk ya da -1, bayraklar]
export function create(o) {
  const yer = a => (a || []).map(([x, y]) => ({ x, y, on: true }));
  const S = {
    o: { cap: 6, ...o }, ek: 0, rack: (o.hazir || []).map((c, k) => ({ c, i: -1 - k, w: 0, b: 1, s: k % 2 })), sk: 0, bn: 0, done: 0, lost: false, taps: 0, buldu: false, uc: 0, sn: 1, gun: 0,
    r: o.r.map(([x, y, L, W, d, c, c2, f]) => { const F = harf(f), v = (k, y = 0) => F[k] === undefined ? y : +F[k]; return { x, y, L, W, d, c: 'l' in F ? LEKE : c, c2: c2 < 0 ? null : c2, g: 'g' in F, yay: 'y' in F, kil: 'k' in F ? v('k') + 1 : 0, bag: null, gor: false, a: v('o') === 1 && 'o' in F ? L - 1 : 0, b: v('o', 1) === 0 ? 1 : L, k: ['z' in F, 'z' in F], on: !('h' in F) && !('f' in F),
      w: 'w' in F, i: 'i' in F, n: v('n', -1), dug: v('d'), sn: v('s'), muh: v('m', -1), t: v('t'), gun: 'G' in F ? 1 : 'A' in F ? 2 : 0, esn: 'q' in F, bek: 0, aci: v('o', -1), kat: F.x ? F.x.split('.').map(Number) : null, kn: 0, z: 'z' in F, yan: v('u'), hur: v('h', -1), p: v('p', -1), hed: F.v ? F.v.split('.').map(Number) : null, tak: 'T' in F, zem: 'f' in F }; }),
    cats: yer(o.kedi), keys: yer(o.anahtar), seh: yer(o.sehpa), top: yer(o.top), hur: yer(o.hurc), oy: (o.oyuncak || []).map(([tur, x, y]) => ({ tur, x, y, on: true })), sip: (o.siparis || []).map(a => [...a]),
    rob: o.robot ? { yol: o.robot, k: 0 } : null, esya: o.esya ? { tur: o.esya[0], x: o.esya[1], y: o.esya[2], on: true } : null,
    z: o.r.map((_, i) => i), kt: null, zem: false, boy: (o.boya || []).map(([x, y, a, b, zem]) => ({ x, y, a, b, zem: !!zem, on: true })), pat: o.pati || 0
  };
  for (const [i, j] of o.bag || []) { S.r[i].bag = j; S.r[j].bag = i; }
  S.n = S.r.reduce((a, q) => a + 1 + (q.kat ? q.kat.length : 0), 0); S.w = Math.max(...S.r.map(q => (q.hed ? Math.max(q.x, q.hed[0]) : q.x) + (q.d ? q.W : q.L))); S.h = Math.max(...S.r.map(q => (q.hed ? Math.max(q.y, q.hed[1]) : q.y) + (q.d ? q.L : q.W)));
  diz(S); gorun(S); return S;
}
// z: halılar alttan üste, kt: her halının sırası, ust: her halının üstünden geçenler. Uçan halı ve takla sırayı değiştirir
function diz(S) { const K = S.kt = []; S.z.forEach((i, k) => { K[i] = k; }); S.ust = S.r.map((a, i) => S.r.flatMap((b, j) => i !== j && kes(a, b) && (K[j] > K[i]) !== (a.p >= 0 && a.p === b.p) ? [j] : [])); }
export function onar(S) { if (!S.z) { S.z = S.r.map((_, i) => i); S.zem = false; S.boy = []; S.pat = 0; for (const q of S.r) { q.hed = null; q.tak = q.zem = false; } diz(S); } return S; } // eski sürümde yarım kalmış bölüm
const cellAt = (q, p, s) => q.d ? [q.x + s, q.y + p] : [q.x + p, q.y + s], ic2 = (k, x, y) => x >= k.x && x < k.x + 2 && y >= k.y && y < k.y + 2, bul2 = (A, x, y) => A.length ? A.findIndex(k => k.on && ic2(k, x, y)) : -1;
export const covers = (q, x, y) => { if (!q.on) return false; const p = q.d ? y - q.y : x - q.x, s = q.d ? x - q.x : y - q.y; return s >= 0 && s < q.W && p >= q.a && p < q.b; };
export const kediAt = (S, x, y) => bul2(S.cats, x, y);
export const sehpaAt = (S, x, y) => bul2(S.seh, x, y);
export const topVar = (S, x, y) => S.top.findIndex(k => k.x === x && k.y === y);
export const robotAt = (S, x, y) => { if (!S.rob) return false; const [a, b] = S.rob.yol[S.rob.k]; return x >= a && x < a + 2 && y >= b && y < b + 2; };
export const kilitli = q => q.kil || q.dug > 0 || q.muh >= 0;
const ortulu = (S, i, p) => { const q = S.r[i], U = S.ust[i]; for (let s = 0; s < q.W; s++) { const [x, y] = cellAt(q, p, s); if (kediAt(S, x, y) >= 0 || sehpaAt(S, x, y) >= 0 || robotAt(S, x, y)) return true; for (const j of U) if (covers(S.r[j], x, y)) return true; } return false; };
export const blocked = (S, i, p) => kilitli(S.r[i]) ? true : ortulu(S, i, p); // i halısının p kesiti, üstündeki bir şeyle örtülü mü
export const topAt = (S, x, y) => { let t = -1; for (let k = S.z.length - 1; k >= 0 && t < 0; k--) if (covers(S.r[S.z[k]], x, y)) t = S.z[k]; for (let n = 0; t >= 0 && n < 4; n++) { const u = S.ust[t].find(j => covers(S.r[j], x, y)); if (u === undefined) break; t = u; } return t; };
// Toplar: e ucundan bir kare sarılınca önündeki top nereye gider? null: takıldı, []: top yok
function itis(S, i, e) {
  if (!S.top.length) return []; const q = S.r[i], p = e ? q.b - 1 : q.a, y = e ? -1 : 1, out = [];
  for (let s = 0; s < q.W; s++) { const [x0, y0] = cellAt(q, p, s), k = topVar(S, x0, y0); if (k < 0) continue; const X = q.d ? x0 : x0 + y, Y = q.d ? y0 + y : y0; if (X < 0 || Y < 0 || X >= S.w || Y >= S.h || topVar(S, X, Y) >= 0 || kediAt(S, X, Y) >= 0 || sehpaAt(S, X, Y) >= 0 || robotAt(S, X, Y)) return null; const j = topAt(S, X, Y); if (j >= 0 && j !== i && (S.ust[i].includes(j) || (S.kt[j] > S.kt[i] && !S.ust[j].includes(i)))) return null; out.push([k, X, Y]); }
  return out;
}
const adim = (S, i, e) => { const q = S.r[i]; return blocked(S, i, e ? q.b - 1 : q.a) ? null : itis(S, i, e); };
const bos = (S, i) => { const q = S.r[i]; for (let p = q.a; p < q.b; p++) if (blocked(S, i, p)) return false; return true; };
const acik = (S, k) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) if (topAt(S, k.x + a, k.y + b) >= 0 || kediAt(S, k.x + a, k.y + b) >= 0 || sehpaAt(S, k.x + a, k.y + b) >= 0) return false; return true; }; // yerdeki 2x2'nin üstü bomboş mu
export const ustu = (S, k) => { let n = 0; for (const q of S.r) { let v = 0; for (let a = 0; a < 2 && !v; a++) for (let b = 0; b < 2; b++) if (covers(q, k.x + a, k.y + b)) { v = 1; break; } n += v; } return n; };
function gorun(S) { const is = []; if (S.o.karanlik) S.r.forEach((q, i) => { if (q.on && !q.gor && (!ortulu(S, i, q.a) || !ortulu(S, i, q.b - 1))) { q.gor = true; is.push(i); } }); return is; } // karanlıkta ucu açılan halının rengi görünür
export const gizli = (S, q) => (q.g || S.o.karanlik || q.hur >= 0 && !q.on || q.zem && !S.zem) && !q.gor && q.c !== LEKE;
export const uclar = q => q.c2 == null ? null : q.yan ? [q.c2, q.c] : [q.c, q.c2]; // iki renkli halının baş ve son ucundaki renk
// Oyuncunun göremediği renkler karıştırılmış kopya: botlar da görmesin. İki renklide sonuç tahmin edilir: say doğruysa renkleri sayan (hepsi üçün katı) oyuncu gibi, değilse yazı tura
export function kor(S, r, say) {
  const c = clone(S), V = c.r.filter(q => q.on || q.hur >= 0 && S.hur[q.hur].on || q.zem && !S.zem), g = V.filter(q => gizli(S, q)), k = shuffle(g.map(q => q.c), r); g.forEach((q, i) => { q.c = k[i]; });
  const I = V.filter(q => q.c2 != null && !g.includes(q)); if (!I.length) return c; let sec = (r() * (1 << I.length)) | 0;
  if (say) { const n = {}, ek = (a, b) => { if (a !== LEKE) n[a] = (n[a] || 0) + b; }, A = []; for (const q of V) { ek(q.c, 1); for (const a of q.kat || []) ek(a, 1); } for (const z of S.rack) ek(z.c, 1); if (S.o.sira) ek(S.o.sira[S.sk], S.bn);
    for (let m = 0; m < 1 << I.length; m++) { const d = { ...n }; I.forEach((q, j) => { if (m >> j & 1) { d[q.c]--; d[q.c2] = (d[q.c2] || 0) + 1; } }); if (Object.values(d).every(a => a % 3 === 0)) A.push(m); } if (A.length) sec = A[(r() * A.length) | 0]; }
  I.forEach((q, j) => { if (sec >> j & 1) { [q.c, q.c2] = [q.c2, q.c]; q.yan = 1 - q.yan; } }); return c;
}
const kop = A => A.length ? A.map(k => ({ ...k })) : A;
export const clone = S => ({ ...S, r: S.r.map(q => ({ ...q, k: [q.k[0], q.k[1]] })), cats: kop(S.cats), keys: kop(S.keys), seh: kop(S.seh), top: kop(S.top), hur: kop(S.hur), oy: kop(S.oy), boy: kop(S.boy), sip: S.sip.map(a => [...a]), rob: S.rob && { ...S.rob }, esya: S.esya && { ...S.esya }, rack: S.rack.map(z => ({ ...z })) });
const inis = (S, q) => { for (let p = 0; p < q.L; p++) for (let s = 0; s < q.W; s++) { const x = q.hed[0] + (q.d ? s : p), y = q.hed[1] + (q.d ? p : s); if (kediAt(S, x, y) >= 0 || sehpaAt(S, x, y) >= 0 || topVar(S, x, y) >= 0 || robotAt(S, x, y)) return false; } return true; }; // uçan halının konacağı yer eşyasız mı
export const can = (S, i, e) => { const q = S.r[i]; if (q.hed) return q.on && !e && bos(S, i) && inis(S, q); return q.on && !q.k[e] && q.n !== e && (!q.sn || q.sn === S.sn) && (!q.gun || q.gun === S.gun + 1) && adim(S, i, e) !== null && (!q.yay || bos(S, i)); };
export function moves(S) { const m = []; S.r.forEach((q, i) => { if (q.on) for (const e of [0, 1]) if (can(S, i, e)) m.push({ i, e }); }); return m; }
export const won = S => S.o.bul ? S.buldu : S.sip.length ? S.sip.every(a => a[1] <= 0) : S.done === S.n;
export const bitti = S => S.lost || won(S) || S.taps > 160;
export const enCok = S => S.o.sira ? 6 : 8; // +1 yer ile raf en çok kaça çıkar
export const dolu = (S, s) => S.rack.reduce((a, z) => a + (s === undefined || z.s === s ? z.b : 0), 0);
export const yerSay = S => S.o.bolme ? S.o.bolme[0] + S.o.bolme[1] : S.o.cap + S.ek;
export const tasti = S => S.o.bolme ? [0, 1].some(s => dolu(S, s) >= S.o.bolme[s]) : dolu(S) >= S.o.cap + S.ek;
// Raftaki en sağdaki rulo: ekranda aynı renkler yan yana durur, en son açılan renk grubunun son rulosu
export const sagda = S => { const R = S.rack.filter(z => z.i >= 0 && z.i < 1000 && z.c !== LEKE); if (!R.length) return null; if (S.o.dizi) return R[R.length - 1]; const ilk = {}; S.rack.forEach((z, k) => { ilk[z.c] ??= k; }); let c = R[0].c; for (const z of R) if (ilk[z.c] > ilk[c]) c = z.c; return R.filter(z => z.c === c).pop(); };
// Hamlenin olayları. uc{i,x,y,X,Y} takla{i} zemin{is} boya{k,a,b,is,ids} pati{id,i,c} sayac{n} roll{i,e,from,to,top} collect{i,id,c,chain,k,sep,kat} match{c,ids} kuru{ids} temiz{id} sepet{k} cek{id,c,k,sep} kedi{k} anahtar{k,is} esya oyuncak{k} hurc{k,is} sehpa{k}
//  cozul{i,j} dugum{is} muhur{is} catla kapak siparis{k} ac{i,e,from,to} geri{i} robot{k} gun{g} gor{is} lose{neden}
export function play(S, m) {
  const ev = []; let chain = 0, again = false; S.taps++; const q0 = S.r[m.i];
  for (const q of S.r) if (q.esn && q.on && (q.k[0] || q.k[1])) q.bek++;
  const yer = () => { // üstü açılan anahtar, eşya, hurç; iki yanı dayanan sehpa
    let z = false; for (const [k, a] of S.keys.entries()) if (a.on && acik(S, a)) { a.on = false; const is = []; S.r.forEach((q, i) => { if (q.kil === k + 1) { q.kil = 0; is.push(i); } }); ev.push({ t: 'anahtar', k, is }); z = true; }
    for (const [k, a] of S.oy.entries()) if (a.on && acik(S, a)) { a.on = false; ev.push({ t: 'oyuncak', k }); }
    if (S.esya?.on && (!S.o.zemin || S.zem) && acik(S, S.esya)) { S.esya.on = false; ev.push({ t: 'esya' }); } S.buldu = !S.esya?.on && S.oy.every(a => !a.on);
    for (const [k, a] of S.hur.entries()) if (a.on && acik(S, a)) { a.on = false; const is = []; S.r.forEach((q, i) => { if (q.hur === k) { q.on = true; is.push(i); } }); ev.push({ t: 'hurc', k, is }); z = true; }
    for (const [k, a] of S.seh.entries()) { if (!a.on) continue; const D = new Set([0, 1, 2, 3].map(n => topAt(S, a.x + (n & 1), a.y + (n >> 1)))); let tm = true; for (const i of D) { if (i < 0) continue; const q = S.r[i], t = q.d ? a.y - q.y : a.x - q.x; if (!q.k[0] || !q.k[1] || q.a < t || q.b > t + 2) tm = false; } if (tm) { a.on = false; ev.push({ t: 'sehpa', k }); z = true; } }
    return z;
  };
  const birlesti = c => { // bir üçlü tamamlandı: kedi, mühür, leke, çatlak, kapak, sipariş
    S.uc++; again = true; const k = S.cats.findIndex(k => k.on); if (k >= 0) { S.cats[k].on = false; ev.push({ t: 'kedi', k }); }
    const is = []; S.r.forEach((q, i) => { if (q.muh === c) { q.muh = -1; is.push(i); } }); if (is.length) ev.push({ t: 'muhur', is });
    const l = S.rack.findIndex(z => z.c === LEKE); if (l >= 0) { ev.push({ t: 'temiz', id: S.rack[l].i }); S.rack.splice(l, 1); }
    if (S.o.catlak && S.uc % S.o.catlak === 0 && S.o.cap + S.ek > 4 && dolu(S) < S.o.cap + S.ek - 1) { S.ek--; ev.push({ t: 'catla' }); } if (S.o.kapak && S.uc % S.o.kapak === 0 && S.ek < 2) { S.ek++; ev.push({ t: 'kapak' }); }
    const p = S.sip.findIndex(a => a[0] === c && a[1] > 0); if (p >= 0) { S.sip[p][1]--; ev.push({ t: 'siparis', k: p }); } yer();
  };
  const bak = () => { // rafta üçlü var mı; sepetli bölümde dolan sepet gider, yenisi raftan kendi rengini çeker
    if (S.o.sira) { for (const R = S.o.sira; S.sk < R.length;) { const c = R[S.sk], j = S.bn < 3 ? S.rack.findIndex(z => z.c === c && !z.w) : -1; if (j >= 0) { const [z] = S.rack.splice(j, 1); ev.push({ t: 'cek', id: z.i, c, k: S.sk, sep: S.bn++ }); continue; } if (S.bn < 3) break; ev.push({ t: 'sepet', k: S.sk }); S.sk++; S.bn = 0; birlesti(c); } return; }
    for (;;) { let g = null; const A = S.rack; if (S.o.dizi) { for (let k = 0; k + 2 < A.length && !g; k++) if (A[k].c !== LEKE && A[k].c === A[k + 1].c && A[k].c === A[k + 2].c && !A[k].w && !A[k + 1].w && !A[k + 2].w) g = A.slice(k, k + 3); } else for (const z of A) { if (z.c === LEKE || z.w) continue; const h = A.filter(y => y.c === z.c && !y.w); if (h.length > 2) { g = h.slice(0, 3); break; } }
      if (!g) return; S.rack = A.filter(z => !g.includes(z)); ev.push({ t: 'match', c: g[0].c, ids: g.map(z => z.i) }); birlesti(g[0].c); }
  };
  const boyalar = () => { // üstü açılan boya kazanı devrilir
    let v = false; for (const [k, a] of S.boy.entries()) if (a.on && (!a.zem || S.zem) && acik(S, a)) { a.on = false; v = true; const is = [], ids = []; S.r.forEach((q, i) => { if (q.on ? 1 : (q.zem && !S.zem) || (q.hur >= 0 && S.hur[q.hur].on)) { if (q.c === a.a || q.c2 === a.a || q.kat?.includes(a.a)) is.push(i); if (q.c === a.a) q.c = a.b; if (q.c2 === a.a) q.c2 = a.b; if (q.kat) q.kat = q.kat.map(c => c === a.a ? a.b : c); if (q.muh === a.a) q.muh = a.b; } }); for (const z of S.rack) if (z.c === a.a) { z.c = a.b; ids.push(z.i); } for (const p of S.sip) if (p[0] === a.a) p[0] = a.b; ev.push({ t: 'boya', k, a: a.a, b: a.b, is, ids }); bak(); } return v;
  };
  const akis = () => {
    for (again = true; again && !S.lost && !won(S);) {
      again = false;
      const Z = S.z; for (let n = Z.length - 1; n >= 0 && Z === S.z && !S.lost && !won(S); n--) {
        const i = Z[n], q = S.r[i]; if (!q.on || q.hed || kilitli(q)) continue;
        for (const e of [0, 1]) {
          if (!q.k[e] || !q.on || q.n === e || (q.yay && !bos(S, i))) continue; const from = e ? q.b : q.a, top = [];
          for (let T; q.b > q.a && (T = adim(S, i, e)) !== null;) { for (const [k, x, y] of T) { S.top[k].x = x; S.top[k].y = y; top.push([k, x, y]); } e ? q.b-- : q.a++; }
          const to = e ? q.b : q.a; if (to !== from) { q.gor = true; q.bek = 0; ev.push({ t: 'roll', i, e, from, to, ...(top.length && { top }) }); again = true; }
          if (q.a < q.b) { if (to !== from || S.seh.length) again = yer() || again; if (S.boy.length && to !== from) again = boyalar() || again; continue; }
          const c = q.c, iki = uclar(q), id = i + 1000 * q.kn; S.done++; chain++; if (q.kat?.length) { q.c = q.kat[0]; q.kat = q.kat.slice(1); q.kn++; q.a = 0; q.b = q.L; q.k = [false, false]; q.c2 = null; } else q.on = false; yer();
          const uy = S.o.sira && S.o.sira[S.sk] === c && !q.w; ev.push({ t: 'collect', i, id, c, chain, w: q.w, b: q.i ? 2 : 1, s: q.d, ...(iki && { iki }), ...(uy && { k: S.sk, sep: S.bn }), ...(q.on && { kat: q.c }) });
          if (uy) S.bn++; else S.rack.push({ c, i: id, w: q.w ? KURU : 0, b: q.i ? 2 : 1, s: q.d });
          if (q.sn && q.sn === S.sn) { S.sn++; again = true; } const is = []; S.r.forEach((w, j) => { if (w.dug > 0 && !--w.dug) is.push(j); }); ev.push({ t: 'dugum', is });
          bak(); if (S.boy.length) again = boyalar() || again; if (tasti(S) && !won(S)) { S.lost = true; ev.push({ t: 'lose', neden: 'raf' }); break; }
          if (won(S)) break; if (q.tak && !q.on) { q.tak = false; S.z = [...S.z].reverse(); diz(S); ev.push({ t: 'takla', i }); again = true; break; }
          if (S.o.zemin && !S.zem && S.r.every(w => w.zem || !w.on)) { S.zem = true; const a = []; S.r.forEach((w, j) => { if (w.zem) { w.on = true; a.push(j); } }); ev.push({ t: 'zemin', is: a }); again = true; break; }
        }
      }
    }
  };
  const kuru = S.rack.filter(z => z.w && !--z.w).map(z => z.i); if (kuru.length) { ev.push({ t: 'kuru', ids: kuru }); bak(); }
  if (q0.hed) { const [X, Y] = q0.hed; ev.push({ t: 'uc', i: m.i, x: q0.x, y: q0.y, X, Y }); q0.x = X; q0.y = Y; q0.hed = null; S.z = [...S.z.filter(k => k !== m.i), m.i]; diz(S); yer(); if (S.boy.length) boyalar(); akis(); }
  else if (!won(S)) { q0.k[m.e] = true; q0.bek = 0; if (q0.bag != null) { const j = q0.bag, w = S.r[j]; q0.bag = null; w.bag = null; if (w.on) { w.k[m.e] = true; ev.push({ t: 'cozul', i: m.i, j }); } } akis(); }
  const geri = zorla => { let n = 0; S.r.forEach((q, i) => { if (q.esn && q.on && (q.k[0] || q.k[1]) && (zorla || q.bek >= 2)) { q.a = 0; q.b = q.L; q.k = [false, false]; q.bek = 0; n++; ev.push({ t: 'geri', i }); } }); return n; };
  if (!S.lost && !won(S)) {
    S.r.forEach((q, i) => { if (!q.on || q.aci < 0 || q.k[0] || q.k[1] || (q.aci ? q.a === 0 : q.b === q.L)) return; const p = q.aci ? q.a - 1 : q.b, [x, y] = cellAt(q, p, 0); if (ortulu(S, i, p) || topVar(S, x, y) >= 0 || (q.W > 1 && topVar(S, ...cellAt(q, p, 1)) >= 0)) return; q.aci ? q.a-- : q.b++; ev.push({ t: 'ac', i, e: q.aci ? 0 : 1, from: q.aci ? q.a + 1 : q.b - 1, to: q.aci ? q.a : q.b }); });
    geri(false);
    if (S.rob) for (let n = 0; n < S.rob.yol.length && !S.lost && !won(S) && (!n || !moves(S).length); n++) { S.rob.k = (S.rob.k + 1) % S.rob.yol.length; ev.push({ t: 'robot', k: S.rob.k }); akis(); }
  }
  if (S.o.pati && !S.lost && !won(S)) { // dev pati: sayaç dolunca en sağdaki ruloyu kapar, halı eski yerine serilir
    if (--S.pat <= 0) { S.pat = S.o.pati; const z = sagda(S); if (z) { const q = S.r[z.i]; S.rack = S.rack.filter(y => y !== z); S.done--; q.on = true; q.a = 0; q.b = q.L; q.k = [false, false]; q.gor = true; q.bek = 0; ev.push({ t: 'pati', id: z.i, i: z.i, c: z.c }); } else ev.push({ t: 'pati', id: null }); } ev.push({ t: 'sayac', n: S.pat }); }
  if (!S.lost && !won(S)) for (const [i, q] of S.r.entries()) if (q.on && q.t && !--q.t) { S.lost = true; ev.push({ t: 'lose', neden: 'guve', i }); break; }
  if (!S.lost && !won(S) && S.r.some(q => q.gun)) { S.gun ^= 1; if (!moves(S).length) { S.gun ^= 1; } ev.push({ t: 'gun', g: S.gun }); }
  if (!S.lost && !won(S) && !moves(S).length && !(geri(true) && moves(S).length)) { S.lost = true; ev.push({ t: 'lose', neden: 'hamle' }); }
  const is = gorun(S); if (is.length) ev.push({ t: 'gor', is }); return { ev, chain };
}
// Sezgisel değer: raf boş ve renkler toplu olsun; anahtar, eşya, kedi, sayaç ve sipariş yolunda ilerlemek değerli
export function score(S) {
  if (S.lost) return -1e3; if (won(S)) return 1e3; let v = S.done * (S.o.bul ? 0.2 : S.sip.length ? 0.4 : 1.2) + moves(S).length * 0.05;
  if (S.o.sira) { v += S.bn * 0.8; for (const z of S.rack) { const u = S.o.sira.indexOf(z.c, S.sk + 1) - S.sk - 1; v -= (2 + (u < 0 ? 1 : Math.min(u, 4) * 0.35)) * (z.b > 1 ? 1.6 : 1) + z.w * 0.2; } }
  else if (S.o.dizi) { for (let k = 0; k < S.rack.length;) { let n = 1; while (k + n < S.rack.length && S.rack[k + n].c === S.rack[k].c) n++; v -= n === 2 ? 3.4 : 3; const L = S.rack[k - 1], N = S.rack[k + n]; if (L && N && L.c === N.c) v += 0.7; k += n; } }
  else { const n = {}; for (const z of S.rack) { if (z.c === LEKE) { v -= 2.6; continue; } n[z.c] = (n[z.c] || 0) + 1; v -= (z.b - 1) * 1.2 + z.w * 0.25; } for (const c in n) v -= n[c] === 2 ? 3.4 : 3; }
  if (S.o.bolme) for (const s of [0, 1]) v -= 3 * (dolu(S, s) / (S.o.bolme[s] - 1)) ** 2;
  for (const k of S.keys) if (k.on) v -= 1 + 0.6 * ustu(S, k); for (const k of S.hur) if (k.on) v -= 1 + 0.3 * ustu(S, k); for (const k of S.seh) if (k.on) v -= 1.2;
  if (S.o.bul) { if (S.esya.on) v -= 1.6 * ustu(S, S.esya); for (const k of S.oy) if (k.on) v -= 2 + 1.6 * ustu(S, k); } for (const [, n] of S.sip) if (n > 0) v -= 4 * n;
  S.r.forEach((q, i) => { if (!q.on) return; if (q.t) v -= (0.6 + 0.5 * S.ust[i].filter(j => S.r[j].on).length) * Math.max(0, 1.7 - q.t * 0.12); if (q.esn && (q.k[0] || q.k[1])) v -= 0.4 * (1 + q.bek); if (kilitli(q)) v -= 0.3; if (q.aci >= 0) v -= 0.1 * (q.b - q.a); });
  return v;
}
