import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h1 className="text-xl font-medium">Page introuvable</h1>
      <p className="mt-2 text-muted">
        L’adresse <span className="mono text-fg">{window.location.pathname}</span> ne correspond à
        aucune page.
      </p>
      <Link to="/" className="mt-6 inline-block text-accent">
        Retour à l’accueil
      </Link>
    </section>
  )
}

export default NotFound
