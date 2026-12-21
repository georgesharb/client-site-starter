import Image from 'next/image'

import { Parallax } from '@/components/motion/Parallax'
import { Reveal } from '@/components/motion/Reveal'
import { asMedia } from '@/lib/utils'
import type { Home } from '@/payload-types'

export function About({ about }: { about: Home['about'] }) {
  if (!about?.heading && !about?.text) return null
  const image = asMedia(about.image)
  return (
    <section id="about" className="section section--alt">
      <div className={`container split${image?.url ? '' : ' split--single'}`}>
        <Reveal>
          {about.heading && <h2 className="section__title">{about.heading}</h2>}
          {about.text && <p className="lead">{about.text}</p>}
        </Reveal>
        {image?.url && (
          <div className="split__media">
            <Parallax speed={12}>
              <Image
                src={image.sizes?.card?.url || image.url}
                alt={image.alt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </Parallax>
          </div>
        )}
      </div>
    </section>
  )
}
