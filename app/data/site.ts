// Sitenin tek gerçek kaynağı: iletişim, saatler, hekim bilgileri (dilden bağımsız).
// "eksik" altındaki boş alanlar hekimden beklenen bilgilerdir (bkz. EKSIKLER.md).
// Boş kaldıkları sürece sayfada HİÇBİR ŞEY görünmez; doldurulunca ilgili satır kendiliğinden çıkar.

export const site = {
  ad: 'Dt. Ekin Sipahi',
  alan: 'https://ekinsipahi.com.tr',
  klinikTr: 'Dr. Dt. Devrim Biriken Sipahi',
  telefonGorunen: '+90 505 577 18 83',
  telefon: '+905055771883',
  whatsapp: '905055771883',
  instagram: 'https://www.instagram.com/dt.ekinsipahi/',
  instagramAd: 'dt.ekinsipahi',
  harita: 'https://www.google.com/maps?cid=1419264768655628024', // kliniğin Google İşletme Profili
  adres: {
    sokak: 'Merkez, Abide-i Hürriyet Cd. No:148 D:11 Kat 4',
    postaKodu: '34360',
    // Google İşletme Profili'ndeki adresle aynı; sitede adres yazan her yerde bu satır kullanılır (çevrilmez)
    tam: 'Merkez, Abide-i Hürriyet Cd. No:148 D:11 Kat 4, 34360 Şişli/İstanbul',
    ilce: 'Şişli',
    il: 'İstanbul',
    ulke: 'TR',
    enlem: 41.066152,
    boylam: 28.986969,
  },
  // Profilin gömülü haritası (aynı işletme kaydı: cid 1419264768655628024); DIL yerine sayfanın dili yazılır
  haritaGomme: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.1299508432708!2d28.986969!3d41.066151999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab763e965bb4b%3A0x13b23dc999f216f8!2sDr.%20Dt.%20Devrim%20Biriken%20Sipahi!5e0!3m2!1sDIL!2str!4v1778795732072!5m2!1sDIL!2str',
  saat: { acilis: '07:00', kapanis: '23:00' },
  puan: { deger: '5.0', sayi: 82 }, // kliniğin Google yorumları
  eksik: {
    sicilNo: '',            // diş hekimi sicil / oda numarası
    devrimPortre: '',       // Devrim Hanım'ın tek başına fotoğrafı: /img/... yolu
    ekinPortre: '',         // profesyonel portre: /img/... yolu (boşken mevcut fotoğraf kullanılır)
    yorumlar: [] as { metin: string, ad: string }[], // gerçek Google yorumları, kelimesi kelimesine
  },
  // Merkezi ziyaret takibi (dentaltourism.tr /api/t/): site kodu ve uç adresi
  takip: { site: 'eks', api: 'https://dentaltourism.tr', netlify: 'dtekinsipahi.netlify.app' },
}

export const telBag = `tel:${site.telefon}`

/** Mutlak adres (canonical, site haritası, yapısal veri). Yol her zaman / ile biter. */
export function tamAdres(yol: string): string {
  return site.alan + (yol.endsWith('/') ? yol : yol + '/')
}
