import type { Metadata } from 'next'

import { localeCodes, siteConfig, type Locale } from '@/site.config'
import { siteUrl } from './utils'

/** Builds title, description, social previews and language alternates for a page. */
export function buildMetadata({
  locale,
  path = '',
  title,
  description,
  image,
}: {
  locale: Locale
  path?: string
  title: string
  description?: string | null
  image?: string | null
}): Metadata {
  const languages = Object.fromEntries(localeCodes.map((l) => [l, `${siteUrl}/${l}${path}`]))
  return {
    title,
    description: description ?? undefined,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `${siteUrl}/${locale}${path}`,
      languages: { ...languages, 'x-default': `${siteUrl}/${siteConfig.defaultLocale}${path}` },
    },
    openGraph: {
      title,
      description: description ?? undefined,
      url: `${siteUrl}/${locale}${path}`,
      locale,
      type: 'website',
      images: image ? [{ url: image }] : undefined,
    },
  }
}
