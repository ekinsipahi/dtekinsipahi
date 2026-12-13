<script setup lang="ts">
import alanlar from '~~/icerik/alanlar.json'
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
    return { kod: d, ad: (alanlar.dilAdlari as Record<string, string>)[d] ?? d.toUpperCase(), yol: es?.u ?? rota.find(r => r.d === d && r.t === 'ana')!.u }
  })
})
const acik = ref(false)
watch(() => route.path, () => { acik.value = false })
// Dil listesi: dışarı tıklanınca ya da Esc ile kapanır.
const dilKutu = ref<HTMLDetailsElement | null>(null)
onMounted(() => {
  const kapat = (e: Event) => {
    const k = dilKutu.value
    if (k?.open && (e.type === 'keydown' ? (e as KeyboardEvent).key === 'Escape' : !k.contains(e.target as Node))) k.open = false
  }
  document.addEventListener('click', kapat)
  document.addEventListener('keydown', kapat)
  onBeforeUnmount(() => { document.removeEventListener('click', kapat); document.removeEventListener('keydown', kapat) })
})
</script>

<template>
  <div class="z-mavi">
    <div class="ust">
      <div class="w ust-ic">
        <span>{{ f(ui.bas.ust) }}</span>
        <a :href="site.harita" target="_blank" rel="noopener" class="gizle-m ust-adres" data-track="harita">{{ site.adres.tam }}</a>
        <span class="ust-sag">
          <details v-if="diller.length > 1" ref="dilKutu" class="dil-sec">
            <summary :aria-label="ui.ortak.dilSec">{{ diller.find(d => d.kod === dil)?.ad }}</summary>
            <nav class="diller" :aria-label="ui.ortak.dilSec">
              <a v-for="d in diller" :key="d.kod" :href="d.yol" :hreflang="d.kod" :lang="d.kod" :class="{ secili: d.kod === dil }">{{ d.ad }}</a>
            </nav>
          </details>
          <a :href="telBag" data-track="telefon" dir="ltr">{{ site.telefonGorunen }}</a>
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
.ust-ic a.ust-adres { font-weight: 400; }
.ust-sag { display: flex; align-items: center; gap: 22px; }
.dil-sec { position: relative; border: 0; padding: 0; }
.dil-sec summary { display: flex; align-items: center; gap: 7px; padding: 0; cursor: pointer; list-style: none; font-family: var(--govde); font-size: 13.5px; font-weight: 600; letter-spacing: 0.03em; line-height: inherit; color: inherit; }
.dil-sec summary::-webkit-details-marker { display: none; }
.dil-sec summary::after { content: ""; position: static; width: 6px; height: 6px; margin-top: -3px; border: solid currentColor; border-width: 0 1.5px 1.5px 0; background: none; transform: rotate(45deg); }
.dil-sec[open] summary::after { margin-top: 3px; transform: rotate(-135deg); }
.diller { position: absolute; inset-inline-end: 0; top: calc(100% + 10px); z-index: 60; display: grid; grid-template-columns: repeat(2, max-content); gap: 2px 22px; padding: 14px 18px; background: var(--lacivert); border: 1px solid rgb(255 255 255 / 0.22); box-shadow: 0 14px 34px rgb(0 0 0 / 0.28); }
.diller a { padding: 6px 0; font-weight: 500; letter-spacing: 0.02em; opacity: 0.85; white-space: nowrap; }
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
  /* Dar ekranda dil listesi üst şeridin tam genişliğinde açılır (düğme nerede durursa dursun taşmaz). */
  .ust-ic { position: relative; }
  .dil-sec { position: static; }
  .diller { inset-inline: clamp(20px, 4.5vw, 72px); top: 100%; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); }
  .bas { flex-wrap: wrap; }
  .ac { display: flex; }
  .menu { display: none; order: 3; width: 100%; flex-direction: column; gap: 0; border-top: 1px solid rgb(255 255 255 / 0.18); }
  .menu.acik { display: flex; }
  .menu a { padding: 15px 0; border-bottom: 1px solid rgb(255 255 255 / 0.18); font-size: 17px; }
}
@media (max-width: 620px) {
  .bas { column-gap: 12px; }
  .gizle-m { display: none; }
  .logo img { height: 44px; }
  .ad { font-size: 17px; }
  .alt { font-size: 10.5px; }
  .kucuk { display: none; }
}
</style>
