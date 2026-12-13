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
  // Yerin kendi konu sayfaları (ör. Halkalı implant): yalnızca aynı yer, başka bölgeye bağlantı yok.
  if (t === 'bolge') {
    const konular = yerinKonulari(ic, i).map(k => ({ k, s: yerKonuSayfasi(ic, k.kimlik) })).filter(x => x.s && yol('yerkonu', x.k.kimlik))
    ilgili.unshift(...konular.map(x => ({ ad: f(x.k.aile.sablon.kirinti, { ad: x.s!.ad }), yol: yol('yerkonu', x.k.kimlik)!, kisa: x.s!.giris })))
  }
  const hs = niyet('weekend-dentist-istanbul')
  if (t === 'haftasonu' && hs) ilgili.unshift({ ad: hs.ad, yol: yol('niyet', hs.id)!, kisa: hs.giris })
  ilgiliBaslik = ui.icerik.ilgiliBolge
}
else if (t === 'yerkonu') {
  // Yer × konu sayfası: kırıntıda yerin kendi bölge sayfası, altta konunun genel sayfası ve tedaviler. Başka yere bağlantı yok.
  sayfa = yerKonuSayfasi(ic, i)
  const b = yerKonuBul(ic, i)!
  const ad = b.aile.ozel?.[b.slug]?.ad ?? b.aile.yerler[b.slug]?.ad ?? alanAd(ic, b.slug)
  kirinti = [{ ad: alanAd(ic, b.slug), yol: yol('bolge', b.slug)! }, { ad: f(b.aile.sablon.kirinti, { ad }), yol: kayit.u }]
  const ana = b.aile.ana[0] === 'tedavi' ? tedavi(b.aile.ana[1]) : niyet(b.aile.ana[1])
  ilgili = ic.tedaviler.filter(x => x.id !== ana?.id).map(x => ({ ad: x.ad, yol: yol('tedavi', x.id)!, kisa: x.giris }))
  if (ana) ilgili.unshift({ ad: ana.ad, yol: yol(b.aile.ana[0], ana.id!)!, kisa: ana.giris })
  ilgiliBaslik = ui.icerik.ilgiliBolge
}
if (['tedavi', 'niyet', 'bolge', 'haftasonu', 'yerkonu'].includes(t) && !sayfa) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
</script>

<template>
  <AnaSayfa v-if="t === 'ana'" />
  <TedavilerSayfasi v-else-if="t === 'tedaviler'" />
  <HekimlerSayfasi v-else-if="t === 'hekimler'" />
  <IletisimSayfasi v-else-if="t === 'iletisim'" />
  <IcerikSayfasi v-else :key="kayit.u" :sayfa="sayfa!" :tur="t" :kirinti="kirinti" :ilgili="ilgili" :ilgili-baslik="ilgiliBaslik" />
</template>
