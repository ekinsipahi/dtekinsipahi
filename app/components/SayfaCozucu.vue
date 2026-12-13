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
  const baslikAd = (slug: string) => f(sablon.kirinti, { ad: alanAd(ic, slug) })
  kirinti = [{ ad: baslikAd(i), yol: kayit.u }]
  // Yalnızca kendi çevresi: bütün bölgeler tek sayfada listelenmez.
  ilgili = bolgeKomsulari(i).filter(s => yol(t, s)).map(s => ({
    ad: baslikAd(s), yol: yol(t, s)!, kisa: ic.bolge.yer[s]?.kisa ?? ic.bolge.ozel[s]?.giris,
  }))
  if (t === 'haftasonu' && yol('bolge', i)) ilgili.unshift({ ad: f(ic.bolge.sablon.kirinti, { ad: alanAd(ic, i) }), yol: yol('bolge', i)!, kisa: ic.bolge.yer[i]?.kisa })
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
