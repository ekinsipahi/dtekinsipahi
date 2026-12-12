// Sitenin tek gerçek kaynağı: iletişim, saatler, hekim bilgileri.
// "eksik" altındaki boş alanlar hekimden beklenen bilgilerdir (bkz. EKSIKLER.md).
// Boş kaldıkları sürece sayfada HİÇBİR ŞEY görünmez; doldurulunca ilgili satır kendiliğinden çıkar.

export const site = {
  ad: 'Dt. Ekin Sipahi',
  alan: 'https://ekinsipahi.com.tr',
  klinik: 'Dr. Dt. Devrim Biriken Sipahi Dental Clinic',
  klinikTr: 'Dr. Dt. Devrim Biriken Sipahi',
  telefonGorunen: '+90 505 577 18 83',
  telefon: '+905055771883',
  whatsapp: '905055771883',
  instagram: 'https://www.instagram.com/dt.ekinsipahi/',
  instagramAd: 'dt.ekinsipahi',
  harita: 'https://www.google.com/maps?cid=1419264768655628024', // kliniğin Google İşletme Profili
  adres: {
    sokak: 'Merkez, Abide-i Hürriyet Cd. No:148 D:11, Kat 4',
    ilce: 'Şişli',
    il: 'İstanbul',
    ulke: 'TR',
    enlem: 41.066152,
    boylam: 28.986969,
  },
  saat: { acilis: '07:00', kapanis: '23:00' },
  puan: { deger: '5.0', sayi: 82 }, // kliniğin Google yorumları
  eksik: {
    sicilNo: '',            // diş hekimi sicil / oda numarası
    devrimPortre: '',       // Devrim Hanım'ın tek başına fotoğrafı: /img/... yolu
    ekinPortre: '',         // profesyonel portre: /img/... yolu (boşken mevcut fotoğraf kullanılır)
    yorumlar: [] as { metin: string, ad: string }[], // gerçek Google yorumları, kelimesi kelimesine
    zirkonyumVaka: '',      // "kaç diş, kaç gün" (soru 241)
    kompozitVaka: '',       // "kaç diş, kaç seans" (soru 242)
  },
}

/** Doğrudan WhatsApp sohbeti (ara sayfa yok). `konu` verilirse hazır mesaja eklenir. */
export function waBag(konu?: string): string {
  const metin = konu
    ? `Hello, I am writing from ekinsipahi.com.tr about ${konu}.`
    : 'Hello, I am writing from ekinsipahi.com.tr.'
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(metin)}`
}

export const telBag = `tel:${site.telefon}`

/** Mutlak adres (canonical, site haritası, yapısal veri). Yol her zaman / ile biter. */
export function tamAdres(yol: string): string {
  return site.alan + (yol.endsWith('/') ? yol : yol + '/')
}
