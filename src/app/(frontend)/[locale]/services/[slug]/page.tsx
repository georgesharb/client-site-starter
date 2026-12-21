import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { getDictionary } from '@/lib/dictionary'
import { getService, getSiteSettings } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'
import { asMedia, primaryAction } from '@/lib/utils'
import { siteConfig, type Locale } from '@/site.config'

type Params = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params
  const service = await getService(locale as Locale, slug)
  if (!service) return {}
  return buildMetadata({
    locale: locale as Locale,
    path: `/${siteConfig.catalog.path}/${slug}`,
    title: service.title,
    description: service.summary,
    image: asMedia(service.image)?.url,
  })
}

export default async function ServicePage({ params }: Params) {
  const { locale: rawLocale, slug } = await params
  const locale = rawLocale as Locale
  const [service, settings] = await Promise.all([getService(locale, slug), getSiteSettings(locale)])
  if (!service) notFound()

  const t = getDictionary(locale)
  const image = asMedia(service.image)
  const action = primaryAction(settings, t.whatsappAction)

  return (
    <article className="service">
      <header className="service__header">
        <div className="container">
          <Link className="back-link" href={`/${locale}#${siteConfig.catalog.path}`}>
            ← {t.back}
          </Link>
          <SplitHeading text={service.title} className="service__title" />
          <Reveal delay={0.3}>
            {service.summary && <p className="lead">{service.summary}</p>}
            {service.price && <p className="price price--large">{service.price}</p>}
          </Reveal>
        </div>
      </header>
      {image?.url && (
        <div className="service__media">
          <Parallax speed={18}>
            <Image
              src={image.sizes?.hero?.url || image.url}
              alt={image.alt}
              fill
              priority
              sizes="100vw"
            />
          </Parallax>
        </div>
      )}
      <Reveal className="container container--narrow prose">
        {service.description && <RichText data={service.description} />}
        {action && (
          <a
            className="button button--large"
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {action.label}
          </a>
        )}
      </Reveal>
    </article>
  )
}
