<script setup lang="ts">
import { site, telBag } from '~/data/site'
const { ui, yol, f } = useIc()
const h = ui.hekimler
const ana = { ad: ui.ortak.anaSayfa, yol: yol('ana')! }
// Belge görsellerinin ölçüleri (public/img/belgeler/<src>.webp 1200 px, <src>-k.webp 640 px): yükseklikler
const BOY: Record<string, [number, number]> = {
  'diploma': [835, 445], 'arti-anterior-2026': [856, 457], 'arti-fonksiyonel-2026': [831, 443],
  'endodonti-2-2026': [845, 451], 'endodonti-1-2025': [875, 467], 'akyadent-2025': [838, 447],
  'dentis-2025': [838, 447], 'kompozit-2025': [871, 465], 'endoart-2023': [847, 452],
  'implants': [857, 457], 'digitals': [866, 462], 'posteriors': [843, 450],
}

useSayfaBasi({
  baslik: h.baslik,
  aciklama: h.aciklama,
  tur: 'hekimler',
  sema: [hekimSema(), kirintiSema([ana, { ad: h.kirinti, yol: yol('hekimler')! }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" :aria-label="ui.ortak.kirintiAria"><NuxtLink :to="ana.yol">{{ ana.ad }}</NuxtLink><span>/</span><span aria-current="page">{{ h.kirinti }}</span></nav>
        <h1 class="b1" style="max-width: 1000px">{{ h.h1 }}</h1>
        <p class="giris soluk" style="max-width: 640px">{{ h.giris }}</p>
        <div class="dugmeler" style="margin-top: 28px"><WaDugme /><a :href="telBag" class="btn btn-cizgi" data-track="telefon">{{ f(ui.ortak.ara) }}</a></div>
      </div>
    </section>

    <section class="w bolum iki hekim">
      <img :src="site.eksik.devrimPortre || '/img/devrim-biriken-sipahi.webp'" alt="Dr. Dt. Devrim Biriken Sipahi" width="800" height="800" loading="lazy">
      <div class="yigin a20">
        <p class="etiket">{{ h.devrimUnvan }}</p>
        <h2 class="b2">Dr. Dt. Devrim Biriken Sipahi</h2>
        <p v-for="p in h.devrimP" :key="p" class="soluk">{{ p }}</p>
        <div>
          <div v-for="(k, i) in h.devrimKunye" :key="k[0]" class="kunye" :class="{ son: i === h.devrimKunye.length - 1 }"><span class="soluk">{{ k[0] }}</span><span>{{ k[1] }}</span></div>
        </div>
      </div>
    </section>

    <section class="z-fildisi">
      <div class="w bolum iki hekim ters">
        <div class="yigin a20">
          <p class="etiket">{{ h.ekinUnvan }}</p>
          <h2 class="b2">Dt. Ekin Sipahi</h2>
          <p v-for="p in h.ekinP" :key="p" class="soluk">{{ p }}</p>
          <div>
            <div class="kunye"><span class="soluk">{{ h.diller }}</span><span>{{ h.dillerD }}</span></div>
            <div v-if="site.eksik.sicilNo" class="kunye"><span class="soluk">{{ h.sicil }}</span><span>{{ site.eksik.sicilNo }}</span></div>
            <div class="kunye son"><span class="soluk">Instagram</span><span><a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">{{ site.instagramAd }}</a></span></div>
          </div>
        </div>
        <img :src="site.eksik.ekinPortre || '/img/ekin-sipahi.webp'" alt="Dt. Ekin Sipahi" width="800" height="800" loading="lazy">
      </div>
    </section>

    <section id="belgeler" class="w bolum yigin a28">
      <div class="yigin a20" style="max-width: 760px">
        <p class="etiket">{{ h.belgeler.etiket }}</p>
        <h2 class="b2">{{ h.belgeler.baslik }}</h2>
        <p class="soluk">{{ h.belgeler.giris }}</p>
      </div>
      <ul class="belgeler">
        <li v-for="b in h.belgeler.liste" :key="b.src">
          <a :href="`/img/belgeler/${b.src}.webp`" target="_blank" rel="noopener" :aria-label="`${h.belgeler.buyut}: ${b.ad}`">
            <img :src="`/img/belgeler/${b.src}-k.webp`" :alt="`${b.ad} – Dt. Ekin Sipahi`" width="640" :height="BOY[b.src]?.[1] ?? 450" loading="lazy" decoding="async">
          </a>
          <h3 class="b4">{{ b.ad }}</h3>
          <p v-for="a in b.ayrinti" :key="a" class="soluk">{{ a }}</p>
        </li>
      </ul>
    </section>

    <section class="z-fildisi">
      <div class="w bolum iki" style="align-items: center">
      <img src="/img/iki-hekim.webp" :alt="h.birlikteAlt" width="1161" height="978" loading="lazy" class="birlikte">
      <div class="yigin a20">
        <p class="etiket">{{ h.birlikteEtiket }}</p>
        <h2 class="b2">{{ h.birlikteH }}</h2>
        <div class="yazi">
          <ul>
            <li v-for="m in h.birlikte" :key="m">{{ m }}</li>
          </ul>
        </div>
      </div>
      </div>
    </section>

    <KapanisCagri />
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.hekim { align-items: center; }
.hekim img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }
.son { border-bottom: 1px solid var(--cizgi); }
.birlikte { width: 100%; aspect-ratio: 5 / 4.2; object-fit: cover; }
.belgeler { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(28px, 3.5vw, 52px) clamp(20px, 2.6vw, 40px); }
.belgeler li { display: flex; flex-direction: column; gap: 6px; }
.belgeler a { display: block; margin-bottom: 10px; background: var(--fildisi); border: 1px solid var(--cizgi); padding: 10px; transition: border-color 0.2s; }
.belgeler a:hover { border-color: var(--altin-koyu); }
.belgeler img { display: block; width: 100%; height: auto; aspect-ratio: 1.414 / 1; object-fit: contain; }
.belgeler p { font-size: 15.5px; line-height: 1.45; }
@media (max-width: 1000px) { .ters img { order: -1; } .belgeler { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 620px) { .belgeler { grid-template-columns: minmax(0, 1fr); } }
</style>
