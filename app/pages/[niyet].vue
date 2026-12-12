<script setup lang="ts">
// Kök dizindeki niyet sayfaları: /emergency-dentist-istanbul/, /dentist-open-sunday-istanbul/ …
import { niyetBul } from '~/data/niyetler'

const route = useRoute()
const sayfa = niyetBul(String(route.params.niyet))
if (!sayfa) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const ilgili = (sayfa.ilgili ?? []).map(niyetBul).filter(n => !!n)
  .map(n => ({ ad: n!.ad, yol: `/${n!.slug}/`, kisa: n!.giris }))
</script>

<template>
  <IcerikSayfasi
    :sayfa="sayfa!"
    :yol="`/${sayfa!.slug}/`"
    :kirinti="[{ ad: sayfa!.ad, yol: `/${sayfa!.slug}/` }]"
    :ilgili="ilgili"
    ilgili-baslik="Also useful"
  />
</template>
