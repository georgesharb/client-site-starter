import type { Media } from '@/payload-types'

/** Payload returns either an id or the populated document for uploads. */
export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

export function whatsappLink(number?: string | null, text?: string) {
  if (!number) return null
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
)

/** The site's main button: the configured link, or WhatsApp when no link is set. */
export function primaryAction(
  settings: {
    primaryAction?: { label?: string | null; url?: string | null } | null
    whatsapp?: string | null
  },
  fallbackLabel: string,
) {
  const href = settings.primaryAction?.url || whatsappLink(settings.whatsapp)
  if (!href) return null
  return { href, label: settings.primaryAction?.label || fallbackLabel }
}
