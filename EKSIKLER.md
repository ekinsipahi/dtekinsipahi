# Doldurulacak alanlar

Aşağıdaki alanlar `app/data/site.ts` içindeki `eksik` bölümünde boş duruyor.
Boş olan alan sitede hiç görünmez; doldurulduğunda kendiliğinden çıkar.

| Alan | Ne lazım | Nerede görünür |
| --- | --- | --- |
| `sicilNo` | Diş hekimleri odası sicil numarası | Alt bilgi ve hekimler sayfası |
| `ekinPortre` | Dt. Ekin Sipahi'nin önlüklü, klinikte çekilmiş portresi (şu an günlük bir fotoğraf duruyor) | Ana sayfa, hekimler sayfası |
| `devrimPortre` | Dr. Dt. Devrim Biriken Sipahi'nin yeni portresi (istenirse) | Hekimler sayfası |
| `yorumlar` | Google'dan 2–3 gerçek yorum: metin + yorumu yazanın adı | Ana sayfa, "What patients say" bölümü |
| `zirkonyumVaka` | Zirkonyum önce/sonra vakasının kısa anlatımı | Zirkonyum sayfası |
| `kompozitVaka` | Kompozit önce/sonra vakasının kısa anlatımı | Kompozit sayfası |

## Ayrıca

- Logonun özgün dosyası (vektör ya da arka planı saydam PNG). Şu an gönderilen JPG'den çıkarılmış hali kullanılıyor.
- Alan adı (ekinsipahi.com.tr) ve Netlify bağlantısı.
- Search Console'a alan adının eklenmesi ve `sitemap.xml` gönderimi.
