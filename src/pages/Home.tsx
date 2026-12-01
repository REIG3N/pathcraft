import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { useReveal } from '../hooks/useReveal'

const primaryButton =
  'inline-flex h-11 items-center rounded-lg bg-fg px-5 text-bg no-underline transition-opacity hover:opacity-90 active:scale-[0.98]'
const secondaryButton =
  'inline-flex h-11 items-center rounded-lg border border-line px-5 no-underline transition-colors hover:bg-surface active:scale-[0.98]'

const PREVIEW_COUNT = 3

function Home() {
  const ref = useReveal<HTMLDivElement>()
  const recent = projects.filter((project) => project.image).slice(0, PREVIEW_COUNT)

  return (
    <div ref={ref}>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[3fr_2fr] md:py-24">
        <div className="reveal">
          <h1 className="text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-3xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg text-accent">{profile.title}</p>
          <p className="mt-6 max-w-md text-lg text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/portfolio" className={primaryButton}>
              Voir les projets
            </Link>
            <a href="#contact" className={secondaryButton}>
              Me contacter
            </a>
          </div>
        </div>
        <img
          src={profile.portrait}
          alt={`Portrait de ${profile.name}`}
          width={440}
          height={550}
          className="reveal aspect-[4/5] w-full max-w-sm justify-self-center rounded-xl object-cover md:justify-self-end"
        />
      </section>

      <section aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="reveal flex items-baseline justify-between gap-4 border-t border-line pt-10">
          <h2 id="projects-title" className="text-lg font-medium">
            Projets
          </h2>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1 text-sm text-muted no-underline hover:text-fg"
          >
            Tous les projets <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        <ul className="reveal mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((project) => (
            <li key={project.slug}>
              <Link to="/portfolio" className="group block no-underline">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-medium group-hover:text-accent">{project.title}</span>
                  <StatusBadge status={project.status} />
                </div>
                <p className="mt-1 text-sm text-muted">{project.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Home
