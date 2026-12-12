// Sitedeki bütün adresler tek yerden: ön üretim (prerender) ve site haritası buradan beslenir.
import { tedaviler } from './tedaviler'
import { semtler } from './semtler'
import { niyetler } from './niyetler'

export interface Yol { url: string, oncelik: number }

export function tumYollar(): Yol[] {
  return [
    { url: '/', oncelik: 1.0 },
    { url: '/treatments/', oncelik: 0.9 },
    ...tedaviler.map(t => ({ url: `/treatments/${t.slug}/`, oncelik: 0.9 })),
    ...niyetler.map(n => ({ url: `/${n.slug}/`, oncelik: 0.8 })),
    ...semtler.map(s => ({ url: `/dentist/${s.slug}/`, oncelik: 0.7 })),
    { url: '/dentists/', oncelik: 0.8 },
    { url: '/contact/', oncelik: 0.8 },
  ]
}

// İçeriğin son elden geçtiği gün; içerik değişince elle güncellenir (her derlemede değişmesin diye).
export const SON_DEGISIKLIK = '2026-12-13'
