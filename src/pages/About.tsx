import SectionTitle from '../components/SectionTitle'
import Timeline from '../components/Timeline'
import UnsplashPhoto from '../components/UnsplashPhoto'
import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'
import { timeline } from '../data/timeline'
import { useReveal } from '../hooks/useReveal'

function About() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <section
        aria-labelledby="about-title"
        className="reveal grid gap-10 md:grid-cols-[14rem_1fr]"
      >
        <img
          src={profile.photo}
          alt={`Portrait de ${profile.name}`}
          width={224}
          height={224}
          className="aspect-square w-40 rounded-xl object-cover md:w-56"
        />
        <div>
          <h1 id="about-title" className="text-xl font-medium">
            {profile.name}
          </h1>
          <p className="mt-1 text-muted">
            {profile.title} · {profile.location}
          </p>
          <div className="mt-6 grid max-w-2xl gap-3">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="path-title" className="reveal mt-20">
        <SectionTitle id="path-title" title="Parcours" />
        <Timeline entries={timeline} />
      </section>

      <section aria-labelledby="skills-title" className="reveal mt-20">
        <SectionTitle id="skills-title" title="Compétences" />
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm text-muted">{group.title}</h3>
              <ul className="mt-3 grid gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="outside-title"
        className="reveal mt-20 grid items-start gap-10 md:grid-cols-[1fr_1fr]"
      >
        <div>
          <SectionTitle id="outside-title" title="En dehors du code" />
          <ul className="mt-6 grid gap-1.5">
            {profile.outside.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <UnsplashPhoto />
      </section>
    </div>
  )
}

export default About
