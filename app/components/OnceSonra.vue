<script setup lang="ts">
// Öncesi / sonrası: fotoğrafın üstündeki çizgi sürüklenir (dokunmatik ve klavye de çalışır).
const props = defineProps<{ once: string, sonra: string, aciklama: string }>()
const { ui } = useIc()
const konum = ref(50)
</script>

<template>
  <!-- dir=ltr: kaydırıcı sağdan-sola dillerde de aynı yönde çalışır (önce solda, sonra sağda) -->
  <div class="os" dir="ltr" :style="{ '--p': konum + '%' }">
    <img :src="props.sonra" :alt="`${ui.ortak.sonra}: ${props.aciklama}`" loading="lazy">
    <div class="kirp"><img :src="props.once" :alt="`${ui.ortak.once}: ${props.aciklama}`" loading="lazy"></div>
    <span class="ad sol">{{ ui.ortak.once }}</span>
    <span class="ad sag">{{ ui.ortak.sonra }}</span>
    <div class="cizgi" />
    <div class="tutamak" aria-hidden="true">↔</div>
    <input v-model="konum" type="range" min="0" max="100" :aria-label="ui.ortak.onceSonraAria">
  </div>
</template>

<style scoped>
.os { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 2px; background: var(--lacivert); }
.os img { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; object-fit: cover; }
.kirp { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--p)) 0 0); }
.cizgi { position: absolute; top: 0; bottom: 0; left: var(--p); width: 1px; background: #fff; }
.tutamak {
  position: absolute; top: 50%; left: var(--p); width: 52px; height: 52px; margin: -26px 0 0 -26px; border-radius: 50%;
  background: #fff; color: var(--lacivert); display: flex; align-items: center; justify-content: center; font-size: 18px;
}
.os input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.ad {
  position: absolute; bottom: 16px; font-size: 12px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase;
  color: #fff; background: rgb(10 37 64 / 0.8); padding: 7px 11px;
}
.sol { left: 16px; } .sag { right: 16px; }
</style>
