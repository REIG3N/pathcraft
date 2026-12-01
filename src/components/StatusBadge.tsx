import type { ProjectStatus } from '../types'

// Statut en texte discret ; seul « en cours » porte la couleur d'accent
function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`mono shrink-0 text-xs ${status === 'en cours' ? 'text-accent' : 'text-muted'}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
