import type { Metadata } from 'next'

import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { Steps } from '@/components/sections/Steps'
import { getDictionary } from '@/lib/dictionary'
import { getHome, getServices, getSiteSettings } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'
import { asMedia, primaryAction } from '@/lib/utils'
import type { Locale } from '@/site.config'

type Params = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const [settings, home] = await Promise.all([getSiteSettings(locale), getHome(locale)])
  return buildMetadata({
    locale,
    title: settings.tagline
      ? `${settings.businessName} – ${settings.tagline}`
      : settings.businessName,
    description: home.hero.subheading,
    image: asMedia(home.hero.image)?.url,
  })
}

export default async function HomePage({ params }: Params) {
  const locale = (await params).locale as Locale
  const [settings, home, services] = await Promise.all([
    getSiteSettings(locale),
    getHome(locale),
    getServices(locale),
  ])
  const t = getDictionary(locale)

  return (
    <>
      <Hero hero={home.hero} action={primaryAction(settings, t.whatsappAction)} />
      <ServicesGrid services={services} locale={locale} t={t} />
      <About about={home.about} />
      <Steps steps={home.steps} />
      <Faq faq={home.faq} />
      <Contact settings={settings} cta={home.cta} t={t} />
    </>
  )
}
