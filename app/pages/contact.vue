<script setup lang="ts">
import { site, telBag } from '~/data/site'

useSayfaBasi({
  baslik: 'Contact and Directions | Dt. Ekin Sipahi, Şişli Istanbul',
  aciklama: 'WhatsApp, phone and directions for the clinic on Abide-i Hürriyet Caddesi, Şişli, Istanbul. Five minutes on foot from the metro. Open every day 07:00–23:00.',
  yol: '/contact/',
  sema: [hekimSema(), kirintiSema([{ ad: 'Home', yol: '/' }, { ad: 'Contact', yol: '/contact/' }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" aria-label="Breadcrumb"><NuxtLink to="/">Home</NuxtLink><span>/</span><span aria-current="page">Contact</span></nav>
        <h1 class="b1" style="max-width: 1000px">Write, call, or come by.</h1>
        <p class="giris soluk" style="max-width: 620px">The quickest way is WhatsApp. Describe the problem and send a photograph or an X-ray if you have one. A dentist reads it and answers.</p>
        <div class="dugmeler">
          <WaDugme buyuk />
          <a :href="telBag" class="btn btn-cizgi" data-track="telefon">Call {{ site.telefonGorunen }}</a>
        </div>
      </div>
    </section>

    <section class="w bolum iki" style="align-items: start">
      <div class="yigin a28">
        <div class="yigin a12">
          <p class="etiket">The clinic</p>
          <h2 class="b3">{{ site.klinik }}</h2>
        </div>
        <div>
          <div class="kunye"><span class="soluk">Address</span><span>Merkez Mah., Abide-i Hürriyet Cd. No:148 D:11, 4th floor, Şişli, Istanbul</span></div>
          <div class="kunye"><span class="soluk">Hours</span><span>Every day, {{ site.saat.acilis }} to {{ site.saat.kapanis }}</span></div>
          <div class="kunye"><span class="soluk">Closed</span><span>{{ site.saat.kapanis }} to {{ site.saat.acilis }}</span></div>
          <div class="kunye"><span class="soluk">Phone</span><span><a :href="telBag" data-track="telefon">{{ site.telefonGorunen }}</a></span></div>
          <div class="kunye son"><span class="soluk">Instagram</span><span><a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">{{ site.instagramAd }}</a></span></div>
        </div>
        <div class="dugmeler">
          <a :href="site.harita" target="_blank" rel="noopener" class="btn btn-koyu" data-track="harita">Open in Google Maps</a>
        </div>
      </div>
      <div class="yigin a28">
        <div class="yigin a12">
          <p class="etiket">Getting here</p>
          <h2 class="b3">Five minutes on foot from the metro.</h2>
        </div>
        <div class="yazi">
          <ul>
            <li>Metro: M2 to Şişli-Mecidiyeköy. From Taksim it is the second stop in the direction of Hacıosman.</li>
            <li>Metrobüs: also about five minutes on foot.</li>
            <li>By car: parking in front of the building. Patients also use the road opposite and the side street.</li>
            <li>The clinic is on the fourth floor. The building has a lift.</li>
          </ul>
        </div>
        <img src="/img/bekleme-salonu.webp" alt="Waiting lounge of the clinic" width="900" height="1200" loading="lazy" class="salon">
      </div>
    </section>
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.son { border-bottom: 1px solid var(--cizgi); }
.salon { width: 100%; aspect-ratio: 5 / 4; object-fit: cover; }
</style>
