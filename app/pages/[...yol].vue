<script setup lang="ts">
// Bütün adresler tek sayfadan çözülür (app/data/rota.json). Sayfa değişince bileşen yeniden kurulur.
const route = useRoute()
</script>

<template>
  <SayfaCozucu :key="route.path" />
</template>
