# ekinsipahi.com.tr

Dt. Ekin Sipahi'nin sitesi. Nuxt 4, statik üretim (her sayfa derleme anında HTML olur).

## Çalıştırma

```bash
npm install
npm run dev        # yerelde geliştirme, http://localhost:3000
npm run generate   # yayına hazır statik site: .output/public
npm run denetle    # çevirilerin yapı ve yasak sözcük denetimi
```

Node 22 gerekir.

## Yayın

`netlify.toml` hazır: derleme komutu `npm run generate`, yayın klasörü `.output/public`.
Netlify'da bu depoyu bağlamak ve alan adını (ekinsipahi.com.tr) eklemek yeterli.

## İçerik nerede

Bütün metin `icerik/` klasöründedir; bileşenlerde metin yoktur. Her dilin kendi klasörü vardır.

| Dosya | Ne tutar |
| --- | --- |
| `icerik/alanlar.json` | Dilden bağımsız veri: yayındaki diller, ilçeler, semtler, koordinatlar |
| `icerik/<dil>/ui.json` | Menü, düğmeler, ana sayfa, hekimler, iletişim metinleri; dilin adres parçaları (`meta.seg`) |
| `icerik/<dil>/tedaviler.json` | Tedavi sayfaları ve önce/sonra vakaları |
| `icerik/<dil>/niyetler.json` | Diş ağrısı, akşam, hafta sonu, pazar, İngilizce konuşan hekim, yurt dışından gelenler |
| `icerik/<dil>/bolge.json` | Bölge sayfaları: `sablon` (ortak metin), `yer` (her yerin adı ve yol tarifi), `ozel` (elle yazılmış sayfalar) |
| `icerik/tr/haftasonu.json` | Yalnızca Türkçe: "hafta sonu açık dişçi" × ilçe ailesi |
| `app/data/site.ts` | Telefon, WhatsApp, adres, saatler, Google puanı, takip ayarı, eksik alanlar |
| `app/data/rota.json` | Üretilir (`npm run rota`): bütün adresler. Elle düzenlenmez |

### Diller

Yayındaki diller `icerik/alanlar.json` içindeki `diller` satırındadır: 13 dil.
İngilizce kökte durur, diğerleri kendi kodunun altında (`/tr/`, `/ru/`, `/de/`, `/fr/`, `/it/` …), adresleri de o dilde (Arapçada adresler İngilizce kalır).

**Dar diller** (`darDiller`: İtalyanca, Rumence, Arapça, Danca, Hollandaca, İsveççe, Lehçe, Bulgarca): yalnızca çekirdek sayfalar ve üç bölge sayfası (`darBolgeler`: Şişli, Taksim, Sultanahmet) yayınlanır, dil başına 20 sayfa.
Bu dillerin `bolge.json` dosyası yalnızca o üç yeri içerir; hedef İstanbul'da yaşayan ya da İstanbul'a gelmiş yabancıdır ("İstanbul'da diş hekimi / diş kliniği" aramaları), ülke geneli sağlık turizmi aramaları değil.
Arapça sağdan sola yazılır (`sagdanSola`); dil seçicideki adlar `dilAdlari` satırındadır.
Bir dili kapatmak için kodunu bu listeden çıkarmak yeterli; sayfaları, site haritası ve hreflang kendiliğinden güncellenir.

Yeni dil eklemek: `icerik/en/` klasörü kopyalanıp çevrilir, kod `diller` listesine eklenir, `npm run denetle` çalıştırılır.
Denetim yapıyı, yer tutucuları (`{ad}`, `{km}` …), adres biçimini ve yasak sözcükleri kontrol eder.

### Bölge sayfaları

- 16 ilçe: Şişli ve çevresi, bir adım ötesi (Fatih, Bayrampaşa, Zeytinburnu, Bakırköy …), Üsküdar ve Kadıköy.
- 32 semt. `genis: true` olan 11 semt bütün dillerde, diğerleri yalnızca Türkçe ve İngilizce yayınlanır.
- Uzaklık (`{km}`) koordinatlardan hesaplanır. Her sayfa kliniğin o yerde olmadığını açıkça söyler.
- Yeni yer eklemek: `alanlar.json`'a kayıt (koordinat; semt ise bağlı olduğu ilçe) + her dilin `bolge.json > yer` bölümüne ad ve yol tarifi.
  Yol tarifi yazılmayan yer o dilde yayınlanmaz.

## Ziyaret takibi

Site, dentaltourism.tr'deki merkezi takibe `eks` koduyla bağlıdır (`app/plugins/dt-tracker.ts`).
Çerez yazılmaz. Betik yalnızca ekinsipahi.com.tr alan adında yüklenir; önizleme ve yerel adreslerde çalışmaz.
Ziyaretçiye persona mesajı gösterilmez; yalnızca gözlem yapılır. Kayıtlar dentaltourism.tr yönetim panelinde, site filtresi "ekinsipahi.com.tr".

## Kurallar

- Fiyat, "garanti", "en iyi", "24 saat", "nöbetçi", "ücretsiz muayene" yazılmaz.
- Klinik bilgi yalnızca hekimin verdiği bilgilerden yazılır.
- Bölge sayfaları kliniğin Şişli Merkez'de olduğunu açıkça söyler.
- Bölge (ilçe / semt) sayfaları birbirine bağlanmaz: klinik tek yerde, Şişli'de. Altlarında tedaviler durur; alt bilgideki yakın bölgeler satırı bu sayfalarda çıkmaz.
- Klinikte konuşulan diller Türkçe ve İngilizcedir. Diğer dillerdeki sayfalar "önce WhatsApp, gerekirse tercüman" der; o dilin klinikte konuşulduğunu söylemez.
- Uzak ilçeler (Pendik, Tuzla, Silivri, Esenyurt …) eklenmez.

Doldurulacak alanlar için `EKSIKLER.md` dosyasına bakın.
