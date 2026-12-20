'use client'

import { usePathname } from 'next/navigation'
import { Link } from 'next-view-transitions'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FolderGit2,
  Home,
  Mail,
  Network,
  Newspaper,
  type LucideIcon
} from 'lucide-react'
import { navLinks } from '@/constants'
import { cn } from '@/lib/utils'

const ICONS: Record<string, LucideIcon> = {
  about: Home,
  architecture: Network,
  career: BriefcaseBusiness,
  blog: Newspaper,
  projects: FolderGit2,
  contact: Mail
}

/** Icon in a pill above its label, as used by the navigation bar. */
function Destination({ link }: { link: (typeof navLinks)[number] }) {
  const active = usePathname() === link.url
  const Icon = ICONS[link.label] ?? Home
  const className = cn(
    'group flex flex-col items-center gap-1 text-label-md font-medium whitespace-nowrap transition-colors',
    active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
  )
  const content = (
    <>
      <span
        data-ripple
        className="flex h-8 w-14 items-center justify-center rounded-full transition-colors group-hover:bg-foreground/8"
      >
        {active && (
          <span aria-hidden className="animate-indicator absolute inset-0 rounded-full bg-tonal" />
        )}
        <Icon
          aria-hidden
          strokeWidth={active ? 2.4 : 1.9}
          className={cn('relative size-5.5', active && 'text-tonal-foreground')}
        />
      </span>
      {link.title}
    </>
  )

  return link.external ? (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={link.url} aria-current={active ? 'page' : undefined} className={className}>
      {content}
    </Link>
  )
}

/** Text tabs in a pill at the centre of the app bar, on large screens. */
export function NavigationTabs() {
  const pathname = usePathname()

  return (
    <nav aria-label="Primary" className="max-lg:hidden">
      <ul className="flex items-center rounded-full bg-popover p-1">
        {navLinks.map((link) => {
          const active = pathname === link.url
          const className = cn(
            'relative flex h-10 items-center rounded-full px-3.5 text-label-lg font-medium whitespace-nowrap transition-colors xl:px-4.5',
            active
              ? 'text-tonal-foreground'
              : 'text-muted-foreground hover:bg-foreground/8 hover:text-foreground'
          )
          return (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ripple
                  className={className}
                >
                  {link.title}
                  <ArrowUpRight aria-hidden className="ml-1 size-3.5" />
                </a>
              ) : (
                <Link
                  href={link.url}
                  aria-current={active ? 'page' : undefined}
                  data-ripple
                  className={className}
                >
                  {active && (
                    <span
                      aria-hidden
                      className="animate-indicator absolute inset-0 rounded-full bg-tonal"
                    />
                  )}
                  <span className="relative">{link.title}</span>
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Navigation bar, on phones and tablets. The blog link lives in the "More" sheet. */
export function NavigationBar() {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 bg-popover pb-[env(safe-area-inset-bottom,0px)] shadow-e2 lg:hidden"
    >
      <ul className="mx-auto grid h-18 max-w-xl grid-cols-5 items-center">
        {navLinks
          .filter((link) => !link.external)
          .map((link) => (
            <li key={link.label}>
              <Destination link={link} />
            </li>
          ))}
      </ul>
    </nav>
  )
}
