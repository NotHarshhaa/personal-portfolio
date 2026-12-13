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
    <section id={id} aria-labelledby={`${id}-title`} className="min-w-0 scroll-mt-24">
      <div className="mb-5 flex flex-wrap items-end px-2 justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={`${id}-title`} className="text-3xl leading-tight font-semibold sm:text-4xl">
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
    'group inline-flex min-h-8 items-center gap-1.5 font-medium text-primary hover:underline'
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
    <header className="max-w-4xl px-2 pt-8 sm:pt-14">
      <h1 className="text-4xl leading-[1.05] font-semibold sm:text-6xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </header>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0 rounded-2xl bg-card', className)}>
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
        'flex size-11 shrink-0 items-center justify-center rounded-full bg-tonal text-tonal-foreground',
        className
      )}
    >
      <Icon className="size-5" />
    </span>
  )
}

/** Icon, title and one line of text that open an external page. */
export function LinkRow({
  href,
  icon: Icon,
  title,
  description
}: {
  href: string
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="state-layer flex h-full items-center gap-4 px-4 py-4 sm:px-5"
    >
      <IconTile icon={Icon} />
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-snug font-medium">
          {title}
        </span>
        <span className="mt-0.5 block text-muted-foreground">{description}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-4.5 shrink-0 text-muted-foreground"
      />
    </a>
  )
}

export function Tags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item} className="rounded-lg bg-muted px-3 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Filter pill styling, shared by every row of filters. */
export const pillClass = (active: boolean) =>
  cn(
    'inline-flex h-10 shrink-0 items-center gap-2 border px-4 text-sm font-medium whitespace-nowrap transition-[background-color,border-radius] duration-200',
    active
      ? 'rounded-[1.25rem] border-transparent bg-primary text-primary-foreground'
      : 'rounded-xl border-transparent bg-tonal text-tonal-foreground hover:bg-tonal/70'
  )

/** Scrolls sideways on phones and wraps from the `sm` breakpoint up. */
export const pillRowClass =
  'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'
