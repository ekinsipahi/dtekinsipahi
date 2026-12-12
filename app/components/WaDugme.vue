<script setup lang="ts">
// Doğrudan WhatsApp sohbetine giden düğme (ara sayfa yok).
import { waBag } from '~/data/site'
const props = withDefaults(defineProps<{ konu?: string, etiket?: string, buyuk?: boolean }>(), {
  etiket: 'Write to us on WhatsApp',
})
</script>

<template>
  <a :href="waBag(props.konu)" class="btn btn-wa" :class="{ buyuk: props.buyuk }" target="_blank" rel="noopener" data-track="whatsapp">
    <WaIkon />{{ props.etiket }}
  </a>
</template>

<style scoped>
.buyuk { font-size: 17.5px; padding: 20px 32px; }
.buyuk :deep(svg) { width: 23px; height: 23px; }
</style>
