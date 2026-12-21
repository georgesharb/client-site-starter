/**
 * Per-client settings. Change these first when starting a new client site.
 * Everything a client edits themselves (texts, photos, phone, hours…) lives in the CMS instead.
 */
export const siteConfig = {
  /** Languages the site is available in. The first one is the default. */
  locales: [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
  ],
  defaultLocale: 'fr',
  /**
   * What the main collection is called on this site.
   * A clinic sells "services", a bakery sells "products".
   */
  catalog: {
    path: 'services',
    singular: { fr: 'Service', en: 'Service' },
    plural: { fr: 'Nos services', en: 'Our services' },
  },
} as const

export type Locale = (typeof siteConfig.locales)[number]['code']

export const localeCodes = siteConfig.locales.map((l) => l.code) as Locale[]

export function isLocale(value: string): value is Locale {
  return (localeCodes as string[]).includes(value)
}
