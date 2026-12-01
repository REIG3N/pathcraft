import { useMemo, useState } from 'react'
import Carousel from '../components/Carousel'
import GithubRepos from '../components/GithubRepos'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import SectionTitle from '../components/SectionTitle'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import { ALL, filterProjects, projectTags } from '../lib/filterProjects'

const FILTER_COUNT = 8

function Portfolio() {
  const ref = useReveal<HTMLDivElement>()
  const [tag, setTag] = useState(ALL)
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  const tags = useMemo(() => [ALL, ...projectTags(projects).slice(0, FILTER_COUNT)], [])
  const visible = filterProjects(projects, tag)
  const openProject = projects.find((project) => project.slug === openSlug) ?? null
  const slides = projects
    .filter((project) => project.carousel && project.image)
    .map((project) => ({
      id: project.slug,
      image: project.image ?? '',
      alt: project.imageAlt ?? '',
      title: project.title,
      caption: project.summary,
    }))

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="reveal">
        <h1 className="text-xl font-medium">Projets</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Projets perso, projets de formation et tests techniques, avec leur statut.
        </p>
      </div>

      <div className="reveal mt-10">
        <Carousel slides={slides} onSelect={setOpenSlug} />
      </div>

      <section aria-labelledby="projects-title" className="reveal mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <SectionTitle id="projects-title" title="Tous les projets" />
          <p className="mono text-xs text-muted" aria-live="polite">
            {visible.length} projet{visible.length > 1 ? 's' : ''}
          </p>
        </div>
        <div
          className="mt-4 flex flex-wrap gap-2 text-sm"
          role="group"
          aria-label="Filtrer par technologie"
        >
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              aria-pressed={tag === item}
              className={`rounded-md px-3 py-1 transition-colors ${tag === item ? 'bg-fg text-bg' : 'bg-surface text-muted hover:text-fg'}`}
            >
              {item === ALL ? 'Tout' : item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpen={setOpenSlug} />
          ))}
        </div>
      </section>

      <section aria-labelledby="github-title" className="reveal mt-20">
        <SectionTitle id="github-title" title="Derniers dépôts GitHub" />
        <GithubRepos user={profile.githubUser} />
      </section>

      <ProjectModal project={openProject} onClose={() => setOpenSlug(null)} />
    </div>
  )
}

export default Portfolio
