'use client'

import { useCallback } from 'react'
import { Modal } from './ui/modal'

interface Shortcut {
  keys: string[]
  description: string
}

const shortcuts: Shortcut[] = [
  { keys: ['g', 'h'], description: 'Go to Home' },
  { keys: ['g', 'a'], description: 'Go to Architecture Lab' },
  { keys: ['g', 'p'], description: 'Go to Projects' },
  { keys: ['g', 'c'], description: 'Go to Career' },
  { keys: ['g', 't'], description: 'Go to Contact' },
  { keys: ['/'], description: 'Focus search (on projects page)' },
  { keys: ['Ctrl', 'K'], description: 'Toggle Command Palette & CLI' },
  { keys: ['Ctrl', 'I'], description: 'Toggle AI agent' },
  { keys: ['?'], description: 'Show keyboard shortcuts' },
]

export function KeyboardShortcutsModal({
  isOpen,
  onOpenChange
}: {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}) {
  const close = useCallback(() => onOpenChange(false), [onOpenChange])

  return (
    <Modal title="Keyboard shortcuts" open={isOpen} onClose={close} className="max-w-lg">
      <ul className="divide-y divide-border overflow-y-auto px-5 py-2">
        {shortcuts.map((shortcut) => (
          <li key={shortcut.description} className="flex items-center justify-between gap-4 py-3">
            {shortcut.description}
            <span className="flex shrink-0 items-center gap-1.5">
              {shortcut.keys.map((key) => (
                <kbd
                  key={key}
                  className="inline-flex min-w-8 items-center justify-center rounded-lg border border-border bg-muted px-2 py-1 text-sm font-medium"
                >
                  {key.length === 1 ? key.toUpperCase() : key}
                </kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Modal>
  )
}
