<template>
  <div>
    <a href="#icerik" class="atla">Skip to content</a>
    <SiteBaslik />
    <main id="icerik">
      <NuxtPage />
    </main>
    <SiteAlt />
    <SabitIletisim />
  </div>
</template>

<style>
.atla { position: absolute; left: -9999px; top: 0; background: #fff; color: var(--lacivert); padding: 12px 16px; z-index: 100; }
.atla:focus { left: 8px; top: 8px; }
</style>
