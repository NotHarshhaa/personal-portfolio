'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Link } from 'next-view-transitions'
import {
  BriefcaseBusiness,
  FolderGit2,
  Home,
  Keyboard,
  Mail,
  Network,
  Newspaper,
  type LucideIcon
} from 'lucide-react'
import { navLinks } from '@/constants'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'
import { Tooltip } from './ui/tooltip'

const ICONS: Record<string, LucideIcon> = {
  about: Home,
  architecture: Network,
  career: BriefcaseBusiness,
  blog: Newspaper,
  projects: FolderGit2,
  contact: Mail
}

/** Icon in a pill above its label, as used by the rail and the bar. */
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

/** Navigation rail, on large screens. */
export function NavigationRail({ onShowShortcuts }: { onShowShortcuts: () => void }) {
  return (
    <div className="no-scrollbar fixed inset-y-0 left-0 z-50 hidden w-24 flex-col items-center overflow-y-auto bg-background py-4 lg:flex">
      <Link
        href="/"
        aria-label="Harshhaa, home"
        className="grid size-14 shrink-0 place-items-center rounded-2xl bg-card transition-[border-radius] duration-300 hover:rounded-xl"
      >
        <Image src="/logo.svg" alt="" width={30} height={30} priority className="size-7.5" />
      </Link>
      <nav aria-label="Primary" className="my-auto py-6">
        <ul className="space-y-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Destination link={link} />
            </li>
          ))}
        </ul>
      </nav>
      <Tooltip label="Keyboard shortcuts" side="right">
        <Button
          variant="ghost"
          size="icon-round"
          onClick={onShowShortcuts}
          aria-label="Keyboard shortcuts"
        >
          <Keyboard />
        </Button>
      </Tooltip>
    </div>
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
