<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
useHead({ title: 'Page not found | Dt. Ekin Sipahi', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div>
    <SiteBaslik />
    <main class="z-mavi">
      <div class="w bolum yigin a28" style="align-items: flex-start">
        <p class="etiket">{{ props.error?.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</p>
        <h1 class="b1">This page does not exist.</h1>
        <div class="dugmeler">
          <a href="/" class="btn btn-acik">Go to the home page</a>
          <WaDugme />
        </div>
      </div>
    </main>
    <SiteAlt />
  </div>
</template>
