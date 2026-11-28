'use client'

import { useEffect, useRef } from 'react'
import { useRouter, usePathname } from 'next/navigation'

interface KeyboardShortcutsProps {
  onShowModal: () => void
}

export function KeyboardShortcuts({ onShowModal }: KeyboardShortcutsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const keysRef = useRef<string[]>([])
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const clearKeyBuffer = () => {
      keysRef.current = []
      if (clearTimerRef.current) {
        clearTimeout(clearTimerRef.current)
        clearTimerRef.current = null
      }
    }

    const shortcuts: Array<{
      key: string
      description: string
      action: () => void
    }> = [
      {
        key: 'g h',
        description: 'Go to Home',
        action: () => router.push('/')
      },
      {
        key: 'g a',
        description: 'Go to Architecture Lab',
        action: () => router.push('/architecture')
      },
      {
        key: 'g p',
        description: 'Go to Projects',
        action: () => router.push('/projects')
      },
      {
        key: 'g c',
        description: 'Go to Career',
        action: () => router.push('/career')
      },
      {
        key: 'g t',
        description: 'Go to Contact',
        action: () => router.push('/contact')
      },
      {
        key: '/',
        description: 'Focus search (on projects page)',
        action: () => {
          if (pathname === '/projects') {
            document.getElementById('project-search')?.focus()
          }
        }
      },
      {
        key: '?',
        description: 'Show keyboard shortcuts',
        action: () => onShowModal()
      }
    ]

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore modified key combinations (browser/OS/app shortcuts)
      if (e.ctrlKey || e.metaKey || e.altKey) return

      // Ignore if a modal/dialog is currently open
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return

      // Ignore if user is typing in an input, textarea, select, or contenteditable
      const target = e.target as HTMLElement | null
      if (
        !target ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return
      }

      // Handle Escape key to clear
      if (e.key === 'Escape') {
        clearKeyBuffer()
        return
      }

      // Handle single key shortcuts
      if (e.key === '/' || e.key === '?') {
        const shortcut = shortcuts.find((s) => s.key === e.key)
        if (shortcut) {
          e.preventDefault()
          clearKeyBuffer()
          shortcut.action()
        }
        return
      }

      // Handle multi-key shortcuts (g + h, g + a, g + p, etc.)
      if (e.key.toLowerCase() === 'g' && keysRef.current.length === 0) {
        keysRef.current.push('g')
        if (clearTimerRef.current) clearTimeout(clearTimerRef.current)
        clearTimerRef.current = setTimeout(() => {
          keysRef.current = []
        }, 1000)
        return
      }

      if (keysRef.current.length === 1 && keysRef.current[0] === 'g') {
        const secondKey = e.key.toLowerCase()
        const shortcutKey = `g ${secondKey}`
        const shortcut = shortcuts.find((s) => s.key === shortcutKey)

        clearKeyBuffer()
        if (shortcut) {
          e.preventDefault()
          shortcut.action()
        }
        return
      }

      clearKeyBuffer()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      clearKeyBuffer()
    }
  }, [router, pathname, onShowModal])

  return null
}
