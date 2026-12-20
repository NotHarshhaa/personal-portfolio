'use client'

import type { ReactNode } from 'react'
import { Dialog } from 'radix-ui'

/** Modal bottom sheet with a drag handle that closes it. */
export function BottomSheet({
  title,
  open,
  onOpenChange,
  children
}: {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/32 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-modal
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-[100] mx-auto flex max-h-[88dvh] w-full max-w-160 flex-col rounded-t-2xl bg-popover shadow-e1 outline-none data-[state=closed]:animate-out data-[state=closed]:duration-200 data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:duration-400 data-[state=open]:slide-in-from-bottom"
        >
          <Dialog.Close
            aria-label="Close"
            className="mx-auto flex h-11 w-24 shrink-0 items-center justify-center"
          >
            <span className="h-1 w-8 rounded-full bg-muted-foreground/40" />
          </Dialog.Close>
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <div className="overflow-y-auto px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:px-6">
            {children}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
