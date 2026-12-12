<script setup lang="ts">
import { site, telBag, waBag } from '~/data/site'
import { tedaviler } from '~/data/tedaviler'
import { semtler } from '~/data/semtler'
import { niyetler } from '~/data/niyetler'
</script>

<template>
  <footer class="alt z-lacivert">
    <div class="w dort ic">
      <div class="yigin a12">
        <img src="/img/logo-acik.png" alt="Ekin Sipahi" width="672" height="414" class="logo" loading="lazy">
        <p>{{ site.ad }} works at {{ site.klinik }}, together with Dr. Dt. Devrim Biriken Sipahi.</p>
        <a :href="site.instagram" target="_blank" rel="noopener" data-track="instagram">Instagram: {{ site.instagramAd }}</a>
      </div>
      <div class="yigin a12">
        <p class="etiket">Treatments</p>
        <NuxtLink v-for="t in tedaviler" :key="t.slug" :to="`/treatments/${t.slug}/`">{{ t.ad }}</NuxtLink>
      </div>
      <div class="yigin a12">
        <p class="etiket">When you need us</p>
        <NuxtLink v-for="n in niyetler" :key="n.slug" :to="`/${n.slug}/`">{{ n.ad }}</NuxtLink>
        <NuxtLink to="/dentists/">The dentists</NuxtLink>
      </div>
      <div class="yigin a12">
        <p class="etiket">Contact</p>
        <a :href="telBag" data-track="telefon">{{ site.telefonGorunen }}</a>
        <a :href="waBag()" target="_blank" rel="noopener" data-track="whatsapp">WhatsApp</a>
        <a :href="site.harita" target="_blank" rel="noopener" data-track="harita">Abide-i Hürriyet Cd. No:148, 4th floor, Şişli, Istanbul</a>
        <span>Every day {{ site.saat.acilis }} to {{ site.saat.kapanis }}</span>
      </div>
    </div>
    <div class="w yakin">
      <span class="etiket">Near you</span>
      <NuxtLink v-for="s in semtler.slice(0, 6)" :key="s.slug" :to="`/dentist/${s.slug}/`">{{ s.ad }}</NuxtLink>
    </div>
    <div class="w son">
      <span>© {{ site.ad }}</span>
      <span>The information on this site does not replace an examination.</span>
    </div>
  </footer>
</template>

<style scoped>
.alt { font-size: 14.5px; color: #B9C6D4; border-top: 1px solid rgb(255 255 255 / 0.12); }
.alt a { color: #B9C6D4; text-decoration: none; }
.alt a:hover { color: var(--altin); }
.ic { padding-top: 60px; padding-bottom: 44px; }
.logo { width: 170px; height: auto; margin-bottom: 8px; }
.yakin { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 26px; padding-top: 22px; padding-bottom: 22px; border-top: 1px solid rgb(255 255 255 / 0.12); }
.son { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; padding-top: 20px; padding-bottom: 28px; border-top: 1px solid rgb(255 255 255 / 0.12); font-size: 13px; }
</style>
