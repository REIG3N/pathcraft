import { profile } from '../data/profile'
import ContactForm from './ContactForm'

const YEAR = new Date().getFullYear()

const links = [
  { href: `mailto:${profile.email}`, label: profile.email },
  { href: profile.github, label: 'GitHub', external: true },
  { href: profile.linkedin, label: 'LinkedIn', external: true },
]

function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-lg font-medium">Contact</h2>
          <p className="mt-2 text-muted">Un poste, un projet ou une question</p>
          <ul className="mt-6 grid gap-2 text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-muted no-underline hover:text-fg"
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} download className="text-muted no-underline hover:text-fg">
                Télécharger le CV
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
      <p className="border-t border-line px-4 py-6 text-center text-xs text-muted">
        {profile.name} · {YEAR}
      </p>
    </footer>
  )
}

export default Footer
