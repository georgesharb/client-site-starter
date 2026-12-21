import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import type { Dictionary } from '@/lib/dictionary'
import { asMedia } from '@/lib/utils'
import type { Service } from '@/payload-types'
import { siteConfig, type Locale } from '@/site.config'

export function ServicesGrid({
  services,
  locale,
  t,
}: {
  services: Service[]
  locale: Locale
  t: Dictionary
}) {
  if (services.length === 0) return null
  return (
    <section id={siteConfig.catalog.path} className="section">
      <div className="container">
        <Reveal as="h2" className="section__title">
          {siteConfig.catalog.plural[locale]}
        </Reveal>
        <Reveal as="ul" className="cards" stagger>
          {services.map((service) => {
            const image = asMedia(service.image)
            return (
              <li key={service.id} className="card">
                <Link href={`/${locale}/${siteConfig.catalog.path}/${service.slug}`}>
                  <div className="card__media">
                    {image?.url && (
                      <Image
                        src={image.sizes?.card?.url || image.url}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 700px) 100vw, 33vw"
                      />
                    )}
                  </div>
                  <div className="card__body">
                    <h3>{service.title}</h3>
                    {service.summary && <p className="muted">{service.summary}</p>}
                    <p className="card__footer">
                      {service.price && <span className="price">{service.price}</span>}
                      <span className="link-arrow">{t.learnMore}</span>
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
