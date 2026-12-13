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
- 13.12.2026'da eklenen sekiz dil (İtalyanca, Rumence, Arapça, Danca, Hollandaca, İsveççe, Lehçe, Bulgarca) için de aynısı geçerli: makine çevirisi + denetim, ana dili konuşan biri okumadı.
- Bölge sayfalarındaki yol tarifleri (metro, metrobüs, Marmaray hatları) yayından önce hekim tarafından gözden geçirilmeli.
- Ziyaret takibi için kısa bir aydınlatma (KVKK) metni istenirse eklenecek; şu an sitede yok.

## 13.12.2026 — hekimin E-E-A-T cevapları işlendi

- Hekimler sayfası: mezuniyet ve staj, 2025'te hasta tedavisine başlama, yüksek lisans (2028), 200'den fazla implant, hangi vakada cerrahiyi kimin yaptığı.
- İmplant sayfası: SIN (Intra-Lock'un implantı), implant kartı, röntgenlerin klinikte saklanması.
- İletişim ve yurt dışı sayfası: röntgen / fotoğrafa bir gün içinde yanıt.
- KVKK: veri sorumlusu Dt. Ekin Sipahi; klinik muayenehane olarak kayıtlı.
- Laboratuvar kliniğin kendisinin değil: metinlerde "anlaşmalı laboratuvarımız".
- Kompozit lamina (hekimin 13.12 cevabı): genellikle aynı gün biter, sonraki seans cila içindir; dört yerde düzeltildi.

## 13.12.2026 — diploma ve kurs belgeleri eklendi

- Hekimler sayfasında "Eğitim ve belgeler" bölümü (5 dil): lisans diploması ve 11 kurs belgesi, kurum ve tarihleriyle.
- Görseller `public/img/belgeler/`: hekimin gönderdiği fotoğraflardan perspektifi düzeltilip kırpıldı (`<ad>.webp` 1200 px, `<ad>-k.webp` 640 px).
- Diplomadaki diploma numarası bulanıklaştırıldı (herkese açık site ve depo). Hekim isterse açık hali konur.
- Kişi şemasına lisans diploması (`hasCredential`) eklendi.
- Implants / Digitals / Posteriors belgeleri tarihsiz kalır (hekim tarihleri hatırlamıyor, "direkt koy" dedi).
- Bayramlarda da 07:00–23:00 açık (hekimin 13.12 cevabı): iletişim sayfası ve pazar sayfasının ilk sorusuna eklendi.

## 13.12.2026 — sekiz yeni dil (dar kapsam)

- İtalyanca, Rumence, Arapça, Danca, Hollandaca, İsveççe, Lehçe, Bulgarca: dil başına 20 sayfa (ana sayfa, tedaviler + 6 tedavi, 6 niyet sayfası, hekimler, iletişim, aydınlatma, Şişli / Taksim / Sultanahmet).
- Hedef İstanbul'daki yabancı: başlıklarda o dilde "İstanbul'da diş hekimi / diş kliniği". Ülke geneli sağlık turizmi kelimeleri hedeflenmedi.
- Hiçbir sayfa o dilin klinikte konuşulduğunu söylemez: "klinikte Türkçe ve İngilizce; kendi dilinizde yazın, çeviriyle yanıtlarız, gerekirse tercüman".
- Arapça sağdan sola; telefon numarası soldan sağa yalıtılır. Dil seçici 13 dille açılır listeye döndü.
- dentaltourism.tr tarafında yeni dillerin akşam / hafta sonu / pazar / İngilizce sayfa adresleri persona sinyallerine eklendi.

## 13.12.2026 — Türkçe bölge sayfaları gerçek aramaya göre

- Hekim: "gerçek olmayan keywordler bulunmasın sayfa içinde sırf doldurmak için". Kaynak: drdevrim.com ve
  devrimbirikensipahi.com.tr Search Console sorguları (10.12 dışa aktarımı).
- Her Türkçe bölge sayfasının başlık terimi o yerde en çok aranan sözcük oldu (`icerik/tr/bolge.json` → `yer.<slug>.terim`:
  dişçi / diş hekimi / diş kliniği). Elle yazılmış dört sayfa da değişti: Osmanbey (dişçi), Mecidiyeköy, Taksim, Levent (diş kliniği).
- Verisi olmayan yedi Türkçe bölge sayfası kalktı: Fulya, Bomonti, Harbiye, Gayrettepe, Galata, Sultanahmet, Beyazıt.
  Öteki dillerde bu yerlerin sayfası duruyor (yabancı dil verisi çok az; ayrı karar).
- "Hafta sonu açık dişçi × ilçe" ailesi (15 sayfa) kalktı: ilçe adıyla hafta sonu araması iki sitede toplam 12 gösterim.
  Genel "pazar günü açık dişçi" / "hafta sonu açık dişçi" sayfaları duruyor (gerçek arama var).

## 13.12.2026 — Yabancı dilde kanıtsız bölge sayfaları kalktı, Netlify adresinden takip

- Hekim: "pSEO'lar aşırı spammy olmayacak". Ölçüm (aynı dildeki kardeş sayfalarla ortak olmayan metin payı): şablonla üretilen
  bölge sayfalarında %5–15, elle yazılanlarda %32–41.
- Search Console (drdevrim.com + devrimbirikensipahi.com.tr): Almanca, Fransızca, Rusça bölge adlı tek arama yok; İngilizcede
  yalnızca Nişantaşı, Kadıköy, Cihangir, Ataköy, Fatih görülüyor.
- Kural (`icerik/alanlar.json` → `kanitliBolgeler`, `scripts/rota.mjs`): bu dillerde şablon sayfası yalnızca listedeki yerler
  için yayınlanır; elle yazılan sekiz sayfa (Şişli, Nişantaşı, Teşvikiye, Osmanbey, Mecidiyeköy, Taksim, Cihangir, Levent) durur.
  Kalkan: İngilizce 37, Almanca / Fransızca / Rusça 19'ar sayfa. Metinleri `bolge.json` içinde duruyor; bir yeri listeye
  eklemek sayfayı geri getirir. Site 414 → 320 sayfa, bölge sayfası 194 → 100.
- Türkçe 33 şablon sayfasının hepsinin arkasında gerçek arama var; özgün metin payları düşük (%7–15). Bunu yükseltecek
  bilgi (o bölgeden gelen hastalar, sık sorulanlar) hekimden gelmeli.
- Takip betiği artık `dtekinsipahi.netlify.app` adresinde de yüklenir (alan adı bağlanana kadar); merkez bu adresi kabul eder.

## 13.12.2026 gece — yalnızca gerçekten aranan konular (hekim kararları)

- "Sadece gerçekten talep olan keywordler": bölge ve niyet sayfaları `icerik/alanlar.json` → `kanitliBolgeler` / `kanitliNiyetler`
  listeleriyle yayınlanır (liste = yalnızca onlar, boş liste = yok). Metinler json dosyalarında durur, geri açmak tek satır.
- Yabancı dillerde bölge ve niyet sayfası yok; her dil = ana sayfa ("<diş hekimi> İstanbul" araması), tedaviler, hekimler, iletişim.
- Diller: en, tr, ru, de, fr, it, ro, ar, da, nl. İsveççe, Lehçe, Bulgarca kapalı ("<diş hekimi> istanbul" araması görülmedi).
- İngilizce bölge: Şişli, Nişantaşı, Cihangir, Fatih. İngilizce niyet: acil, geç saate kadar açık, İngilizce konuşan hekim, yurt dışından gelen.
- Türkçe: 31 bölge sayfası. Kapalı: Üsküdar, Ataköy, Altunizade, Eyüpsultan (arama yok), Kadıköy, Erenköy, Suadiye, Göztepe,
  Acıbadem ("sonra bakarız"), Feriköy; "yurt dışından gelenler" niyet sayfası (arama yok).
- Terimler veriye göre: Gaziosmanpaşa diş hekimi, Karagümrük dişçi, Bakırköy diş kliniği.
- Site 414 → 153 sayfa.

## 13.12.2026 gece — adres, Google İşletme Profili, düğmeler

- KVKK / gizlilik sayfası hekimin isteğiyle kaldırıldı (sayfa, 13 dildeki metni, alt bilgideki bağlantısı). Yeniden eklenmez.
- Adres sitede tek yerden gelir: `app/data/site.ts` → `adres.tam` (Google İşletme Profili'ndeki yazımla aynı, posta kodlu).
  Üst şerit, alt bilgi, ana sayfa, bölge sayfaları ve iletişim sayfası bu satırı kullanır.
- Her sayfanın altında kliniğin profil bloğu var: ad, tam adres, saat, telefon, Google puanı, "Google Haritalar'da aç" ve
  profilin gömülü haritası (`site.haritaGomme`).
- Düğmeler büyütüldü (hekim: "CTA'lar cılız"): daha iri ve kalın yazı, gölge, telefon simgesi; telefonda tam genişlik.
