<script setup lang="ts">
import { site, telBag } from '~/data/site'
const { ui, yol, f } = useIc()
const c = ui.iletisim
const ana = { ad: ui.ortak.anaSayfa, yol: yol('ana')! }

useSayfaBasi({
  baslik: c.baslik,
  aciklama: c.aciklama,
  tur: 'iletisim',
  sema: [hekimSema(), kirintiSema([ana, { ad: c.kirinti, yol: yol('iletisim')! }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" :aria-label="ui.ortak.kirintiAria"><NuxtLink :to="ana.yol">{{ ana.ad }}</NuxtLink><span>/</span><span aria-current="page">{{ c.kirinti }}</span></nav>
        <h1 class="b1" style="max-width: 1000px">{{ c.h1 }}</h1>
        <p class="giris soluk" style="max-width: 620px">{{ c.giris }}</p>
        <div class="dugmeler">
          <WaDugme buyuk />
          <a :href="telBag" class="btn btn-cizgi" data-track="telefon">{{ f(ui.ortak.ara) }}</a>
        </div>
      </div>
    </section>

    <section class="w bolum iki" style="align-items: start">
      <div class="yigin a28">
        <div class="yigin a12">
          <p class="etiket">{{ c.klinikEtiket }}</p>
          <h2 class="b3">{{ c.klinikAd }}</h2>
        </div>
        <div>
          <div class="kunye"><span class="soluk">{{ c.adres }}</span><span><a :href="site.harita" target="_blank" rel="noopener" data-track="harita">{{ site.adres.tam }}</a></span></div>
          <div class="kunye"><span class="soluk">{{ ui.ortak.saat }}</span><span>{{ f(ui.ortak.herGun) }}</span></div>
          <div class="kunye"><span class="soluk">{{ c.kapali }}</span><span>{{ f(c.kapaliD) }}</span></div>
          <div class="kunye"><span class="soluk">{{ c.telefon }}</span><span><a :href="telBag" data-track="telefon" dir="ltr">{{ site.telefonGorunen }}</a></span></div>
          <div class="kunye son"><span class="soluk">Instagram</span><span><a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">{{ site.instagramAd }}</a></span></div>
        </div>
        <div class="dugmeler">
          <a :href="site.harita" target="_blank" rel="noopener" class="btn btn-koyu" data-track="harita">{{ ui.ortak.harita }}</a>
        </div>
      </div>
      <div class="yigin a28">
        <div class="yigin a12">
          <p class="etiket">{{ c.yolEtiket }}</p>
          <h2 class="b3">{{ c.yolH }}</h2>
        </div>
        <div class="yazi">
          <ul>
            <li v-for="m in c.yol" :key="m">{{ m }}</li>
          </ul>
        </div>
        <img src="/img/bekleme-salonu.webp" :alt="c.salonAlt" width="900" height="1200" loading="lazy" class="salon">
      </div>
    </section>
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.son { border-bottom: 1px solid var(--cizgi); }
.salon { width: 100%; aspect-ratio: 5 / 4; object-fit: cover; }
</style>
