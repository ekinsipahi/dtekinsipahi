// Merkezi ziyaret takibi (dentaltourism.tr /api/t/): bu site "eks" koduyla, drdevrim.com ve
// devrimbirikensipahi.com.tr ile aynı merkeze bildirir. Çerez yazılmaz; kimlik localStorage'da durur.
// İzleyici betiği ilk sayfayı kendisi bildirir (data-page ipucuyla); sonraki sayfa geçişlerinde biz bildiririz.
// Yalnızca gözlem: ziyaretçiye persona mesajı GÖSTERİLMEZ.
import { site } from '~/data/site'

// Niyet sayfası kimliği → merkezdeki sayfa türü. Listede olmayan niyetler (akşam, hafta sonu, pazar,
// İngilizce konuşan hekim) "yakınında, şimdi arıyor" anlamındaki pseo-area türüne girer.
const NIYET_TURU: Record<string, string> = {
  'emergency-dentist-istanbul': 'emergency',
  'dental-treatment-in-istanbul': 'dental-tourism',
}

/** Adres → merkezin sayfa türü sözlüğü: home, treatment, pseo-area, doctor, contact, emergency, dental-tourism. */
export function dtSayfaTuru(yol: string): string {
  const r = rotaBul(yol)
  if (!r) return 'other'
  switch (r.t) {
    case 'ana': return 'home'
    case 'tedaviler':
    case 'tedavi': return 'treatment'
    case 'bolge':
    case 'haftasonu': return 'pseo-area'
    case 'yerkonu': return r.i.startsWith('acil/') ? 'emergency' : r.i.startsWith('implant/') ? 'treatment' : 'pseo-area'
    case 'hekimler': return 'doctor'
    case 'iletisim': return 'contact'
    case 'niyet': return NIYET_TURU[r.i] ?? 'pseo-area'
    default: return 'other'
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()

  // Sayfa türü ipucu statik HTML'de de bulunur; sayfa geçişlerinde güncellenir.
  useHead(() => ({
    meta: [{ name: 'dt-page', content: dtSayfaTuru(router.currentRoute.value.path) }],
  }))

  if (import.meta.server) return

  // Merkez yalnızca yayındaki alan adından ve Netlify'ın kendi adresinden (alan adı bağlanana kadar site oradan açılır)
  // gelen bildirimi kabul eder; yerel adreste ve dal önizlemelerinde betik yüklenmez.
  const alan = new URL(site.alan).hostname
  const buAlan = window.location.hostname.replace(/^www\./, '')
  if (buAlan !== alan && buAlan !== site.takip.netlify) return

  const api = site.takip.api.replace(/\/$/, '')
  const s = document.createElement('script')
  s.src = `${api}/static/js/dt-track.js`
  s.defer = true
  s.setAttribute('data-site', site.takip.site)
  s.setAttribute('data-api', api)
  s.setAttribute('data-page', dtSayfaTuru(window.location.pathname))
  document.head.appendChild(s)

  let ilk = true
  nuxtApp.hook('page:finish', () => {
    if (ilk) { ilk = false; return } // ilk yükleme: betik kendi bildirimini gönderir
    const dt = (window as any).dtTrack
    if (dt && typeof dt.pageview === 'function') dt.pageview(dtSayfaTuru(router.currentRoute.value.path))
  })
})
