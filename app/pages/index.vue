<script setup lang="ts">
import { site, telBag } from '~/data/site'
import { tedaviler } from '~/data/tedaviler'
import { semtler } from '~/data/semtler'
import { vakalar } from '~/data/tip'
import type { Soru } from '~/data/tip'

const sorular: Soru[] = [
  { s: 'My case is difficult. Should I still come?', c: 'Yes. Difficult cases are looked at by both dentists, and the plan is made on a digital scan. Send us your X-ray first if you like.' },
  { s: 'Will I be without teeth while an implant heals?', c: 'No. You wear temporary teeth during the healing period.' },
  { s: 'Are you open on Sundays and in the evening?', c: `Yes. The clinic is open every day from ${site.saat.acilis} to ${site.saat.kapanis}, Sundays included.` },
  { s: 'Do the dentists speak English?', c: 'Yes. Dt. Ekin Sipahi speaks English and talks to you directly, without an interpreter.' },
  { s: 'I live abroad. How do we start?', c: 'On WhatsApp. Send your X-ray and we tell you what the visit would be for.' },
]

const sonuclar = [
  { ad: 'Zirconia crowns', v: vakalar.zirkonyum![0]! },
  { ad: 'Composite veneers', v: vakalar.kompozit![0]! },
  { ad: 'Root canal', v: vakalar.kanal![0]! },
]
const secili = ref(0)

const saatler = [
  { ad: 'Tooth pain today', yol: '/emergency-dentist-istanbul/', kisa: 'Call or write first. We tell you when to come.' },
  { ad: 'Open until 23:00', yol: '/dentist-open-late-istanbul/', kisa: 'Every treatment is done in the evening too.' },
  { ad: 'Saturday and Sunday', yol: '/weekend-dentist-istanbul/', kisa: 'Both dentists are in. The laboratory works as well.' },
  { ad: 'Sundays', yol: '/dentist-open-sunday-istanbul/', kisa: 'Most Sunday patients come with pain.' },
]

useSayfaBasi({
  baslik: 'Dt. Ekin Sipahi | Family Dental Clinic in Şişli, Istanbul',
  aciklama: '35 years of experience joined with digital implantology. Dt. Ekin Sipahi and Dr. Dt. Devrim Biriken Sipahi plan every case together in Şişli, Istanbul. Open every day 07:00–23:00.',
  yol: '/',
  sema: [hekimSema(), siteSema(), sssSema(sorular)],
})
</script>

<template>
  <div>
    <!-- Giriş -->
    <section class="z-mavi">
      <div class="w bol-54 giris-b">
        <div class="yigin a28">
          <p class="etiket">A family clinic, two generations</p>
          <h1 class="b1">Thirty-five years of experience, joined with digital implantology.</h1>
          <p class="giris soluk" style="max-width: 580px">Whatever state your teeth are in, come and let us look. Dr. Dt. Devrim Biriken Sipahi and Dt. Ekin Sipahi plan every case together, and for almost every case there is a way forward.</p>
          <div class="dugmeler">
            <WaDugme etiket="Send us your X-ray on WhatsApp" buyuk />
            <a :href="telBag" class="btn btn-cizgi" data-track="telefon">Call {{ site.telefonGorunen }}</a>
          </div>
          <p class="guven">{{ site.puan.deger }} on Google from {{ site.puan.sayi }} reviews · English spoken · Open every day {{ site.saat.acilis }}–{{ site.saat.kapanis }}</p>
        </div>
        <div class="cerceve">
          <img src="/img/iki-hekim.webp" alt="Dr. Dt. Devrim Biriken Sipahi and Dt. Ekin Sipahi treating a patient together" width="1161" height="978" fetchpriority="high">
          <p>Mother and son at work in the clinic in Şişli.</p>
        </div>
      </div>
    </section>

    <!-- Üç güç -->
    <section class="z-lacivert">
      <div class="w uc bolum-k">
        <div class="direk">
          <p class="srf rakam">35</p>
          <h2 class="b4">years in practice</h2>
          <p class="soluk">Dr. Dt. Devrim Biriken Sipahi has been treating patients for 35 years. Experience is what tells us which treatment a tooth needs, and which it does not.</p>
        </div>
        <div class="direk">
          <p class="srf rakam">3D</p>
          <h2 class="b4">digital dentistry</h2>
          <p class="soluk">Impressions are taken with an intraoral 3D scanner. Implants and crowns are planned on the scan before anything is done in your mouth.</p>
        </div>
        <div class="direk">
          <p class="srf rakam"><i>Implant</i></p>
          <h2 class="b4">implantology</h2>
          <p class="soluk">Dt. Ekin Sipahi trained further in oral implantology. During healing you wear temporary teeth, so you are not left with a gap.</p>
        </div>
      </div>
    </section>

    <!-- Sorun → cevap -->
    <section class="w bolum">
      <div class="iki" style="align-items: end; margin-bottom: clamp(36px, 4vw, 64px)">
        <div class="yigin a20">
          <p class="etiket">What we treat</p>
          <h2 class="b2">You bring the problem. We have the means to solve it.</h2>
        </div>
        <p class="soluk giris" style="max-width: 500px">Surgery, restoration and aesthetics are done in the same clinic, by the same two dentists. An orthodontist, a surgeon and a periodontist work with us as well.</p>
      </div>
      <div style="border-bottom: 1px solid var(--cizgi)">
        <NuxtLink v-for="t in tedaviler" :key="t.slug" :to="`/treatments/${t.slug}/`" class="satir">
          <h3>{{ t.sorun }}</h3><p>{{ t.kisa }}</p><span>{{ t.ad }}</span>
        </NuxtLink>
        <NuxtLink to="/emergency-dentist-istanbul/" class="satir">
          <h3>Pain that cannot wait</h3><p>The clinic is open every day from {{ site.saat.acilis }} to {{ site.saat.kapanis }}, Sundays included.</p><span>Open today</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Sonuçlar -->
    <section class="z-lacivert">
      <div class="w bolum bol-46" style="align-items: center">
        <div class="yigin a20">
          <p class="etiket">Results</p>
          <h2 class="b2">The work speaks for itself.</h2>
          <div class="sekmeler" role="tablist">
            <button v-for="(s, i) in sonuclar" :key="s.ad" type="button" role="tab" :aria-selected="secili === i" :class="{ secili: secili === i }" @click="secili = i">{{ s.ad }}</button>
          </div>
          <div class="vaka-yazi">
            <h3 class="b4">{{ sonuclar[secili]!.v.baslik }}</h3>
            <p class="soluk" style="margin-top: 10px; max-width: 440px">{{ sonuclar[secili]!.v.metin }}</p>
          </div>
          <p class="soluk" style="font-size: 14px">Drag the line across the photograph.</p>
        </div>
        <OnceSonra :key="secili" :once="sonuclar[secili]!.v.once" :sonra="sonuclar[secili]!.v.sonra" :aciklama="sonuclar[secili]!.v.baslik" />
      </div>
    </section>

    <!-- Hekimler -->
    <section class="w bolum">
      <div class="yigin a20" style="max-width: 900px; margin-bottom: clamp(36px, 4vw, 64px)">
        <p class="etiket">The dentists</p>
        <h2 class="b2">Two generations look at every case.</h2>
      </div>
      <div class="iki">
        <article class="yigin a20">
          <img src="/img/devrim-masa.webp" alt="Dr. Dt. Devrim Biriken Sipahi" class="portre" width="1400" height="1027" loading="lazy">
          <h3 class="b3">Dr. Dt. Devrim Biriken Sipahi</h3>
          <p class="etiket">Dentist, 35 years in practice</p>
          <p class="soluk" style="max-width: 520px">The clinic carries her name and works by her rule: do only the treatment the tooth needs. Prosthetics, composite veneers, root canal treatment and difficult extractions are her daily work.</p>
        </article>
        <article class="yigin a20">
          <img :src="site.eksik.ekinPortre || '/img/ekin-sipahi.webp'" alt="Dt. Ekin Sipahi" class="portre" width="800" height="800" loading="lazy">
          <h3 class="b3">Dt. Ekin Sipahi</h3>
          <p class="etiket">Dentist, oral implantology</p>
          <p class="soluk" style="max-width: 520px">Implants, surgical procedures and teeth made with a fully digital workflow. He speaks English and talks to patients from abroad himself.</p>
        </article>
      </div>
      <p style="margin-top: 36px"><NuxtLink to="/dentists/" class="alt-cizgi">More about the two dentists</NuxtLink></p>
    </section>

    <!-- Saatler: acil, gece, hafta sonu, pazar -->
    <section class="z-fildisi">
      <div class="w bolum">
        <div class="iki" style="align-items: end; margin-bottom: clamp(32px, 4vw, 56px)">
          <div class="yigin a20">
            <p class="etiket">When you need us</p>
            <h2 class="b2">Open from {{ site.saat.acilis }} to {{ site.saat.kapanis }}, every day.</h2>
          </div>
          <p class="soluk giris" style="max-width: 480px">Evenings, Saturdays, Sundays and public holidays have the same hours. We are closed overnight, from {{ site.saat.kapanis }} to {{ site.saat.acilis }}.</p>
        </div>
        <div class="dort">
          <NuxtLink v-for="s in saatler" :key="s.yol" :to="s.yol" class="saat">
            <h3 class="b4">{{ s.ad }}</h3>
            <p class="soluk">{{ s.kisa }}</p>
            <span>Read more</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Yorumlar -->
    <section class="w bolum bol-46" style="align-items: start">
      <div class="yigin a20">
        <p class="etiket">What patients say</p>
        <p class="srf puan">{{ site.puan.deger }}</p>
        <p class="soluk giris">Average of {{ site.puan.sayi }} reviews of our clinic on Google.</p>
        <div><a :href="site.harita" target="_blank" rel="noopener" class="btn btn-cizgi-koyu" data-track="harita">Read them on Google</a></div>
      </div>
      <div v-if="site.eksik.yorumlar.length">
        <figure v-for="y in site.eksik.yorumlar" :key="y.metin" class="yorum">
          <p class="srf">{{ y.metin }}</p>
          <figcaption>{{ y.ad }}, Google review</figcaption>
        </figure>
      </div>
      <div v-else class="yigin a20">
        <img src="/img/bekleme-salonu.webp" alt="Waiting lounge of the clinic" class="salon" width="900" height="1200" loading="lazy">
      </div>
    </section>

    <!-- Ulaşım -->
    <section class="z-lacivert-2">
      <div class="w bolum iki" style="align-items: center">
        <div class="yigin a28">
          <p class="etiket">Visit</p>
          <h2 class="b2">In the centre of Şişli, five minutes from the metro.</h2>
          <div style="border-bottom: 1px solid rgb(255 255 255 / 0.2)">
            <div class="kunye"><span class="soluk">Hours</span><span>Every day, {{ site.saat.acilis }} to {{ site.saat.kapanis }}</span></div>
            <div class="kunye"><span class="soluk">Address</span><span>Abide-i Hürriyet Cd. No:148, 4th floor, Şişli</span></div>
            <div class="kunye"><span class="soluk">Metro</span><span>M2, Şişli-Mecidiyeköy. Two stops from Taksim.</span></div>
            <div class="kunye"><span class="soluk">By car</span><span>Parking in front of the building. Lift inside.</span></div>
          </div>
          <div class="dugmeler">
            <a :href="site.harita" target="_blank" rel="noopener" class="btn btn-acik" data-track="harita">Open in Google Maps</a>
            <WaDugme etiket="Ask for directions" konu="directions to the clinic" />
          </div>
        </div>
        <img src="/img/devrim-muayene.webp" alt="Dr. Dt. Devrim Biriken Sipahi examining a patient in the clinic" class="ulasim-foto" width="1400" height="1208" loading="lazy">
      </div>
    </section>

    <!-- Yakın semtler + yurt dışı -->
    <section class="w bolum iki">
      <div class="yigin a20">
        <p class="etiket">In Istanbul</p>
        <h2 class="b3">An English-speaking dentist close to where you are staying.</h2>
        <p class="semtler">
          <NuxtLink v-for="s in semtler.slice(0, 6)" :key="s.slug" :to="`/dentist/${s.slug}/`" class="alt-cizgi">{{ s.ad }}</NuxtLink>
        </p>
        <p><NuxtLink to="/english-speaking-dentist-istanbul/" class="alt-cizgi">English-speaking dentist in Istanbul</NuxtLink></p>
      </div>
      <div class="yigin a20">
        <p class="etiket">From abroad</p>
        <h2 class="b3">Travelling to Istanbul for treatment.</h2>
        <p class="soluk" style="max-width: 520px">Patients come to us from Canada, the United Kingdom, Russia and France. We study your X-ray first, so you know what the visit is for before you book a flight.</p>
        <div class="dugmeler">
          <WaDugme etiket="Send your X-ray" konu="treatment for a patient coming from abroad" />
          <NuxtLink to="/dental-treatment-in-istanbul/" class="btn btn-cizgi-koyu">How it works</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Sorular -->
    <section class="z-fildisi">
      <div class="w bolum bol-46">
        <div class="yigin a20">
          <p class="etiket">Questions</p>
          <h2 class="b2">Asked every day.</h2>
        </div>
        <SoruListesi :sorular="sorular" />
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
.rakam { font-size: clamp(64px, 7vw, 112px); line-height: 0.9; }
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
