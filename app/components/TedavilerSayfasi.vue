<script setup lang="ts">
const { ic, ui, yol } = useIc()
const t = ui.tedavilerSayfa
const ana = { ad: ui.ortak.anaSayfa, yol: yol('ana')! }

useSayfaBasi({
  baslik: t.baslik,
  aciklama: t.aciklama,
  tur: 'tedaviler',
  sema: [kirintiSema([ana, { ad: t.kirinti, yol: yol('tedaviler')! }])],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" :aria-label="ui.ortak.kirintiAria"><NuxtLink :to="ana.yol">{{ ana.ad }}</NuxtLink><span>/</span><span aria-current="page">{{ t.kirinti }}</span></nav>
        <h1 class="b1" style="max-width: 1000px">{{ t.h1 }}</h1>
        <p class="giris soluk" style="max-width: 640px">{{ t.giris }}</p>
        <div class="dugmeler"><WaDugme :etiket="t.wa" /></div>
      </div>
    </section>
    <section class="w bolum">
      <div style="border-bottom: 1px solid var(--cizgi)">
        <NuxtLink v-for="s in ic.tedaviler" :key="s.id" :to="yol('tedavi', s.id)!" class="satir">
          <h3>{{ s.ad }}</h3><p>{{ s.giris }}</p><span>{{ ui.ortak.devami }}</span>
        </NuxtLink>
      </div>
      <div class="diger">
        <p class="etiket">{{ t.digerEtiket }}</p>
        <p class="soluk">{{ t.digerP }}</p>
      </div>
    </section>
    <KapanisCagri :baslik="t.kapanis" />
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.diger { margin-top: 56px; max-width: 760px; display: flex; flex-direction: column; gap: 14px; }
</style>
