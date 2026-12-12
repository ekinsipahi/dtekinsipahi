<script setup lang="ts">
import { semtBul } from '~/data/semtler'

const route = useRoute()
const sayfa = semtBul(String(route.params.slug))
if (!sayfa) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

// Yalnızca kendi komşuları: bütün semtler tek sayfada listelenmez.
const ilgili = (sayfa.ilgili ?? []).map(semtBul).filter(s => !!s)
  .map(s => ({ ad: `Dentist near ${s!.ad}`, yol: `/dentist/${s!.slug}/`, kisa: s!.giris }))
</script>

<template>
  <IcerikSayfasi
    :sayfa="sayfa!"
    :yol="`/dentist/${sayfa!.slug}/`"
    :kirinti="[{ ad: `Dentist near ${sayfa!.ad}`, yol: `/dentist/${sayfa!.slug}/` }]"
    :ilgili="ilgili"
    ilgili-baslik="Nearby"
  />
</template>
