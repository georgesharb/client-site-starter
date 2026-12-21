import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container container--narrow">
        <h1 className="section__title">404</h1>
        <p className="lead">Page introuvable · Page not found</p>
        <Link className="button" href="/">
          ←
        </Link>
      </div>
    </section>
  )
}
