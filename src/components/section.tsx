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
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={`${id}-title`} className="text-xl font-semibold sm:text-2xl">
            {title}
          </h2>
          {description && (
            <p className="mt-1 max-w-2xl text-muted-foreground">{description}</p>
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
    <header className="max-w-3xl">
      <h1 className="text-3xl leading-tight font-semibold sm:text-4xl">{title}</h1>
      {children && <p className="mt-3 text-lg text-muted-foreground">{children}</p>}
    </header>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0 rounded-2xl border border-border bg-card', className)}>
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
export function LinkCard({
  href,
  icon,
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
      className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary"
    >
      <IconTile icon={icon} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{title}</span>
        <span className="block text-sm text-muted-foreground">{description}</span>
      </span>
      <ArrowUpRight
        aria-hidden
        className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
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

export interface Stat {
  value: ReactNode
  label: string
}

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <Card className="overflow-hidden">
      <dl className="-mr-px -mb-px grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-r border-b border-border p-5">
            <dt className="order-2 mt-1 text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-heading text-2xl font-semibold text-primary tabular-nums sm:text-3xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

/** Filter pill styling, shared by every row of filters. */
export const pillClass = (active: boolean) =>
  cn(
    'inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors',
    active
      ? 'border-foreground bg-foreground text-background'
      : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
  )

/** Scrolls sideways on phones and wraps from the `sm` breakpoint up. */
export const pillRowClass =
  'no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0'
