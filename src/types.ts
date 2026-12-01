export type ProjectStatus =
  'terminé' | 'en cours' | 'non maintenu' | 'test technique' | 'projet de groupe'

export type ProjectOrigin = 'perso' | 'formation' | 'recrutement'

export interface Project {
  slug: string
  title: string
  summary: string
  origin: ProjectOrigin
  status: ProjectStatus
  year: number
  tags: string[]
  image?: string
  imageAlt?: string
  context: string
  work: string[]
  carousel?: boolean
  repo?: string
  demo?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface TimelineEntry {
  period: string
  title: string
  place: string
  details: string
}

export interface GithubRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  updated_at: string
  fork: boolean
  stargazers_count: number
}
