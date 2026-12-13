// İçerik biçimleri. Metinlerin tamamı icerik/<dil>/*.json dosyalarındadır; burada yalnızca tipler durur.
export interface Bolum {
  h: string
  p?: string[]
  liste?: string[]
}

export interface Soru {
  s: string
  c: string
}

/** Tedavi, niyet ve bölge sayfalarının ortak biçimi. */
export interface Sayfa {
  id?: string           // dilden bağımsız kimlik (İngilizce slug)
  slug?: string         // o dildeki adres parçası
  ad: string            // kısa ad (menü, kart, kırıntı)
  baslik: string        // <title>
  aciklama: string      // meta description
  h1: string
  giris: string
  konu: string          // WhatsApp hazır mesajındaki konu
  sorun?: string        // ana sayfadaki "sorun → cevap" listesinde sol sütun
  kisa?: string         // aynı listede sağ sütun
  ozet?: [string, string][]
  bolumler: Bolum[]
  vaka?: 'zirkonyum' | 'kompozit' | 'kanal'
  foto?: { src: string, alt: string }
  sorular: Soru[]
  ilgili?: string[]
}

export interface Vaka {
  baslik: string
  metin: string
  once: string
  sonra: string
}

export interface Yer { ad: string, yol: string, kisa: string, terim?: string }

export interface BolgeSablon {
  baslik: string
  aciklama: string
  kirinti: string
  h1: string
  giris: string
  konu: string
  ozet: [string, string][]
  semtNot: string
  bolumler: Bolum[]
  sorular: Soru[]
}

/** Yer × konu ailesi (implant, acil, pazar): yalnızca verisi olan yerler için sayfa çıkar (icerik/<dil>/yerkonu.json). */
export interface YerKonuAile {
  id: string
  seg: string
  ana: [string, string]                      // ailenin genel sayfası: [tür, kimlik]
  kanit: Record<string, number>
  yerler: Record<string, Partial<Yer>>       // boş kayıt: yer bilgisi bolge.yer'den gelir
  ozel?: Record<string, Sayfa>               // kliniğin bulunduğu yer için elle yazılan sayfa
  sablon: BolgeSablon
}

export interface Meta {
  kod: string
  html: string
  ogLocale: string
  ad: string
  onek: string
  seg: { tedaviler: string, bolge: string, hekimler: string, iletisim: string }
}

export interface Icerik {
  dil: string
  meta: Meta
  ui: any
  tedaviler: Sayfa[]
  vakalar: Record<string, Vaka[]>
  niyetler: Sayfa[]
  bolge: { sablon: BolgeSablon, yer: Record<string, Yer>, ozel: Record<string, Sayfa> }
  haftasonu: null | { seg: string, haric: string[], sablon: BolgeSablon }
  yerkonu: null | { aileler: YerKonuAile[] }
  yerarama: null | { kumeler: Record<string, { s: string, c: string, cIc?: string }>, yerler: Record<string, string[]> }
}

export interface RotaKaydi { u: string, d: string, t: string, i: string }
