import { Reveal } from '@/components/motion/Reveal'
import type { Dictionary } from '@/lib/dictionary'
import { whatsappLink } from '@/lib/utils'
import type { Home, SiteSetting } from '@/payload-types'

export function Contact({
  settings,
  cta,
  t,
}: {
  settings: SiteSetting
  cta: Home['cta']
  t: Dictionary
}) {
  const wa = whatsappLink(settings.whatsapp)
  return (
    <section id="contact" className="section section--dark">
      <div className="container split">
        <Reveal>
          <h2 className="section__title">{cta?.heading || t.contact}</h2>
          {cta?.text && <p className="lead">{cta.text}</p>}
          {wa && (
            <a
              className="button button--light button--large"
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.whatsappAction}
            </a>
          )}
        </Reveal>
        <Reveal className="contact-details" stagger>
          {settings.phone && (
            <div>
              <h3>{t.phone}</h3>
              <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
            </div>
          )}
          {settings.email && (
            <div>
              <h3>Email</h3>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </div>
          )}
          {settings.address && (
            <div>
              <h3>{t.address}</h3>
              <p className="pre-line">{settings.address}</p>
              {settings.mapsUrl && (
                <a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {t.openInMaps}
                </a>
              )}
            </div>
          )}
          {settings.hours && settings.hours.length > 0 && (
            <div>
              <h3>{t.hours}</h3>
              <dl className="hours">
                {settings.hours.map((h, i) => (
                  <div key={h.id ?? i}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
