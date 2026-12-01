import type { Project } from '../types'
import StatusBadge from './StatusBadge'

interface ProjectCardProps {
  project: Project
  onOpen: (slug: string) => void
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className={project.image ? 'flex flex-col' : 'flex flex-col self-start'}>
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        aria-haspopup="dialog"
        aria-label={`Détails du projet ${project.title}`}
        className="group flex flex-1 flex-col text-left"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top transition-opacity group-hover:opacity-90"
          />
        ) : null}
        <div
          className={`flex flex-1 flex-col ${project.image ? 'pt-4' : 'rounded-xl border border-line p-5 transition-colors group-hover:bg-surface'}`}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-medium group-hover:text-accent">{project.title}</h3>
            <StatusBadge status={project.status} />
          </div>
          <p className="mt-1 text-sm text-muted">{project.summary}</p>
          <p className="mono mt-3 text-xs text-muted">
            {project.tags.join(' · ')} · {project.year}
          </p>
        </div>
      </button>
    </article>
  )
}

export default ProjectCard
