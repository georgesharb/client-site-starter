import { Reveal } from '@/components/motion/Reveal'
import type { Home } from '@/payload-types'

export function Faq({ faq }: { faq: Home['faq'] }) {
  if (!faq?.items?.length) return null
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
  return (
    <section id="faq" className="section section--alt">
      <div className="container container--narrow">
        {faq.heading && (
          <Reveal as="h2" className="section__title">
            {faq.heading}
          </Reveal>
        )}
        <Reveal className="faq" stagger>
          {faq.items.map((item, i) => (
            <details key={item.id ?? i}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
      />
    </section>
  )
}
