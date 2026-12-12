// Bölge (ilçe / semt) sayfaları: icerik/alanlar.json'daki kayıt + o dilin şablonu ve yol tarifi → Sayfa.
// Elle yazılmış sayfalar (bolge.ozel) olduğu gibi kullanılır; diğerleri şablondan çıkar.
import alanlar from '~~/icerik/alanlar.json'
import type { Icerik, Sayfa, BolgeSablon } from '~/data/tip'

interface Alan { slug: string, konum: number[], komsu?: string[], ilce?: string, genis?: boolean }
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

function sablondan(ic: Icerik, s: BolgeSablon, a: Alan, sira: number): Sayfa {
  const yer = ic.bolge.yer[a.slug]!
  const km = String(alanKm(a)).replace('.', ic.dil === 'en' ? '.' : ',')
  const d = { ad: yer.ad, km, ilce: a.ilce ? alanAd(ic, a.ilce) : '', yol: yer.yol, kisa: yer.kisa }
  const f = (m: string) => doldur(m, d)
  const bolumler = s.bolumler.map(b => ({ h: f(b.h), p: b.p?.map(f), liste: b.liste?.map(f) }))
  if (a.ilce && s.semtNot && bolumler[0]?.p) bolumler[0].p = [f(s.semtNot) + ' ' + bolumler[0].p[0], ...bolumler[0].p.slice(1)]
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

export function bolgeSayfasi(ic: Icerik, slug: string): Sayfa | undefined {
  const a = hepsi.get(slug)
  if (!a) return undefined
  const ozel = ic.bolge.ozel[slug]
  if (ozel) return { ...ozel, id: slug, slug }
  if (!ic.bolge.yer[slug]) return undefined
  return sablondan(ic, ic.bolge.sablon, a, [...hepsi.keys()].indexOf(slug))
}

export function haftasonuSayfasi(ic: Icerik, slug: string): Sayfa | undefined {
  const a = hepsi.get(slug)
  if (!a || !ic.haftasonu || !ic.bolge.yer[slug] && !ic.bolge.ozel[slug]) return undefined
  const yer = ic.bolge.yer[slug]
  if (!yer) return undefined
  return sablondan(ic, ic.haftasonu.sablon, a, [...hepsi.keys()].indexOf(slug) + 1)
}

/**
 * Bir bölge sayfasının altındaki bağlantılar: yalnızca kendi çevresi (bütün bölgeler tek sayfada listelenmez).
 * İlçe → kendi semtleri + komşu ilçeler; semt → ilçesi + aynı ilçedeki diğer semtler.
 */
export function bolgeKomsulari(slug: string): string[] {
  const a = hepsi.get(slug)
  if (!a) return []
  if (!a.ilce) {
    const kendi = semtler.filter(s => s.ilce === slug).map(s => s.slug).slice(0, 4)
    return [...kendi, ...(a.komsu ?? [])].slice(0, 7)
  }
  const kardes = semtler.filter(s => s.ilce === a.ilce && s.slug !== slug).map(s => s.slug).slice(0, 4)
  const ust = hepsi.get(a.ilce)
  return [a.ilce, ...kardes, ...(ust?.komsu ?? []).slice(0, 2)].slice(0, 6)
}
