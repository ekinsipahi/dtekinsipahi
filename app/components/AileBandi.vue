<script setup lang="ts">
// Her tedavi, bölge ve niyet sayfasında duran güven bölümü: iki hekim, 35 yıl (19.12: "aile kliniği / anne ve oğul" denmez).
const { ui, yol } = useIc()
</script>

<template>
  <section class="z-mavi">
    <div class="w bolum iki ic">
      <div class="cerceve">
        <img src="/img/iki-hekim.webp" :alt="ui.aile.fotoAlt" width="1161" height="978" loading="lazy">
      </div>
      <div class="yigin a28">
        <p class="etiket">{{ ui.aile.etiket }}</p>
        <h2 class="b2">{{ ui.aile.baslik }}</h2>
        <p class="giris soluk">{{ ui.aile.metin }}</p>
        <div class="uclu">
          <div><p class="srf rakam">35</p><p>{{ ui.aile.r1 }}</p></div>
          <div><p class="srf rakam">2</p><p>{{ ui.aile.r2 }}</p></div>
          <div><p class="srf rakam">3D</p><p>{{ ui.aile.r3 }}</p></div>
        </div>
        <p><NuxtLink :to="yol('hekimler')!" class="alt-cizgi">{{ ui.aile.bag }}</NuxtLink></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ic { align-items: center; }
.cerceve { position: relative; padding: 0 22px 22px 0; }
.cerceve::before { content: ""; position: absolute; left: 22px; bottom: 0; right: 0; top: 22px; border: 1px solid var(--altin); }
.cerceve img { position: relative; width: 100%; aspect-ratio: 5 / 4.4; object-fit: cover; }
.uclu { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; border-top: 1px solid rgb(255 255 255 / 0.25); padding-top: 22px; }
.uclu p:last-child { font-size: 14.5px; color: #E3F0FA; margin-top: 6px; }
.rakam { font-size: clamp(40px, 4.4vw, 64px); line-height: 1; color: var(--altin); }
</style>
