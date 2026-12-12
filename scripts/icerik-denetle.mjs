// Çeviri denetimi: icerik/<dil>/*.json dosyalarının yapısı icerik/en ile aynı mı, yer tutucular ve kimlikler korunmuş mu,
// yasak ifadeler var mı?  Kullanım: node scripts/icerik-denetle.mjs tr   (dil verilmezse en dışındaki bütün diller)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const kok = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'icerik')
const DOSYALAR = ['ui.json', 'tedaviler.json', 'niyetler.json', 'bolge.json']
const AYNI_KALAN = new Set(['id', 'vaka', 'src', 'once', 'sonra', 'kod', 'html', 'ogLocale', 'onek'])
const YASAK = {
  tr: /garanti|en iyi|7\/24|24 saat|nöbetçi|ücretsiz|bedava|\bprof\b|fiyat|ucuz|acil servis/i,
  en: /guarantee|best dentist|cheapest|24 hours|24\/7|free (consult|exam)|\bprice/i,
  de: /garantie|garantier|beste[rn]? zahn|rund um die uhr|24 stunden|24\/7|kostenlos|gratis|\bpreis|billig|günstig/i,
  fr: /garanti|meilleur dentiste|24h|24 heures|24\/7|gratuit|\bprix\b|\btarif|pas cher/i,
  ru: /гарант|лучш(ий|ая|ие) стоматолог|круглосуточн|24 часа|24\/7|бесплатн|\bцен[аыу]\b|дешев|недорог/i,
}
const tutucular = s => [...new Set(s.match(/\{[a-z]+\}/gi) ?? [])].sort().join(',')
let hata = 0, uyari = 0
const H = (...a) => { hata++; console.log('HATA  ', ...a) }
const U = (...a) => { uyari++; console.log('uyarı ', ...a) }

function karsilastir(en, x, yol, dil, say) {
  if (Array.isArray(en)) {
    if (!Array.isArray(x)) return H(yol, 'dizi olmalı')
    if (en.length !== x.length) return H(yol, `dizi uzunluğu ${x.length}, beklenen ${en.length}`)
    en.forEach((e, i) => karsilastir(e, x[i], `${yol}[${i}]`, dil, say))
  } else if (en && typeof en === 'object') {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return H(yol, 'nesne olmalı')
    for (const k of Object.keys(en)) {
      if (!(k in x)) { H(`${yol}.${k}`, 'eksik'); continue }
      karsilastir(en[k], x[k], `${yol}.${k}`, dil, say)
    }
    for (const k of Object.keys(x)) if (!(k in en)) H(`${yol}.${k}`, 'fazla anahtar')
  } else if (typeof en === 'string') {
    if (typeof x !== 'string') return H(yol, 'metin olmalı')
    const anahtar = yol.split('.').pop().replace(/\[\d+\]$/, '')
    if (yol.includes('.ilgili[') || (AYNI_KALAN.has(anahtar) && !(yol.startsWith('ui.ortak.') ))) {
      if (!yol.includes('.meta.') && en !== x) H(yol, `değişmemeli: "${en}" → "${x}"`)
      return
    }
    if (yol.startsWith('ui.meta')) return
    if (tutucular(en) !== tutucular(x)) H(yol, `yer tutucular farklı: en {${tutucular(en)}} ≠ {${tutucular(x)}}`)
    if (!x.trim()) H(yol, 'boş')
    if (anahtar === 'slug') { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x)) H(yol, `slug biçimi: ${x}`); return }
    say.toplam++
    if (x === en && en.length > 14 && !/^[\d\s:–-]+$/.test(en)) { say.ayni++; if (say.ayni <= 12) U(yol, 'İngilizce ile aynı:', en.slice(0, 60)) }
    const y = YASAK[dil]
    if (y && y.test(x)) U(yol, 'yasak ifade olabilir:', x.match(y)[0], '→', x.slice(0, 90))
  }
}

const diller = process.argv[2] ? [process.argv[2]] : fs.readdirSync(kok).filter(d => d !== 'en' && fs.statSync(path.join(kok, d)).isDirectory())
for (const dil of diller) {
  const say = { toplam: 0, ayni: 0 }
  const sluglar = new Map()
  for (const f of DOSYALAR) {
    const p = path.join(kok, dil, f)
    if (!fs.existsSync(p)) { H(dil, f, 'dosya yok'); continue }
    let x
    try { x = JSON.parse(fs.readFileSync(p, 'utf8')) } catch (e) { H(dil, f, 'JSON bozuk:', e.message); continue }
    let en = JSON.parse(fs.readFileSync(path.join(kok, 'en', f), 'utf8'))
    if (f === 'niyetler.json' && dil === 'tr') {
      // Türkçede "İngilizce konuşan diş hekimi" sayfası yoktur
      const at = 'english-speaking-dentist-istanbul'
      en = { sayfalar: en.sayfalar.filter(s => s.id !== at).map(s => ({ ...s, ilgili: (s.ilgili ?? []).filter(i => i !== at) })) }
      if (x.sayfalar?.some(s => s.id === at)) H('tr niyetler', at, 'Türkçede olmamalı')
    }
    if (f === 'niyetler.json' || f === 'tedaviler.json') {
      const enId = en.sayfalar.map(s => s.id).join(), xId = (x.sayfalar ?? []).map(s => s.id).join()
      if (enId !== xId) H(dil, f, `sayfa kimlikleri/sırası farklı: ${xId}`)
      for (const s of x.sayfalar ?? []) { if (sluglar.has(s.slug)) H(dil, f, 'aynı slug iki kez:', s.slug); sluglar.set(s.slug, s.id) }
    }
    karsilastir(en, x, f.replace('.json', ''), dil, say)
  }
  console.log(`[${dil}] metin ${say.toplam}, İngilizce ile aynı kalan ${say.ayni}`)
}
console.log(hata ? `\n${hata} HATA, ${uyari} uyarı` : `\nYapı tamam. ${uyari} uyarı (uyarıları tek tek gözden geçirin).`)
process.exit(hata ? 1 : 0)
