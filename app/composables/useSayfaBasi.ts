// Her sayfanın <head> bölümü: başlık, açıklama, canonical, hreflang, paylaşım etiketleri ve yapısal veri (JSON-LD).
import { site, tamAdres } from '~/data/site'
import type { Soru } from '~/data/tip'

export function useSayfaBasi(o: { baslik: string, aciklama: string, tur: string, id?: string, sema?: object[], gorsel?: string }) {
  const { ic, yol } = useIc()
  const adres = tamAdres(yol(o.tur, o.id ?? '') ?? '/')
  const gorsel = site.alan + (o.gorsel ?? '/img/paylasim.jpg')
  const diger = ceviriler(o.tur, o.id ?? '')
  const varsayilan = diger.find(r => r.d === 'en') ?? diger[0]
  useHead({
    title: o.baslik,
    link: [
      { rel: 'canonical', href: adres },
      ...(diger.length > 1
        ? [
            ...diger.map(r => ({ rel: 'alternate', hreflang: r.d, href: site.alan + r.u })),
            { rel: 'alternate', hreflang: 'x-default', href: site.alan + varsayilan!.u },
          ]
        : []),
    ],
    meta: [
      { name: 'description', content: o.aciklama },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.ad },
      { property: 'og:title', content: o.baslik },
      { property: 'og:description', content: o.aciklama },
      { property: 'og:url', content: adres },
      { property: 'og:image', content: gorsel },
      { property: 'og:locale', content: ic.meta.ogLocale },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    script: (o.sema ?? []).map(s => ({ type: 'application/ld+json', innerHTML: JSON.stringify(s) })),
  })
}

const KLINIK_ID = site.alan + '/#clinic'
const HEKIM_ID = site.alan + '/#ekin-sipahi'

/** Klinik: Google İşletme Profili ile aynı ad, adres ve telefon (yeni bir işletme tanımlanmaz). */
export function klinikSema() {
  return {
    '@type': 'Dentist',
    '@id': KLINIK_ID,
    'name': site.klinikTr,
    'telephone': site.telefon,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': site.adres.sokak,
      'postalCode': site.adres.postaKodu,
      'addressLocality': site.adres.ilce,
      'addressRegion': site.adres.il,
      'addressCountry': site.adres.ulke,
    },
    'geo': { '@type': 'GeoCoordinates', 'latitude': site.adres.enlem, 'longitude': site.adres.boylam },
    'hasMap': site.harita,
    'openingHoursSpecification': [{
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      'opens': site.saat.acilis,
      'closes': site.saat.kapanis,
    }],
  }
}

export function hekimSema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': HEKIM_ID,
    'name': 'Ekin Sipahi',
    'honorificPrefix': 'Dt.',
    'jobTitle': 'Dentist',
    'url': site.alan + '/',
    'image': site.alan + '/img/ekin-sipahi.webp',
    'knowsLanguage': ['tr', 'en'],
    'alumniOf': { '@type': 'CollegeOrUniversity', 'name': 'İstanbul Kent Üniversitesi' },
    'hasCredential': {
      '@type': 'EducationalOccupationalCredential',
      'credentialCategory': 'degree',
      'name': 'Diş Hekimliği Lisans Diploması',
      'dateCreated': '2025-07-01',
      'recognizedBy': { '@type': 'CollegeOrUniversity', 'name': 'İstanbul Kent Üniversitesi' },
    },
    'sameAs': [site.instagram],
    'worksFor': klinikSema(),
  }
}

export function siteSema(dil: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': site.alan + '/#website',
    'url': site.alan + '/',
    'name': site.ad,
    'inLanguage': dil,
    'publisher': { '@id': HEKIM_ID },
  }
}

export function kirintiSema(adimlar: { ad: string, yol: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': adimlar.map((a, i) => ({
      '@type': 'ListItem', 'position': i + 1, 'name': a.ad, 'item': tamAdres(a.yol),
    })),
  }
}

export function sssSema(sorular: Soru[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': sorular.map(s => ({
      '@type': 'Question', 'name': s.s, 'acceptedAnswer': { '@type': 'Answer', 'text': s.c },
    })),
  }
}
