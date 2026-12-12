<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
const route = useRoute()
const ic = await icerikYukle(dilBul(route.path))
provide(IC, ic)
const h = ic.ui.hata
const anaYol = rota.find(r => r.d === ic.dil && r.t === 'ana')!.u
useHead({ title: h.baslik, htmlAttrs: { lang: ic.meta.html }, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div>
    <SiteBaslik />
    <main class="z-mavi">
      <div class="w bolum yigin a28" style="align-items: flex-start">
        <p class="etiket">{{ props.error?.statusCode === 404 ? h.yok : h.sorun }}</p>
        <h1 class="b1">{{ h.h1 }}</h1>
        <div class="dugmeler">
          <a :href="anaYol" class="btn btn-acik">{{ h.ana }}</a>
          <WaDugme />
        </div>
      </div>
    </main>
    <SiteAlt />
  </div>
</template>
