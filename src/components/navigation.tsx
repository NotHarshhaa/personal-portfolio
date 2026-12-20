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

/** Page links as large tiles, for the menu sheet on phones and tablets. */
export function NavigationTiles({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Primary">
      <ul className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3">
        {navLinks.map((link) => {
          const active = pathname === link.url
          const Icon = ICONS[link.label] ?? Home
          const className = cn(
            'flex h-24 flex-col justify-between rounded-xl px-2.5 py-3 text-label-lg sm:px-4 font-medium transition-colors',
            active
              ? 'bg-primary text-primary-foreground'
              : 'bg-tonal text-tonal-foreground hover:bg-tonal/80'
          )
          const content = (
            <>
              <span className="flex items-start justify-between">
                <Icon aria-hidden className="size-6" />
                {link.external && <ArrowUpRight aria-hidden className="size-4 opacity-70" />}
              </span>
              {link.title}
            </>
          )
          return (
            <li key={link.label}>
              {link.external ? (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  data-ripple
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={link.url}
                  onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  data-ripple
                  className={className}
                >
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
