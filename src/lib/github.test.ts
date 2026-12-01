import type { GithubRepo } from '../types'
import { fetchRepos, recentOwnRepos } from './github'

const repo = (name: string, updated_at: string, fork = false) =>
  ({ id: name.length, name, updated_at, fork }) as GithubRepo

describe('recentOwnRepos', () => {
  it('drops forks and the profile repo, newest first', () => {
    const repos = [
      repo('old', '2025-01-01'),
      repo('REIG3N', '2026-11-01'),
      repo('forked', '2026-11-02', true),
      repo('new', '2026-10-01'),
      repo('test-madecell', '2026-11-11'),
    ]
    expect(recentOwnRepos(repos, 'reig3n', 5).map((item) => item.name)).toEqual(['new', 'old'])
  })
})

describe('fetchRepos', () => {
  afterEach(() => vi.restoreAllMocks())

  it('calls the API once then serves the cache', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify([repo('a', '2026-01-01')])))
    await fetchRepos('REIG3N')
    const second = await fetchRepos('REIG3N')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(second[0].name).toBe('a')
  })

  it('throws when GitHub refuses', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 403 }))
    await expect(fetchRepos('REIG3N')).rejects.toThrow('403')
  })
})
