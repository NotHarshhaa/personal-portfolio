'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Link } from 'next-view-transitions'
import { ArrowUpRight, Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { data, navLinks } from '@/constants'
import { RESUMES, resumePdfUrl } from '@/data/personal'
import { useBodyScrollLock } from '@/hook/use-body-scroll-lock'
import { cn } from '@/lib/utils'
import { KeyboardShortcuts } from './keyboard-shortcuts'
import { KeyboardShortcutsModal } from './keyboard-shortcuts-modal'
import { ModeToggle } from './mode-toggle'
import { ResumeMenu } from './resume-menu'
import { Button } from './ui/button'

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const openShortcuts = useCallback(() => setShowShortcuts(true), [])

  useBodyScrollLock(menuOpen)

  // Close on Escape, and when the window grows past the mobile layout.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', closeMenu)
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', closeMenu)
    }
  }, [menuOpen, closeMenu])

  const openPalette = () => {
    closeMenu()
    window.dispatchEvent(new CustomEvent('open-command-palette'))
  }

  return (
    <>
      <KeyboardShortcuts onShowModal={openShortcuts} />
      <header className="sticky top-0 z-50 bg-background">
        <div className="site-shell flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2.5 font-heading text-lg font-semibold"
          >
            <Image src="/logo.svg" alt="" width={28} height={28} priority className="size-7" />
            Harshhaa
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    link={link}
                    className="inline-flex h-10 items-center gap-1 rounded-full px-4 text-sm font-medium transition-colors"
                    activeClassName="bg-tonal text-tonal-foreground"
                    inactiveClassName="text-muted-foreground hover:bg-muted hover:text-foreground"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="secondary"
              onClick={openPalette}
              aria-label="Search and commands"
              title="Search and commands (Ctrl K)"
              className="size-11 rounded-full px-0 xl:w-40 xl:justify-start xl:px-4"
            >
              <Search />
              <span className="max-xl:hidden">Search</span>
            </Button>
            {/* The `dark` class moves the switch, which avoids a hydration mismatch. */}
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              title="Toggle theme"
              className="theme-switch mx-1"
            >
              <span>
                <Sun className="dark:hidden" />
                <Moon className="hidden dark:block" />
              </span>
            </button>
            <div className="max-sm:hidden">
              <ResumeMenu />
            </div>
            <Button
              variant="secondary"
              size="icon-round"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden"
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && <MobileMenu onClose={closeMenu} />}
      </header>
      <KeyboardShortcutsModal isOpen={showShortcuts} onOpenChange={setShowShortcuts} />
    </>
  )
}

function NavLink({
  link,
  onClick,
  className,
  activeClassName,
  inactiveClassName
}: {
  link: (typeof navLinks)[number]
  onClick?: () => void
  className: string
  activeClassName: string
  inactiveClassName?: string
}) {
  const active = usePathname() === link.url

  if (link.external) {
    return (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={cn(className, inactiveClassName)}
      >
        {link.title}
        <ArrowUpRight aria-hidden className="size-3.5" />
      </a>
    )
  }
  return (
    <Link
      href={link.url}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={cn(className, active ? activeClassName : inactiveClassName)}
    >
      {link.title}
    </Link>
  )
}

const listClass =
  'group-list'

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="mobile-menu"
      className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-background lg:hidden"
    >
      <div className="site-shell space-y-6 py-5">
        <nav aria-label="Mobile">
          <ul className={listClass}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavLink
                  link={link}
                  onClick={onClose}
                  className="flex min-h-13 items-center justify-between px-4 text-lg font-medium hover:bg-muted focus-visible:-outline-offset-2"
                  activeClassName="text-primary"
                />
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="menu-resumes">
          <h2 id="menu-resumes" className="mb-2 font-semibold">
            Resumes (PDF)
          </h2>
          <ul className={listClass}>
            {RESUMES.map((resume) => (
              <li key={resume.id}>
                <a
                  href={resumePdfUrl(resume)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted focus-visible:-outline-offset-2"
                >
                  <span>
                    <span className="block font-medium">{resume.label}</span>
                    <span className="block text-sm text-muted-foreground">{resume.hint}</span>
                  </span>
                  <Download aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold">Theme</span>
          <ModeToggle />
        </div>

        <ul className="grid grid-cols-4 gap-2">
          {data.links.slice(0, 4).map(({ title, url, icon: Icon }) => (
            <li key={title}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={title}
                title={title}
                className="flex h-11 items-center justify-center rounded-2xl bg-card text-muted-foreground hover:bg-muted hover:text-primary"
              >
                <Icon className="size-4.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
