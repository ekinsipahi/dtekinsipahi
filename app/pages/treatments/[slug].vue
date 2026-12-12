<script setup lang="ts">
import { tedaviler, tedaviBul } from '~/data/tedaviler'

const route = useRoute()
const sayfa = tedaviBul(String(route.params.slug))
if (!sayfa) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const ilgili = (sayfa.ilgili ?? []).map(tedaviBul).filter(t => !!t)
  .map(t => ({ ad: t!.ad, yol: `/treatments/${t!.slug}/`, kisa: t!.kisa }))
</script>

<template>
  <IcerikSayfasi
    :sayfa="sayfa!"
    :yol="`/treatments/${sayfa!.slug}/`"
    :kirinti="[{ ad: 'Treatments', yol: '/treatments/' }, { ad: sayfa!.ad, yol: `/treatments/${sayfa!.slug}/` }]"
    :ilgili="ilgili"
    ilgili-baslik="Related treatments"
  />
</template>
