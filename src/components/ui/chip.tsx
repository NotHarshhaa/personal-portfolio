import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Filter chip: outlined, and tonal with a check mark once selected. */
export function FilterChip({
  selected,
  onClick,
  children
}: {
  selected: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      data-ripple
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        // ::before extends the 32px chip to a 48px touch target
        "inline-flex h-8 shrink-0 items-center rounded-lg border text-label-lg font-medium whitespace-nowrap transition-[background-color,border-color,color,padding] duration-200 before:absolute before:inset-x-0 before:-inset-y-2 before:content-['']",
        selected
          ? 'border-transparent bg-tonal pr-4 pl-2 text-tonal-foreground'
          : 'border-input px-4 text-muted-foreground hover:bg-foreground/8 hover:text-foreground'
      )}
    >
      <Check
        aria-hidden
        className={cn(
          'h-4.5 transition-[width,margin,opacity] duration-200',
          selected ? 'mr-2 w-4.5' : 'mr-0 w-0 opacity-0'
        )}
      />
      {children}
    </button>
  )
}

/** A row of filter chips: scrolls sideways on phones and wraps from `sm` up. */
export function ChipRow({
  label,
  className,
  children
}: {
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'no-scrollbar -mx-4 flex gap-x-2 gap-y-3 overflow-x-auto px-4 py-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0',
        className
      )}
    >
      {children}
    </div>
  )
}
