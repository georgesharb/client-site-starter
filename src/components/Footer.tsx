import type { Dictionary } from '@/lib/dictionary'
import type { SiteSetting } from '@/payload-types'

export function Footer({ settings, t }: { settings: SiteSetting; t: Dictionary }) {
  const socials = Object.entries(settings.socials ?? {}).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].length > 0,
  )

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__name">{settings.businessName}</p>
          {settings.tagline && <p className="muted">{settings.tagline}</p>}
        </div>
        {socials.length > 0 && (
          <ul className="site-footer__socials">
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="muted small">
          © {new Date().getFullYear()} {settings.businessName}. {t.rights}
        </p>
      </div>
    </footer>
  )
}
