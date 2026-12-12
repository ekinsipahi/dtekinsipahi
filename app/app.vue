<script setup lang="ts">
// Dil adresten bulunur; o dilin içeriği bir kez yüklenir ve bütün bileşenlere verilir.
const route = useRoute()
const ic = await icerikYukle(dilBul(route.path))
provide(IC, ic)
useHead({
  htmlAttrs: { lang: ic.meta.html },
  // Fraunces'ta Kiril yok: Rusça başlıklar Kiril destekli serif ile yazılır.
  link: ic.dil === 'ru'
    ? [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap' }]
    : [],
})
</script>

<template>
  <div>
    <a href="#icerik" class="atla">{{ ic.ui.ortak.atla }}</a>
    <SiteBaslik />
    <main id="icerik">
      <NuxtPage />
    </main>
    <SiteAlt />
    <SabitIletisim />
  </div>
</template>
