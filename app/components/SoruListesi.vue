<script setup lang="ts">
import type { Soru } from '~/data/tip'
const props = defineProps<{ sorular: Soru[] }>()
</script>

<template>
  <div class="liste">
    <details v-for="(s, i) in props.sorular" :key="s.s" :open="i === 0">
      <summary>{{ s.s }}</summary>
      <p>{{ s.c }}</p>
    </details>
  </div>
</template>

<style scoped>
.liste { border-bottom: 1px solid var(--cizgi); }
</style>
