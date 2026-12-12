// Niyet sayfaları (kök dizinde): acil, gece, hafta sonu, pazar, İngilizce konuşan hekim, yurt dışından gelenler.
// DİKKAT: klinik 7/24 değildir, nöbetçi ya da acil servis değildir. Saatler her gün 07:00–23:00.
// Bu sayfaların hiçbiri "24 hours", "on-call", "hospital", "emergency room" iddiası taşımaz; kapalı saatler açıkça yazılır.
import type { Sayfa } from './tip'

export const niyetler: Sayfa[] = [
  {
    slug: 'emergency-dentist-istanbul',
    ad: 'Emergency dentist',
    baslik: 'Emergency Dentist in Istanbul, Open 07:00–23:00 Every Day | Dt. Ekin Sipahi',
    aciklama: 'Tooth pain, swelling or a broken tooth in Istanbul? Our clinic in Şişli is open every day from 07:00 to 23:00. Call or write first and we tell you when to come.',
    h1: 'Tooth pain in Istanbul? We are open from 07:00 to 23:00, every day.',
    giris: 'If you are in pain, call or write to us before you set off. We are a dental clinic, not a hospital, and we are not open through the night; but between 07:00 and 23:00, seven days a week, we are here.',
    konu: 'an urgent dental problem',
    ozet: [
      ['Open', 'Every day, 07:00 to 23:00'],
      ['Closed', '23:00 to 07:00'],
      ['Before you come', 'Call or send a WhatsApp message'],
      ['Language', 'English spoken'],
    ],
    foto: { src: '/img/devrim-tedavi.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi treating a patient' },
    bolumler: [
      {
        h: 'What we do for a painful tooth',
        p: [
          'Most people who come to us in pain need one of two things: a root canal treatment, which is usually finished in one session, or the removal of a wisdom tooth. An abscessed tooth is treated with a root canal that also drains the infection. If the tooth cannot be saved it is removed, and that is decided after the examination and the X-ray.',
        ],
      },
      {
        h: 'What you should not do at home',
        p: [
          'We do not recommend home remedies. Do not put aspirin or clove on the tooth and do not apply heat. A painkiller you already have may quieten the pain for a while, but it does not stop the decay from going deeper. Do not take leftover antibiotics on your own.',
        ],
      },
      {
        h: 'When you need a hospital instead',
        p: [
          'Swelling that spreads towards the eye or the neck, or difficulty breathing or swallowing, are reasons to go to a hospital emergency department straight away, at any hour. The same applies between 23:00 and 07:00, when our clinic is closed.',
        ],
      },
      {
        h: 'How to reach us quickly',
        p: [
          'Send a WhatsApp message or call. Tell us where it hurts and since when; a photograph helps. We tell you at what time to come the same day.',
        ],
      },
    ],
    sorular: [
      { s: 'Are you open through the night?', c: 'No. The clinic is open every day from 07:00 to 23:00 and closed from 23:00 to 07:00.' },
      { s: 'Can I come today without an appointment?', c: 'Usually yes, but please call or write first so that we can tell you the right time.' },
      { s: 'Do you treat tourists and visitors?', c: 'Yes. Dt. Ekin Sipahi speaks English and talks to you directly.' },
      { s: 'I have a swollen face. What should I do?', c: 'Contact us at once. If the swelling spreads to the eye or neck, or you have trouble breathing or swallowing, go to a hospital emergency department.' },
    ],
    ilgili: ['dentist-open-late-istanbul', 'dentist-open-sunday-istanbul'],
  },
  {
    slug: 'dentist-open-late-istanbul',
    ad: 'Dentist open late',
    baslik: 'Dentist Open Late in Istanbul, Until 23:00 Every Night | Dt. Ekin Sipahi',
    aciklama: 'A dentist in Istanbul open in the evening until 23:00, every day of the week. Family clinic in Şişli, five minutes from the metro. English spoken.',
    h1: 'A dentist in Istanbul open until 23:00 every night.',
    giris: 'Our clinic in Şişli stays open until 23:00, seven days a week. In the evening every kind of treatment is done, not only urgent work.',
    konu: 'an evening appointment',
    ozet: [
      ['Evening hours', 'Until 23:00, every day'],
      ['Overnight', 'Closed from 23:00 to 07:00'],
      ['Treatments in the evening', 'All of them, root canal treatment included'],
      ['Metro', 'M2 Şişli-Mecidiyeköy, five minutes on foot'],
    ],
    foto: { src: '/img/bekleme-salonu.webp', alt: 'Waiting lounge of the clinic' },
    bolumler: [
      {
        h: 'Why we stay open late',
        p: [
          'Many of our patients work in the offices around Mecidiyeköy and Osmanbey and rarely come at lunchtime. They come before work or after it. That is why the clinic opens at 07:00 and does not close until 23:00.',
        ],
      },
      {
        h: 'What can be done in the evening',
        p: [
          'Between 20:00 and 23:00 everything is done: examinations, fillings, root canal treatment, extractions and painful cases. You can usually come the same day, but it is better to speak to us first so that we can give you a time.',
        ],
      },
      {
        h: 'After 23:00',
        p: [
          'We are closed overnight and we are not an on-call service. For swelling that spreads to the eye or neck, or trouble breathing or swallowing, go to a hospital emergency department.',
        ],
      },
    ],
    sorular: [
      { s: 'What time do you close?', c: 'At 23:00, every day of the week.' },
      { s: 'Can I have a root canal treatment in the evening?', c: 'Yes. Every treatment is done in the evening hours as well.' },
      { s: 'Are you open after midnight?', c: 'No. We are closed from 23:00 to 07:00.' },
    ],
    ilgili: ['emergency-dentist-istanbul', 'weekend-dentist-istanbul'],
  },
  {
    slug: 'weekend-dentist-istanbul',
    ad: 'Weekend dentist',
    baslik: 'Weekend Dentist in Istanbul, Saturday and Sunday 07:00–23:00 | Dt. Ekin Sipahi',
    aciklama: 'A dentist in Istanbul open on Saturday and Sunday from 07:00 to 23:00. Both dentists are in the clinic at weekends, and the laboratory works too.',
    h1: 'A dentist in Istanbul open all weekend.',
    giris: 'Saturday and Sunday are normal working days for us. The hours are the same as during the week, 07:00 to 23:00, and both dentists are in the clinic.',
    konu: 'a weekend appointment',
    ozet: [
      ['Saturday', '07:00 to 23:00'],
      ['Sunday', '07:00 to 23:00'],
      ['Who is in', 'Both dentists'],
      ['Laboratory', 'Also works at weekends'],
    ],
    foto: { src: '/img/iki-hekim.webp', alt: 'Dt. Ekin Sipahi and Dr. Dt. Devrim Biriken Sipahi treating a patient together' },
    bolumler: [
      {
        h: 'Not a reduced service',
        p: [
          'At the weekend Dr. Dt. Devrim Biriken Sipahi and Dt. Ekin Sipahi are both here, and every treatment is done. The most common weekend visits are root canal treatments, extractions, fillings and people in pain.',
        ],
      },
      {
        h: 'Crowns and implant teeth at the weekend',
        p: [
          'Work that depends on the laboratory, such as zirconia crowns and the teeth fitted on implants, does not have to wait for Monday. The impression is taken digitally with a 3D scanner, our laboratory also works at weekends, and in most cases the crowns are fitted in one day.',
        ],
      },
      {
        h: 'How to arrange it',
        p: [
          'Call or write to us on the day. We tell you what time suits, depending on how busy the clinic is.',
        ],
      },
      {
        h: 'Public holidays',
        p: [
          'We are open on public and religious holidays too. Call first and we find a suitable time.',
        ],
      },
    ],
    sorular: [
      { s: 'Are you open on Saturday?', c: 'Yes, from 07:00 to 23:00.' },
      { s: 'Are both dentists in at the weekend?', c: 'Yes. Both dentists work on Saturday and Sunday.' },
      { s: 'Can a crown be made at the weekend?', c: 'In most cases yes. The impression is digital and our laboratory works at weekends.' },
    ],
    ilgili: ['dentist-open-sunday-istanbul', 'dentist-open-late-istanbul'],
  },
  {
    slug: 'dentist-open-sunday-istanbul',
    ad: 'Dentist open on Sunday',
    baslik: 'Dentist Open on Sunday in Istanbul, 07:00–23:00 | Dt. Ekin Sipahi',
    aciklama: 'A dentist open on Sunday in Istanbul, from 07:00 to 23:00. Most Sunday patients come with pain: a wisdom tooth is removed or a root canal is done the same day.',
    h1: 'A dentist open on Sunday in Istanbul.',
    giris: 'Our clinic in Şişli is open on Sundays from 07:00 to 23:00. Most of the patients we see on a Sunday come because of pain.',
    konu: 'a Sunday appointment',
    ozet: [
      ['Sunday hours', '07:00 to 23:00'],
      ['Most common', 'Wisdom tooth removal, root canal treatment'],
      ['Who is in', 'Both dentists'],
      ['Before you come', 'Call or send a WhatsApp message'],
    ],
    foto: { src: '/img/devrim-calisirken.webp', alt: 'Dr. Dt. Devrim Biriken Sipahi treating a patient' },
    bolumler: [
      {
        h: 'What a Sunday in the clinic looks like',
        p: [
          'On Sundays nearly everyone who comes is in pain. The treatment is usually one of two: a wisdom tooth is removed, or a root canal treatment is done. A root canal is usually finished in a single session, so you do not have to wait for Monday to be out of pain.',
        ],
      },
      {
        h: 'Everything else is possible too',
        p: [
          'Sunday is not only for pain. Both dentists are in the clinic and every treatment is done. Our laboratory works on Sundays as well, so crowns and implant teeth can move forward.',
        ],
      },
      {
        h: 'Call first',
        p: [
          'Send a message or call before you come. We tell you the time that suits that day.',
        ],
      },
    ],
    sorular: [
      { s: 'Are you really open on Sunday?', c: 'Yes. Every Sunday from 07:00 to 23:00.' },
      { s: 'Can a tooth be extracted on a Sunday?', c: 'Yes. Wisdom tooth removal is one of the most common Sunday treatments.' },
      { s: 'Does the laboratory work on Sunday?', c: 'Yes. Our laboratory also works on Sundays.' },
    ],
    ilgili: ['weekend-dentist-istanbul', 'emergency-dentist-istanbul'],
  },
  {
    slug: 'english-speaking-dentist-istanbul',
    ad: 'English-speaking dentist',
    baslik: 'English-Speaking Dentist in Istanbul (Şişli) | Dt. Ekin Sipahi',
    aciklama: 'An English-speaking dentist in Istanbul. Dt. Ekin Sipahi talks to you directly, without an interpreter, in a family clinic in Şişli open every day 07:00–23:00.',
    h1: 'An English-speaking dentist in Istanbul.',
    giris: 'Dt. Ekin Sipahi speaks English and explains your treatment to you himself. He works in a family clinic in Şişli together with Dr. Dt. Devrim Biriken Sipahi, a dentist for 35 years.',
    konu: 'an appointment in English',
    ozet: [
      ['Language', 'English, directly with the dentist'],
      ['Other languages', 'An interpreter is arranged when needed'],
      ['First contact', 'WhatsApp'],
      ['First examination', '10 to 15 minutes'],
    ],
    foto: { src: '/img/ekin-sipahi.webp', alt: 'Dt. Ekin Sipahi' },
    bolumler: [
      {
        h: 'Why it matters',
        p: [
          'A treatment plan is only yours if you understand it. At the first examination we look at the general condition of your teeth, then tell you what needs to be done and where the problem is, in plain English. You hear which treatment is necessary and which is not.',
        ],
      },
      {
        h: 'Who comes to us',
        p: [
          'Most of our foreign patients live in Istanbul, around Cihangir and Şişli. They come mostly from Canada, the United Kingdom and Russia, and we have treated patients from France and Mexico as well.',
        ],
      },
      {
        h: 'How we work',
        p: [
          'We do only the treatment that is needed. We do not cut healthy teeth for a quicker result: when the wish is a nicer smile, we look at composite veneers first, because they are placed without grinding the teeth down. And before an implant, we check whether your own tooth can be kept.',
        ],
      },
      {
        h: 'Starting',
        p: [
          'Write to us on WhatsApp in English. Describe the problem and send a photograph or an X-ray if you have one. We answer and arrange a time.',
        ],
      },
    ],
    sorular: [
      { s: 'Will I speak to the dentist directly?', c: 'Yes. Dt. Ekin Sipahi speaks English and talks to you himself.' },
      { s: 'Can I write to you in English on WhatsApp?', c: 'Yes. That is how most of our foreign patients start.' },
      { s: 'What if I speak another language?', c: 'We arrange an interpreter when one is needed.' },
    ],
    ilgili: ['dental-treatment-in-istanbul', 'emergency-dentist-istanbul'],
  },
  {
    slug: 'dental-treatment-in-istanbul',
    ad: 'Coming from abroad',
    baslik: 'Dental Treatment in Istanbul for Patients from Abroad | Dt. Ekin Sipahi',
    aciklama: 'Travelling to Istanbul for dental treatment? Send your X-ray first. A family clinic in Şişli that plans digitally and does only the treatment you need.',
    h1: 'Travelling to Istanbul for dental treatment.',
    giris: 'Before you book a flight, send us your X-ray. We tell you what the visit would be for, how many stages it has, and whether you need it at all.',
    konu: 'treatment for a patient coming from abroad',
    ozet: [
      ['First step', 'Your X-ray on WhatsApp'],
      ['Zirconia crowns', 'In most cases fitted one day after the digital scan'],
      ['Implants', 'Two stages, about three months apart'],
      ['Language', 'English spoken'],
    ],
    foto: { src: '/img/tedavi-odasi.webp', alt: 'Treatment room of the clinic' },
    bolumler: [
      {
        h: 'What kind of clinic we are',
        p: [
          'We are a family clinic: a mother with 35 years in dentistry and her son, who trained further in oral implantology. We do only the treatment that is needed, and we do not cut healthy teeth to finish a smile quickly. Teeth are made in a natural shade, chosen for each patient.',
        ],
      },
      {
        h: 'How long you need to stay',
        liste: [
          'Zirconia crowns: the impression is digital and in most cases the crowns are fitted one day after the scan.',
          'Composite veneers: usually two sessions.',
          'Implants: two stages. The surgery, and the final teeth about three months later. You wear temporary teeth in between.',
          'Whitening: one session of about an hour.',
          'Root canal treatment: usually one session.',
        ],
      },
      {
        h: 'Digital planning',
        p: [
          'Impressions are taken with an intraoral 3D scanner. Implants are planned on a panoramic X-ray, with a tomography when the bone needs to be seen in three dimensions. Our laboratory also works at weekends.',
        ],
      },
      {
        h: 'Before you travel',
        p: [
          'Send the X-ray and a few photographs on WhatsApp. If the treatment you were told you need looks unnecessary to us, we say so. Then we agree the dates together. The clinic is open every day from 07:00 to 23:00, which leaves room to fit the visits into a short stay.',
        ],
      },
    ],
    vaka: 'zirkonyum',
    sorular: [
      { s: 'Can you tell me what I need before I travel?', c: 'We can tell you what we see on your X-ray and photographs. The final plan is made after the examination in the clinic.' },
      { s: 'How many trips do implants need?', c: 'Two. The surgery, and about three months later the final teeth.' },
      { s: 'Do you speak English?', c: 'Yes. Dt. Ekin Sipahi speaks English and talks to you directly.' },
      { s: 'Are you open at weekends?', c: 'Yes. Every day from 07:00 to 23:00, Saturdays and Sundays included.' },
    ],
    ilgili: ['english-speaking-dentist-istanbul', 'weekend-dentist-istanbul'],
  },
]

export function niyetBul(slug: string) {
  return niyetler.find(n => n.slug === slug)
}
