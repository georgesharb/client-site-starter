import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LocalBusinessJsonLd } from '@/components/JsonLd'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { getDictionary } from '@/lib/dictionary'
import { getSiteSettings } from '@/lib/payload'
import { asMedia, primaryAction } from '@/lib/utils'
import { isLocale, localeCodes } from '@/site.config'
import '../styles.css'

// Brand fonts: swap these per client.
const display = Fraunces({ subsets: ['latin'], variable: '--font-display-loaded', display: 'swap' })
const body = Inter({ subsets: ['latin'], variable: '--font-body-loaded', display: 'swap' })

// Content comes from the CMS, so render on request and always show the latest edits.
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return localeCodes.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const settings = await getSiteSettings(locale)
  return {
    title: { default: settings.businessName, template: `%s | ${settings.businessName}` },
    description: settings.tagline ?? undefined,
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const settings = await getSiteSettings(locale)
  const t = getDictionary(locale)

  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {t.skipToContent}
        </a>
        <SmoothScroll />
        <Header
          locale={locale}
          businessName={settings.businessName}
          logoUrl={asMedia(settings.logo)?.url}
          action={primaryAction(settings, t.whatsappAction)}
          t={t}
        />
        <main id="main">{children}</main>
        <Footer settings={settings} t={t} />
        <LocalBusinessJsonLd settings={settings} />
      </body>
    </html>
  )
}
