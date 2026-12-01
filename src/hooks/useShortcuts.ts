import { useEffect } from 'react'

export interface Shortcut {
  keys: string
  label: string
  run: () => void
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

// Raccourcis façon Vim : "g a" = g puis a, en moins d'une seconde
export function useShortcuts(shortcuts: Shortcut[]) {
  useEffect(() => {
    let pending = ''
    let timer: number | undefined

    function onKeyDown(event: KeyboardEvent) {
      if (isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return
      const sequence = pending ? `${pending} ${event.key}` : event.key
      const match = shortcuts.find((shortcut) => shortcut.keys === sequence)
      window.clearTimeout(timer)
      if (match) {
        pending = ''
        event.preventDefault()
        match.run()
        return
      }
      const isPrefix = shortcuts.some((shortcut) => shortcut.keys.startsWith(`${sequence} `))
      pending = isPrefix ? sequence : ''
      if (isPrefix) timer = window.setTimeout(() => (pending = ''), 1000)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [shortcuts])
}
