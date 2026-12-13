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
  it: /garanzi|garantit|miglior dentista|24 ore|24\/7|gratis|gratuit|\bprezz|economic|a buon mercato/i,
  ro: /garan[tț]i|cel mai bun|24 de ore|24\/7|gratuit|\bpre[tț]|ieftin/i,
  ar: /ضمان|[أا]فضل طبيب|24 ساعة|24\/7|مجان|سعر|أسعار|رخيص/,
  da: /garanti|bedste tandlæge|døgnet rundt|24 timer|24\/7|gratis|\bpris|billig/i,
  nl: /garantie|garandeer|beste tandarts|24 uur|24\/7|gratis|kosteloos|\bprijs|\bprijzen|goedkoop/i,
  sv: /garanti|bästa tandläkare|dygnet runt|24 timmar|24\/7|gratis|kostnadsfri|\bpris|billig/i,
  pl: /gwaranc|najlepszy dentysta|całodobow|24 godzin|24\/7|bezpłatn|darmow|\bcen[ayę]?\b|\btani/i,
  bg: /гаранц|най-добр|денонощ|24 часа|24\/7|безплатн|\bцен[аи]\b|евтин/i,
}
// Dar diller (alanlar.darDiller): bölge sayfalarından yalnızca alanlar.darBolgeler yayınlanır; bolge.json o kadarını içerir.
const alanlar = JSON.parse(fs.readFileSync(path.join(kok, 'alanlar.json'), 'utf8'))
const DAR = new Set(alanlar.darDiller ?? [])
const sec = (o, anahtarlar) => Object.fromEntries(Object.entries(o).filter(([k]) => anahtarlar.includes(k)))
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
    if (tutucular(en) !== tutucular(x.replace(/\s*\{terim\}/gi, ''))) H(yol, `yer tutucular farklı: en {${tutucular(en)}} ≠ {${tutucular(x)}}`)
    if (!x.trim()) H(yol, 'boş')
    if (anahtar === 'slug') { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(x)) H(yol, `slug biçimi: ${x}`); return }
    say.toplam++
    if (x === en && en.length > 14 && !/^[\d\s:–-]+$/.test(en)) { say.ayni++; if (say.ayni <= 12) U(yol, 'İngilizce ile aynı:', en.slice(0, 60)) }
    const y = YASAK[dil]
    if (y && y.test(x)) U(yol, 'yasak ifade olabilir:', x.match(y)[0], '→', x.slice(0, 90))
  }
}

const diller = process.argv[2] ? [process.argv[2]] : fs.readdirSync(kok).filter(d => d !== 'en' && fs.statSync(path.join(kok, d)).isDirectory() && alanlar.diller.includes(d)) // kapalı dillerin (alanlar.diller dışında) klasörü durur ama denetlenmez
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
    if (f === 'bolge.json' && DAR.has(dil)) en = { ...en, yer: sec(en.yer, alanlar.darBolgeler), ozel: sec(en.ozel, alanlar.darBolgeler) }
    if (f === 'bolge.json' && dil === 'tr') {
      // Türkçede bölge sayfası yalnızca Search Console'da gerçekten aranan yerler için vardır (eksik yer = sayfa yok);
      // "terim" o yerde aranan sözcüktür (dişçi / diş hekimi / diş kliniği) ve şablonda {terim} / {Terim} olarak kullanılır.
      en = { ...en, yer: sec(en.yer, Object.keys(x.yer ?? {})) }
      const TERIM = new Set(['dişçi', 'diş hekimi', 'diş kliniği'])
      for (const [k, v] of Object.entries(x.yer ?? {})) if (!TERIM.has(v.terim)) H(`bolge.yer.${k}.terim`, 'dişçi / diş hekimi / diş kliniği olmalı')
      x = { ...x, yer: Object.fromEntries(Object.entries(x.yer ?? {}).map(([k, { terim, ...v }]) => [k, v])) }
      // Türkçeye özgü olanlar İngilizceyle karşılaştırılmaz, ayrıca denetlenir: drdevrim.com verisiyle açılan yerler (İngilizcede
      // sayfası yok) ve şablondaki implant bölümü ile sorusu (hekim 13.12.2026: bu sayfalarda implant da konuşulsun).
      const yasakMi = (ad, v) => { for (const s of [v].flat(3)) if (typeof s === 'string') { if (!s.trim()) H(ad, 'boş'); if (YASAK.tr.test(s)) H(ad, 'yasak ifade:', s.match(YASAK.tr)[0]) } }
      const trYer = Object.keys(x.yer).filter(k => !(k in en.yer))
      for (const k of trYer) { const v = x.yer[k]; if (!v.ad || !v.yol || !v.kisa) H(`bolge.yer.${k}`, 'ad / yol / kisa eksik'); yasakMi(`bolge.yer.${k}`, Object.values(v)) }
      const ekB = x.sablon.bolumler.filter(b => /implant için/.test(b.h)), ekS = x.sablon.sorular.filter(q => /implant için/.test(q.s))
      for (const b of ekB) yasakMi('bolge.sablon.bolumler (implant)', [b.h, b.p ?? [], b.liste ?? []])
      for (const q of ekS) yasakMi('bolge.sablon.sorular (implant)', [q.s, q.c])
      x = { ...x, yer: sec(x.yer, Object.keys(en.yer)), sablon: { ...x.sablon, bolumler: x.sablon.bolumler.filter(b => !ekB.includes(b)), sorular: x.sablon.sorular.filter(q => !ekS.includes(q)) } }
    }
    if (f === 'niyetler.json' || f === 'tedaviler.json') {
      const enId = en.sayfalar.map(s => s.id).join(), xId = (x.sayfalar ?? []).map(s => s.id).join()
      if (enId !== xId) H(dil, f, `sayfa kimlikleri/sırası farklı: ${xId}`)
      for (const s of x.sayfalar ?? []) { if (sluglar.has(s.slug)) H(dil, f, 'aynı slug iki kez:', s.slug); sluglar.set(s.slug, s.id) }
    }
    karsilastir(en, x, f.replace('.json', ''), dil, say)
  }
  // Yer × konu sayfaları (yerkonu.json; yalnızca bulunduğu dilde): her yerin kanıtı var mı, yer tutucular tanıdık mı, yasak ifade var mı.
  // "Gün boyu açık / nöbet" sözleri yalnızca "Hayır." diye başlayan yanıtın sorusunda ve o yanıtta geçebilir (iddia değil, ret).
  const ykYol = path.join(kok, dil, 'yerkonu.json')
  if (fs.existsSync(ykYol)) {
    let yk
    try { yk = JSON.parse(fs.readFileSync(ykYol, 'utf8')) } catch (e2) { H(dil, 'yerkonu.json', 'JSON bozuk:', e2.message); yk = { aileler: [] } }
    const bolge = JSON.parse(fs.readFileSync(path.join(kok, dil, 'bolge.json'), 'utf8'))
    const TUTUCU = new Set(['{ad}', '{km}', '{yol}', '{kisa}'])
    const gez = (v, ad, ret) => {
      if (typeof v === 'string') {
        say.toplam++
        for (const t of v.match(/\{[a-z]+\}/gi) ?? []) if (!TUTUCU.has(t)) H(ad, 'tanınmayan yer tutucu', t)
        if (!ret && YASAK[dil]?.test(v)) H(ad, 'yasak ifade:', v.match(YASAK[dil])[0], '→', v.slice(0, 90))
      } else if (Array.isArray(v)) v.forEach((x, n) => gez(x, `${ad}[${n}]`, ret))
      else if (v && typeof v === 'object') {
        const retSoru = typeof v.s === 'string' && typeof v.c === 'string' && /^Hayır\./.test(v.c)
        for (const [k, x] of Object.entries(v)) gez(x, `${ad}.${k}`, ret || retSoru)
      }
    }
    for (const aile of yk.aileler) {
      const ad = `yerkonu.${aile.id}`
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(aile.seg)) H(ad, 'seg biçimi', aile.seg)
      for (const slug of [...Object.keys(aile.yerler), ...Object.keys(aile.ozel ?? {})]) {
        if (!(aile.kanit[slug] >= 20)) H(`${ad}.${slug}`, 'kanıt yok ya da 20 gösterimin altında')
        if (!(alanlar.kanitliBolgeler[dil] ?? []).includes(slug)) H(`${ad}.${slug}`, 'yerin bölge sayfası yayında değil')
      }
      for (const [slug, v] of Object.entries(aile.yerler)) {
        const tam = { ...bolge.yer[slug], ...v }
        if (!tam.ad || !tam.yol || !tam.kisa) H(`${ad}.yerler.${slug}`, 'ad / yol / kisa eksik')
      }
      gez(aile.sablon, `${ad}.sablon`, false); gez(aile.yerler, `${ad}.yerler`, false); gez(aile.ozel ?? {}, `${ad}.ozel`, false)
    }
  }
  // Yer adlı arama soruları (yerarama.json): her soru kümesi tanımlı mı, yerin kanıtı 20+ mı, yer yayında mı, yasak ifade var mı.
  const yaYol = path.join(kok, dil, 'yerarama.json')
  if (fs.existsSync(yaYol)) {
    const ya = JSON.parse(fs.readFileSync(yaYol, 'utf8'))
    for (const [id, k] of Object.entries(ya.kumeler)) {
      for (const [alan, v] of Object.entries(k)) {
        say.toplam++
        for (const t of v.match(/\{[a-z]+\}/gi) ?? []) if (!['{ad}', '{km}'].includes(t)) H(`yerarama.${id}.${alan}`, 'tanınmayan yer tutucu', t)
        const ret = /^Hayır\./.test(k.c)
        if (!ret && YASAK[dil]?.test(v)) H(`yerarama.${id}.${alan}`, 'yasak ifade:', v.match(YASAK[dil])[0])
      }
    }
    for (const [slug, ids] of Object.entries(ya.yerler)) {
      if (!(alanlar.kanitliBolgeler[dil] ?? []).includes(slug)) H(`yerarama.${slug}`, 'yerin bölge sayfası yayında değil')
      for (const id of ids) {
        if (!ya.kumeler[id]) H(`yerarama.${slug}`, 'tanımsız küme', id)
        if (!(ya.kanit?.[slug]?.[id] >= 20)) H(`yerarama.${slug}.${id}`, 'kanıt yok ya da 20 gösterimin altında')
      }
    }
  }
  console.log(`[${dil}] metin ${say.toplam}, İngilizce ile aynı kalan ${say.ayni}`)
}
console.log(hata ? `\n${hata} HATA, ${uyari} uyarı` : `\nYapı tamam. ${uyari} uyarı (uyarıları tek tek gözden geçirin).`)
process.exit(hata ? 1 : 0)
