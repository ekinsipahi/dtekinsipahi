<script setup lang="ts">
import { site, telBag } from '~/data/site'
const props = withDefaults(defineProps<{ baslik?: string, konu?: string }>(), {
  baslik: 'Show us the problem. We will tell you what can be done.',
})
</script>

<template>
  <section class="z-lacivert">
    <div class="w bolum yigin a28" style="align-items: flex-start">
      <p class="etiket">Contact</p>
      <h2 class="b1" style="max-width: 1100px">{{ props.baslik }}</h2>
      <p class="giris soluk" style="max-width: 620px">Send a photograph or an X-ray on WhatsApp. One of the two dentists reads it and answers you personally. The clinic is open every day from {{ site.saat.acilis }} to {{ site.saat.kapanis }}.</p>
      <div class="dugmeler">
        <WaDugme :konu="props.konu" buyuk />
        <a :href="telBag" class="btn btn-cizgi" data-track="telefon">{{ site.telefonGorunen }}</a>
      </div>
    </div>
  </section>
</template>
