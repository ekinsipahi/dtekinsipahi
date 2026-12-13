// Dil ve içerik: adresin ilk parçasından dil bulunur, o dilin içeriği (icerik/<dil>/*.json) yüklenir.
// Bileşenler useIc() ile içeriğe, o dildeki bağlantılara (yol) ve yer tutucu doldurmaya (f) ulaşır.
import type { InjectionKey } from 'vue'
import rotaHam from '~/data/rota.json'
import alanlar from '~~/icerik/alanlar.json'
import { site } from '~/data/site'
import type { Icerik, RotaKaydi, Sayfa } from '~/data/tip'

export const rota = rotaHam as RotaKaydi[]
export const DILLER = alanlar.diller as string[]
const adresten = new Map(rota.map(r => [r.u, r]))
const anahtardan = new Map(rota.map(r => [`${r.d}|${r.t}|${r.i}`, r.u]))

export function duzYol(yol: string): string {
  const y = yol.split('?')[0]!.split('#')[0]!
  return y.endsWith('/') ? y : y + '/'
}

/** Adres → rota kaydı (yoksa undefined: 404). */
export function rotaBul(yol: string): RotaKaydi | undefined {
  return adresten.get(duzYol(yol))
}

/** Adresin dili: /tr/…, /ru/… ; önek yoksa İngilizce. */
export function dilBul(yol: string): string {
  const ilk = yol.split('/')[1] ?? ''
  return ilk !== 'en' && DILLER.includes(ilk) ? ilk : 'en'
}

/** Aynı sayfanın diğer dillerdeki adresleri (hreflang ve dil değiştirici). */
export function ceviriler(t: string, i: string): RotaKaydi[] {
  return rota.filter(r => r.t === t && r.i === i)
}

const dosyalar = import.meta.glob('../../icerik/*/*.json')
const bellek = new Map<string, Promise<Icerik>>()

export function icerikYukle(dil: string): Promise<Icerik> {
  if (!bellek.has(dil)) {
    const al = async (ad: string) => {
      const m = dosyalar[`../../icerik/${dil}/${ad}.json`]
      return m ? ((await m()) as any).default : null
    }
    bellek.set(dil, Promise.all(['ui', 'tedaviler', 'niyetler', 'bolge', 'haftasonu', 'yerkonu', 'yerarama'].map(al)).then(([ui, ted, niy, bol, hs, yk, ya]) => ({
      dil, meta: ui.meta, ui, tedaviler: ted.sayfalar, vakalar: ted.vakalar, niyetler: niy.sayfalar.filter((s: { id: string }) => rota.some(k => k.d === dil && k.t === 'niyet' && k.i === s.id)), bolge: bol, haftasonu: hs, yerkonu: yk, yerarama: ya,
    })))
  }
  return bellek.get(dil)!
}

export const IC: InjectionKey<Icerik> = Symbol('icerik')

const SABIT: Record<string, string> = {
  tel: site.telefonGorunen, a: site.saat.acilis, k: site.saat.kapanis, puan: site.puan.deger, sayi: String(site.puan.sayi),
}

/** "{ad} …" biçimindeki yer tutucuları doldurur; saat, telefon ve puan her metinde hazırdır. */
export function doldur(metin: string, d: Record<string, string | number> = {}): string {
  return metin.replace(/\{([a-z]+)\}/gi, (tam, k) => (k in d ? String(d[k]) : k in SABIT ? SABIT[k]! : tam))
}

export function useIc() {
  const ic = inject(IC)
  if (!ic) throw new Error('İçerik yüklenmedi')
  const dil = ic.dil
  /** O dildeki sayfa adresi; sayfa o dilde yoksa null. */
  const yol = (t: string, i = ''): string | null => anahtardan.get(`${dil}|${t}|${i}`) ?? null
  /** Doğrudan WhatsApp sohbeti (ara sayfa yok). `konu` verilirse hazır mesaja eklenir. */
  const wa = (konu?: string): string => {
    const metin = konu ? doldur(ic.ui.wa.konulu, { konu }) : ic.ui.wa.genel
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(metin)}`
  }
  const tedavi = (id: string): Sayfa | undefined => ic.tedaviler.find(s => s.id === id)
  const niyet = (id: string): Sayfa | undefined => ic.niyetler.find(s => s.id === id)
  // Sağdan-sola dillerde telefon numarası soldan-sağa yalıtılır (U+2066 … U+2069); yoksa rakam öbekleri ters sıraya dizilir.
  const sabit = (alanlar.sagdanSola as string[]).includes(dil) ? { tel: `\u2066${site.telefonGorunen}\u2069` } : null
  const f = sabit ? (metin: string, d: Record<string, string | number> = {}) => doldur(metin, { ...sabit, ...d }) : doldur
  return { ic, ui: ic.ui, dil, yol, wa, f, tedavi, niyet }
}
