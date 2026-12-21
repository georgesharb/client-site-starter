'use client'

import { useRef, type ReactNode } from 'react'

import { gsap, prefersReducedMotion, useGSAP } from './gsap'

/** Moves its content slower than the page while scrolling. `speed` is a percentage of its height. */
export function Parallax({
  children,
  className,
  speed = 15,
}: {
  children: ReactNode
  className?: string
  speed?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      gsap.fromTo(
        ref.current,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
