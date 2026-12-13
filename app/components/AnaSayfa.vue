<script setup lang="ts">
import alanlar from '~~/icerik/alanlar.json'
import { site, telBag } from '~/data/site'

const { ic, ui, dil, yol, f } = useIc()
const a = ui.ana

const sonuclar = (['zirkonyum', 'kompozit', 'kanal'] as const)
  .filter(k => ic.vakalar[k]?.length)
  .map(k => ({ ad: a.sonucSekme[k] as string, v: ic.vakalar[k]![0]! }))
const secili = ref(0)

const saatler = Object.entries(a.saatKart as Record<string, { ad: string, kisa: string }>)
  .map(([id, k]) => ({ ...k, yol: yol('niyet', id) }))
  .filter(k => k.yol) as { ad: string, kisa: string, yol: string }[]

// Ana sayfada yalnızca kliniğe en yakın altı semt görünür.
// Dar dillerde (yalnızca birkaç bölge sayfası olan diller) o dilin bölgeleri görünür.
const yakin = ((alanlar.darDiller as string[]).includes(dil) ? alanlar.darBolgeler : alanlar.anaSayfa as string[]).filter(s => yol('bolge', s)).map(s => ({ ad: alanAd(ic, s), yol: yol('bolge', s)! }))
const acilYol = yol('niyet', 'emergency-dentist-istanbul')
const ingilizceYol = yol('niyet', 'english-speaking-dentist-istanbul')
const yurtYol = yol('niyet', 'dental-treatment-in-istanbul')

useSayfaBasi({
  baslik: a.baslik,
  aciklama: a.aciklama,
  tur: 'ana',
  sema: [hekimSema(), siteSema(dil), sssSema(a.sorular)],
})
</script>

<template>
  <div>
    <!-- Giriş -->
    <section class="z-mavi">
      <div class="w bol-54 giris-b">
        <div class="yigin a28">
          <p class="etiket">{{ a.etiket }}</p>
          <h1 class="b1">{{ a.h1 }}</h1>
          <p class="giris soluk" style="max-width: 580px">{{ a.giris }}</p>
          <div class="dugmeler">
            <WaDugme :etiket="a.waRontgen" buyuk />
            <a :href="telBag" class="btn btn-cizgi" data-track="telefon">{{ f(ui.ortak.ara) }}</a>
          </div>
          <p class="guven">{{ f(a.guven) }}</p>
        </div>
        <div class="cerceve">
          <img src="/img/iki-hekim.webp" :alt="a.fotoAlt" width="1161" height="978" fetchpriority="high">
          <p>{{ a.fotoYazi }}</p>
        </div>
      </div>
    </section>

    <!-- Üç güç -->
    <section class="z-lacivert">
      <div class="w uc bolum-k">
        <div v-for="(g, i) in a.guc" :key="g.h" class="direk">
          <p class="srf rakam" :class="{ sozcuk: g.rakam.length > 3 }"><i v-if="i === 2">{{ g.rakam }}</i><template v-else>{{ g.rakam }}</template></p>
          <h2 class="b4">{{ g.h }}</h2>
          <p class="soluk">{{ g.p }}</p>
        </div>
      </div>
    </section>

    <!-- Sorun → cevap -->
    <section class="w bolum">
      <div class="iki" style="align-items: end; margin-bottom: clamp(36px, 4vw, 64px)">
        <div class="yigin a20">
          <p class="etiket">{{ a.tedaviEtiket }}</p>
          <h2 class="b2">{{ a.tedaviH }}</h2>
        </div>
        <p class="soluk giris" style="max-width: 500px">{{ a.tedaviP }}</p>
      </div>
      <div style="border-bottom: 1px solid var(--cizgi)">
        <NuxtLink v-for="t in ic.tedaviler" :key="t.id" :to="yol('tedavi', t.id)!" class="satir">
          <h3>{{ t.sorun }}</h3><p>{{ t.kisa }}</p><span>{{ t.ad }}</span>
        </NuxtLink>
        <NuxtLink v-if="acilYol" :to="acilYol" class="satir">
          <h3>{{ a.acilH }}</h3><p>{{ f(a.acilP) }}</p><span>{{ a.acilBag }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Sonuçlar -->
    <section class="z-lacivert">
      <div class="w bolum bol-46" style="align-items: center">
        <div class="yigin a20">
          <p class="etiket">{{ a.sonucEtiket }}</p>
          <h2 class="b2">{{ a.sonucH }}</h2>
          <div class="sekmeler" role="tablist">
            <button v-for="(s, i) in sonuclar" :key="s.ad" type="button" role="tab" :aria-selected="secili === i" :class="{ secili: secili === i }" @click="secili = i">{{ s.ad }}</button>
          </div>
          <div class="vaka-yazi">
            <h3 class="b4">{{ sonuclar[secili]!.v.baslik }}</h3>
            <p class="soluk" style="margin-top: 10px; max-width: 440px">{{ sonuclar[secili]!.v.metin }}</p>
          </div>
          <p class="soluk" style="font-size: 14px">{{ a.sonucIpucu }}</p>
        </div>
        <OnceSonra :key="secili" :once="sonuclar[secili]!.v.once" :sonra="sonuclar[secili]!.v.sonra" :aciklama="sonuclar[secili]!.v.baslik" />
      </div>
    </section>

    <!-- Hekimler -->
    <section class="w bolum">
      <div class="yigin a20" style="max-width: 900px; margin-bottom: clamp(36px, 4vw, 64px)">
        <p class="etiket">{{ a.hekimEtiket }}</p>
        <h2 class="b2">{{ a.hekimH }}</h2>
      </div>
      <div class="iki">
        <article class="yigin a20">
          <img src="/img/devrim-masa.webp" alt="Dr. Dt. Devrim Biriken Sipahi" class="portre" width="1400" height="1027" loading="lazy">
          <h3 class="b3">Dr. Dt. Devrim Biriken Sipahi</h3>
          <p class="etiket">{{ a.devrimUnvan }}</p>
          <p class="soluk" style="max-width: 520px">{{ a.devrimP }}</p>
        </article>
        <article class="yigin a20">
          <img :src="site.eksik.ekinPortre || '/img/ekin-sipahi.webp'" alt="Dt. Ekin Sipahi" class="portre" width="800" height="800" loading="lazy">
          <h3 class="b3">Dt. Ekin Sipahi</h3>
          <p class="etiket">{{ a.ekinUnvan }}</p>
          <p class="soluk" style="max-width: 520px">{{ a.ekinP }}</p>
        </article>
      </div>
      <p style="margin-top: 36px"><NuxtLink :to="yol('hekimler')!" class="alt-cizgi">{{ a.hekimBag }}</NuxtLink></p>
    </section>

    <!-- Saatler: acil, gece, hafta sonu, pazar -->
    <section class="z-fildisi">
      <div class="w bolum">
        <div class="iki" style="align-items: end; margin-bottom: clamp(32px, 4vw, 56px)">
          <div class="yigin a20">
            <p class="etiket">{{ a.saatEtiket }}</p>
            <h2 class="b2">{{ f(a.saatH) }}</h2>
          </div>
          <p class="soluk giris" style="max-width: 480px">{{ f(a.saatP) }}</p>
        </div>
        <div v-if="saatler.length" class="dort">
          <NuxtLink v-for="s in saatler" :key="s.yol" :to="s.yol" class="saat">
            <h3 class="b4">{{ s.ad }}</h3>
            <p class="soluk">{{ s.kisa }}</p>
            <span>{{ ui.ortak.devami }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Yorumlar -->
    <section class="w bolum bol-46" style="align-items: start">
      <div class="yigin a20">
        <p class="etiket">{{ a.yorumEtiket }}</p>
        <p class="srf puan">{{ site.puan.deger }}</p>
        <p class="soluk giris">{{ f(a.yorumP) }}</p>
        <div><a :href="site.harita" target="_blank" rel="noopener" class="btn btn-cizgi-koyu" data-track="harita">{{ a.yorumBag }}</a></div>
      </div>
      <div v-if="site.eksik.yorumlar.length">
        <figure v-for="y in site.eksik.yorumlar" :key="y.metin" class="yorum">
          <p class="srf">{{ y.metin }}</p>
          <figcaption>{{ y.ad }}, {{ a.yorumKaynak }}</figcaption>
        </figure>
      </div>
      <div v-else class="yigin a20">
        <img src="/img/bekleme-salonu.webp" :alt="a.salonAlt" class="salon" width="900" height="1200" loading="lazy">
      </div>
    </section>

    <!-- Ulaşım -->
    <section class="z-lacivert-2">
      <div class="w bolum iki" style="align-items: center">
        <div class="yigin a28">
          <p class="etiket">{{ a.ziyaretEtiket }}</p>
          <h2 class="b2">{{ a.ziyaretH }}</h2>
          <div style="border-bottom: 1px solid rgb(255 255 255 / 0.2)">
            <div v-for="z in a.ziyaret" :key="z[0]" class="kunye"><span class="soluk">{{ z[0] }}</span><span>{{ z[1].includes('148') ? site.adres.tam : f(z[1]) }}</span></div>
          </div>
          <div class="dugmeler">
            <a :href="site.harita" target="_blank" rel="noopener" class="btn btn-acik" data-track="harita">{{ ui.ortak.harita }}</a>
            <WaDugme :etiket="a.yolSor" :konu="a.yolSorKonu" />
          </div>
        </div>
        <img src="/img/devrim-muayene.webp" :alt="a.ziyaretFotoAlt" class="ulasim-foto" width="1400" height="1208" loading="lazy">
      </div>
    </section>

    <!-- Yakın semtler + yurt dışı -->
    <!-- Bölge sayfası olmayan dillerde (alanlar.kanitliBolgeler) yakın semtler sütunu çıkmaz -->
    <section class="w bolum" :class="{ iki: yakin.length }">
      <div v-if="yakin.length" class="yigin a20">
        <p class="etiket">{{ a.yakinEtiket }}</p>
        <h2 class="b3">{{ a.yakinH }}</h2>
        <p class="semtler">
          <NuxtLink v-for="s in yakin" :key="s.yol" :to="s.yol" class="alt-cizgi">{{ s.ad }}</NuxtLink>
        </p>
        <p v-if="ingilizceYol"><NuxtLink :to="ingilizceYol" class="alt-cizgi">{{ ic.niyetler.find(n => n.id === 'english-speaking-dentist-istanbul')!.ad }}</NuxtLink></p>
      </div>
      <div class="yigin a20">
        <p class="etiket">{{ a.yurtEtiket }}</p>
        <h2 class="b3">{{ a.yurtH }}</h2>
        <p class="soluk" style="max-width: 520px">{{ a.yurtP }}</p>
        <div class="dugmeler">
          <WaDugme :etiket="a.yurtWa" :konu="a.yurtKonu" />
          <NuxtLink v-if="yurtYol" :to="yurtYol" class="btn btn-cizgi-koyu">{{ a.yurtBag }}</NuxtLink>
        </div>
        <p v-if="!yakin.length && ingilizceYol"><NuxtLink :to="ingilizceYol" class="alt-cizgi">{{ ic.niyetler.find(n => n.id === 'english-speaking-dentist-istanbul')!.ad }}</NuxtLink></p>
      </div>
    </section>

    <!-- Sorular -->
    <section class="z-fildisi">
      <div class="w bolum bol-46">
        <div class="yigin a20">
          <p class="etiket">{{ a.sssEtiket }}</p>
          <h2 class="b2">{{ a.sssH }}</h2>
        </div>
        <SoruListesi :sorular="a.sorular" />
      </div>
    </section>

    <KapanisCagri />
  </div>
</template>

<style scoped>
.giris-b { padding-top: clamp(32px, 5vw, 72px); padding-bottom: clamp(64px, 8vw, 128px); }
.guven { font-size: 14.5px; color: #E3F0FA; letter-spacing: 0.02em; }
.cerceve { position: relative; padding: 0 0 22px 22px; }
.cerceve::before { content: ""; position: absolute; left: 0; bottom: 0; right: 22px; top: 22px; border: 1px solid var(--altin); }
.cerceve img { position: relative; width: 100%; aspect-ratio: 6 / 5.4; object-fit: cover; object-position: center 30%; }
.cerceve p { position: relative; margin-top: 12px; font-size: 13.5px; color: #E3F0FA; letter-spacing: 0.03em; }
.direk { border-top: 1px solid var(--altin); padding-top: 26px; display: flex; flex-direction: column; gap: 14px; }
.rakam { font-size: clamp(64px, 7vw, 112px); line-height: 0.9;; min-height: 0.9em; display: flex; align-items: flex-end; }
/* Sayı yerine sözcük (Implant, Импланты, Implantat): sütuna sığması için küçülür, taban çizgisi aynı kalır. */
.rakam.sozcuk { min-height: calc(clamp(64px, 7vw, 112px) * 0.9); font-size: clamp(40px, 4.3vw, 66px); line-height: 1; }
.sekmeler { display: flex; flex-wrap: wrap; gap: 8px 28px; }
.sekmeler button { padding: 0 0 8px; border: 0; border-bottom: 1px solid transparent; background: transparent; color: #A9B8C8; font: inherit; font-size: 15.5px; font-weight: 600; letter-spacing: 0.03em; cursor: pointer; }
.sekmeler button:hover { color: #fff; }
.sekmeler button.secili { color: #fff; border-bottom-color: var(--altin); }
.vaka-yazi { border-top: 1px solid rgb(255 255 255 / 0.2); padding-top: 22px; }
.portre { width: 100%; aspect-ratio: 4 / 3.6; object-fit: cover; object-position: center 22%; }
.saat { display: flex; flex-direction: column; gap: 12px; border-top: 1px solid var(--lacivert); padding-top: 22px; text-decoration: none; color: var(--murekkep); }
.saat span { font-size: 13.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--mavi); }
.saat:hover h3 { color: var(--mavi); }
.puan { font-size: clamp(110px, 13vw, 200px); line-height: 0.85; }
.yorum { border-top: 1px solid var(--cizgi); padding: 30px 0; }
.yorum p { font-size: clamp(22px, 2.2vw, 30px); line-height: 1.3; font-style: italic; }
.yorum figcaption { margin-top: 14px; font-size: 14px; font-weight: 600; color: var(--soluk); }
.salon { width: 100%; aspect-ratio: 5 / 4; object-fit: cover; }
.ulasim-foto { width: 100%; aspect-ratio: 5 / 4.4; object-fit: cover; }
.semtler { display: flex; flex-wrap: wrap; gap: 14px 28px; }
</style>
