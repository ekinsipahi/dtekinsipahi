<script setup lang="ts">
// Doğrudan WhatsApp sohbetine giden düğme (ara sayfa yok).
const props = defineProps<{ konu?: string, etiket?: string, buyuk?: boolean }>()
const { ui, wa } = useIc()
</script>

<template>
  <a :href="wa(props.konu)" class="btn btn-wa" :class="{ buyuk: props.buyuk }" target="_blank" rel="noopener" data-track="whatsapp">
    <WaIkon />{{ props.etiket ?? ui.ortak.waYaz }}
  </a>
</template>

<style scoped>
.buyuk { font-size: 17.5px; padding: 20px 32px; }
.buyuk :deep(svg) { width: 23px; height: 23px; }
</style>
