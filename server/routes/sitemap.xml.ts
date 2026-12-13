// Site haritası: app/data/rota.json'daki bütün adresler; her adresin diğer dillerdeki çevirileri hreflang ile verilir.
import rota from '../../app/data/rota.json'
import { site } from '../../app/data/site'

const SON_DEGISIKLIK = '2026-12-14' // içerik değişince elle güncellenir (her derlemede değişmesin diye)
const ONCELIK: Record<string, string> = { ana: '1.0', tedaviler: '0.9', tedavi: '0.9', niyet: '0.8', hekimler: '0.8', iletisim: '0.8', bolge: '0.7', haftasonu: '0.6' }

export default defineEventHandler((event) => {
  // Aydınlatma metni (gizlilik) dizine kapalıdır; site haritasına girmez.
  const satirlar = rota.filter(r => r.t !== 'gizlilik').map((r) => {
    const es = rota.filter(x => x.t === r.t && x.i === r.i)
    const diller = es.length > 1
      ? es.map(x => `<xhtml:link rel="alternate" hreflang="${x.d}" href="${site.alan}${x.u}"/>`).join('')
      : ''
    return `  <url><loc>${site.alan}${r.u}</loc><lastmod>${SON_DEGISIKLIK}</lastmod><priority>${ONCELIK[r.t] ?? '0.5'}</priority>${diller}</url>`
  })
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${satirlar.join('\n')}\n</urlset>\n`
})
