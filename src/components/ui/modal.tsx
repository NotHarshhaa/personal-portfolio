'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useBodyScrollLock } from '@/hook/use-body-scroll-lock'
import { cn } from '@/lib/utils'
import { Button } from './button'

/** Centered dialog: closes on Escape, backdrop click and the close button. */
export function Modal({
  title,
  open,
  onClose,
  actions,
  className,
  children
}: {
  title: string
  open: boolean
  onClose: () => void
  actions?: ReactNode
  className?: string
  children: ReactNode
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    panelRef.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={cn(
          'relative flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-border bg-popover shadow-2xl outline-none',
          className
        )}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border py-3 pr-3 pl-5">
          <h2 className="text-lg font-semibold">{title}</h2>
          <div className="flex items-center gap-1">
            {actions}
            <Button variant="ghost" size="icon-round" onClick={onClose} aria-label="Close">
              <X />
            </Button>
          </div>
        </div>
        {children}
      </div>
    </div>,
    document.body
  )
}
