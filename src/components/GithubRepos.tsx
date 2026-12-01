import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { fetchRepos, recentOwnRepos } from '../lib/github'
import type { GithubRepo } from '../types'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; repos: GithubRepo[] }

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

// Dépôts publics récupérés en direct par l'API GitHub (sans les forks)
function GithubRepos({ user, count = 6 }: { user: string; count?: number }) {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchRepos(user, controller.signal)
      .then((repos) => setState({ status: 'ready', repos: recentOwnRepos(repos, user, count) }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          message: error instanceof Error ? error.message : 'erreur inconnue',
        })
      })
    return () => controller.abort()
  }, [user, count])

  if (state.status === 'loading') {
    return (
      <p className="mt-4 text-sm text-muted" role="status">
        Chargement des dépôts…
      </p>
    )
  }

  if (state.status === 'error') {
    return (
      <p className="mt-4 text-sm text-danger" role="status">
        GitHub ne répond pas ({state.message}).{' '}
        <a
          href={`https://github.com/${user}`}
          className="underline"
          target="_blank"
          rel="noreferrer"
        >
          Voir le profil directement
        </a>
        .
      </p>
    )
  }

  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {state.repos.map((repo) => (
        <li key={repo.id}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex h-full flex-col rounded-xl border border-line p-4 no-underline transition-colors hover:bg-surface"
          >
            <span className="flex items-center justify-between gap-2 font-medium">
              {repo.name}{' '}
              <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" className="text-muted" />
            </span>
            <span className="mt-2 text-sm text-muted">
              {repo.description ?? 'Sans description'}
            </span>
            <span className="mono mt-auto flex gap-3 pt-4 text-xs text-muted">
              {repo.language && <span>{repo.language}</span>}
              <span>mis à jour le {dateFormat.format(new Date(repo.updated_at))}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default GithubRepos
