<script setup lang="ts">
import { site, telBag } from '~/data/site'
const props = defineProps<{ baslik?: string, konu?: string }>()
const { ui, f } = useIc()
</script>

<template>
  <section class="z-lacivert">
    <div class="w bolum yigin a28" style="align-items: flex-start">
      <p class="etiket">{{ ui.kapanis.etiket }}</p>
      <h2 class="b1" style="max-width: 1100px">{{ props.baslik ?? ui.kapanis.baslik }}</h2>
      <p class="giris soluk" style="max-width: 620px">{{ f(ui.kapanis.metin) }}</p>
      <div class="dugmeler">
        <WaDugme :konu="props.konu" buyuk />
        <a :href="telBag" class="btn btn-cizgi" data-track="telefon"><bdi dir="ltr">{{ site.telefonGorunen }}</bdi></a>
      </div>
    </div>
  </section>
</template>
