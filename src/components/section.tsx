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
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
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
    <header className="max-w-4xl pt-8 sm:pt-14">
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
        'flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary',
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
      className="group flex h-full items-start gap-4 border-t border-border py-4"
    >
      <span aria-hidden className="mt-1 shrink-0 text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg leading-snug font-medium group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
          {title}
        </span>
        <span className="mt-0.5 block text-muted-foreground">{description}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="mt-1 size-4.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
      />
    </a>
  )
}

export function Tags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item} className="rounded-lg bg-muted px-2.5 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Filter pill styling, shared by every row of filters. */
export const pillClass = (active: boolean) =>
  cn(
    'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors',
    active
      ? 'border-transparent bg-primary text-primary-foreground'
      : 'border-transparent bg-muted text-foreground hover:bg-border'
  )

/** Scrolls sideways on phones and wraps from the `sm` breakpoint up. */
export const pillRowClass =
  'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'
