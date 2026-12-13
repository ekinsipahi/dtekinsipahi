// Bölge (ilçe / semt) sayfaları: icerik/alanlar.json'daki kayıt + o dilin şablonu ve yol tarifi → Sayfa.
// Elle yazılmış sayfalar (bolge.ozel) olduğu gibi kullanılır; diğerleri şablondan çıkar.
import alanlar from '~~/icerik/alanlar.json'
import type { Icerik, Sayfa, BolgeSablon, Yer, YerKonuAile } from '~/data/tip'

interface Alan { slug: string, konum: number[], ilce?: string, genis?: boolean }
const ilceler = alanlar.ilceler as Alan[]
const semtler = alanlar.semtler as Alan[]
const hepsi = new Map<string, Alan>([...ilceler, ...semtler].map(a => [a.slug, a]))

export const alanBul = (slug: string) => hepsi.get(slug)

/** Kliniğe kuş uçuşu km, 0,5'e yuvarlı (en az 0,5). */
export function alanKm(a: Alan): number {
  const [lat1, lng1] = alanlar.klinik as [number, number]
  const [lat2, lng2] = a.konum as [number, number]
  const r = Math.PI / 180
  const h = Math.sin((lat2 - lat1) * r / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin((lng2 - lng1) * r / 2) ** 2
  return Math.max(0.5, Math.round(6371 * 2 * Math.asin(Math.sqrt(h)) * 2) / 2)
}

/** Yerin o dildeki adı. */
export function alanAd(ic: Icerik, slug: string): string {
  return ic.bolge.ozel[slug]?.ad ?? ic.bolge.yer[slug]?.ad ?? slug
}

const FOTO = ['/img/devrim-muayene.webp', '/img/bekleme-salonu.webp']

function sablondan(ic: Icerik, s: BolgeSablon, a: Alan, sira: number, yer: Yer = ic.bolge.yer[a.slug]!): Sayfa {
  const km = String(alanKm(a)).replace('.', ic.dil === 'en' ? '.' : ',')
  // Dar dillerde ilçenin adı içerikte olmayabilir: o zaman semt notu yazılmaz (adres parçası metne düşmesin).
  const ilceAd = a.ilce ? (ic.bolge.ozel[a.ilce]?.ad ?? ic.bolge.yer[a.ilce]?.ad ?? '') : ''
  // terim: o bölgede gerçekten aranan sözcük (Search Console verisi): "dişçi", "diş hekimi" ya da "diş kliniği".
  const terim = yer.terim ?? ''
  const Terim = terim.split(' ').map(w => w.charAt(0).toLocaleUpperCase(ic.dil) + w.slice(1)).join(' ')
  const d = { ad: yer.ad, km, ilce: ilceAd, yol: yer.yol, kisa: yer.kisa, terim, Terim }
  const f = (m: string) => doldur(m, d)
  const bolumler = s.bolumler.map(b => ({ h: f(b.h), p: b.p?.map(f), liste: b.liste?.map(f) }))
  if (ilceAd && s.semtNot && bolumler[0]?.p) bolumler[0].p = [f(s.semtNot) + ' ' + bolumler[0].p[0], ...bolumler[0].p.slice(1)]
  const foto = FOTO[sira % FOTO.length]!
  return {
    id: a.slug, slug: a.slug, ad: yer.ad,
    baslik: f(s.baslik), aciklama: f(s.aciklama), h1: f(s.h1), giris: f(s.giris), konu: f(s.konu),
    ozet: s.ozet.map(([x, y]) => [f(x), f(y)] as [string, string]),
    foto: { src: foto, alt: foto.includes('salon') ? ic.ui.ana.salonAlt : ic.ui.ana.ziyaretFotoAlt },
    bolumler,
    sorular: s.sorular.map(q => ({ s: f(q.s), c: f(q.c) })),
  }
}

/** O yerde gerçekten aranan ifadeler için ek sorular (icerik/<dil>/yerarama.json; yalnızca verisi olan yerler). */
function yerSorulari(ic: Icerik, a: Alan, ad: string) {
  const ya = ic.yerarama
  const km = String(alanKm(a)).replace('.', ic.dil === 'en' ? '.' : ',')
  return (ya?.yerler[a.slug] ?? []).map((id) => {
    const k = ya!.kumeler[id]!
    return { s: doldur(k.s, { ad, km }), c: doldur(a.slug === 'sisli' && k.cIc ? k.cIc : k.c, { ad, km }) }
  })
}

export function bolgeSayfasi(ic: Icerik, slug: string): Sayfa | undefined {
  const a = hepsi.get(slug)
  if (!a) return undefined
  const ozel = ic.bolge.ozel[slug]
  if (ozel) return { ...ozel, id: slug, slug, sorular: [...ozel.sorular, ...yerSorulari(ic, a, ozel.ad)] }
  if (!ic.bolge.yer[slug]) return undefined
  const s = sablondan(ic, ic.bolge.sablon, a, [...hepsi.keys()].indexOf(slug))
  return { ...s, sorular: [...s.sorular, ...yerSorulari(ic, a, s.ad)] }
}

/** "<aile>/<yer>" kimliğinden yer × konu ailesi ve yer. */
export function yerKonuBul(ic: Icerik, kimlik: string): { aile: YerKonuAile, slug: string } | undefined {
  const [aileId, slug] = kimlik.split('/')
  const aile = ic.yerkonu?.aileler.find(x => x.id === aileId)
  return aile && slug ? { aile, slug } : undefined
}

/** Yer × konu sayfası (ör. Halkalı implant, Sarıyer acil dişçi): ailenin şablonu + yerin adı ve yol tarifi. */
export function yerKonuSayfasi(ic: Icerik, kimlik: string): Sayfa | undefined {
  const b = yerKonuBul(ic, kimlik)
  const a = b && hepsi.get(b.slug)
  if (!b || !a) return undefined
  const sira = [...hepsi.keys()].indexOf(b.slug)
  const ozel = b.aile.ozel?.[b.slug]
  if (ozel) return { ...ozel, id: kimlik, slug: b.slug }
  if (!(b.slug in b.aile.yerler)) return undefined
  const yer = { ...ic.bolge.yer[b.slug], ...b.aile.yerler[b.slug] } as Yer
  if (!yer.ad || !yer.yol || !yer.kisa) return undefined
  return { ...sablondan(ic, b.aile.sablon, a, sira, yer), id: kimlik }
}

/** Bir yerin yayındaki konu sayfaları (bölge sayfası yalnızca kendi yerinin konu sayfalarına bağlanır). */
export function yerinKonulari(ic: Icerik, slug: string): { aile: YerKonuAile, kimlik: string }[] {
  return (ic.yerkonu?.aileler ?? []).filter(x => slug in x.yerler || !!x.ozel?.[slug]).map(aile => ({ aile, kimlik: `${aile.id}/${slug}` }))
}

export function haftasonuSayfasi(ic: Icerik, slug: string): Sayfa | undefined {
  const a = hepsi.get(slug)
  if (!a || !ic.haftasonu || !ic.bolge.yer[slug] && !ic.bolge.ozel[slug]) return undefined
  const yer = ic.bolge.yer[slug]
  if (!yer) return undefined
  return sablondan(ic, ic.haftasonu.sablon, a, [...hepsi.keys()].indexOf(slug) + 1)
}
