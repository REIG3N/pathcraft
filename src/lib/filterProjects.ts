import type { Project } from '../types'

export const ALL = 'tout'

export function projectTags(projects: Project[]): string[] {
  const counts = new Map<string, number>()
  for (const project of projects) {
    for (const tag of project.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  // Les technos les plus présentes d'abord, puis par ordre alphabétique
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag)
}

export function filterProjects(projects: Project[], tag: string): Project[] {
  if (tag === ALL) return projects
  return projects.filter((project) => project.tags.includes(tag))
}
