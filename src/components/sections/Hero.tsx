import Image from 'next/image'

import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import type { Home } from '@/payload-types'
import { asMedia } from '@/lib/utils'

export function Hero({
  hero,
  action,
}: {
  hero: Home['hero']
  action?: { label: string; href: string } | null
}) {
  const image = asMedia(hero.image)
  return (
    <section className="hero">
      {image?.url && (
        <Parallax className="hero__media" speed={20}>
          <Image
            src={image.sizes?.hero?.url || image.url}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
          />
        </Parallax>
      )}
      <div className="container hero__content">
        {hero.eyebrow && (
          <Reveal>
            <p className="eyebrow">{hero.eyebrow}</p>
          </Reveal>
        )}
        <SplitHeading text={hero.heading} className="hero__title" />
        <Reveal delay={0.4}>
          {hero.subheading && <p className="hero__lead">{hero.subheading}</p>}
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
      </div>
    </section>
  )
}
