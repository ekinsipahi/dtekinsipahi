<script setup lang="ts">
import { site, telBag } from '~/data/site'
const { ui, dil, yol, f } = useIc()
const route = useRoute()

const menu = [
  { ad: ui.bas.menu.tedaviler, yol: yol('tedaviler') },
  { ad: ui.bas.menu.hekimler, yol: yol('hekimler') },
  { ad: ui.bas.menu.acil, yol: yol('niyet', 'emergency-dentist-istanbul') },
  { ad: ui.bas.menu.yurtdisi, yol: yol('niyet', 'dental-treatment-in-istanbul') },
  { ad: ui.bas.menu.iletisim, yol: yol('iletisim') },
].filter(m => m.yol) as { ad: string, yol: string }[]

// Dil değiştirici: aynı sayfanın o dildeki çevirisi; yoksa o dilin ana sayfası. Tam sayfa yüklemesiyle geçilir.
const diller = computed(() => {
  const k = rotaBul(route.path)
  return DILLER.map((d) => {
    const es = k ? rota.find(r => r.d === d && r.t === k.t && r.i === k.i) : undefined
    return { kod: d, yol: es?.u ?? rota.find(r => r.d === d && r.t === 'ana')!.u }
  })
})
const acik = ref(false)
watch(() => route.path, () => { acik.value = false })
</script>

<template>
  <div class="z-mavi">
    <div class="ust">
      <div class="w ust-ic">
        <span>{{ f(ui.bas.ust) }}</span>
        <span class="gizle-m">{{ ui.bas.adres }}</span>
        <span class="ust-sag">
          <nav v-if="diller.length > 1" class="diller" :aria-label="ui.ortak.dilSec">
            <a v-for="d in diller" :key="d.kod" :href="d.yol" :hreflang="d.kod" :lang="d.kod" :class="{ secili: d.kod === dil }">{{ d.kod.toUpperCase() }}</a>
          </nav>
          <a :href="telBag" data-track="telefon">{{ site.telefonGorunen }}</a>
        </span>
      </div>
    </div>
    <header class="w bas">
      <NuxtLink :to="yol('ana')!" class="logo" :aria-label="ui.bas.logoAria">
        <img src="/img/es-beyaz.png" alt="" width="326" height="292">
        <span class="yazi-logo">
          <span class="ad">EKİN SİPAHİ</span>
          <span class="alt">{{ ui.bas.logoAlt }}</span>
        </span>
      </NuxtLink>
      <nav class="menu" :class="{ acik }" :aria-label="ui.bas.menuAria">
        <NuxtLink v-for="m in menu" :key="m.yol" :to="m.yol">{{ m.ad }}</NuxtLink>
      </nav>
      <div class="sag">
        <WaDugme etiket="WhatsApp" class="kucuk" />
        <button class="ac" type="button" :aria-expanded="acik" :aria-label="ui.bas.menuDugme" @click="acik = !acik">
          <span /><span /><span />
        </button>
      </div>
    </header>
  </div>
</template>

<style scoped>
.ust { border-bottom: 1px solid rgb(255 255 255 / 0.18); }
.ust-ic { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 28px; padding-top: 10px; padding-bottom: 10px; font-size: 13.5px; letter-spacing: 0.03em; color: #E3F0FA; }
.ust-ic a { text-decoration: none; font-weight: 600; }
.ust-sag { display: flex; align-items: center; gap: 22px; }
.diller { display: flex; gap: 12px; }
.diller a { font-weight: 500; letter-spacing: 0.08em; opacity: 0.8; }
.diller a:hover, .diller a.secili { opacity: 1; color: var(--altin); }
.bas { display: flex; align-items: center; justify-content: space-between; gap: 16px 32px; padding-top: 20px; padding-bottom: 20px; }
.logo { display: flex; align-items: center; gap: 14px; text-decoration: none; }
.logo img { height: 54px; width: auto; }
.yazi-logo { display: flex; flex-direction: column; gap: 3px; }
.ad { font-family: var(--serif); font-size: 21px; letter-spacing: 0.2em; color: var(--altin); line-height: 1; }
.alt { font-size: 11.5px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #E3F0FA; }
.menu { display: flex; flex-wrap: wrap; gap: 34px; }
.menu a { text-decoration: none; font-size: 15px; font-weight: 500; letter-spacing: 0.02em; }
.menu a:hover, .menu a.router-link-active { color: var(--altin); }
.sag { display: flex; align-items: center; gap: 12px; }
.kucuk { padding: 13px 20px; }
.ac { display: none; width: 46px; height: 46px; border: 1px solid rgb(255 255 255 / 0.5); border-radius: 2px; background: transparent; cursor: pointer; padding: 0; flex-direction: column; align-items: center; justify-content: center; gap: 5px; }
.ac span { display: block; width: 20px; height: 1.5px; background: #fff; }
@media (max-width: 1000px) {
  .bas { flex-wrap: wrap; }
  .ac { display: flex; }
  .menu { display: none; order: 3; width: 100%; flex-direction: column; gap: 0; border-top: 1px solid rgb(255 255 255 / 0.18); }
  .menu.acik { display: flex; }
  .menu a { padding: 15px 0; border-bottom: 1px solid rgb(255 255 255 / 0.18); font-size: 17px; }
}
@media (max-width: 620px) {
  .gizle-m { display: none; }
  .logo img { height: 44px; }
  .ad { font-size: 17px; }
  .alt { font-size: 10.5px; }
  .kucuk { display: none; }
}
</style>
