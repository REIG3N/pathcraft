import type { Project } from '../types'
import { ALL, filterProjects, projectTags } from './filterProjects'

const make = (slug: string, tags: string[]) => ({ slug, tags }) as Project
const projects = [make('a', ['React', 'TypeScript']), make('b', ['Python']), make('c', ['React'])]

describe('filterProjects', () => {
  it('returns everything for the "tout" filter', () => {
    expect(filterProjects(projects, ALL)).toHaveLength(3)
  })

  it('keeps only projects with the tag', () => {
    expect(filterProjects(projects, 'React').map((project) => project.slug)).toEqual(['a', 'c'])
  })

  it('sorts tags by usage then by name', () => {
    expect(projectTags(projects)).toEqual(['React', 'Python', 'TypeScript'])
  })
})
