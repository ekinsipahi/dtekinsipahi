// Bütün içerik sayfalarının (tedavi, semt, niyet) ortak biçimi.
export interface Bolum {
  h: string
  p?: string[]
  liste?: string[]
}

export interface Soru {
  s: string
  c: string
}

export interface Sayfa {
  slug: string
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

// Öncesi / sonrası fotoğrafları kliniğin kendi hastalarıdır; metinler yalnızca fotoğrafta görüleni anlatır.
export const vakalar: Record<string, Vaka[]> = {
  zirkonyum: [
    {
      baslik: 'Old crowns, renewed',
      metin: 'Before: worn upper crowns and stained lower teeth. After: both renewed in monolithic zirconia.',
      once: '/img/zirkonyum-once.webp',
      sonra: '/img/zirkonyum-sonra.webp',
    },
    {
      baslik: 'Worn and stained teeth',
      metin: 'Before: staining, wear and chipped edges. After: the smile rebuilt in monolithic zirconia, with the shade kept natural.',
      once: '/img/zirkonyum-2-once.webp',
      sonra: '/img/zirkonyum-2-sonra.webp',
    },
  ],
  kompozit: [
    {
      baslik: 'A new smile, no teeth cut',
      metin: 'The teeth were not cut at all. Only composite was used.',
      once: '/img/kompozit-once.webp',
      sonra: '/img/kompozit-sonra.webp',
    },
  ],
  kanal: [
    {
      baslik: 'A front tooth darkened after a blow',
      metin: 'Root canal treatment in two sessions, then the tooth was lightened from the inside over a few more visits.',
      once: '/img/kanal-once.webp',
      sonra: '/img/kanal-sonra.webp',
    },
  ],
}
