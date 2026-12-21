import type { MetadataRoute } from 'next'

import { getServices } from '@/lib/payload'
import { siteUrl } from '@/lib/utils'
import { localeCodes, siteConfig } from '@/site.config'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await getServices(siteConfig.defaultLocale)
  const paths = ['', ...services.map((s) => `/${siteConfig.catalog.path}/${s.slug}`)]
  return paths.flatMap((path) =>
    localeCodes.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(localeCodes.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  )
}
