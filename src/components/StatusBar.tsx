import { useState } from 'react'
import { NavLink } from 'react-router'
import { Keyboard, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'
import type { Theme } from '../hooks/useTheme'

interface StatusBarProps {
  theme: Theme
  onToggleTheme: () => void
  onShowShortcuts: () => void
}

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/about', label: 'À propos' },
  { to: '/portfolio', label: 'Projets' },
]

const iconButton =
  'inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-fg'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 no-underline transition-colors ${
    isActive ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
  }`

function StatusBar({ theme, onToggleTheme, onShowShortcuts }: StatusBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only-focusable absolute left-2 top-2 rounded-md bg-accent px-3 py-1 text-on-accent"
      >
        Aller au contenu
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink to="/" className="font-medium no-underline">
          {profile.name}
        </NavLink>

        <nav aria-label="Navigation principale" className="hidden sm:block">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.cv}
            download
            className="mr-2 hidden rounded-md border border-line px-3 py-1.5 text-sm no-underline transition-colors hover:bg-surface-2 md:inline-block"
          >
            CV
          </a>
          <button
            type="button"
            className={`${iconButton} hidden md:inline-flex`}
            onClick={onShowShortcuts}
            aria-label="Afficher les raccourcis clavier"
            title="Raccourcis clavier (?)"
          >
            <Keyboard size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={iconButton}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
            title="Changer de thème (t)"
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className={`${iconButton} sm:hidden`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="border-t border-line sm:hidden"
        >
          <ul className="grid gap-1 p-2">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end
                  onClick={() => setMenuOpen(false)}
                  className={(state) => `block ${linkClass(state)}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href={profile.cv}
                download
                className="block rounded-md px-3 py-1.5 text-muted no-underline"
              >
                Télécharger le CV
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

export default StatusBar
