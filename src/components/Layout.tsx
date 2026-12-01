import { useMemo, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { useShortcuts, type Shortcut } from '../hooks/useShortcuts'
import { useTheme } from '../hooks/useTheme'
import Footer from './Footer'
import ShortcutsDialog from './ShortcutsDialog'
import StatusBar from './StatusBar'
import ScrollToTop from './ScrollToTop'

function Layout() {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [helpOpen, setHelpOpen] = useState(false)

  const shortcuts = useMemo<Shortcut[]>(
    () => [
      { keys: 'g h', label: 'Accueil', run: () => navigate('/') },
      { keys: 'g a', label: 'À propos', run: () => navigate('/about') },
      { keys: 'g p', label: 'Projets', run: () => navigate('/portfolio') },
      {
        keys: 'g c',
        label: 'Formulaire de contact',
        run: () => document.getElementById('contact')?.scrollIntoView(),
      },
      { keys: 't', label: 'Changer de thème', run: toggleTheme },
      { keys: '?', label: 'Afficher cette aide', run: () => setHelpOpen(true) },
    ],
    [navigate, toggleTheme],
  )
  useShortcuts(shortcuts)

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <StatusBar
        theme={theme}
        onToggleTheme={toggleTheme}
        onShowShortcuts={() => setHelpOpen(true)}
      />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <ShortcutsDialog open={helpOpen} shortcuts={shortcuts} onClose={() => setHelpOpen(false)} />
    </div>
  )
}

export default Layout
