// Mekanik defteri: ad, ilk görüldüğü bölüm, tek cümlelik kural, resim. s: [sayfa, kare] ya da h: halı çizimi (EK adı / özel)
export const DEFTER = [
  ['Sarma', 1, 'Açık ucuna dokun, halı sarılır. Rafta üç aynı renk birleşip gider.', { s: ['rulo', 0] }], ['Zincir', 2, 'Üstü dolu halı yarım sarılıp bekler. Üstü açılınca kendi devam eder.', { s: ['rulo', 3] }],
  ['Kayıp eşya', 4, 'Tümseğin altını aç, kayıp eşyayı bul. Bölüm o anda biter.', { s: ['esya', 3] }], ['Ters halı', 7, 'Rengi görünmez. Sarmaya başlayınca ortaya çıkar.', { h: 'ters' }],
  ['Uyuyan kedi', 13, 'Kedinin altı sarılmaz. Yanındaki halıyı topla, uyanıp gitsin.', { s: ['kedi', 0] }], ['Anahtar ve kemer', 19, 'Kemerli halı kilitlidir. Aynı renk anahtarın üstünü aç.', { s: ['ufak', 1] }],
  ['İki renkli halı', 25, 'İki ucu farklı renk. Hangisinin çıkacağını sarınca görürsün.', { h: 'iki' }], ['Kurdeleli ikizler', 31, 'Birbirine bağlı iki halı ancak birlikte sarılır.', { s: ['ufak', 5] }],
  ['Robot süpürge', 37, 'Her hamlede yolunda bir adım ilerler. Durduğu yer sarılmaz.', { s: ['ufak', 0] }], ['Yaylı halı', 43, 'Yarım kalmaz. Üstü tamamen açılınca sarılır.', { h: 'yay' }],
  ['Islak halı', 49, 'Rafta üç hamle kurur. Kurumadan eşleşmez.', { h: 'islak' }], ['Çivili uç', 50, 'Çivili uçtan sarılmaz, öbür ucu aç.', { h: 'civi' }],
  ['Sepet', 55, 'Sepet yalnız istediği rengi alır. Üç rulo dolunca sıradaki sepet gelir.', { s: ['yeni', 8] }], ['Numaralı halı', 61, 'Numaralar sırayla sarılır: önce 1, sonra 2.', { p: '1' }],
  ['İri rulo', 62, 'Geniş salon halısı rafta iki yer kaplar.', { h: 'genis' }], ['Düğümlü halı', 67, 'Sayaç kadar rulo toplanınca düğüm çözülür.', { s: ['yeni', 18] }],
  ['Lekeli rulo', 73, 'Eşleşmez. Yanında bir üçlü birleşince temizlenip gider.', { s: ['yeni', 10] }], ['Sehpa', 79, 'Altındaki halı iki uçtan da dayanınca sehpa kalkar.', { s: ['yeni', 11] }],
  ['Güneş ve ay', 85, 'Güneşli halı gündüz, aylı halı gece sarılır. Her hamlede gün döner.', { s: ['yeni', 16] }], ['Hurç', 91, 'Üstü açılınca içinden yeni halılar çıkar.', { s: ['yeni', 13] }],
  ['Kat kat halı', 92, 'Sarınca altından başka renkte bir kat çıkar. Kenarından görürsün.', { h: 'kat' }], ['Sabırsız halı', 98, 'Dokunulmaz. Ucu açılır açılmaz kendi sarılır.', { h: 'acele' }],
  ['Açılan halı', 97, 'Rulo halinde bekler. Önü boşaldıkça yere serilir.', { s: ['rulo', 1] }], ['Karanlık', 103, 'Üstü örtülü halının rengi görünmez. Üstünü açınca aydınlanır.', { h: 'karanlik' }],
  ['Güve', 104, 'Sayaç bitmeden topla, yoksa halıyı yer.', { s: ['yeni', 15] }], ['Top', 109, 'Sarılan halı topu önünde yuvarlar. Top sıkışırsa yol kapanır.', { s: ['yeni', 12] }],
  ['Dağınık oyuncaklar', 110, 'Birden çok kayıp eşya var. Hepsini bulunca bölüm biter.', { s: ['esya', 21] }], ['Mühürlü halı', 115, 'Mühür renginden bir üçlü birleşince açılır.', { h: 'muhur' }],
  ['Sipariş', 116, 'İstenen renklerden üçlü yap. Hepsi tamamlanınca bölüm biter.', { s: ['rulo', 5] }], ['Örgülü halılar', 121, 'İki halı birbirinin hem altından hem üstünden geçer. Uçları sırayla aç.', { h: 'orgu' }],
  ['İnatçı halı', 127, 'Başka halıya dokunursan geri açılır. Başladıysan bitir.', { h: 'inatci' }], ['Bölmeli raf', 133, 'Yatay halılar sola, dikeyler sağa gider. İki taraf ayrı dolar.', { p: '⇆' }],
  ['Çamaşır ipi', 139, 'Rulolar yer değiştirmez. Yalnız yan yana üç aynı renk birleşir.', { h: 'ip' }], ['Miras rulolar', 145, 'Raf dolu başlar. Önce onlara üçüncü rengi bul.', { s: ['rulo', 6] }],
  ['Kapaklı göz', 146, 'Her üçlüde bir kapak açılır, rafa yer eklenir.', { p: '▤' }], ['Çatlak raf', 151, 'Her üçlüde çatlak bir göz kırılır. Raf gittikçe daralır.', { p: '⚡' }],
  ['Dev pati', 157, 'Sayaç bitince raftaki en sağdaki ruloyu kapar, halıyı geri serer. Raf boşsa boşa gider.', { s: ['pati', 1] }], ['Uçan halı', 163, 'Üstü boşken dokun: havalanır, işaretli yere konar. Sonra sarılır.', { h: 'ucan' }],
  ['Boya kazanı', 169, 'Üstü açılınca devrilir, bir rengi öbürüne boyar. Raftakiler de boyanır.', { s: ['kazan', 1] }], ['Takla', 175, 'Oklu halı toplanınca yığın ters döner. En alttaki en üste çıkar.', { p: '⟲' }],
  ['Sarılan zemin', 181, 'Üstteki yığın bitince zemin sarılır, altından yeni bir yığın çıkar. Raf olduğu gibi kalır.', { s: ['hatira', 30] }]
].map(([ad, b, metin, r]) => ({ ad, b: b - 1, metin, r }));
export const SEKIL = [ // renk desteği: her renge bir şekil (0-1 aralığında çizim)
  x => x.arc(0, 0, 0.62, 0, 7), x => { x.moveTo(0, -0.72); x.lineTo(0.7, 0.52); x.lineTo(-0.7, 0.52); x.closePath(); }, x => x.rect(-0.55, -0.55, 1.1, 1.1), x => { for (let k = 0; k < 10; k++) { const r = k & 1 ? 0.32 : 0.78, a = k * 0.6283; x.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } x.closePath(); },
  x => { x.moveTo(0, 0.68); x.bezierCurveTo(-1.15, -0.1, -0.55, -0.95, 0, -0.32); x.bezierCurveTo(0.55, -0.95, 1.15, -0.1, 0, 0.68); }, x => { for (const [a, b] of [[-0.22, -0.7], [0.22, -0.7], [0.22, -0.22], [0.7, -0.22], [0.7, 0.22], [0.22, 0.22], [0.22, 0.7], [-0.22, 0.7], [-0.22, 0.22], [-0.7, 0.22], [-0.7, -0.22], [-0.22, -0.22]]) x.lineTo(a, b); x.closePath(); }, x => { x.arc(0, 0, 0.7, 0.6, 5.68); x.arc(0.34, 0, 0.5, 5.2, 1.08, true); x.closePath(); }, x => { x.moveTo(0, -0.8); x.lineTo(0.6, 0); x.lineTo(0, 0.8); x.lineTo(-0.6, 0); x.closePath(); }];
