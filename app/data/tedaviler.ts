// Tedavi (para) sayfaları. Buradaki her klinik bilgi hekimin kendi söylediklerinden alınmıştır;
// yeni bir iddia eklemeden önce hekime sorulur. Fiyat, garanti, üstünlük iddiası yazılmaz.
import type { Sayfa } from './tip'

export const tedaviler: Sayfa[] = [
  {
    slug: 'dental-implants',
    ad: 'Dental implants',
    sorun: 'Missing teeth',
    kisa: 'Implants planned on a digital scan, with temporary teeth during healing.',
    baslik: 'Dental Implants in Şişli, Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Dental implants planned on a panoramic X-ray and a digital scan in Şişli, Istanbul. Temporary teeth during healing. Open every day 07:00–23:00.',
    h1: 'Dental implants, planned on a digital scan.',
    giris: 'Before we talk about an implant, we check whether your own tooth can be kept. When it cannot, the implant is planned on an X-ray and a digital scan, and you wear temporary teeth while it heals.',
    konu: 'dental implants',
    ozet: [
      ['Planning', 'Panoramic X-ray in the clinic, tomography when the bone needs a 3D look, digital impression'],
      ['Final teeth', 'About three months after surgery'],
      ['During healing', 'Temporary teeth'],
      ['Implant system', 'SIN'],
    ],
    bolumler: [
      {
        h: 'First question: can the tooth stay?',
        p: [
          'An implant replaces a tooth that is already lost or cannot be saved. We do not find it right to pull teeth that can still be used in order to place implants. So the first step is always the same: we look at whether a root canal treatment or a restoration can keep the tooth in your mouth.',
        ],
      },
      {
        h: 'How the treatment goes',
        liste: [
          'Evaluation. We examine you and take a panoramic X-ray in the clinic. When the bone needs to be seen in three dimensions, a tomography is added.',
          'Surgery. The implant is placed. If the width and density of the bone are good, this can be done in the same session as the extraction.',
          'Temporary teeth. You are not sent home with a gap. If the bone is good, the temporary teeth can be fixed on the implant straight away.',
          'Final teeth. About three months later, once the implant has joined with the bone, the impression is taken with a digital scanner and the final teeth are fitted.',
        ],
      },
      {
        h: 'Single tooth or a full arch',
        p: [
          'We place single implants and we restore full arches. For a full arch we generally use screw-retained teeth; cemented crowns are for restorations of a few units. When there is not enough bone, short implants are one of the options we look at.',
        ],
      },
      {
        h: 'An example from the clinic',
        p: [
          'A 65-year-old patient came with the back teeth of the lower right jaw missing. We placed three implants and planned a bridge on top. The impression was taken with the digital scanner. After about three months of healing, the zirconia bridge was prepared and fitted in one day.',
        ],
      },
      {
        h: 'What can go wrong, and what we do then',
        p: [
          'An implant can fail. The usual reasons are inflammation around the implant, heavy smoking and poor brushing. A failed implant can be done again, sometimes in a different position. We tell you this before the treatment, not after.',
        ],
      },
    ],
    sorular: [
      { s: 'Will I be without teeth while the implant heals?', c: 'No. You wear temporary teeth during the healing period.' },
      { s: 'How long does implant treatment take?', c: 'The final teeth are fitted about three months after surgery, once the implant has joined with the bone.' },
      { s: 'Can the implant be placed on the day of the extraction?', c: 'Yes, when the width and density of the bone are good. We decide after the examination and the X-ray.' },
      { s: 'Which implant system do you use?', c: 'We use the SIN implant system.' },
      { s: 'I live abroad. How many times do I need to come?', c: 'The treatment has two stages about three months apart: the surgery and the final teeth. Send us your X-ray on WhatsApp and we tell you what your case needs.' },
    ],
    ilgili: ['zirconia-crowns', 'root-canal-treatment'],
  },
  {
    slug: 'zirconia-crowns',
    ad: 'Zirconia crowns',
    sorun: 'Old or worn crowns',
    kisa: 'Renewed in monolithic zirconia, in a shade chosen for you.',
    baslik: 'Monolithic Zirconia Crowns in Şişli, Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Monolithic zirconia crowns for front and back teeth in Şişli, Istanbul. Digital impression, shade chosen for each patient. Open every day 07:00–23:00.',
    h1: 'Monolithic zirconia crowns, in a shade that suits your face.',
    giris: 'We use monolithic zirconia on all teeth, front teeth included. The impression is digital, the shade is chosen for you, and we do not make teeth that look like white tiles.',
    konu: 'zirconia crowns',
    ozet: [
      ['Material', 'Monolithic zirconia, on front and back teeth'],
      ['Impression', 'Digital, with an intraoral 3D scanner'],
      ['Fitting', 'In most cases one day after the scan'],
      ['Shade', 'Chosen for each patient'],
    ],
    bolumler: [
      {
        h: 'When a crown is the right answer',
        p: [
          'A crown is for a tooth that has lost a lot of its structure, for example after a large filling or a root canal treatment, and for old crowns that need to be renewed. If the tooth needs a root canal, that comes first; the crown is made afterwards. We do not cut healthy teeth for no reason: when the wish is only a nicer smile, we look at composite veneers first.',
        ],
      },
      {
        h: 'Why monolithic zirconia',
        p: [
          'Zirconia is hard and durable. Glass ceramics can look a little more delicate but are more brittle. We find monolithic zirconia the better material and use it on every tooth, including the front.',
        ],
      },
      {
        h: 'Shade and shape',
        p: [
          'There is no standard shade. The colour is chosen for each person, and we aim for the most natural result rather than the whitest one. The shape of the teeth is chosen with your face in mind as well.',
        ],
      },
      {
        h: 'How many days it takes',
        p: [
          'The impression is taken digitally with a 3D scanner. Our laboratory also works at weekends, and in most cases the crowns are fitted one day after the scan. Until then you wear temporary teeth. Temporary teeth are only for appearance: do not bite hard food with them.',
        ],
      },
      {
        h: 'Looking after a crown',
        p: [
          'A tooth under a crown can still decay if it is not brushed, and this can go as far as losing the tooth. Odour under a crown comes from a poor fit or from decay underneath; with a crown that fits well it is generally not a problem.',
        ],
      },
    ],
    vaka: 'zirkonyum',
    sorular: [
      { s: 'Do you use zirconia on front teeth too?', c: 'Yes. We use monolithic zirconia on all teeth, including the front teeth.' },
      { s: 'How long do I wait for my crowns?', c: 'The impression is digital and in most cases the crowns are fitted one day after the scan. You wear temporary teeth in between.' },
      { s: 'Will my teeth look too white?', c: 'No. The shade is chosen for each patient and we aim for a natural result.' },
      { s: 'Can the tooth under a crown decay?', c: 'Yes, if it is not brushed and looked after. A crown does not replace brushing.' },
    ],
    ilgili: ['composite-veneers', 'dental-implants'],
  },
  {
    slug: 'composite-veneers',
    ad: 'Composite veneers',
    sorun: 'A smile you want to change',
    kisa: 'Composite veneers placed without cutting the teeth.',
    baslik: 'Composite Veneers Without Cutting Teeth, Şişli Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Composite veneers (bonding) placed without cutting the teeth, in Şişli, Istanbul. The design is tried in your mouth before anything permanent is done.',
    h1: 'Composite veneers, placed without cutting your teeth.',
    giris: 'Most people who ask us for a smile makeover want straighter, nicer teeth without having them cut. Composite veneers do exactly that, and they are the aesthetic treatment we do most often.',
    konu: 'composite veneers',
    ozet: [
      ['Tooth reduction', 'None'],
      ['Sessions', 'Usually two'],
      ['Materials', 'Tokuyama Estelite Asteria and 3M composites'],
      ['Before anything permanent', 'The design is tried in your mouth'],
    ],
    bolumler: [
      {
        h: 'What a composite veneer is',
        p: [
          'A composite veneer, also called bonding, is a thin layer of tooth-coloured composite shaped directly on the tooth. The tooth is not ground down. It is well suited to mildly crowded teeth, gaps and worn edges.',
        ],
      },
      {
        h: 'You see it before you decide',
        p: [
          'We start with a trial in your own mouth. You see the design on your teeth, and nothing permanent is done until you approve it. If there is something you do not like, we change it together. The work is usually finished in two sessions.',
        ],
      },
      {
        h: 'Composite or porcelain?',
        p: [
          'Porcelain and e.max veneers need 0.5 to 1 mm of the tooth to be removed. There is no porcelain veneer that leaves the tooth completely untouched. For this reason we do not find it right to cut the teeth of young patients only to look better. Porcelain is something we consider more for older patients with little crowding, and we also look at habits such as clenching before choosing.',
        ],
      },
      {
        h: 'How long they last',
        p: [
          'With good care and regular cleaning visits, a polish is often all a composite veneer needs. We have patients who come back after twenty years only to have theirs polished. Surface stains are removed by polishing at the cleaning visit; the colour itself does not change permanently.',
        ],
      },
    ],
    vaka: 'kompozit',
    sorular: [
      { s: 'Are my teeth cut for composite veneers?', c: 'No. Composite veneers are placed without cutting the teeth.' },
      { s: 'How many visits do composite veneers take?', c: 'Usually two sessions. The design is tried in your mouth first.' },
      { s: 'Can porcelain veneers be done without cutting?', c: 'No. Porcelain and e.max veneers need 0.5 to 1 mm of tooth reduction. If you do not want your teeth cut, composite is the better choice.' },
      { s: 'Do composite veneers stain?', c: 'Surface stains can form, and they are polished away at the cleaning visit.' },
    ],
    ilgili: ['teeth-whitening', 'zirconia-crowns'],
  },
  {
    slug: 'root-canal-treatment',
    ad: 'Root canal treatment',
    sorun: 'A tooth you fear losing',
    kisa: 'Usually finished in one visit, so the tooth stays in your mouth.',
    baslik: 'Root Canal Treatment in One Visit, Şişli Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Root canal treatment in Şişli, Istanbul, usually finished in one session of 10 to 60 minutes. The aim is to keep your own tooth. Open every day 07:00–23:00.',
    h1: 'Root canal treatment, usually in one visit.',
    giris: 'A root canal is how a badly decayed or painful tooth is kept instead of pulled. In our clinic it is usually finished in a single session.',
    konu: 'root canal treatment',
    ozet: [
      ['Sessions', 'Usually one'],
      ['Time in the chair', '10 to 60 minutes, depending on the canals'],
      ['Eating', 'Once the numbness has worn off'],
      ['Pregnancy and breastfeeding', 'Treatment can be done'],
    ],
    bolumler: [
      {
        h: 'When you need one',
        p: [
          'Mild sensitivity usually means decay is getting close to the nerve. If it is left, it can turn into a root canal case later; how soon depends on how deep the decay is. Once pain has started, do not wait. We do not suggest home remedies for toothache: a painkiller may quieten it for a while, but the decay keeps going deeper.',
        ],
      },
      {
        h: 'How long it takes',
        p: [
          'In our clinic a root canal takes between 10 minutes and an hour and is finished in one session. Back teeth with several or curved canals take longer. You can eat once the numbness has worn off. Some sensitivity afterwards can happen when a lot of the tooth has been destroyed.',
        ],
      },
      {
        h: 'Abscess and swelling',
        p: [
          'An abscessed tooth is treated with a root canal that also drains the infection. Antibiotics alone do not solve it, and we prescribe them only when the X-ray shows a reason. If the tooth is beyond saving, it is removed; that decision is made after the examination. Swelling that spreads to the eye or neck, or trouble breathing or swallowing, needs a hospital straight away.',
        ],
      },
      {
        h: 'After the root canal',
        p: [
          'If the tooth has lost a lot of its structure, it is covered with a crown after the root canal, in that order. A root canal that has failed can be treated again. Some teeth cannot be saved the second time; it depends on the tooth and the bone around it, and we tell you which is the case.',
        ],
      },
      {
        h: 'An example from the clinic',
        p: [
          'A patient came to us after a blow to a front tooth. The root canal was finished in two sessions. The tooth had darkened, so it was lightened from the inside over a few more visits, without changing how the smile looked.',
        ],
      },
    ],
    sorular: [
      { s: 'How many visits does a root canal take?', c: 'Usually one. It takes between 10 minutes and an hour depending on the canals.' },
      { s: 'When can I eat after a root canal?', c: 'When the numbness has worn off.' },
      { s: 'Can a root canal be done during pregnancy?', c: 'Yes. Root canal treatment and fillings can be done during pregnancy and breastfeeding.' },
      { s: 'Can a failed root canal be treated again?', c: 'Yes, retreatment is possible. Some teeth cannot be saved; we tell you after the examination and X-ray.' },
    ],
    ilgili: ['zirconia-crowns', 'wisdom-tooth-removal'],
  },
  {
    slug: 'wisdom-tooth-removal',
    ad: 'Wisdom tooth removal',
    sorun: 'A troublesome wisdom tooth',
    kisa: 'The one that hurts is removed. The one that causes no trouble is left alone.',
    baslik: 'Wisdom Tooth Removal in Şişli, Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Wisdom tooth removal in Şişli, Istanbul. Painful wisdom teeth are removed, quiet ones are left alone. Open every day 07:00–23:00, Sundays included.',
    h1: 'Wisdom teeth: the one that hurts comes out, the quiet one stays.',
    giris: 'A wisdom tooth that hurts needs to be removed; nothing else settles it. A wisdom tooth that causes no trouble does not need to be touched.',
    konu: 'a wisdom tooth',
    ozet: [
      ['Extraction time', '1 to 20 minutes, depending on the position of the tooth'],
      ['Numbness', 'Gone within about two hours'],
      ['Stitches', 'Only after difficult extractions'],
      ['Sport', 'After 48 hours'],
    ],
    bolumler: [
      {
        h: 'Remove it or leave it?',
        p: [
          'Pain from a wisdom tooth spreads to the ear, the throat and the whole side of the face. When that happens the tooth is removed. If your wisdom tooth is not causing pain or damage, we do not remove it just because it is there.',
        ],
      },
      {
        h: 'How hard the extraction is',
        p: [
          'An extraction takes anything from a minute to twenty minutes. The more the tooth is tilted, the harder it is; the hardest are teeth whose crown is turned backwards, and teeth lying on their side. We tell you which kind yours is after the X-ray.',
        ],
      },
      {
        h: 'The first days afterwards',
        liste: [
          'Do not spit. Light oozing is swallowed. Spitting is a common reason for bleeding that does not stop.',
          'Nothing very hot or very cold. No tea and no alcohol.',
          'Smoke as little as possible, and not at all for at least the first day.',
          'Do not chew on that side. Brush as usual and keep the area clean.',
          'Use ice after a difficult extraction, to keep the swelling down.',
          'Pain lasts a few days; after a surgical extraction it can last up to a week.',
          'If the bleeding is heavy, or the numbness has not gone after two hours, contact us.',
        ],
      },
      {
        h: 'Pain that starts a few days later',
        p: [
          'Pain that begins one to three days after the extraction, with an empty-looking socket, is a dry socket. Spitting, heavy smoking and drinking through a straw are the usual causes. Come back and we treat it.',
        ],
      },
    ],
    sorular: [
      { s: 'Should every wisdom tooth be removed?', c: 'No. A wisdom tooth that hurts is removed. One that causes no trouble is left alone.' },
      { s: 'How long does a wisdom tooth extraction take?', c: 'From one minute to about twenty, depending on how the tooth is positioned.' },
      { s: 'Can I have a wisdom tooth removed on a Sunday?', c: 'Yes. The clinic is open every day from 07:00 to 23:00, and on Sundays most of our patients come because of pain.' },
      { s: 'When can I do sport after the extraction?', c: 'After 48 hours.' },
    ],
    ilgili: ['root-canal-treatment', 'dental-implants'],
  },
  {
    slug: 'teeth-whitening',
    ad: 'Teeth whitening',
    sorun: 'Teeth that have darkened',
    kisa: 'Whitening done in the clinic, in one session of about an hour.',
    baslik: 'In-Clinic Teeth Whitening in Şişli, Istanbul | Dt. Ekin Sipahi',
    aciklama: 'Teeth whitening done in the clinic in one session of about an hour, in Şişli, Istanbul. Who it suits, how long it lasts and what to avoid afterwards.',
    h1: 'Teeth whitening, done in the clinic in about an hour.',
    giris: 'We whiten teeth in the clinic, in a single session. We do not give whitening trays to use at home.',
    konu: 'teeth whitening',
    ozet: [
      ['Where', 'In the clinic'],
      ['Session', 'One, about an hour'],
      ['Material', 'Biowhiten'],
      ['Afterwards', 'Avoid staining food and drink for a week'],
    ],
    bolumler: [
      {
        h: 'Is whitening harmful?',
        p: [
          'Whitening done properly does not harm the teeth. Sensitivity afterwards depends a great deal on the material that is used. We use Biowhiten.',
        ],
      },
      {
        h: 'Who should wait',
        p: [
          'We do not whiten teeth that are already very sensitive. First the reason for the sensitivity is treated, for example with fillings or a small gum procedure, and whitening may become possible after that.',
        ],
      },
      {
        h: 'How long it lasts',
        p: [
          'It varies from person to person: it can be three months or a year, and on average one to two years. Smoking, how much tea and coffee you drink, and tartar all shorten it. Whitening can be repeated.',
        ],
      },
      {
        h: 'After the session',
        p: [
          'For one week, stay away from things that stain, such as red wine. If the goal is a different shape as well as a lighter colour, composite veneers may be the better answer, and we tell you so.',
        ],
      },
    ],
    sorular: [
      { s: 'How long does whitening take?', c: 'One session of about an hour, in the clinic.' },
      { s: 'Do you give home whitening trays?', c: 'No. We whiten in the clinic only.' },
      { s: 'How long does the result last?', c: 'On average one to two years. Smoking, tea, coffee and tartar shorten it.' },
      { s: 'My teeth are very sensitive. Can I have them whitened?', c: 'Not straight away. The cause of the sensitivity is treated first; whitening may be possible afterwards.' },
    ],
    ilgili: ['composite-veneers', 'zirconia-crowns'],
  },
]

export function tedaviBul(slug: string) {
  return tedaviler.find(t => t.slug === slug)
}
