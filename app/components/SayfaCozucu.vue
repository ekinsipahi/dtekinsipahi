<script setup lang="ts">
// Adres → sayfa: rota.json'daki kayda göre doğru görünüm seçilir. Kayıt yoksa 404.
import type { Sayfa } from '~/data/tip'

const route = useRoute()
const kayit = rotaBul(route.path)
if (!kayit) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const { ic, ui, yol, f, tedavi, niyet } = useIc()
const { t, i } = kayit

let sayfa: Sayfa | undefined
let kirinti: { ad: string, yol: string }[] = []
let ilgili: { ad: string, yol: string, kisa?: string }[] = []
let ilgiliBaslik = ''

if (t === 'tedavi') {
  sayfa = tedavi(i)
  kirinti = [{ ad: ui.tedavilerSayfa.kirinti, yol: yol('tedaviler')! }, { ad: sayfa!.ad, yol: kayit.u }]
  ilgili = (sayfa!.ilgili ?? []).map(tedavi).filter(x => !!x).map(x => ({ ad: x!.ad, yol: yol('tedavi', x!.id)!, kisa: x!.giris }))
  ilgiliBaslik = ui.icerik.ilgiliTedavi
}
else if (t === 'niyet') {
  sayfa = niyet(i)
  kirinti = [{ ad: sayfa!.ad, yol: kayit.u }]
  ilgili = (sayfa!.ilgili ?? []).map(niyet).filter(x => !!x).map(x => ({ ad: x!.ad, yol: yol('niyet', x!.id)!, kisa: x!.giris }))
  ilgiliBaslik = ui.icerik.ilgiliNiyet
}
else if (t === 'bolge' || t === 'haftasonu') {
  sayfa = t === 'bolge' ? bolgeSayfasi(ic, i) : haftasonuSayfasi(ic, i)
  const sablon = t === 'bolge' ? ic.bolge.sablon : ic.haftasonu!.sablon
  const baslikAd = (slug: string) => f(sablon.kirinti, { ad: alanAd(ic, slug), terim: ic.bolge.yer[slug]?.terim ?? '' })
  kirinti = [{ ad: baslikAd(i), yol: kayit.u }]
  // Bölge sayfaları birbirine bağlanmaz (klinik tek yerde, Şişli'de): altta tedaviler durur.
  ilgili = ic.tedaviler.map(x => ({ ad: x.ad, yol: yol('tedavi', x.id)!, kisa: x.giris }))
  const hs = niyet('weekend-dentist-istanbul')
  if (t === 'haftasonu' && hs) ilgili.unshift({ ad: hs.ad, yol: yol('niyet', hs.id)!, kisa: hs.giris })
  ilgiliBaslik = ui.icerik.ilgiliBolge
}
if (['tedavi', 'niyet', 'bolge', 'haftasonu'].includes(t) && !sayfa) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
</script>

<template>
  <AnaSayfa v-if="t === 'ana'" />
  <TedavilerSayfasi v-else-if="t === 'tedaviler'" />
  <HekimlerSayfasi v-else-if="t === 'hekimler'" />
  <IletisimSayfasi v-else-if="t === 'iletisim'" />
  <GizlilikSayfasi v-else-if="t === 'gizlilik'" />
  <IcerikSayfasi v-else :key="kayit.u" :sayfa="sayfa!" :tur="t" :kirinti="kirinti" :ilgili="ilgili" :ilgili-baslik="ilgiliBaslik" />
</template>
