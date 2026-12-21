import type { SiteSetting } from '@/payload-types'
import { asMedia, siteUrl } from '@/lib/utils'

/** Structured data so Google can show the business name, address, phone and hours. */
export function LocalBusinessJsonLd({ settings }: { settings: SiteSetting }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings.businessName,
    description: settings.tagline ?? undefined,
    url: siteUrl,
    telephone: settings.phone ?? undefined,
    email: settings.email ?? undefined,
    address: settings.address ?? undefined,
    image: asMedia(settings.logo)?.url ? `${siteUrl}${asMedia(settings.logo)!.url}` : undefined,
    sameAs: Object.values(settings.socials ?? {}).filter(Boolean),
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
