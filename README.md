# ekinsipahi.com.tr

Dt. Ekin Sipahi'nin sitesi. Nuxt 4, statik üretim (her sayfa derleme anında HTML olur).

## Çalıştırma

```bash
npm install
npm run dev        # yerelde geliştirme, http://localhost:3000
npm run generate   # yayına hazır statik site: .output/public
```

Node 22 gerekir.

## Yayın

`netlify.toml` hazır: derleme komutu `npm run generate`, yayın klasörü `.output/public`.
Netlify'da bu depoyu bağlamak ve alan adını (ekinsipahi.com.tr) eklemek yeterli.

## İçerik nerede

Sayfaların hepsi veri dosyalarından üretilir. Metin değiştirmek için bileşenlere dokunmak gerekmez.

| Dosya | Ne tutar |
| --- | --- |
| `app/data/site.ts` | Telefon, WhatsApp, adres, saatler, Google puanı, Instagram, eksik alanlar |
| `app/data/tedaviler.ts` | Tedavi sayfaları (`/treatments/<slug>/`) |
| `app/data/semtler.ts` | Semt sayfaları (`/dentist/<slug>/`) |
| `app/data/niyetler.ts` | Acil, gece, hafta sonu, pazar, İngilizce konuşan hekim, yurt dışından gelenler |
| `app/data/tip.ts` | Sayfa tipi ve önce/sonra vakaları |
| `app/data/yollar.ts` | Site haritasına giren bütün adresler |

Yeni sayfa eklemek: ilgili veri dosyasına bir kayıt eklenir, `yollar.ts` onu kendiliğinden alır.

## Kurallar

- Fiyat, "garanti", "en iyi", "24 saat", "nöbetçi", "ücretsiz muayene" yazılmaz.
- Klinik bilgi yalnızca hekimin verdiği bilgilerden yazılır.
- Semt sayfaları kliniğin Şişli Merkez'de olduğunu açıkça söyler.
- Bir sayfada bütün semtler listelenmez; yalnızca komşu semtler gösterilir.

Doldurulacak alanlar için `EKSIKLER.md` dosyasına bakın.
