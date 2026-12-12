<script setup lang="ts">
import { site } from '~/data/site'
import { tedaviler } from '~/data/tedaviler'

useSayfaBasi({
  baslik: 'Dental Treatments in Şişli, Istanbul | Dt. Ekin Sipahi',
  aciklama: 'Implants, monolithic zirconia crowns, composite veneers, root canal treatment, wisdom teeth and whitening in a family clinic in Şişli, Istanbul.',
  yol: '/treatments/',
  sema: [kirintiSema([{ ad: 'Home', yol: '/' }, { ad: 'Treatments', yol: '/treatments/' }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" aria-label="Breadcrumb"><NuxtLink to="/">Home</NuxtLink><span>/</span><span aria-current="page">Treatments</span></nav>
        <h1 class="b1" style="max-width: 1000px">You bring the problem. We have the means to solve it.</h1>
        <p class="giris soluk" style="max-width: 640px">Every treatment below is planned by two dentists together: one with 35 years in practice, one trained in oral implantology and digital dentistry. If a tooth can be kept, we keep it.</p>
        <div class="dugmeler"><WaDugme etiket="Ask which treatment you need" /></div>
      </div>
    </section>
    <section class="w bolum">
      <div style="border-bottom: 1px solid var(--cizgi)">
        <NuxtLink v-for="t in tedaviler" :key="t.slug" :to="`/treatments/${t.slug}/`" class="satir">
          <h3>{{ t.ad }}</h3><p>{{ t.giris }}</p><span>Read more</span>
        </NuxtLink>
      </div>
      <div class="diger">
        <p class="etiket">Also done in the clinic</p>
        <p class="soluk">Tooth-coloured composite fillings, tartar cleaning, night guards for clenching, treatment of gum recession, orthodontics with braces or clear aligners, and dentistry for children from the age of two. Write to us and we tell you how it would go for you.</p>
      </div>
    </section>
    <KapanisCagri baslik="Not sure which treatment you need? Ask a dentist." />
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.diger { margin-top: 56px; max-width: 760px; display: flex; flex-direction: column; gap: 14px; }
</style>
