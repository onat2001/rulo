// Ana ekrana eklenen sürüm: tam ekran, internetsiz açılma, güncelleme ve "ana ekrana ekle" anlatımı
const $ = i => document.getElementById(i), UA = navigator.userAgent, ios = /iP(hone|ad|od)/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(UA);
export const uygulama = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true; // ana ekrandan açıldı
const cerceve = (() => { try { return window.top !== window; } catch { return true; } })(); // claude.ai sayfasının içinde: orada ana ekrana ekleme işe yaramaz
// iPhone çentik payını bazen sayfa açıldıktan sonra bildirir: değişince ekran yeniden kurulsun (html.uyg sınıfı index.html başında verilir)
let pay = null; if (uygulama && window.ResizeObserver) { const p = pay = document.createElement('i'); p.style.cssText = 'position:absolute;top:0;left:0;visibility:hidden;pointer-events:none;width:1px;height:calc(1px + env(safe-area-inset-top))'; document.body.append(p); new ResizeObserver(() => dispatchEvent(new Event('resize'))).observe(p); }
const PAYLAS = '<svg viewBox="0 0 24 24" fill="none" stroke="#6b3d22" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.500M8 7l4-3.800L16 7"/><path d="M7.500 10.500H5.500v10h13v-10h-2"/></svg>', ARTI = '<svg viewBox="0 0 24 24" fill="none" stroke="#6b3d22" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><path d="M12 8v8M8 12h8"/></svg>', TAMAM = '<svg viewBox="0 0 24 24" fill="none" stroke="#6b3d22" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.500 12.500 5 5 10-11"/></svg>', NOKTA = '<svg viewBox="0 0 24 24" fill="#6b3d22" aria-hidden="true"><circle cx="5" cy="12" r="2.200"/><circle cx="12" cy="12" r="2.200"/><circle cx="19" cy="12" r="2.200"/></svg>';
const ADIM = ios ? [[PAYLAS, 'Paylaş simgesine dokun', 'Görünmüyorsa önce ••• düğmesine bas.'], [ARTI, '“Ana Ekrana Ekle”yi seç', 'Görünmüyorsa sağdaki ⌄ düğmesine bas.'], [TAMAM, 'Sağ üstten “Ekle”ye dokun', 'Rulo artık ana ekranında, oradan aç.']]
  : [[NOKTA, 'Tarayıcının ⋮ menüsünü aç', 'Sağ üst köşede.'], [ARTI, '“Ana ekrana ekle”yi seç', 'Bazı telefonlarda “Uygulamayı yükle” yazar.'], [TAMAM, 'Onayla', 'Rulo artık ana ekranında, oradan aç.']];
export const payBekle = async () => { if (navigator.standalone !== true || !pay) return; const t = performance.now(); while (pay.offsetHeight < 2 && performance.now() - t < 600) await new Promise(r => setTimeout(r, 30)); }; // ilk çizim çentik payı bilinince
// Yazı tipi sayfayı bekletmez; halı yazısı ve etiketler çizilmeden önce beklenir (en çok 1,5 sn)
export const yaziTipi = Promise.race([(async () => { const l = $('yazitipi'); if (l.media !== 'all') await new Promise(r => { l.addEventListener('load', r, { once: true }); l.addEventListener('error', r, { once: true }); }); await document.fonts.load("800 40px 'Baloo 2'", 'AşğıİŞçöü×'); })().catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
// Tam ekranda sayfa parmakla kaymasın; pencerelerin içi kayabilir
if (uygulama) addEventListener('touchmove', e => { const d = e.target.closest?.('dialog,#yolkay'); if (!d || d.scrollHeight <= d.clientHeight) e.preventDefault(); }, { passive: false });
let istem = null;
export function kur({ ac, evde }) {
  const d = $('kur'), goster = () => { d.hidden = uygulama || cerceve || !(ios || android || istem); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; goster(); }); addEventListener('appinstalled', () => { d.hidden = true; });
  d.onclick = async () => { if (istem) { const e = istem; istem = null; e.prompt(); await e.userChoice.catch(() => {}); return goster(); } if (ios && !/Safari\//.test(UA)) $('eklenot').textContent = 'Bu bağlantıyı önce Safari’de aç, ekleme düğmesi orada.'; $('eklelist').innerHTML = ADIM.map(([i, a, b]) => `<li>${i}<span><b>${a}</b><small>${b}</small></span></li>`).join(''); ac('ekle'); };
  goster();
  // internetsiz açılma: yalnız tools/yayin.mjs ile kurulan yayında (surum etiketi oradan gelir). Yeni sürüm inince oyunun ortasında değil, ana sayfadayken geçilir
  if (!('serviceWorker' in navigator) || cerceve || !document.querySelector('meta[name=surum]')) return () => {};
  let bekleyen = null, ilk = !navigator.serviceWorker.controller, yenilendi = false; const gec = () => { if (bekleyen && evde()) bekleyen.postMessage('gec'); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (ilk) { ilk = false; return; } if (!yenilendi) { yenilendi = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(r => { const bak = w => { if (!w) return; const k = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) { bekleyen = w; gec(); } }; w.addEventListener('statechange', k); k(); }; bak(r.waiting); r.addEventListener('updatefound', () => bak(r.installing)); document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); }); }).catch(() => {});
  return gec;
}
