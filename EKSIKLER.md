# Doldurulacak alanlar

Aşağıdaki alanlar `app/data/site.ts` içindeki `eksik` bölümünde boş duruyor.
Vaka anlatımları her dilin `icerik/<dil>/tedaviler.json` dosyasındadır.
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
- dentaltourism.tr yayına alındıktan sonra ilk ziyaretle takibin çalıştığı yönetim panelinden doğrulanacak (site: ekinsipahi.com.tr).
- Rusça, Almanca ve Fransızca metinleri o dili bilen biri bir kez okumalı (makine denetiminden geçti, ana dili konuşan biri okumadı).
- Bölge sayfalarındaki yol tarifleri (metro, metrobüs, Marmaray hatları) yayından önce hekim tarafından gözden geçirilmeli.
- Ziyaret takibi için kısa bir aydınlatma (KVKK) metni istenirse eklenecek; şu an sitede yok.

## 13.12.2026 — hekimin E-E-A-T cevapları işlendi

- Hekimler sayfası: mezuniyet ve staj, 2025'te hasta tedavisine başlama, yüksek lisans (2028), 200'den fazla implant, hangi vakada cerrahiyi kimin yaptığı.
- İmplant sayfası: SIN (Intra-Lock'un implantı), implant kartı, röntgenlerin klinikte saklanması.
- İletişim ve yurt dışı sayfası: röntgen / fotoğrafa bir gün içinde yanıt.
- KVKK: veri sorumlusu Dt. Ekin Sipahi; klinik muayenehane olarak kayıtlı.
- Laboratuvar kliniğin kendisinin değil: metinlerde "anlaşmalı laboratuvarımız".
- Bekleyen: kompozit lamina seans sayısı (sitede "genellikle iki seans"; hekim "aynı gün" dedi, teyit bekliyor).

## 13.12.2026 — diploma ve kurs belgeleri eklendi

- Hekimler sayfasında "Eğitim ve belgeler" bölümü (5 dil): lisans diploması ve 11 kurs belgesi, kurum ve tarihleriyle.
- Görseller `public/img/belgeler/`: hekimin gönderdiği fotoğraflardan perspektifi düzeltilip kırpıldı (`<ad>.webp` 1200 px, `<ad>-k.webp` 640 px).
- Diplomadaki diploma numarası bulanıklaştırıldı (herkese açık site ve depo). Hekim isterse açık hali konur.
- Kişi şemasına lisans diploması (`hasCredential`) eklendi.
- Bekleyen: Implants / Digitals / Posteriors belgelerinde tarih ve kurum yazmıyor; hekimden yıl ve düzenleyen kurum bekleniyor.
