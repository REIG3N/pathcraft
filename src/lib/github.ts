import type { GithubRepo } from '../types'

const CACHE_KEY = 'github-repos'
const CACHE_DURATION_MS = 60 * 60 * 1000

interface CacheEntry {
  savedAt: number
  repos: GithubRepo[]
}

function readCache(): GithubRepo[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const entry = JSON.parse(raw) as CacheEntry
    return Date.now() - entry.savedAt < CACHE_DURATION_MS ? entry.repos : null
  } catch {
    return null
  }
}

// L'API publique de GitHub est limitée à 60 requêtes par heure : le résultat est gardé 1 h
export async function fetchRepos(user: string, signal?: AbortSignal): Promise<GithubRepo[]> {
  const cached = readCache()
  if (cached) return cached

  const response = await fetch(
    `https://api.github.com/users/${user}/repos?sort=updated&per_page=100`,
    { signal, headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!response.ok) throw new Error(`GitHub a répondu ${response.status}`)
  const repos = (await response.json()) as GithubRepo[]
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }))
  } catch {
    // stockage plein ou désactivé : on continue sans cache
  }
  return repos
}

// Dépôts publics qui n'ont pas leur place sur le portfolio (tests d'entretien, ancien site)
export const HIDDEN_REPOS = ['test-madecell', 'portfolio']

// Sans les forks, le dépôt de profil (nommé comme le compte) ni les dépôts masqués
export function recentOwnRepos(repos: GithubRepo[], user: string, count: number): GithubRepo[] {
  const hidden = new Set([user, ...HIDDEN_REPOS].map((name) => name.toLowerCase()))
  return repos
    .filter((repo) => !repo.fork && !hidden.has(repo.name.toLowerCase()))
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
    .slice(0, count)
}
