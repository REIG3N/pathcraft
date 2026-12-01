import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { Project } from '../types'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

// <dialog> natif : piège le focus, se ferme avec Échap et rend le focus au bouton d'ouverture
function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="project-title"
      className="m-auto max-h-[90vh] w-[min(94vw,46rem)] overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-fg"
    >
      {project && (
        <article>
          <img
            src={project.image}
            alt={project.imageAlt}
            className="aspect-[16/9] w-full border-b border-line object-cover object-top"
          />
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono text-xs text-muted">
                  {project.origin} · {project.year} · {project.status}
                </p>
                <h2 id="project-title" className="mt-1 text-xl font-medium">
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4">{project.context}</p>
            <h3 className="mt-6 text-sm text-muted">Ce que j’ai fait</h3>
            <ul className="mt-2 grid gap-2">
              {project.work.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-muted">
                    –
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="mono mt-6 flex flex-wrap gap-1.5 text-xs" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-sm bg-surface-2 px-2 py-0.5 text-muted">
                  {tag}
                </li>
              ))}
            </ul>
            {(project.repo || project.demo) && (
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-4 text-bg no-underline hover:opacity-90"
                  >
                    Voir la démo <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-4 no-underline hover:bg-surface-2"
                  >
                    Code source <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      )}
    </dialog>
  )
}

export default ProjectModal
