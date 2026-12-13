<script setup lang="ts">
import alanlar from '~~/icerik/alanlar.json'
import { site, telBag } from '~/data/site'
const { ic, ui, dil, yol, wa, f } = useIc()
// Alt bilgide yalnızca kliniğe en yakın yedi bölge durur (bütün bölgeler tek yerde listelenmez).
const route = useRoute()
// Bölge sayfalarında bu satır çıkmaz: bölge sayfaları birbirine bağlanmaz.
const bolgede = computed(() => ['bolge', 'haftasonu', 'yerkonu'].includes(rotaBul(route.path)?.t ?? ''))
const yakin = ((alanlar.darDiller as string[]).includes(dil) ? alanlar.darBolgeler : alanlar.altBilgi as string[]).filter(s => yol('bolge', s)).map(s => ({ ad: alanAd(ic, s), yol: yol('bolge', s)! }))
</script>

<template>
  <footer class="alt z-lacivert">
    <!-- Kliniğin Google İşletme Profili: tam adres, saat, yorum puanı ve profilin haritası (her sayfada) -->
    <div class="w iki konum">
      <div class="yigin a12">
        <p class="etiket">{{ ui.alt.iletisim }}</p>
        <p class="srf klinik-ad">{{ site.klinikTr }}</p>
        <address>{{ site.adres.tam }}</address>
        <span>{{ f(ui.alt.saat) }}</span>
        <a :href="telBag" data-track="telefon" dir="ltr">{{ site.telefonGorunen }}</a>
        <span>Google: {{ site.puan.deger }} ★ ({{ site.puan.sayi }})</span>
        <div class="dugmeler">
          <a :href="site.harita" target="_blank" rel="noopener" class="btn btn-acik" data-track="harita">{{ ui.ortak.harita }}</a>
          <WaDugme />
        </div>
      </div>
      <iframe :src="site.haritaGomme.replaceAll('DIL', dil)" :title="`${site.klinikTr} · Google Maps`" class="harita-gomme" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen />
    </div>
    <div class="w dort ic">
      <div class="yigin a12">
        <img src="/img/logo-acik.png" alt="Ekin Sipahi" width="672" height="414" class="logo" loading="lazy">
        <p>{{ ui.alt.hakkinda }}</p>
        <a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">Instagram: {{ site.instagramAd }}</a>
      </div>
      <div class="yigin a12">
        <p class="etiket">{{ ui.alt.tedaviler }}</p>
        <NuxtLink v-for="t in ic.tedaviler" :key="t.id" :to="yol('tedavi', t.id)!">{{ t.ad }}</NuxtLink>
      </div>
      <div class="yigin a12">
        <p class="etiket">{{ ui.alt.ihtiyac }}</p>
        <NuxtLink v-for="n in ic.niyetler" :key="n.id" :to="yol('niyet', n.id)!">{{ n.ad }}</NuxtLink>
        <NuxtLink :to="yol('hekimler')!">{{ ui.alt.hekimler }}</NuxtLink>
      </div>
      <div class="yigin a12">
        <p class="etiket">{{ ui.alt.iletisim }}</p>
        <a :href="telBag" data-track="telefon" dir="ltr">{{ site.telefonGorunen }}</a>
        <a :href="wa()" target="_blank" rel="noopener" data-track="whatsapp">WhatsApp</a>
        <a :href="site.harita" target="_blank" rel="noopener" data-track="harita">{{ site.adres.tam }}</a>
        <span>{{ f(ui.alt.saat) }}</span>
      </div>
    </div>
    <div v-if="!bolgede && yakin.length" class="w yakin">
      <span class="etiket">{{ ui.alt.yakin }}</span>
      <NuxtLink v-for="s in yakin" :key="s.yol" :to="s.yol">{{ s.ad }}</NuxtLink>
    </div>
    <div class="w son">
      <span>© {{ site.ad }}</span>
      <span>{{ ui.alt.uyari }}</span>
    </div>
  </footer>
</template>

<style scoped>
.alt { font-size: 14.5px; color: #B9C6D4; border-top: 1px solid rgb(255 255 255 / 0.12); }
.alt a:not(.btn) { color: #B9C6D4; text-decoration: none; }
.alt a:not(.btn):hover { color: var(--altin); }
.ic { padding-top: 60px; padding-bottom: 44px; }
.konum { align-items: center; padding-top: 56px; padding-bottom: 8px; }
.konum address { font-style: normal; color: #F4F1E8; font-size: 16px; }
.klinik-ad { font-size: 24px; color: #fff; }
.harita-gomme { width: 100%; height: 300px; border: 0; border-radius: 6px; background: rgb(255 255 255 / 0.06); }
.logo { width: 170px; height: auto; margin-bottom: 8px; }
.yakin { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 26px; padding-top: 22px; padding-bottom: 22px; border-top: 1px solid rgb(255 255 255 / 0.12); }
.son { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; padding-top: 20px; padding-bottom: 28px; border-top: 1px solid rgb(255 255 255 / 0.12); font-size: 13px; }
</style>
