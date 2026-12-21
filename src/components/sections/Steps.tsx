import { Reveal } from '@/components/motion/Reveal'
import type { Home } from '@/payload-types'

export function Steps({ steps }: { steps: Home['steps'] }) {
  if (!steps?.items?.length) return null
  return (
    <section className="section">
      <div className="container">
        {steps.heading && (
          <Reveal as="h2" className="section__title">
            {steps.heading}
          </Reveal>
        )}
        <Reveal as="ol" className="steps" stagger>
          {steps.items.map((item, i) => (
            <li key={item.id ?? i}>
              <span className="steps__number">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              {item.text && <p className="muted">{item.text}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
