// Sitedeki bütün adresleri icerik/ altındaki veriden üretir → app/data/rota.json
// Her kayıt: u = adres, d = dil, t = tür (ana, tedaviler, tedavi, niyet, bolge, haftasonu, yerkonu, hekimler, iletisim, gizlilik), i = sayfa kimliği.
// Aynı (t, i) çifti farklı dillerde aynı sayfanın çevirisidir (hreflang bunu kullanır).
// `npm run dev|build|generate` bunu kendiliğinden çalıştırır.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const kok = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const oku = (...p) => JSON.parse(fs.readFileSync(path.join(kok, 'icerik', ...p), 'utf8'))
const alanlar = oku('alanlar.json')
const rota = []

for (const dil of alanlar.diller) {
  const ui = oku(dil, 'ui.json'), ted = oku(dil, 'tedaviler.json'), niy = oku(dil, 'niyetler.json'), bol = oku(dil, 'bolge.json')
  const { onek, seg } = ui.meta
  const ekle = (u, t, i = '') => rota.push({ u, d: dil, t, i })
  ekle(`${onek}/`, 'ana')
  ekle(`${onek}/${seg.tedaviler}/`, 'tedaviler')
  for (const s of ted.sayfalar) ekle(`${onek}/${seg.tedaviler}/${s.slug}/`, 'tedavi', s.id)
  const kanitNiyet = alanlar.kanitliNiyetler?.[dil]   // niyet sayfaları da yalnızca gerçek araması olanlar (bkz. alanlar._not)
  for (const s of niy.sayfalar) if (!kanitNiyet || kanitNiyet.includes(s.id)) ekle(`${onek}/${s.slug}/`, 'niyet', s.id)
  // Bölge sayfası yalnızca arkasında gerçek arama verisi olan yerler için yayınlanır (alanlar.kanitliBolgeler):
  // listesi olan dilde yalnızca listedeki yerler (elle yazılan sayfalar dahil), boş listede hiçbiri. Listesi olmayan
  // dil (tr) kendi bolge.json kayıtlarının tamamını yayınlar. Kanıtsız sayfa = dolgu sayfa, yayınlanmaz.
  const kanit = alanlar.kanitliBolgeler?.[dil]
  const yerVar = slug => !!((bol.ozel[slug] || bol.yer[slug]) && (!kanit || kanit.includes(slug)))
  for (const a of alanlar.ilceler) if (yerVar(a.slug)) ekle(`${onek}/${seg.bolge}/${a.slug}/`, 'bolge', a.slug)
  for (const a of alanlar.semtler) {
    if (!a.genis && !alanlar.semtDilleri.includes(dil)) continue
    if (yerVar(a.slug)) ekle(`${onek}/${seg.bolge}/${a.slug}/`, 'bolge', a.slug)
  }
  ekle(`${onek}/${seg.hekimler}/`, 'hekimler')
  ekle(`${onek}/${seg.iletisim}/`, 'iletisim')
  const hsYol = path.join(kok, 'icerik', dil, 'haftasonu.json')
  if (fs.existsSync(hsYol)) {
    const hs = JSON.parse(fs.readFileSync(hsYol, 'utf8'))
    for (const a of alanlar.ilceler) if (!hs.haric.includes(a.slug) && yerVar(a.slug)) ekle(`${onek}/${hs.seg}/${a.slug}/`, 'haftasonu', a.slug)
  }
  // Yer × konu sayfaları (implant, acil, pazar): yalnızca verisi olan yerler (yerkonu.json > kanit). Kimlik = "<aile>/<yer>".
  // Yerin kendi bölge sayfası yayında olmalı: konu sayfası onun altında durur.
  const ykYol = path.join(kok, 'icerik', dil, 'yerkonu.json')
  if (fs.existsSync(ykYol)) {
    for (const aile of JSON.parse(fs.readFileSync(ykYol, 'utf8')).aileler) {
      for (const slug of [...Object.keys(aile.ozel ?? {}), ...Object.keys(aile.yerler)]) {
        if (!(slug in aile.kanit)) throw new Error(`yerkonu ${aile.id}/${slug}: kanıt (gösterim sayısı) yok`)
        if (!yerVar(slug)) throw new Error(`yerkonu ${aile.id}/${slug}: yerin bölge sayfası yayında değil`)
        ekle(`${onek}/${aile.seg}/${slug}/`, 'yerkonu', `${aile.id}/${slug}`)
      }
    }
  }
}

const gorulen = new Set()
for (const r of rota) {
  if (gorulen.has(r.u)) throw new Error('Aynı adres iki kez: ' + r.u)
  if (!/^(\/[a-z0-9-]+)*\/$/.test(r.u)) throw new Error('Adres biçimi bozuk: ' + r.u)
  gorulen.add(r.u)
}
fs.writeFileSync(path.join(kok, 'app', 'data', 'rota.json'), JSON.stringify(rota) + '\n')
const say = {}
for (const r of rota) say[r.d] = (say[r.d] ?? 0) + 1
console.log('rota.json:', rota.length, 'adres', JSON.stringify(say))
