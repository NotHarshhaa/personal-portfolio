import { cn } from '@/lib/utils'

/** Material 3 loading indicator: one shape that keeps morphing into the next. */
export function LoadingIndicator({
  contained,
  className
}: {
  contained?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-grid size-12 shrink-0 place-items-center text-primary',
        contained && 'rounded-full bg-primary-container text-primary-container-foreground',
        className
      )}
    >
      <span className="loading-shape size-[78%]" />
    </span>
  )
}

/** Wavy linear progress. Leave out `value` (0 to 1) while the length is unknown. */
export function WavyProgress({
  value,
  label,
  className
}: {
  value?: number
  label: string
  className?: string
}) {
  const percent = value === undefined ? undefined : Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={cn('relative flex h-3 items-center gap-1 overflow-hidden', className)}
    >
      {percent === undefined ? (
        <span className="wavy w-full opacity-40" />
      ) : (
        <>
          <span
            className="wavy shrink-0 transition-[width] duration-700"
            style={{ width: `${percent}%` }}
          />
          {percent < 100 && (
            <span className="relative h-1 flex-1 rounded-full bg-tonal after:absolute after:right-0 after:size-1 after:rounded-full after:bg-primary" />
          )}
        </>
      )}
    </div>
  )
}
