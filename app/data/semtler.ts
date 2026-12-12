// Semt sayfaları: /dentist/<semt>/ — yakın çevrede yaşayan ya da kalan, İngilizce konuşan hastalar için.
// Kural: klinik Şişli Merkez'dedir; hiçbir sayfa kliniği o semtteymiş gibi göstermez.
// Her sayfa yalnızca o semt için hekimin verdiği bilgiyi (yol, kimler ne için geliyor) taşır.
import type { Sayfa } from './tip'

export const semtler: Sayfa[] = [
  {
    slug: 'sisli',
    ad: 'Şişli',
    baslik: 'English-Speaking Dentist in Şişli, Istanbul | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist in Şişli, Istanbul. A family clinic on Abide-i Hürriyet Caddesi, five minutes on foot from the metro. Open every day 07:00–23:00.',
    h1: 'An English-speaking dentist in the centre of Şişli.',
    giris: 'Our clinic is in Şişli Merkez, at the very beginning of Abide-i Hürriyet Caddesi. Dt. Ekin Sipahi speaks English and works here together with Dr. Dt. Devrim Biriken Sipahi.',
    konu: 'a visit to the clinic in Şişli',
    ozet: [
      ['Address', 'Abide-i Hürriyet Cd. No:148, 4th floor, Şişli'],
      ['Metro and metrobüs', 'Both five minutes on foot'],
      ['By car', 'Parking in front of the building'],
      ['Lift', 'Yes'],
    ],
    foto: { src: '/img/bekleme-salonu.webp', alt: 'Waiting lounge of the clinic in Şişli' },
    bolumler: [
      {
        h: 'Where we are',
        p: [
          'The clinic has been at this address since 2021. It is on the fourth floor, and the building has a lift. The metro and the metrobüs are each about five minutes away on foot, which is how most of our patients reach us.',
          'If you come by car, there is parking in front of the building. Patients also leave their car on the road opposite or in the side street.',
        ],
      },
      {
        h: 'What the first visit looks like',
        p: [
          'The first examination takes 10 to 15 minutes. We look at the general condition of your teeth, take an X-ray if it is needed, and then tell you what should be done and where the problem is. You hear which treatment is necessary and which is not, and you decide.',
        ],
      },
      {
        h: 'Two dentists, two chairs',
        p: [
          'The clinic has two treatment rooms. You are seen by Dr. Dt. Devrim Biriken Sipahi, who has been a dentist for 35 years, and by her son Dt. Ekin Sipahi. An orthodontist, a surgeon and a periodontist also work with us, so most treatments are completed here.',
        ],
      },
    ],
    sorular: [
      { s: 'Is the clinic easy to reach by public transport?', c: 'Yes. The metro and the metrobüs are each about five minutes on foot.' },
      { s: 'Do I need an appointment?', c: 'Write or call first and we arrange a time. You can often be seen the same day.' },
      { s: 'Is there a lift in the building?', c: 'Yes. The clinic is on the fourth floor and the building has a lift.' },
    ],
    ilgili: ['nisantasi', 'mecidiyekoy', 'osmanbey'],
  },
  {
    slug: 'nisantasi',
    ad: 'Nişantaşı',
    baslik: 'English-Speaking Dentist near Nişantaşı | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist within walking distance of Nişantaşı. Composite veneers without cutting teeth, fillings and implants in a family clinic in Şişli.',
    h1: 'An English-speaking dentist within walking distance of Nişantaşı.',
    giris: 'Our clinic is not in Nişantaşı itself. It is in Şişli Merkez, close enough to walk. Patients from Nişantaşı and Teşvikiye come to us for every kind of treatment.',
    konu: 'a visit from Nişantaşı',
    foto: { src: '/img/devrim-muayene.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi examining a patient' },
    bolumler: [
      {
        h: 'What patients from Nişantaşı come for',
        p: [
          'The first visit is most often for a filling or for composite veneers. Most people who ask us about a smile makeover want a neater smile without having their teeth cut, and that is exactly what a composite veneer is: it is shaped on the tooth, and the tooth is not ground down.',
          'We use Tokuyama Estelite Asteria and 3M composites. Front-tooth fillings are done in tooth-coloured composite as well.',
        ],
      },
      {
        h: 'You see the result first',
        p: [
          'A smile design starts with a trial in your own mouth. You see the design on your teeth before anything permanent is done, and nothing goes ahead without your approval. The work is usually finished in two sessions.',
        ],
      },
      {
        h: 'If you are thinking about porcelain',
        p: [
          'Porcelain and e.max veneers need 0.5 to 1 mm of the tooth to be removed; a porcelain veneer that leaves the tooth untouched does not exist. We do not find it right to cut the teeth of young patients only to look better, and we will tell you so.',
        ],
      },
    ],
    sorular: [
      { s: 'Is your clinic in Nişantaşı?', c: 'No. It is in Şişli Merkez, within walking distance of Nişantaşı.' },
      { s: 'Will my teeth be cut for veneers?', c: 'Not for composite veneers. Porcelain and e.max veneers need 0.5 to 1 mm of reduction.' },
      { s: 'How many sessions does a smile design take?', c: 'Usually two. The design is tried in your mouth first.' },
    ],
    ilgili: ['tesvikiye', 'osmanbey', 'sisli'],
  },
  {
    slug: 'tesvikiye',
    ad: 'Teşvikiye',
    baslik: 'English-Speaking Dentist near Teşvikiye | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist close to Teşvikiye, Istanbul. What the first examination involves, how implants are planned, and when porcelain veneers make sense.',
    h1: 'An English-speaking dentist close to Teşvikiye.',
    giris: 'Patients from Teşvikiye usually start with one question: what happens at the first visit? Here is the answer, step by step.',
    konu: 'a visit from Teşvikiye',
    foto: { src: '/img/tedavi-odasi.webp', alt: 'Treatment room of the clinic' },
    bolumler: [
      {
        h: 'The first examination',
        liste: [
          'You sit in the chair and we examine your mouth.',
          'An X-ray is taken in the clinic.',
          'You sit down again, we go through what we found, and we decide together what to do.',
        ],
      },
      {
        h: 'How long it takes',
        p: [
          'The examination itself takes about ten minutes. You leave knowing what is needed and what is not.',
        ],
      },
      {
        h: 'An implant case',
        p: [
          'A 65-year-old patient was missing the back teeth of the lower right jaw. We placed three implants and planned a bridge. The impression was taken with a digital scanner, and after about three months the zirconia bridge was prepared and fitted in one day.',
        ],
      },
      {
        h: 'Porcelain veneers, honestly',
        p: [
          'Porcelain is considered more for older patients with little crowding, and we look at habits such as clenching before choosing. For patients who do not want their teeth cut we suggest composite veneers; with good care they last for years.',
        ],
      },
    ],
    sorular: [
      { s: 'How long does the first examination take?', c: 'About ten minutes: an examination, an X-ray, and a talk about the plan.' },
      { s: 'How much tooth is removed for a porcelain veneer?', c: 'Between 0.5 and 1 mm. If you do not want your teeth cut, a composite veneer is the better choice.' },
      { s: 'Is the X-ray taken in the clinic?', c: 'Yes. The panoramic X-ray is taken in the clinic.' },
    ],
    ilgili: ['nisantasi', 'osmanbey', 'sisli'],
  },
  {
    slug: 'osmanbey',
    ad: 'Osmanbey',
    baslik: 'English-Speaking Dentist near Osmanbey | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist one metro stop from Osmanbey, Istanbul. Open from 07:00 to 23:00 every day, so you can come before or after work.',
    h1: 'An English-speaking dentist one metro stop from Osmanbey.',
    giris: 'From Osmanbey, the next M2 stop towards Hacıosman is Şişli-Mecidiyeköy. Our clinic is about five minutes on foot from there.',
    konu: 'a visit from Osmanbey',
    foto: { src: '/img/devrim-masa.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi in the clinic' },
    bolumler: [
      {
        h: 'Getting here',
        p: [
          'Take the M2 metro from Osmanbey in the direction of Hacıosman and get off at the next stop, Şişli-Mecidiyeköy. There is no change of line. The clinic is on Abide-i Hürriyet Caddesi, on the fourth floor of a building with a lift.',
        ],
      },
      {
        h: 'Before work or after it',
        p: [
          'People who work around Osmanbey and Mecidiyeköy rarely come at lunchtime. Most prefer early in the morning, before work, or in the evening on the way home. That is the reason the clinic opens at 07:00 and stays open until 23:00, every day of the week.',
        ],
      },
      {
        h: 'What we will tell you',
        p: [
          'At the examination we first talk about how to keep the tooth. Then we separate the treatment you need from the treatment you do not. If a filling is enough, we do not suggest a crown.',
        ],
      },
    ],
    sorular: [
      { s: 'How do I get to the clinic from Osmanbey?', c: 'M2 metro towards Hacıosman, one stop, to Şişli-Mecidiyeköy. Then about five minutes on foot.' },
      { s: 'Can I come after work?', c: 'Yes. The clinic is open until 23:00 every day.' },
      { s: 'Are you open at the weekend?', c: 'Yes. Saturday and Sunday have the same hours, 07:00 to 23:00.' },
    ],
    ilgili: ['mecidiyekoy', 'nisantasi', 'taksim'],
  },
  {
    slug: 'mecidiyekoy',
    ad: 'Mecidiyeköy',
    baslik: 'English-Speaking Dentist near Mecidiyeköy | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist five minutes on foot from Şişli-Mecidiyeköy metro. Early morning and late evening appointments, every day 07:00–23:00.',
    h1: 'An English-speaking dentist five minutes from Mecidiyeköy metro.',
    giris: 'If you work in Mecidiyeköy, the clinic is a short walk from the Şişli-Mecidiyeköy metro station, and it is open before your working day starts and long after it ends.',
    konu: 'a visit from Mecidiyeköy',
    foto: { src: '/img/devrim-calisirken.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi treating a patient' },
    bolumler: [
      {
        h: 'Early or late',
        p: [
          'Our patients from the offices around Mecidiyeköy mostly ask for one of two things: a time early in the morning before work, or a time late in the evening. Both are possible. We open at 07:00 and close at 23:00, and it is best to arrange the time on WhatsApp beforehand.',
        ],
      },
      {
        h: 'If you clench your teeth',
        p: [
          'For patients who grind their teeth or clench their jaw hard, we make a night guard. After the impression is taken, it is ready the following day.',
        ],
      },
      {
        h: 'Short visits',
        p: [
          'Many treatments fit into a single visit. A composite filling takes 10 to 15 minutes. A root canal treatment is usually finished in one session of 10 minutes to an hour, and tartar cleaning takes 5 to 15 minutes.',
        ],
      },
    ],
    sorular: [
      { s: 'Can I come before work?', c: 'Yes. We open at 07:00 every day. Arrange the time on WhatsApp first.' },
      { s: 'How late are you open?', c: 'Until 23:00 every day. We are closed from 23:00 to 07:00.' },
      { s: 'How quickly is a night guard ready?', c: 'The day after the impression is taken.' },
    ],
    ilgili: ['osmanbey', 'levent', 'sisli'],
  },
  {
    slug: 'taksim',
    ad: 'Taksim',
    baslik: 'English-Speaking Dentist near Taksim, Two Metro Stops | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist two metro stops from Taksim, Istanbul. M2 to Şişli-Mecidiyeköy, then five minutes on foot. Open every day 07:00–23:00.',
    h1: 'An English-speaking dentist two metro stops from Taksim.',
    giris: 'Our clinic is not in Taksim. It is in Şişli Merkez, and from Taksim you reach it on the M2 metro without changing lines.',
    konu: 'a visit from Taksim',
    foto: { src: '/img/bekleme-salonu.webp', alt: 'Waiting lounge of the clinic' },
    bolumler: [
      {
        h: 'The route from Taksim',
        liste: [
          'At Taksim station, take the M2 in the direction of Hacıosman.',
          'Pass Osmanbey and get off at the second stop, Şişli-Mecidiyeköy.',
          'The clinic is about five minutes on foot from the station.',
        ],
      },
      {
        h: 'If you are staying near Taksim or İstiklal',
        p: [
          'If you are visiting Istanbul and something goes wrong with a tooth, send a message on WhatsApp first, with a photo if you can, and we tell you when to come. The clinic is open from 07:00 to 23:00, Saturdays and Sundays included.',
        ],
      },
      {
        h: 'If you work there',
        p: [
          'You can come before work, from 07:00, or after it, until 23:00. At the examination we talk first about keeping the tooth and explain which treatment is needed and which is not.',
        ],
      },
    ],
    sorular: [
      { s: 'How many stops is the clinic from Taksim?', c: 'Two stops on the M2: Taksim, Osmanbey, Şişli-Mecidiyeköy. No change of line.' },
      { s: 'Is the clinic open in the evening?', c: 'Yes, until 23:00 every day.' },
      { s: 'I am a tourist with a toothache. Can you see me today?', c: 'Write or call first. We are open every day from 07:00 to 23:00 and tell you when to come.' },
    ],
    ilgili: ['cihangir', 'osmanbey', 'nisantasi'],
  },
  {
    slug: 'cihangir',
    ad: 'Cihangir',
    baslik: 'English-Speaking Dentist for Expats in Cihangir | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist for foreigners living in Cihangir, Istanbul. We start on WhatsApp, in English. Family clinic in Şişli, open every day 07:00–23:00.',
    h1: 'An English-speaking dentist for people living in Cihangir.',
    giris: 'Most of our foreign patients live around Cihangir and Şişli. With almost all of them, the first contact is a WhatsApp message.',
    konu: 'a visit from Cihangir',
    foto: { src: '/img/ekin-sipahi.webp', alt: 'Dt. Ekin Sipahi' },
    bolumler: [
      {
        h: 'How we talk to each other',
        p: [
          'Dt. Ekin Sipahi speaks English and talks to you directly. When another language is needed, we arrange an interpreter. Our foreign patients come mostly from Canada, the United Kingdom and Russia; we have also treated patients from France and Mexico.',
        ],
      },
      {
        h: 'Start with a message',
        p: [
          'Write to us on WhatsApp and describe the problem. A photograph helps, and an X-ray helps more if you have one. We tell you what the visit would be for and arrange a time.',
        ],
      },
      {
        h: 'Getting here from Cihangir',
        p: [
          'From Taksim station the clinic is two stops on the M2 metro: take the train towards Hacıosman and get off at Şişli-Mecidiyeköy. From the station it is about five minutes on foot.',
        ],
      },
    ],
    sorular: [
      { s: 'I am a foreigner living in Cihangir. Can I be your patient?', c: 'Yes. Most of our foreign patients live around Cihangir and Şişli. A WhatsApp message is enough to start.' },
      { s: 'Do I need to speak Turkish?', c: 'No. Dt. Ekin Sipahi speaks English, and we arrange an interpreter for other languages when needed.' },
      { s: 'Can I send an X-ray before I come?', c: 'Yes. Send it on WhatsApp and we tell you what we see.' },
    ],
    ilgili: ['taksim', 'nisantasi', 'sisli'],
  },
  {
    slug: 'levent',
    ad: 'Levent',
    baslik: 'English-Speaking Dentist near Levent, Two Metro Stops | Dt. Ekin Sipahi',
    aciklama: 'English-speaking dentist two metro stops from Levent, Istanbul. M2 to Şişli-Mecidiyeköy without changing lines. Open every day 07:00–23:00.',
    h1: 'An English-speaking dentist two metro stops from Levent.',
    giris: 'From Levent you reach our clinic on the M2 metro without changing lines: two stops, then about five minutes on foot.',
    konu: 'a visit from Levent',
    foto: { src: '/img/devrim-tedavi.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi treating a patient' },
    bolumler: [
      {
        h: 'The route',
        liste: [
          'From Levent: M2 towards Yenikapı, two stops, get off at Şişli-Mecidiyeköy.',
          'From 4. Levent: the same line, three stops. You pass Levent and Gayrettepe.',
          'From Etiler: M6 to Levent, then the M2.',
          'By car: along Büyükdere Caddesi in the direction of Mecidiyeköy.',
        ],
      },
      {
        h: 'Before or after the office',
        p: [
          'If you work in Levent, you can come before work, from 07:00, or on the way home, until 23:00. The hours are the same at the weekend.',
        ],
      },
      {
        h: 'Who comes from this side of the city',
        p: [
          'We have patients from Beşiktaş, Etiler, Levent and Ortaköy for every kind of treatment, root canal treatment included. What we can tell them is simple: the route is direct, the clinic is open every day, and we try to keep a tooth before we think about removing it.',
        ],
      },
    ],
    sorular: [
      { s: 'How do I get to the clinic from Levent?', c: 'M2 metro, two stops, to Şişli-Mecidiyeköy. No change of line, then about five minutes on foot.' },
      { s: 'Can I come after work?', c: 'Yes. The clinic is open until 23:00 every day.' },
      { s: 'How do I come from Etiler?', c: 'Take the M6 to Levent and change to the M2 there.' },
    ],
    ilgili: ['mecidiyekoy', 'osmanbey', 'sisli'],
  },
]

export function semtBul(slug: string) {
  return semtler.find(s => s.slug === slug)
}
