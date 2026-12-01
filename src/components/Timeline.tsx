import type { TimelineEntry } from '../types'

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="mt-6 grid gap-8 border-l border-line pl-6">
      {entries.map((entry) => (
        <li key={`${entry.period}-${entry.title}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
          />
          <p className="mono text-xs text-muted">{entry.period}</p>
          <h3 className="mt-1 font-medium">
            {entry.title} <span className="text-muted">· {entry.place}</span>
          </h3>
          <p className="mt-2 max-w-2xl text-muted">{entry.details}</p>
        </li>
      ))}
    </ol>
  )
}

export default Timeline
