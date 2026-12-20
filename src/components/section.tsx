import type { ComponentType, ReactNode } from 'react'
import { Link } from 'next-view-transitions'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Title row above, content below. Used for every section on the site. */
export function Section({
  id,
  title,
  description,
  action,
  children
}: {
  id: string
  title: string
  description?: ReactNode
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal min-w-0 scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end px-2 justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={`${id}-title`} className="text-headline-lg font-semibold sm:text-display-md">
            {title}
          </h2>
          {description && (
            <p className="mt-2 max-w-2xl text-lg text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function SectionLink({
  href,
  external,
  children
}: {
  href: string
  external?: boolean
  children: ReactNode
}) {
  const className =
    'state-layer -mx-3 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-label-lg font-medium text-primary'
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  )
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="panel relative isolate overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-14">
      <ShapeCluster className="-right-16 -bottom-24 -z-10 max-xl:opacity-40" />
      <h1 className="max-w-3xl text-4xl leading-[1.05] font-bold sm:text-display-lg">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </header>
  )
}

/** Overlapping shapes from the Material set, purely decorative. */
export function ShapeCluster({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute size-80', className)}>
      <span className="animate-drift morph absolute inset-0 bg-tonal [--shape:var(--shape-sunny)]" />
      <span className="animate-drift morph absolute -top-10 -left-8 size-32 bg-tertiary-container [--shape:var(--shape-clover)]" />
      <span className="animate-drift morph absolute top-20 left-20 size-36 bg-card [--shape:var(--shape-pentagon)]" />
    </div>
  )
}

export function Card({
  variant = 'filled',
  children,
  className
}: {
  variant?: 'filled' | 'outlined'
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-2xl',
        variant === 'filled' ? 'bg-card' : 'border border-border',
        className
      )}
    >
      {children}
    </div>
  )
}

export function IconTile({
  icon: Icon,
  className
}: {
  icon: ComponentType<{ className?: string }>
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'morph flex size-12 shrink-0 items-center justify-center bg-tonal text-tonal-foreground group-hover:[--shape:var(--shape-clover)]',
        className
      )}
    >
      <Icon className="size-5" />
    </span>
  )
}

export function Tags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item} className="rounded-lg bg-muted px-3 py-1.5 text-label-lg">
          {item}
        </li>
      ))}
    </ul>
  )
}
