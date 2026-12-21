import type { Locale } from '@/site.config'

/** Fixed interface texts. Content texts live in the CMS. */
const dictionaries = {
  fr: {
    home: 'Accueil',
    about: 'À propos',
    faq: 'FAQ',
    contact: 'Contact',
    learnMore: 'En savoir plus',
    back: 'Retour',
    hours: 'Heures d’ouverture',
    address: 'Adresse',
    phone: 'Téléphone',
    openInMaps: 'Voir sur Google Maps',
    whatsappAction: 'Écrivez-nous sur WhatsApp',
    rights: 'Tous droits réservés.',
    skipToContent: 'Aller au contenu',
    menu: 'Menu',
  },
  en: {
    home: 'Home',
    about: 'About',
    faq: 'FAQ',
    contact: 'Contact',
    learnMore: 'Learn more',
    back: 'Back',
    hours: 'Opening hours',
    address: 'Address',
    phone: 'Phone',
    openInMaps: 'Open in Google Maps',
    whatsappAction: 'Message us on WhatsApp',
    rights: 'All rights reserved.',
    skipToContent: 'Skip to content',
    menu: 'Menu',
  },
} satisfies Record<Locale, Record<string, string>>

export type Dictionary = (typeof dictionaries)['fr']

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
