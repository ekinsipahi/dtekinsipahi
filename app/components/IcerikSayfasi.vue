<script setup lang="ts">
// Tedavi, bölge ve niyet sayfalarının ortak görünümü. İçerik icerik/<dil>/ altından gelir.
import { site, telBag } from '~/data/site'
import type { Sayfa } from '~/data/tip'

const props = defineProps<{
  sayfa: Sayfa
  tur: string
  kirinti: { ad: string, yol: string }[]
  ilgili: { ad: string, yol: string, kisa?: string }[]
  ilgiliBaslik: string
}>()

const { ic, ui, yol, f } = useIc()
const s = props.sayfa
const vakaListesi = s.vaka ? (ic.vakalar[s.vaka] ?? []) : []
const ana = { ad: ui.ortak.anaSayfa, yol: yol('ana')! }

useSayfaBasi({
  baslik: s.baslik,
  aciklama: s.aciklama,
  tur: props.tur,
  id: s.id,
  sema: [kirintiSema([ana, ...props.kirinti]), sssSema(s.sorular)],
})
</script>

<template>
  <div>
    <section class="z-mavi">
      <div class="w ust">
        <nav class="kirinti" :aria-label="ui.ortak.kirintiAria">
          <NuxtLink :to="ana.yol">{{ ana.ad }}</NuxtLink>
          <template v-for="(k, i) in props.kirinti" :key="k.yol">
            <span>/</span>
            <NuxtLink v-if="i < props.kirinti.length - 1" :to="k.yol">{{ k.ad }}</NuxtLink>
            <span v-else aria-current="page">{{ k.ad }}</span>
          </template>
        </nav>
        <div class="bol-54 kahraman">
          <div class="yigin a28">
            <h1 class="b2">{{ s.h1 }}</h1>
            <p class="giris soluk">{{ s.giris }}</p>
            <div class="dugmeler">
              <WaDugme :konu="s.konu" />
              <a :href="telBag" class="btn btn-cizgi" data-track="telefon">{{ f(ui.ortak.ara) }}</a>
            </div>
          </div>
          <div v-if="s.ozet" class="ozet">
            <div v-for="o in s.ozet" :key="o[0]" class="kunye">
              <span class="soluk">{{ o[0] }}</span><span>{{ o[1].includes('148') ? site.adres.tam : o[1] }}</span>
            </div>
          </div>
          <img v-else-if="s.foto" :src="s.foto.src" :alt="s.foto.alt" class="kahraman-foto">
        </div>
      </div>
    </section>

    <section class="w bolum govde">
      <article class="yazi">
        <template v-for="b in s.bolumler" :key="b.h">
          <h2>{{ b.h }}</h2>
          <p v-for="p in b.p" :key="p">{{ p }}</p>
          <ul v-if="b.liste"><li v-for="l in b.liste" :key="l">{{ l }}</li></ul>
        </template>
      </article>
      <aside class="yan">
        <img v-if="s.foto && s.ozet" :src="s.foto.src" :alt="s.foto.alt" loading="lazy" class="yan-foto">
        <div class="kart">
          <p class="etiket">{{ ui.icerik.klinik }}</p>
          <p class="srf b4">{{ ui.icerik.kart }}</p>
          <div>
            <div class="kunye"><span class="soluk">{{ ui.ortak.saat }}</span><span>{{ f(ui.ortak.herGun) }}</span></div>
            <div class="kunye"><span class="soluk">{{ ui.icerik.nerede }}</span><span>{{ ui.icerik.neredeD }}</span></div>
            <div class="kunye"><span class="soluk">{{ ui.icerik.dil }}</span><span>{{ ui.icerik.dilD }}</span></div>
            <div class="kunye son"><span class="soluk">{{ ui.icerik.google }}</span><span>{{ f(ui.icerik.googleD) }}</span></div>
          </div>
          <WaDugme :konu="s.konu" :etiket="ui.ortak.waSor" />
          <a :href="site.harita" target="_blank" rel="noopener" class="alt-cizgi harita" data-track="harita">{{ ui.ortak.harita }}</a>
        </div>
      </aside>
    </section>

    <AileBandi />

    <section v-if="vakaListesi.length" class="z-lacivert">
      <div class="w bolum">
        <div class="yigin a20" style="margin-bottom: 44px">
          <p class="etiket">{{ ui.icerik.sonuclar }}</p>
          <h2 class="b2">{{ ui.icerik.sonuclarB }}</h2>
        </div>
        <div class="iki">
          <figure v-for="v in vakaListesi" :key="v.once" class="yigin a20">
            <OnceSonra :once="v.once" :sonra="v.sonra" :aciklama="v.baslik" />
            <figcaption><span class="srf b4">{{ v.baslik }}</span><p class="soluk" style="margin-top: 8px">{{ v.metin }}</p></figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="z-fildisi">
      <div class="w bolum bol-46">
        <div class="yigin a20">
          <p class="etiket">{{ ui.icerik.sorular }}</p>
          <h2 class="b2">{{ ui.icerik.sorularB }}</h2>
        </div>
        <SoruListesi :sorular="s.sorular" />
      </div>
    </section>

    <section v-if="props.ilgili.length" class="w bolum-k">
      <p class="etiket" style="margin-bottom: 8px">{{ props.ilgiliBaslik }}</p>
      <div class="ilgili">
        <NuxtLink v-for="i in props.ilgili" :key="i.yol" :to="i.yol" class="satir ilgili-satir">
          <h3>{{ i.ad }}</h3><p>{{ i.kisa }}</p><span>{{ ui.ortak.oku }}</span>
        </NuxtLink>
      </div>
    </section>

    <KapanisCagri :konu="s.konu" />
  </div>
</template>

<style scoped>
.ust { padding-top: 22px; padding-bottom: clamp(56px, 7vw, 104px); }
.kahraman { margin-top: clamp(28px, 4vw, 56px); }
.ozet { border-bottom: 1px solid rgb(255 255 255 / 0.2); }
.kahraman-foto { width: 100%; aspect-ratio: 4 / 3.4; object-fit: cover; }
.govde { display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: clamp(32px, 6vw, 104px); align-items: start; }
.yazi { max-width: 760px; }
.yan { position: sticky; top: 24px; display: flex; flex-direction: column; gap: 24px; }
.yan-foto { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.kart { background: var(--fildisi); padding: 30px; display: flex; flex-direction: column; gap: 20px; }
.kart .son { border-bottom: 1px solid var(--cizgi); }
.harita { align-self: flex-start; font-size: 15px; }
.ilgili { border-bottom: 1px solid var(--cizgi); }
.ilgili-satir h3 { font-size: clamp(24px, 2.2vw, 32px); }
@media (max-width: 1000px) {
  .govde { grid-template-columns: minmax(0, 1fr); }
  .yan { position: static; }
}
</style>
