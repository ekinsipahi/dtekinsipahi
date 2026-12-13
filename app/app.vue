<script setup lang="ts">
// Dil adresten bulunur; o dilin içeriği bir kez yüklenir ve bütün bileşenlere verilir.
const route = useRoute()
import alanlar from '~~/icerik/alanlar.json'
const ic = await icerikYukle(dilBul(route.path))
provide(IC, ic)
const GF = 'https://fonts.googleapis.com/css2?family='
// Fraunces'ta Kiril ve Arap yazısı yok: o dillerde başlık (ve Arapçada gövde) için ayrı yazı tipi yüklenir.
const EK_YAZI: Record<string, string> = {
  ru: GF + 'Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap',
  bg: GF + 'Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap',
  ar: GF + 'Noto+Naskh+Arabic:wght@400;500;600&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap',
}
useHead({
  htmlAttrs: { lang: ic.meta.html, dir: (alanlar.sagdanSola as string[]).includes(ic.dil) ? 'rtl' : 'ltr' },
  link: EK_YAZI[ic.dil] ? [{ rel: 'stylesheet', href: EK_YAZI[ic.dil] }] : [],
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
