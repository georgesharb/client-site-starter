'use client'

import { useRef, type ElementType, type ReactNode } from 'react'

import { gsap, prefersReducedMotion, useGSAP } from './gsap'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Animate direct children one after another instead of the whole block. */
  stagger?: boolean
  delay?: number
  y?: number
}

/** Fades and slides content in when it scrolls into view. */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  stagger,
  delay = 0,
  y = 40,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return
      const targets = stagger ? Array.from(ref.current.children) : ref.current
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1,
        delay,
        ease: 'power3.out',
        stagger: stagger ? 0.12 : 0,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
