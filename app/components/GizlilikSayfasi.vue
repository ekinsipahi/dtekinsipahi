<script setup lang="ts">
// Aydınlatma (gizlilik) metni: icerik/<dil>/ui.json > gizlilik. Arama sonuçlarına girmez (noindex), site haritasında yoktur.
const { ui, yol, f } = useIc()
const g = ui.gizlilik
const ana = { ad: ui.ortak.anaSayfa, yol: yol('ana')! }

useSayfaBasi({ baslik: g.baslik, aciklama: g.aciklama, tur: 'gizlilik' })
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust yigin a28">
        <nav class="kirinti" :aria-label="ui.ortak.kirintiAria"><NuxtLink :to="ana.yol">{{ ana.ad }}</NuxtLink><span>/</span><span aria-current="page">{{ g.ad }}</span></nav>
        <h1 class="b1" style="max-width: 1000px">{{ g.h1 }}</h1>
        <p class="giris soluk" style="max-width: 640px">{{ g.giris }}</p>
      </div>
    </section>
    <section class="w bolum">
      <div class="metin">
        <div v-for="b in g.bolumler" :key="b.h" class="parca">
          <h2 class="b4">{{ b.h }}</h2>
          <p v-for="p in b.p" :key="p">{{ f(p) }}</p>
        </div>
        <p class="soluk tarih">{{ g.tarih }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(48px, 6vw, 88px); }
.metin { max-width: 760px; display: flex; flex-direction: column; gap: 40px; }
.parca { display: flex; flex-direction: column; gap: 12px; }
.tarih { font-size: 14px; }
</style>
