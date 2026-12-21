'use client'

import { Fragment, useRef } from 'react'

import { gsap, prefersReducedMotion, useGSAP } from './gsap'

/** A headline whose words rise into place one by one on page load. */
export function SplitHeading({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      gsap.from(ref.current.querySelectorAll('.word > span'), {
        yPercent: 110,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.06,
        delay: 0.15,
      })
    },
    { scope: ref },
  )

  return (
    <h1 ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i, words) => (
        <Fragment key={i}>
          <span className="word" aria-hidden="true">
            <span>{word}</span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </h1>
  )
}
