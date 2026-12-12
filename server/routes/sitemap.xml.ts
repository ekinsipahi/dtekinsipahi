import { tumYollar, SON_DEGISIKLIK } from '../../app/data/yollar'
import { site } from '../../app/data/site'

export default defineEventHandler((event) => {
  const satirlar = tumYollar().map(y =>
    `  <url><loc>${site.alan}${y.url}</loc><lastmod>${SON_DEGISIKLIK}</lastmod><priority>${y.oncelik.toFixed(1)}</priority></url>`)
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${satirlar.join('\n')}\n</urlset>\n`
})
