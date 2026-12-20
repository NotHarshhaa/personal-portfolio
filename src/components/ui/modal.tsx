'use client'

import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { cn } from '@/lib/utils'
import { Button } from './button'

/** Centered dialog: closes on Escape, scrim click and the close button. */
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
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] grid place-items-center bg-black/32 p-3 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:p-6">
          <Dialog.Content
            // Read by the global shortcuts, which pause while a dialog is open
            aria-modal
            aria-describedby={undefined}
            className={cn(
              'relative flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-popover shadow-e3 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:duration-300 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
              className
            )}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 pt-4 pr-4 pb-2 pl-6">
              <Dialog.Title className="text-headline-sm font-medium">{title}</Dialog.Title>
              <div className="flex items-center gap-1">
                {actions}
                <Button variant="ghost" size="icon-round" onClick={onClose} aria-label="Close">
                  <X />
                </Button>
              </div>
            </div>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
