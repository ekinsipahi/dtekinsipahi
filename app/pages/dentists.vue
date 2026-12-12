<script setup lang="ts">
import { site, telBag } from '~/data/site'

useSayfaBasi({
  baslik: 'The Dentists: Dt. Ekin Sipahi and Dr. Dt. Devrim Biriken Sipahi',
  aciklama: 'A mother and son practising together in Şişli, Istanbul: 35 years of clinical experience and a dentist trained in oral implantology and digital dentistry.',
  yol: '/dentists/',
  sema: [hekimSema(), kirintiSema([{ ad: 'Home', yol: '/' }, { ad: 'The dentists', yol: '/dentists/' }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" aria-label="Breadcrumb"><NuxtLink to="/">Home</NuxtLink><span>/</span><span aria-current="page">The dentists</span></nav>
        <h1 class="b1" style="max-width: 1000px">Two generations look at every case.</h1>
        <p class="giris soluk" style="max-width: 640px">You are treated by a mother and her son. One brings 35 years in the chair, the other brings implantology and a digital workflow. The plan for a difficult case is made by both.</p>
        <div class="dugmeler" style="margin-top: 28px"><WaDugme etiket="Write to us on WhatsApp" /><a :href="telBag" class="btn btn-cizgi" data-track="telefon">Call {{ site.telefonGorunen }}</a></div>
      </div>
    </section>

    <section class="w bolum iki hekim">
      <img src="/img/devrim-biriken-sipahi.webp" alt="Dr. Dt. Devrim Biriken Sipahi" width="800" height="800" loading="lazy">
      <div class="yigin a20">
        <p class="etiket">Dentist, 35 years in practice</p>
        <h2 class="b2">Dr. Dt. Devrim Biriken Sipahi</h2>
        <p class="soluk">A graduate of the Ankara University Faculty of Dentistry, she has been treating patients for 35 years. The clinic carries her name and works by her rule: do only the treatment the tooth needs.</p>
        <p class="soluk">Her daily work is prosthetics, composite veneers, root canal treatment, tooth preparation and difficult or surgical extractions.</p>
        <div>
          <div class="kunye"><span class="soluk">In the clinic</span><span>Saturday and Sunday too</span></div>
          <div class="kunye son"><span class="soluk">Approach</span><span>Minimally invasive. Only what is needed.</span></div>
        </div>
      </div>
    </section>

    <section class="z-fildisi">
      <div class="w bolum iki hekim ters">
        <div class="yigin a20">
          <p class="etiket">Dentist, oral implantology</p>
          <h2 class="b2">Dt. Ekin Sipahi</h2>
          <p class="soluk">He graduated from the Istanbul Kent University Faculty of Dentistry in 2025 and went on to a master's programme in oral implantology at the same university.</p>
          <p class="soluk">His work is implants, soft-tissue operations and other surgical procedures, and teeth made with a digital workflow on a 3D scanner. He also does root canal treatment, veneers and extractions. He speaks English and talks to patients from abroad himself.</p>
          <div>
            <div class="kunye"><span class="soluk">Languages</span><span>Turkish, English</span></div>
            <div v-if="site.eksik.sicilNo" class="kunye"><span class="soluk">Registration no.</span><span>{{ site.eksik.sicilNo }}</span></div>
            <div class="kunye son"><span class="soluk">Instagram</span><span><a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">{{ site.instagramAd }}</a></span></div>
          </div>
        </div>
        <img :src="site.eksik.ekinPortre || '/img/ekin-sipahi.webp'" alt="Dt. Ekin Sipahi" width="800" height="800" loading="lazy">
      </div>
    </section>

    <section class="w bolum iki" style="align-items: center">
      <img src="/img/iki-hekim.webp" alt="The two dentists treating a patient together" width="1161" height="978" loading="lazy" class="birlikte">
      <div class="yigin a20">
        <p class="etiket">Working together</p>
        <h2 class="b2">What that means for you.</h2>
        <div class="yazi">
          <ul>
            <li>Both dentists are in the clinic on Saturday and Sunday.</li>
            <li>We do not cut teeth for no reason. When the wish is a nicer smile, composite veneers come first.</li>
            <li>Before an implant, we check whether your own tooth can be kept.</li>
            <li>Teeth are made in a natural shade. We do not make teeth that look like white tiles.</li>
            <li>An orthodontist, a surgeon and a periodontist work with the clinic.</li>
          </ul>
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
@media (max-width: 1000px) { .ters img { order: -1; } }
</style>
