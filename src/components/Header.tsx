'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import type { Dictionary } from '@/lib/dictionary'
import { siteConfig, type Locale } from '@/site.config'

type Props = {
  locale: Locale
  businessName: string
  logoUrl?: string | null
  action?: { label: string; href: string } | null
  t: Dictionary
}

export function Header({ locale, businessName, logoUrl, action, t }: Props) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const home = `/${locale}`
  const links = [
    { href: `${home}#${siteConfig.catalog.path}`, label: siteConfig.catalog.plural[locale] },
    { href: `${home}#about`, label: t.about },
    { href: `${home}#faq`, label: t.faq },
    { href: `${home}#contact`, label: t.contact },
  ]

  const switchTo = (code: string) => pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${code}`)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container site-header__inner">
        <Link href={home} className="site-header__brand">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- logo size varies per client
            <img src={logoUrl} alt={businessName} height={40} />
          ) : (
            businessName
          )}
        </Link>

        <button
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{t.menu}</span>
          <span aria-hidden="true" />
        </button>

        {/* Close the mobile menu when any link inside it is followed. */}
        <nav
          id="site-nav"
          className="site-header__nav"
          onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <div className="site-header__locales">
            {siteConfig.locales
              .filter((l) => l.code !== locale)
              .map((l) => (
                <Link key={l.code} href={switchTo(l.code)} hrefLang={l.code} lang={l.code}>
                  {l.code.toUpperCase()}
                </Link>
              ))}
          </div>
          {action && (
            <a className="button" href={action.href} target="_blank" rel="noopener noreferrer">
              {action.label}
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
