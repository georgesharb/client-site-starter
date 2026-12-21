/**
 * Fills the site with sample content so it looks complete on first run.
 *   pnpm seed
 * Safe to re-run: it replaces the sample services and overwrites the home page and business info.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const paragraph = (text: string) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        children: [
          { type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
        ],
      },
    ],
  },
})

const services = [
  {
    slug: 'signature-treatment',
    order: 1,
    fr: {
      title: 'Soin signature',
      summary: 'Notre soin le plus demandé, adapté à chaque client.',
      price: 'À partir de 80 $',
      body: 'Décrivez ici le service en détail : déroulement, durée, résultats attendus et conseils.',
    },
    en: {
      title: 'Signature treatment',
      summary: 'Our most requested treatment, tailored to every client.',
      price: 'From $80',
      body: 'Describe the service in detail here: what happens, how long it takes, expected results and aftercare.',
    },
  },
  {
    slug: 'express-session',
    order: 2,
    fr: {
      title: 'Séance express',
      summary: 'Un résultat visible en moins de 30 minutes.',
      price: '45 $',
      body: 'Un texte d’exemple à remplacer par le vrai contenu du client.',
    },
    en: {
      title: 'Express session',
      summary: 'Visible results in under 30 minutes.',
      price: '$45',
      body: 'Sample text to replace with the client’s real content.',
    },
  },
  {
    slug: 'gift-box',
    order: 3,
    fr: {
      title: 'Coffret cadeau',
      summary: 'Le cadeau parfait, prêt à offrir.',
      price: '60 $',
      body: 'Un texte d’exemple à remplacer par le vrai contenu du client.',
    },
    en: {
      title: 'Gift box',
      summary: 'The perfect gift, ready to give.',
      price: '$60',
      body: 'Sample text to replace with the client’s real content.',
    },
  },
]

async function seed() {
  const payload = await getPayload({ config })

  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email: 'admin@example.com', password: 'changeme123' },
    })
    payload.logger.info('Created admin user admin@example.com / changeme123 (change it!)')
  }

  await payload.delete({
    collection: 'services',
    where: { slug: { in: services.map((s) => s.slug) } },
  })
  for (const s of services) {
    const doc = await payload.create({
      collection: 'services',
      locale: 'fr',
      data: {
        slug: s.slug,
        order: s.order,
        title: s.fr.title,
        summary: s.fr.summary,
        price: s.fr.price,
        description: paragraph(s.fr.body),
      },
    })
    await payload.update({
      collection: 'services',
      id: doc.id,
      locale: 'en',
      data: {
        title: s.en.title,
        summary: s.en.summary,
        price: s.en.price,
        description: paragraph(s.en.body),
      },
    })
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'fr',
    data: {
      businessName: 'Studio Exemple',
      tagline: 'Votre slogan ici',
      phone: '+1 (514) 555-0123',
      whatsapp: '15145550123',
      email: 'bonjour@exemple.com',
      address: '123 Rue Exemple\nMontréal, QC',
      mapsUrl: 'https://maps.google.com',
      hours: [
        { days: 'Lundi – Vendredi', time: '9 h – 18 h' },
        { days: 'Samedi', time: '10 h – 16 h' },
      ],
      primaryAction: { label: 'Prendre rendez-vous', url: '' },
      socials: { instagram: 'https://instagram.com', facebook: '', tiktok: '' },
    },
  })
  const settingsEn = await payload.findGlobal({ slug: 'site-settings', locale: 'fr' })
  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'en',
    data: {
      tagline: 'Your tagline here',
      hours: settingsEn.hours?.map((h, i) => ({
        id: h.id,
        days: ['Monday – Friday', 'Saturday'][i],
        time: ['9 am – 6 pm', '10 am – 4 pm'][i],
      })),
      primaryAction: { label: 'Book now' },
    },
  })

  await payload.updateGlobal({
    slug: 'home',
    locale: 'fr',
    data: {
      hero: {
        eyebrow: 'Bienvenue',
        heading: 'Un titre qui donne envie de rester',
        subheading: 'Une ou deux phrases qui expliquent ce que vous offrez et pour qui.',
      },
      about: {
        heading: 'Notre histoire',
        text: 'Présentez l’entreprise, son équipe et ce qui la rend unique.',
      },
      steps: {
        heading: 'Comment ça marche',
        items: [
          {
            title: 'Choisissez',
            text: 'Parcourez nos services et trouvez celui qui vous convient.',
          },
          { title: 'Réservez', text: 'Contactez-nous ou réservez en ligne en quelques secondes.' },
          { title: 'Profitez', text: 'Nous nous occupons du reste.' },
        ],
      },
      faq: {
        heading: 'Questions fréquentes',
        items: [
          {
            question: 'Comment prendre rendez-vous ?',
            answer: 'Par téléphone, WhatsApp ou avec le bouton de réservation.',
          },
          {
            question: 'Quels modes de paiement acceptez-vous ?',
            answer: 'Comptant, carte de débit et carte de crédit.',
          },
        ],
      },
      cta: {
        heading: 'Parlons-en',
        text: 'Une question ? Écrivez-nous, nous répondons rapidement.',
      },
    },
  })
  const homeFr = await payload.findGlobal({ slug: 'home', locale: 'fr' })
  await payload.updateGlobal({
    slug: 'home',
    locale: 'en',
    data: {
      hero: {
        eyebrow: 'Welcome',
        heading: 'A headline that makes people stay',
        subheading: 'One or two sentences on what you offer and who it is for.',
      },
      about: {
        heading: 'Our story',
        text: 'Introduce the business, the team, and what makes it different.',
      },
      steps: {
        heading: 'How it works',
        items: homeFr.steps?.items?.map((item, i) => ({
          id: item.id,
          title: ['Choose', 'Book', 'Enjoy'][i],
          text: [
            'Browse our services and find the right one.',
            'Contact us or book online in seconds.',
            'We take care of the rest.',
          ][i],
        })),
      },
      faq: {
        heading: 'Frequently asked questions',
        items: homeFr.faq?.items?.map((item, i) => ({
          id: item.id,
          question: ['How do I book?', 'Which payment methods do you accept?'][i],
          answer: [
            'By phone, WhatsApp, or with the booking button.',
            'Cash, debit and credit card.',
          ][i],
        })),
      },
      cta: { heading: 'Let’s talk', text: 'Questions? Message us, we reply quickly.' },
    },
  })

  payload.logger.info('Seed complete.')
  process.exit(0)
}

// Top-level await: `payload run` exits as soon as this module finishes loading.
await seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
