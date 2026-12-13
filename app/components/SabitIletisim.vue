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
  background: var(--wa); color: #fff; text-decoration: none; font-weight: 700; font-size: 17.5px;
  padding: 17px 26px 17px 20px; border-radius: 999px; box-shadow: 0 14px 34px rgb(16 122 67 / 0.45);
}
.yuzen:hover { background: var(--wa-koyu); color: #fff; }
.yuzen :deep(svg) { width: 30px; height: 30px; }
.cubuk { display: none; }
@media (max-width: 620px) {
  .yuzen { display: none; }
  .cubuk {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; display: grid; grid-template-columns: 1fr 1fr;
    box-shadow: 0 -6px 20px rgb(10 37 64 / 0.18);
  }
  .cubuk a {
    display: flex; align-items: center; justify-content: center; gap: 10px; height: 66px;
    text-decoration: none; font-weight: 700; font-size: 17.5px;
  }
  .c-wa { background: var(--wa); color: #fff; }
  .c-wa :deep(svg) { width: 26px; height: 26px; }
  .c-tel { background: var(--lacivert); color: #fff; }
  .c-tel::before {
    content: ""; width: 22px; height: 22px; background: currentColor;
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z'/%3E%3C/svg%3E") center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z'/%3E%3C/svg%3E") center / contain no-repeat;
  }
}
</style>
