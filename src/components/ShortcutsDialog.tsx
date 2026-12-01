import { useEffect, useRef } from 'react'
import type { Shortcut } from '../hooks/useShortcuts'

interface ShortcutsDialogProps {
  open: boolean
  shortcuts: Shortcut[]
  onClose: () => void
}

function ShortcutsDialog({ open, shortcuts, onClose }: ShortcutsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="shortcuts-title"
      className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-line bg-surface p-0 text-fg"
    >
      <div className="p-6">
        <h2 id="shortcuts-title" className="font-medium">
          Raccourcis clavier
        </h2>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.keys} className="contents">
              <dt>
                {shortcut.keys.split(' ').map((key) => (
                  <kbd
                    key={key}
                    className="mono mr-1 inline-block min-w-6 rounded-sm border border-line bg-bg px-1.5 text-center text-xs leading-6"
                  >
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className="text-muted">{shortcut.label}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-lg border border-line px-4 py-1.5 text-sm transition-colors hover:bg-surface-2"
        >
          Fermer
        </button>
      </div>
    </dialog>
  )
}

export default ShortcutsDialog
