<script setup lang="ts">
// Her sayfada sabit duran iletişim: masaüstünde sağ altta WhatsApp düğmesi, telefonda alt çubuk (WhatsApp + ara).
import { telBag } from '~/data/site'
const { ui, wa } = useIc()
</script>

<template>
  <a :href="wa()" class="yuzen" target="_blank" rel="noopener" :aria-label="ui.ortak.waYaz" data-track="whatsapp">
    <WaIkon /><span>WhatsApp</span>
  </a>
  <div class="cubuk">
    <a :href="wa()" class="c-wa" target="_blank" rel="noopener" data-track="whatsapp"><WaIkon />WhatsApp</a>
    <a :href="telBag" class="c-tel" data-track="telefon">{{ ui.sabit.ara }}</a>
  </div>
</template>

<style scoped>
.yuzen {
  position: fixed; right: 22px; bottom: 22px; z-index: 40; display: inline-flex; align-items: center; gap: 10px;
  background: var(--wa); color: #fff; text-decoration: none; font-weight: 700; font-size: 15.5px;
  padding: 14px 20px 14px 16px; border-radius: 999px; box-shadow: 0 10px 28px rgb(10 37 64 / 0.28);
}
.yuzen:hover { background: var(--wa-koyu); color: #fff; }
.yuzen :deep(svg) { width: 26px; height: 26px; }
.cubuk { display: none; }
@media (max-width: 620px) {
  .yuzen { display: none; }
  .cubuk {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; display: grid; grid-template-columns: 1fr 1fr;
    box-shadow: 0 -6px 20px rgb(10 37 64 / 0.18);
  }
  .cubuk a {
    display: flex; align-items: center; justify-content: center; gap: 9px; height: 60px;
    text-decoration: none; font-weight: 700; font-size: 16px;
  }
  .c-wa { background: var(--wa); color: #fff; }
  .c-wa :deep(svg) { width: 22px; height: 22px; }
  .c-tel { background: var(--lacivert); color: #fff; }
}
</style>
