<script setup lang="ts">
// Her tedavi, semt ve niyet sayfasında duran güven bölümü: iki hekim, 35 yıl, aile kliniği.
</script>

<template>
  <section class="z-mavi">
    <div class="w bolum iki ic">
      <div class="cerceve">
        <img src="/img/iki-hekim.webp" alt="Dr. Dt. Devrim Biriken Sipahi and Dt. Ekin Sipahi treating a patient together" width="1161" height="978" loading="lazy">
      </div>
      <div class="yigin a28">
        <p class="etiket">A family clinic</p>
        <h2 class="b2">A mother and her son look after you here.</h2>
        <p class="giris soluk">Dr. Dt. Devrim Biriken Sipahi has 35 years in the chair. Her son, Dt. Ekin Sipahi, brings implantology and digital dentistry. Your plan is made by both of them, and you are told plainly what you need and what you do not.</p>
        <div class="uclu">
          <div><p class="srf rakam">35</p><p>years of experience</p></div>
          <div><p class="srf rakam">2</p><p>dentists on every case</p></div>
          <div><p class="srf rakam">3D</p><p>digital planning</p></div>
        </div>
        <p><NuxtLink to="/dentists/" class="alt-cizgi">Meet the two dentists</NuxtLink></p>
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
